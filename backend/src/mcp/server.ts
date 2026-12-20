import { McpServer, ResourceTemplate } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { discoveryService } from '../services/discovery.service';
import { skillService } from '../services/skill.service';
import { skillSpectorAdapter } from '../adapters/security/skillspector.adapter';

/**
 * Creates a configured MCP (Model Context Protocol) Server instance
 * backed by the Skill Registry's discovery, catalog, and security services.
 *
 * Uses a factory function so each transport connection (stdio or HTTP request)
 * gets an isolated McpServer instance without shared session state collisions.
 */
export function createSkillRegistryMcpServer(): McpServer {
  const server = new McpServer(
    {
      name: 'ai-skill-registry',
      version: '1.0.0',
    },
    {
      instructions:
        'Use discover_skills or search_skills to find verified agent skills, scan_skill_security to audit skill instructions for safety, and load_skill to retrieve full SKILL.md instructions.',
    }
  );

  // =========================================================================
  // 1. TOOLS (Model-controlled actions)
  // =========================================================================

  server.registerTool(
    'discover_skills',
    {
      title: 'Discover Skills by Intent',
      description:
        'Find the best matching skills in the registry for a natural-language goal or tech stack (grounded in real catalog records with security scores).',
      inputSchema: z.object({
        prompt: z
          .string()
          .min(2)
          .describe('Natural-language description of what you want to build or accomplish'),
      }) as any,
    },
    async (args: any) => {
      const { prompt } = args as { prompt: string };
      const result = await discoveryService.discover(prompt);
      return {
        content: [
          {
            type: 'text' as const,
            text: JSON.stringify(result, null, 2),
          },
        ],
      };
    }
  );

  server.registerTool(
    'search_skills',
    {
      title: 'Search Skill Catalog',
      description:
        'Search and paginate public skills in the registry by keyword (matches name, description, or slug).',
      inputSchema: z.object({
        search: z.string().optional().describe('Optional search keyword'),
        page: z.number().int().min(1).default(1).describe('Page number (default: 1)'),
        limit: z.number().int().min(1).max(50).default(10).describe('Items per page (default: 10)'),
      }) as any,
    },
    async (args: any) => {
      const { search, page, limit } = args as { search?: string; page?: number; limit?: number };
      const result = await skillService.listSkills({
        search: search ?? '',
        page: page ?? 1,
        limit: limit ?? 10,
      });

      const summary = result.skills.map((s) => ({
        slug: s.slug,
        name: s.name,
        description: s.description,
        publisher: s.publisher.displayName,
        latestVersion: s.versions[0]?.version ?? null,
        license: s.versions[0]?.license ?? null,
        security: s.versions[0]?.securityAssessment ?? null,
      }));

      return {
        content: [
          {
            type: 'text' as const,
            text: JSON.stringify(
              {
                skills: summary,
                pagination: result.pagination,
              },
              null,
              2
            ),
          },
        ],
      };
    }
  );

  server.registerTool(
    'scan_skill_security',
    {
      title: 'Security-Scan Skill Instructions',
      description:
        'Run SkillSpector static security analysis on either a registry skill (by slug) or raw SKILL.md content to detect destructive shell commands, unverified pipes, credential harvesting, and prompt injection.',
      inputSchema: z.object({
        slug: z.string().optional().describe('Registry skill slug to inspect or scan'),
        version: z.string().optional().describe('Specific skill version (defaults to latest)'),
        content: z.string().optional().describe('Raw SKILL.md / instruction text to scan directly'),
      }) as any,
    },
    async (args: any) => {
      const { slug, version, content } = args as { slug?: string; version?: string; content?: string };
      if (content) {
        const scan = await skillSpectorAdapter.scan(content);
        return {
          content: [{ type: 'text' as const, text: JSON.stringify({ source: 'raw_content', ...scan }, null, 2) }],
        };
      }

      if (!slug) {
        return {
          isError: true,
          content: [
            {
              type: 'text' as const,
              text: 'Provide either "slug" (to scan a registry skill) or "content" (to scan raw SKILL.md text).',
            },
          ],
        };
      }

      const skill = await skillService.getSkillBySlug(slug);
      const targetVersion = version
        ? skill.versions.find((v) => v.version === version)
        : skill.versions[0];

      if (!targetVersion) {
        return {
          isError: true,
          content: [
            {
              type: 'text' as const,
              text: `Version '${version ?? 'latest'}' not found for skill '${slug}'.`,
            },
          ],
        };
      }

      const freshScan = await skillSpectorAdapter.scan(targetVersion.readmeContent || '');
      return {
        content: [
          {
            type: 'text' as const,
            text: JSON.stringify(
              {
                source: 'registry',
                slug: skill.slug,
                version: targetVersion.version,
                ...freshScan,
              },
              null,
              2
            ),
          },
        ],
      };
    }
  );

  server.registerTool(
    'load_skill',
    {
      title: 'Load Skill Instructions',
      description:
        'Load the full SKILL.md instructions, metadata, and security assessment for a skill from the registry so you can apply it.',
      inputSchema: z.object({
        slug: z.string().describe('Unique slug of the skill to load'),
        version: z.string().optional().describe('Optional semantic version (defaults to latest)'),
      }) as any,
    },
    async (args: any) => {
      const { slug, version } = args as { slug: string; version?: string };
      const skill = await skillService.getSkillBySlug(slug);
      const targetVersion = version
        ? skill.versions.find((v) => v.version === version)
        : skill.versions[0];

      if (!targetVersion) {
        return {
          isError: true,
          content: [
            {
              type: 'text' as const,
              text: `Version '${version ?? 'latest'}' not found for skill '${slug}'.`,
            },
          ],
        };
      }

      const secStatus = targetVersion.securityAssessment?.status ?? 'NOT_SCANNED';
      const secScore = targetVersion.securityAssessment?.score ?? null;
      const warning =
        secStatus === 'FINDINGS_DETECTED' || (secScore !== null && secScore < 70)
          ? `\n> ⚠️ SECURITY WARNING: Status=${secStatus}, Score=${secScore}/100. Review findings via scan_skill_security before executing commands.\n`
          : '';

      const header = [
        `# Skill: ${skill.name} (\`${skill.slug}\`)`,
        `- **Version:** ${targetVersion.version}`,
        `- **License:** ${targetVersion.license}`,
        `- **Publisher:** ${skill.publisher.displayName}`,
        `- **Security:** ${secStatus}${secScore !== null ? ` (${secScore}/100)` : ''}`,
        warning,
        '---',
        '',
        targetVersion.readmeContent || '_No instructions provided._',
      ].join('\n');

      return {
        content: [{ type: 'text' as const, text: header }],
      };
    }
  );

  // =========================================================================
  // 2. RESOURCES (Application-controlled read-only context)
  // =========================================================================

  server.registerResource(
    'skill-catalog',
    'skill://catalog',
    {
      title: 'Public Skill Catalog',
      description: 'JSON index of all public skills in the AI Skill Registry',
      mimeType: 'application/json',
    },
    async (uri) => {
      const result = await skillService.listSkills({ search: '', page: 1, limit: 50 });
      return {
        contents: [
          {
            uri: uri.href,
            mimeType: 'application/json',
            text: JSON.stringify(result.skills, null, 2),
          },
        ],
      };
    }
  );

  server.registerResource(
    'skill-detail',
    new ResourceTemplate('skill://{slug}', {
      list: async () => {
        const result = await skillService.listSkills({ search: '', page: 1, limit: 50 });
        return {
          resources: result.skills.map((s) => ({
            uri: `skill://${s.slug}`,
            name: s.name,
            description: s.description,
            mimeType: 'text/markdown',
          })),
        };
      },
    }),
    {
      title: 'Skill Instructions (SKILL.md)',
      description: 'Full markdown instructions for a specific skill by slug',
      mimeType: 'text/markdown',
    },
    async (uri, { slug }) => {
      const skillSlug = Array.isArray(slug) ? slug[0] : slug;
      const skill = await skillService.getSkillBySlug(skillSlug);
      const latest = skill.versions[0];
      return {
        contents: [
          {
            uri: uri.href,
            mimeType: 'text/markdown',
            text: latest?.readmeContent || `# ${skill.name}\n\n${skill.description}`,
          },
        ],
      };
    }
  );

  // =========================================================================
  // 3. PROMPTS (User-controlled reusable prompt templates)
  // =========================================================================

  server.registerPrompt(
    'use_registry_skill',
    {
      title: 'Discover, Scan & Apply Registry Skill',
      description:
        'Guided workflow for finding a skill in the registry, verifying its security score, and applying it to a task.',
      argsSchema: {
        goal: z.string().describe('What you want the AI agent to accomplish'),
        slug: z.string().optional().describe('Optional known skill slug to load directly'),
      } as any,
    },
    async (args: any) => {
      const { goal, slug } = args as { goal: string; slug?: string };
      const text = slug
        ? `Load skill '${slug}' using load_skill, verify its safety with scan_skill_security, and apply its instructions to accomplish: ${goal}`
        : `Use discover_skills with prompt "${goal}" to find the best matching skill, run scan_skill_security on the top candidate, then call load_skill and apply it to accomplish: ${goal}`;

      return {
        messages: [
          {
            role: 'user' as const,
            content: { type: 'text' as const, text },
          },
        ],
      };
    }
  );

  return server;
}
