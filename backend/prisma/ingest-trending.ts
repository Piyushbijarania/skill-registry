import { PrismaClient } from '@prisma/client';
import crypto from 'crypto';
import { skillSpectorAdapter } from '../src/adapters/security/skillspector.adapter';

const prisma = new PrismaClient();

const sha256 = (content: string): string =>
  crypto.createHash('sha256').update(content).digest('hex');

interface SeedPublisher {
  email: string;
  displayName: string;
  role: string;
}

interface SeedSkill {
  slug: string;
  name: string;
  description: string;
  publisherEmail: string;
  sourceUrl: string;
  version: string;
  license: string;
  qualityScore: number;
  readmeContent: string;
}

const PUBLISHERS: SeedPublisher[] = [
  { email: 'prime@theprimeagen.tv', displayName: 'ThePrimeagen', role: 'PUBLISHER' },
  { email: 'theo@t3.gg', displayName: 'Theo (t3.gg / pingdotgg)', role: 'PUBLISHER' },
  { email: 'poteto@cursor.com', displayName: 'Poteto (Cursor Plugins)', role: 'PUBLISHER' },
  { email: 'ai-sdk@vercel.com', displayName: 'Vercel Labs', role: 'PUBLISHER' },
  { email: 'skills@anthropic.com', displayName: 'Anthropic', role: 'PUBLISHER' },
  { email: 'devrel@supabase.io', displayName: 'Supabase', role: 'PUBLISHER' },
  { email: 'security-team@nvidia.com', displayName: 'NVIDIA AI Security Team', role: 'PUBLISHER' },
  { email: 'ecosystem@google.com', displayName: 'Google Antigravity Team', role: 'PUBLISHER' },
  { email: 'jesse@fsck.com', displayName: 'Jesse Vincent (obra/superpowers)', role: 'PUBLISHER' },
  { email: 'security@trailofbits.com', displayName: 'Trail of Bits', role: 'PUBLISHER' },
  { email: 'devplatform@cloudflare.com', displayName: 'Cloudflare', role: 'PUBLISHER' },
  { email: 'oss@better-auth.com', displayName: 'Better Auth', role: 'PUBLISHER' },
  { email: 'team@expo.dev', displayName: 'Expo', role: 'PUBLISHER' },
  { email: 'oss@remotion.dev', displayName: 'Remotion', role: 'PUBLISHER' },
];

const TRENDING_SKILLS: SeedSkill[] = [
  {
    slug: 'primeagen-99-neovim-agent',
    name: '99 — Neovim AI Agent & Rules',
    description:
      'ThePrimeagen’s agentic Neovim workflow supporting @files fuzzy context, #rules SKILL.md injection, and opencode/claude/cursor-agent backends.',
    publisherEmail: 'prime@theprimeagen.tv',
    sourceUrl: 'https://github.com/ThePrimeagen/99',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 95,
    readmeContent: `---
name: primeagen-99-neovim-agent
description: Neovim AI agent workflow with @files context and #rules SKILL.md injection.
---

# 99 — Neovim AI Agent Done Right

Built by ThePrimeagen for fast, keyboard-first agentic editing inside Neovim without leaving your buffer.

## Core Workflow
- Use \`@files\` to attach exact file context instead of letting the model guess paths.
- Use \`#rules\` to inject curated \`SKILL.md\` or \`AGENT.md\` rules on demand.
- Route execution through \`claude\`, \`opencode\`, \`cursor-agent\`, or \`gemini\` backends.

## Guardrails
- Keep diffs scoped to the selected visual range or target function.
- Review every generated hunk in-editor before writing to disk.`,
  },
  {
    slug: 'tstack-full-send',
    name: 'TStack Full-Send PR Automation',
    description:
      'Theo’s (t3dotgg/tstack) end-to-end PR workflow: runs tests, performs automated code review, files the PR, babysits CI checks, and prepares merge.',
    publisherEmail: 'theo@t3.gg',
    sourceUrl: 'https://github.com/t3dotgg/tstack',
    version: '1.1.0',
    license: 'MIT',
    qualityScore: 94,
    readmeContent: `---
name: tstack-full-send
description: Automated test, review, PR creation, and CI babysitting workflow from t3dotgg/tstack.
---

# TStack Full-Send

Production-tested agent workflow from \`t3dotgg/tstack\` for shipping pull requests cleanly.

## Steps
1. Run the repository test suite, linter, and typecheck locally.
2. Perform a self-review of the git diff for edge cases and regressions.
3. Commit with a clear conventional message and open the pull request.
4. Monitor CI status checks and fix any failing jobs before marking ready.

## Variant: \`full-stop\`
Use \`full-stop\` when you want the exact same pipeline but paused right before final merge for human sign-off.`,
  },
  {
    slug: 'tstack-council',
    name: 'TStack Multi-Model Review Council',
    description:
      'Spawns parallel code reviews across multiple AI models and loops until architectural and correctness consensus is reached (t3dotgg/tstack).',
    publisherEmail: 'theo@t3.gg',
    sourceUrl: 'https://github.com/t3dotgg/tstack',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 93,
    readmeContent: `---
name: tstack-council
description: Multi-model code review consensus workflow from t3dotgg/tstack.
---

# TStack Council

Get independent code reviews from multiple models before landing high-risk changes.

## Protocol
1. Collect the full diff and architectural context.
2. Request independent reviews focusing on correctness, security, and maintainability.
3. Synthesize disagreements, resolve valid findings, and re-verify until consensus.`,
  },
  {
    slug: 't3code-workflows',
    name: 'T3 Code Durable Agent Workflows',
    description:
      'Control-plane skill from pingdotgg/t3code for managing multi-provider coding agents and durable TypeScript workflows across machines.',
    publisherEmail: 'theo@t3.gg',
    sourceUrl: 'https://github.com/pingdotgg/t3code',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 92,
    readmeContent: `---
name: t3code-workflows
description: Durable TypeScript workflows and multi-agent control plane patterns from pingdotgg/t3code.
---

# T3 Code Workflows

Manage long-running, multi-provider coding agent tasks with durable execution.

## Capabilities
- Isolate app and browser verification (\`test-t3-app\`) in clean dev environments.
- Structure durable TypeScript workflow steps with explicit state transitions.
- Coordinate desktop, web, and remote agent sessions from one control plane.`,
  },
  {
    slug: 'pstack-workflow',
    name: 'pstack — Disciplined Engineering Playbook',
    description:
      'Poteto’s Cursor plugin enforcing root-cause fixes, verifiable units, TDD cycles, unslop cleanup, and mandatory proof before completion.',
    publisherEmail: 'poteto@cursor.com',
    sourceUrl: 'https://github.com/cursor/plugins/tree/main/pstack',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 98,
    readmeContent: `---
name: pstack-workflow
description: Structured engineering discipline (Prove It Works, Fix Root Causes, Verifiable Units, Unslop).
---

# pstack Engineering Workflow

## Core Principles
1. **Prove It Works:** Never declare a task complete until build, typecheck, and tests pass *after* your final edit.
2. **Fix Root Causes:** Diagnose and fix the actual source of bugs; never silence errors or paper over types.
3. **Sequence Work into Verifiable Units:** Break changes into small, testable steps.
4. **Unslop:** Remove dead code, duplicated logic, and generic boilerplate before finishing.`,
  },
  {
    slug: 'vercel-react-best-practices',
    name: 'Vercel React & Next.js Best Practices',
    description:
      'Official Vercel Labs skill enforcing clean React component architecture, server/client boundaries, bundle optimization, and state lifting.',
    publisherEmail: 'ai-sdk@vercel.com',
    sourceUrl: 'https://github.com/vercel-labs/agent-skills',
    version: '1.3.0',
    license: 'MIT',
    qualityScore: 97,
    readmeContent: `---
name: vercel-react-best-practices
description: React & Next.js architecture, performance, and server/client boundary best practices.
---

# Vercel React Best Practices

## Rules
- Keep Server Components as the default; only add \`'use client'\` at interactive leaf boundaries.
- Eliminate request waterfalls by parallelizing independent async fetches with \`Promise.all\`.
- Avoid deriving state inside \`useEffect\` when it can be computed directly during render.
- Keep bundle sizes lean by avoiding heavy client-side imports in shared layouts.`,
  },
  {
    slug: 'agent-browser',
    name: 'Agent Browser Automation CLI',
    description:
      'Trending Vercel Labs browser automation skill enabling AI agents to navigate live pages, fill forms, inspect DOM state, and capture screenshots.',
    publisherEmail: 'ai-sdk@vercel.com',
    sourceUrl: 'https://github.com/vercel-labs/agent-browser',
    version: '1.1.0',
    license: 'Apache-2.0',
    qualityScore: 95,
    readmeContent: `---
name: agent-browser
description: Headless browser automation CLI for AI agents to verify live web UIs.
---

# Agent Browser

## Capabilities
- Launch deterministic headless browser sessions at desktop (1440x900) and mobile (390x844) viewports.
- Inspect computed styles, console errors, and network failures.
- Capture screenshots and verify interactive flows after frontend edits.`,
  },
  {
    slug: 'find-skills',
    name: 'Find Skills — Ecosystem Discovery',
    description:
      'Official skills.sh discovery skill (vercel-labs/skills) that helps agents search, evaluate, and install capabilities via npx skills.',
    publisherEmail: 'ai-sdk@vercel.com',
    sourceUrl: 'https://github.com/vercel-labs/skills',
    version: '1.2.0',
    license: 'MIT',
    qualityScore: 96,
    readmeContent: `---
name: find-skills
description: Discover and install open-source agent skills from skills.sh and GitHub.
---

# Find Skills

## Commands
- \`npx skills find <query>\` — Search the public skills.sh directory.
- \`npx skills add <owner/repo> --skill <name>\` — Install a targeted SKILL.md package.
- Always inspect the skill's \`SKILL.md\` and security score before activating it.`,
  },
  {
    slug: 'anthropic-skill-creator',
    name: 'Anthropic Skill Creator',
    description:
      'Official Anthropic meta-skill (anthropics/skills) for authoring, structuring, and validating high-signal SKILL.md agent packages.',
    publisherEmail: 'skills@anthropic.com',
    sourceUrl: 'https://github.com/anthropics/skills',
    version: '1.0.0',
    license: 'Apache-2.0',
    qualityScore: 97,
    readmeContent: `---
name: anthropic-skill-creator
description: Author, structure, and validate reusable SKILL.md packages for Claude Code and MCP agents.
---

# Anthropic Skill Creator

## Authoring Checklist
- Start with concise YAML frontmatter (\`name\` and \`description\`) for progressive disclosure.
- Keep \`SKILL.md\` focused on concrete procedures, guardrails, and examples.
- Move bulky reference manuals into \`references/\` and deterministic helpers into \`scripts/\`.`,
  },
  {
    slug: 'supabase-postgres-best-practices',
    name: 'Supabase & Postgres Best Practices',
    description:
      'Official Supabase agent skill covering safe schema migrations, Row-Level Security (RLS) policies, indexing, and connection pooling.',
    publisherEmail: 'devrel@supabase.io',
    sourceUrl: 'https://github.com/supabase/agent-skills',
    version: '1.2.0',
    license: 'MIT',
    qualityScore: 96,
    readmeContent: `---
name: supabase-postgres-best-practices
description: Production PostgreSQL & Supabase schema design, RLS, indexing, and query safety.
---

# Supabase Postgres Best Practices

## Rules
- Enable Row-Level Security (RLS) on all public tables and write explicit policies.
- Add B-tree indexes on foreign keys and high-cardinality filter columns.
- Use \`CONCURRENTLY\` for index creation in production migrations to avoid table locks.`,
  },
  {
    slug: 'design-taste-frontend',
    name: 'Design Taste Frontend (Anti-Slop UI)',
    description:
      'Anti-slop frontend craft skill enforcing editorial typography, equal edges, real product UI, quiet micro-interactions, and browser verification.',
    publisherEmail: 'poteto@cursor.com',
    sourceUrl: 'https://github.com/Piyushbijarania/skill-registry',
    version: '2.5.1',
    license: 'MIT',
    qualityScore: 96,
    readmeContent: `---
name: design-taste-frontend
description: Anti-slop frontend engineering standards for crisp, authentic web interfaces.
---

# Design Taste Frontend

## Core Standards
- One clear visual system with equal left and right content edges.
- Real product UI and authentic data over generic SaaS templates or rainbow gradients.
- Subtle hover micro-interactions and verified layout across 1440px, 1024px, and 390px viewports.`,
  },
  {
    slug: 'nvidia-skillspector',
    name: 'NVIDIA SkillSpector Security Auditor',
    description:
      'Static security analyzer for AI agent skills, detecting destructive shell commands, remote pipe execution, credential harvesting, and prompt injection.',
    publisherEmail: 'security-team@nvidia.com',
    sourceUrl: 'https://github.com/NVIDIA/skillspector',
    version: '1.2.0',
    license: 'Apache-2.0',
    qualityScore: 99,
    readmeContent: `---
name: nvidia-skillspector
description: Static AST & rule-based security auditor for AI agent skills and MCP servers.
---

# NVIDIA SkillSpector Security Auditor

## Capabilities
- Scans \`SKILL.md\` and helper scripts for destructive shell invocations and unverified remote pipes.
- Flags potential credential exposure (SSH keys, cloud secrets, raw env dumps).
- Detects prompt-injection override patterns before an agent loads instructions.`,
  },
  {
    slug: 'superpowers-systematic-debugging',
    name: 'Superpowers — Systematic Debugging',
    description:
      'Jesse Vincent’s (obra/superpowers) 4-phase evidence-based debugging workflow enforcing root-cause tracing and verification before completion.',
    publisherEmail: 'jesse@fsck.com',
    sourceUrl: 'https://github.com/obra/superpowers',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 98,
    readmeContent: `---
name: superpowers-systematic-debugging
description: 4-phase evidence-based root-cause debugging workflow from obra/superpowers.
---

# Systematic Debugging

Never guess-and-check. Trace every failure to its root cause before editing code.

## 4-Phase Process
1. **Reproduce & Observe:** Capture the exact error, logs, and failing conditions.
2. **Root-Cause Tracing:** Walk the call stack and data flow to isolate where invalid state originates.
3. **Defense-in-Depth Fix:** Patch the root cause and add a regression test that fails before the fix.
4. **Verification Gate:** Run the full relevant test suite after the final edit.`,
  },
  {
    slug: 'superpowers-brainstorming',
    name: 'Superpowers — Spec & Architecture Brainstorming',
    description:
      'Prevents agents from jumping into code on ambiguous prompts by scoping requirements, comparing 2–3 trade-offs, and writing an approved plan.',
    publisherEmail: 'jesse@fsck.com',
    sourceUrl: 'https://github.com/obra/superpowers',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 96,
    readmeContent: `---
name: superpowers-brainstorming
description: Requirement scoping, trade-off analysis, and design-gate skill from obra/superpowers.
---

# Brainstorming & Design Gate

## Protocol
1. Inspect existing repository context before asking questions.
2. Ask focused clarifying questions one at a time for ambiguous requirements.
3. Present 2–3 architectural options with clear trade-offs and a recommendation.
4. Write a concise implementation plan before writing production code.`,
  },
  {
    slug: 'trailofbits-security-audit',
    name: 'Trail of Bits — Differential Security Audit',
    description:
      'Security engineering skill (trailofbits/skills) for differential code review, injection/access-control analysis, and evidence-backed findings.',
    publisherEmail: 'security@trailofbits.com',
    sourceUrl: 'https://github.com/trailofbits/skills',
    version: '1.0.0',
    license: 'Apache-2.0',
    qualityScore: 99,
    readmeContent: `---
name: trailofbits-security-audit
description: Risk-first differential security review and vulnerability triage from trailofbits/skills.
---

# Trail of Bits Security Audit

## Review Checklist
- Perform differential review on changed files and trust boundaries.
- Audit authentication, authorization (RBAC/IDOR), input validation, and injection surfaces.
- Tie every finding to exact file paths, line numbers, and concrete remediation steps.
- Verify secrets hygiene and dependency provenance before release.`,
  },
  {
    slug: 'cloudflare-workers-platform',
    name: 'Cloudflare Workers & Edge Platform',
    description:
      'Official Cloudflare skill (cloudflare/skills) for building and deploying Workers, Durable Objects, D1, KV, and Wrangler configs.',
    publisherEmail: 'devplatform@cloudflare.com',
    sourceUrl: 'https://github.com/cloudflare/skills',
    version: '1.0.0',
    license: 'Apache-2.0',
    qualityScore: 95,
    readmeContent: `---
name: cloudflare-workers-platform
description: Cloudflare Workers, Durable Objects, D1, KV, and Wrangler deployment guidelines.
---

# Cloudflare Workers Platform

## Guidelines
- Use \`wrangler.toml\` / \`wrangler.jsonc\` bindings for D1, KV, R2, and Durable Objects.
- Avoid Node.js-only APIs unless \`nodejs_compat\` compatibility flag is explicitly enabled.
- Validate framework adapters (Hono, Astro, Next.js, TanStack Start) against current Workers runtime limits.`,
  },
  {
    slug: 'better-auth-best-practices',
    name: 'Better Auth — TypeScript Auth & Security',
    description:
      'Official better-auth/skills guide for configuring TypeScript authentication, Prisma/Drizzle adapters, rate limiting, 2FA, and Passkeys.',
    publisherEmail: 'oss@better-auth.com',
    sourceUrl: 'https://github.com/better-auth/skills',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 96,
    readmeContent: `---
name: better-auth-best-practices
description: TypeScript authentication, database adapters, rate limiting, 2FA, and Passkeys via Better Auth.
---

# Better Auth Best Practices

## Setup & Security
- Configure \`BETTER_AUTH_SECRET\` and \`BETTER_AUTH_URL\` via validated environment variables.
- Bind explicit database adapters (Prisma, Drizzle, or Kysely) and run schema migrations.
- Enable built-in rate limiting, CSRF protection, and optional Passkey/2FA plugins.`,
  },
  {
    slug: 'expo-react-native-eas',
    name: 'Expo — React Native & EAS Workflows',
    description:
      'Official expo/skills playbook for Expo Router, NativeWind styling, native modules, and EAS Build/Update release pipelines.',
    publisherEmail: 'team@expo.dev',
    sourceUrl: 'https://github.com/expo/skills',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 95,
    readmeContent: `---
name: expo-react-native-eas
description: Cross-platform React Native, Expo Router, and EAS Build/Update best practices.
---

# Expo & EAS Workflows

## Capabilities
- Structure file-based navigation cleanly with Expo Router.
- Configure NativeWind / Tailwind styling and platform-specific native UI primitives.
- Automate iOS/Android builds, OTA updates, and store submissions with EAS Workflows.`,
  },
  {
    slug: 'remotion-video-best-practices',
    name: 'Remotion — Programmatic React Video',
    description:
      'Official remotion-dev/skills guide for building deterministic, frame-accurate videos in React with animations, timing, and render pipelines.',
    publisherEmail: 'oss@remotion.dev',
    sourceUrl: 'https://github.com/remotion-dev/skills',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 94,
    readmeContent: `---
name: remotion-video-best-practices
description: Programmatic video creation, animation timing, and rendering in React via Remotion.
---

# Remotion Best Practices

## Core Rules
- Drive all animations deterministically from \`useCurrentFrame()\` and \`interpolate()\`, never CSS transitions.
- Define explicit \`fps\`, \`durationInFrames\`, \`width\`, and \`height\` on every \`<Composition>\`.
- Preload media assets cleanly and verify output frames via Remotion Studio before rendering.`,
  },
  {
    slug: 'vercel-web-design-guidelines',
    name: 'Vercel Web Design & A11y Guidelines',
    description:
      'Official Vercel Labs UI review skill auditing semantic HTML, keyboard navigation, contrast, focus states, and responsive layout.',
    publisherEmail: 'ai-sdk@vercel.com',
    sourceUrl: 'https://github.com/vercel-labs/agent-skills',
    version: '1.1.0',
    license: 'MIT',
    qualityScore: 96,
    readmeContent: `---
name: vercel-web-design-guidelines
description: Accessibility, keyboard navigation, and web design-system review guidelines.
---

# Web Design Guidelines

## Audit Checklist
- Ensure all interactive elements use native \`<button>\` or \`<a>\` with visible focus-visible rings.
- Verify color contrast, heading hierarchy, and landmark roles (\`<header>\`, \`<main>\`, \`<footer>\`).
- Test responsive behavior across desktop, tablet, and mobile viewports without horizontal overflow.`,
  },
];

async function main() {
  console.log('🌱 Ingesting trending & creator agent skills...');

  const publisherMap = new Map<string, string>();
  for (const pub of PUBLISHERS) {
    const user = await prisma.user.upsert({
      where: { email: pub.email },
      update: { displayName: pub.displayName, role: pub.role },
      create: {
        email: pub.email,
        displayName: pub.displayName,
        role: pub.role,
        passwordHash: `scrypt$seeded_${sha256(pub.email).slice(0, 16)}`,
      },
    });
    publisherMap.set(pub.email, user.id);
  }

  for (const item of TRENDING_SKILLS) {
    const publisherId = publisherMap.get(item.publisherEmail)!;
    const skill = await prisma.skill.upsert({
      where: { slug: item.slug },
      update: {
        name: item.name,
        description: item.description,
        sourceUrl: item.sourceUrl,
        visibility: 'public',
      },
      create: {
        slug: item.slug,
        name: item.name,
        description: item.description,
        publisherId,
        sourceType: 'github',
        sourceUrl: item.sourceUrl,
        visibility: 'public',
      },
    });

    const checksum = sha256(item.readmeContent);
    const version = await prisma.skillVersion.upsert({
      where: {
        skillId_version: {
          skillId: skill.id,
          version: item.version,
        },
      },
      update: {
        readmeContent: item.readmeContent,
        license: item.license,
        contentHash: checksum,
        contentLocation: item.sourceUrl,
      },
      create: {
        skillId: skill.id,
        version: item.version,
        readmeContent: item.readmeContent,
        license: item.license,
        contentHash: checksum,
        contentLocation: item.sourceUrl,
      },
    });

    // Run real SkillSpector static scan
    const scanResult = await skillSpectorAdapter.scan(item.readmeContent);
    await prisma.securityAssessment.upsert({
      where: { skillVersionId: version.id },
      update: {
        scannerName: scanResult.scannerName,
        scannerVersion: scanResult.scannerVersion,
        status: scanResult.status,
        score: scanResult.score,
        findings: JSON.stringify(scanResult.findings),
        limitations: scanResult.limitations,
        completedAt: scanResult.completedAt,
      },
      create: {
        skillVersionId: version.id,
        scannerName: scanResult.scannerName,
        scannerVersion: scanResult.scannerVersion,
        status: scanResult.status,
        score: scanResult.score,
        findings: JSON.stringify(scanResult.findings),
        limitations: scanResult.limitations,
        completedAt: scanResult.completedAt,
      },
    });

    await prisma.qualityAssessment.upsert({
      where: { skillVersionId: version.id },
      update: {
        score: item.qualityScore,
        completedAt: new Date(),
      },
      create: {
        skillVersionId: version.id,
        evaluatorType: 'rule_based',
        evaluatorVersion: '1.0.0',
        score: item.qualityScore,
        criteria: JSON.stringify({ clarity: item.qualityScore, safety: scanResult.score }),
        evidence: JSON.stringify({ sourceUrl: item.sourceUrl }),
        completedAt: new Date(),
      },
    });

    console.log(`   ✔ ${item.slug}@${item.version} (${scanResult.status}, ${scanResult.score}/100)`);
  }

  const total = await prisma.skill.count({ where: { visibility: 'public' } });
  console.log(`\n✅ Ingestion complete. Total public skills in registry: ${total}`);
}

main()
  .catch((err) => {
    console.error('❌ Ingestion failed:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
