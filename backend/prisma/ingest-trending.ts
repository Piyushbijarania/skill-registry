import { PrismaClient } from '@prisma/client';
import crypto from 'crypto';
import { skillSpectorAdapter } from '../src/adapters/security/skillspector.adapter';
import { EXTRA_PUBLISHERS, EXTRA_SKILLS } from './skills-catalog-extra';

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
  { email: 'tiangolo@fastapi.tiangolo.com', displayName: 'FastAPI (Sebastián Ramírez)', role: 'PUBLISHER' },
  { email: 'gvre@python-skills.dev', displayName: 'Giannis Vrentzos (gvre)', role: 'PUBLISHER' },
  { email: 'oss@full-stack-skills.dev', displayName: 'full-stack-skills', role: 'PUBLISHER' },
  { email: 'samber@golang-skills.dev', displayName: 'Samuel Berthe (samber)', role: 'PUBLISHER' },
  { email: 'oss@docker.com', displayName: 'Docker', role: 'PUBLISHER' },
  { email: 'lukas@kubeshark.co', displayName: 'Lukas Niessen', role: 'PUBLISHER' },
  { email: 'harshhaa@devops-skills.dev', displayName: 'Harshhaa (NotHarshhaa)', role: 'PUBLISHER' },
  { email: 'playwright@microsoft.com', displayName: 'Microsoft', role: 'PUBLISHER' },
  { email: 'agamm@owasp-skills.dev', displayName: 'agamm (OWASP ASVS)', role: 'PUBLISHER' },
  { email: 'oss@currents.dev', displayName: 'Currents.dev', role: 'PUBLISHER' },
  { email: 'antfu@nuxt.com', displayName: 'Anthony Fu', role: 'PUBLISHER' },
  { email: 'matt@totaltypescript.com', displayName: 'Matt Pocock', role: 'PUBLISHER' },
  { email: 'addy@addyosmani.com', displayName: 'Addy Osmani', role: 'PUBLISHER' },
  { email: 'julien@ibelick.com', displayName: 'Julien Thibeaut (ibelick)', role: 'PUBLISHER' },
  { email: 'seth@wshobson.dev', displayName: 'Seth Hobson (wshobson)', role: 'PUBLISHER' },
  { email: 'oss@vuejs.org', displayName: 'Vue.js AI', role: 'PUBLISHER' },
  { email: 'oss@svelte.dev', displayName: 'Svelte', role: 'PUBLISHER' },
  { email: 'oss@nuxt.com', displayName: 'Nuxt', role: 'PUBLISHER' },
  { email: 'oss@trpc.io', displayName: 'tRPC', role: 'PUBLISHER' },
  { email: 'oss@apollographql.com', displayName: 'Apollo GraphQL', role: 'PUBLISHER' },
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
  // --- Backend, Infra, Languages, DevOps & Security (12) ---
  {
    slug: 'fastapi',
    name: 'FastAPI Official Skill',
    description:
      'Official FastAPI agent skill defining idiomatic path operations, Annotated parameter validation, async/sync concurrency boundaries, and lifespan-scoped dependency injection.',
    publisherEmail: 'tiangolo@fastapi.tiangolo.com',
    sourceUrl: 'https://github.com/fastapi/fastapi/blob/master/.agents/skills/fastapi/SKILL.md',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 98,
    readmeContent: `---
name: fastapi
description: Official FastAPI patterns for Annotated params, async/sync concurrency, and lifespan DI.
---

# FastAPI Official Skill

## Core Rules
- Declare path, query, header, and cookie parameters with \`typing.Annotated\` and parameter defaults; never use \`...\` for required fields.
- Use \`async def\` strictly for non-blocking async I/O; use regular \`def\` for blocking code so FastAPI offloads it to the thread pool.
- Extract shared logic into reusable \`Annotated[..., Depends(...)]\` type aliases and use \`scope="lifespan"\` for DB pools.
- Always declare return types or \`response_model\` on path operations for OpenAPI schema generation and response filtering.`,
  },
  {
    slug: 'python-developer',
    name: 'Modern Python Developer',
    description:
      'Production Python 3.12+ engineering skill enforcing modern toolchain standards (uv, Ruff, mypy/ty, pytest), strict typing, and clean src/ project layouts.',
    publisherEmail: 'gvre@python-skills.dev',
    sourceUrl: 'https://github.com/gvre/skills/blob/main/skills/python-developer/SKILL.md',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 96,
    readmeContent: `---
name: python-developer
description: Modern Python 3.12+ engineering with uv, Ruff, mypy/ty, pytest, and src/ layouts.
---

# Modern Python Developer

## Standards
- Manage dependencies and run tools exclusively via \`uv\` (\`uv run pytest\`, \`uv run ruff check .\`).
- Enforce \`ruff\` for linting/formatting and \`mypy\`/\`ty\` for strict static type checking across all modules.
- Use a clean \`src/\` package layout with centralized configuration in \`pyproject.toml\`.
- Adopt Python 3.12+ idioms: \`def func[T]()\` generics, \`type\` statements, pattern matching, and exception groups.`,
  },
  {
    slug: 'rust-skills',
    name: 'Rust Production Skills',
    description:
      'Modular Rust engineering skill suite covering strict Clippy lint layering, ergonomic error handling, and deadlock-free Tokio async patterns.',
    publisherEmail: 'oss@full-stack-skills.dev',
    sourceUrl: 'https://github.com/full-stack-skills/rust-skills',
    version: '1.0.0',
    license: 'Apache-2.0',
    qualityScore: 97,
    readmeContent: `---
name: rust-skills
description: Production Rust engineering with strict Clippy gates, thiserror/anyhow, and Tokio async safety.
---

# Rust Production Skills

## Verification Gates
- Pass \`cargo fmt --all -- --check\`, \`cargo test --all-targets\`, and \`cargo clippy --all-targets -- -D warnings\`.
- Prefer \`#[expect(lint_name)]\` (Rust 1.81+) over \`#[allow(...)]\` so stale suppressions are caught.
- Forbid \`.unwrap()\` and \`.expect()\` in production paths; use \`thiserror\` for libraries and \`anyhow\` for apps.
- Never hold \`std::sync::MutexGuard\` across \`.await\` points; use \`tokio::sync::Mutex\` or \`Arc\` state sharing.`,
  },
  {
    slug: 'golang-error-handling',
    name: 'Golang Error Handling',
    description:
      'Go reliability engineering skill enforcing explicit error wrapping, inspection chains, and zero-noise single-layer error handling.',
    publisherEmail: 'samber@golang-skills.dev',
    sourceUrl: 'https://github.com/samber/cc-skills-golang/blob/main/skills/golang-error-handling/SKILL.md',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 95,
    readmeContent: `---
name: golang-error-handling
description: Explicit Go error wrapping, inspection chains, and single-layer error handling.
---

# Golang Error Handling

## Rules
- Never discard returned errors with \`_\`; always handle or propagate them.
- Wrap internal errors with \`fmt.Errorf("...: %w", err)\` and use \`%v\` at external boundaries.
- Follow the Single Handling Rule: log an error OR return it at a given layer, never both.
- Keep error strings lowercase without trailing punctuation, and inspect chains with \`errors.Is\`, \`errors.As\`, and \`errors.Join\`.`,
  },
  {
    slug: 'golang-testing',
    name: 'Golang Testing',
    description:
      'Idiomatic Go testing skill focused on table-driven subtests, parallel test isolation, build-tag separation, and goroutine leak detection.',
    publisherEmail: 'samber@golang-skills.dev',
    sourceUrl: 'https://github.com/samber/cc-skills-golang/blob/main/skills/golang-testing/SKILL.md',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 95,
    readmeContent: `---
name: golang-testing
description: Table-driven Go subtests, parallel isolation, build tags, and goroutine leak checks.
---

# Golang Testing

## Patterns
- Structure table-driven tests with named subtests via \`t.Run(tc.name, func(t *testing.T) { ... })\`.
- Keep unit tests order-independent and parallel-safe with \`t.Parallel()\`.
- Isolate integration tests using build tags (\`//go:build integration\`).
- Verify concurrent code against goroutine leaks using \`uber-go/goleak\`.`,
  },
  {
    slug: 'docker-build-strategies',
    name: 'Docker Build Strategies',
    description:
      'Official Docker skill providing patterns for multi-stage Dockerfiles, BuildKit cache and secret mounts, and minimal hardened container images.',
    publisherEmail: 'oss@docker.com',
    sourceUrl: 'https://github.com/docker/skills/blob/main/skills/docker-build-strategies/SKILL.md',
    version: '1.0.0',
    license: 'Apache-2.0',
    qualityScore: 97,
    readmeContent: `---
name: docker-build-strategies
description: Multi-stage Dockerfiles, BuildKit cache/secret mounts, and hardened runtime images.
---

# Docker Build Strategies

## Guidelines
- Use multi-stage builds to separate build toolchains from minimal runtime images.
- Leverage BuildKit \`--mount=type=cache\` and \`--mount=type=bind\` for fast, clean builds.
- Never bake credentials into image layers; use BuildKit \`--mount=type=secret\`.
- Pin base image versions, run as non-root users, and order layers for cache reuse.`,
  },
  {
    slug: 'docker-compose-patterns',
    name: 'Docker Compose Patterns',
    description:
      'Official Docker skill defining production-grade Compose multi-service wiring, healthcheck-gated startup ordering, and live-reload workflows.',
    publisherEmail: 'oss@docker.com',
    sourceUrl: 'https://github.com/docker/skills/blob/main/skills/docker-compose-patterns/SKILL.md',
    version: '1.0.0',
    license: 'Apache-2.0',
    qualityScore: 96,
    readmeContent: `---
name: docker-compose-patterns
description: Healthcheck-gated Compose service wiring and deterministic develop.watch workflows.
---

# Docker Compose Patterns

## Rules
- Gate service startup with \`depends_on\` using \`condition: service_healthy\` rather than \`service_started\`.
- Define explicit \`healthcheck\` probes for every stateful or dependent service.
- Use Compose \`develop.watch\` (\`sync\`, \`rebuild\`, \`sync+restart\`) for deterministic local dev.`,
  },
  {
    slug: 'kubernetes-skill',
    name: 'KubeShark Kubernetes Skill',
    description:
      'Failure-mode-first Kubernetes engineering skill that prevents LLM-hallucinated manifests, insecure defaults, probe cascades, and resource starvation.',
    publisherEmail: 'lukas@kubeshark.co',
    sourceUrl: 'https://github.com/LukasNiessen/kubernetes-skill/blob/main/SKILL.md',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 96,
    readmeContent: `---
name: kubernetes-skill
description: Failure-mode-first Kubernetes manifest design, PSS security, and probe hygiene.
---

# KubeShark Kubernetes Skill

## Guardrails
- Diagnose insecure defaults, resource starvation, network exposure, privilege sprawl, and API drift before generating YAML.
- Never bind liveness probes to external dependencies (prevents cascading restart loops).
- Always set CPU/memory \`requests\` and \`limits\`, \`PodDisruptionBudget\`, and \`NetworkPolicy\`, and forbid \`:latest\` tags.
- Enforce Pod Security Standards (PSS), least-privilege RBAC, and non-root \`securityContext\`.`,
  },
  {
    slug: 'terraform-review',
    name: 'Terraform Infrastructure Reviewer',
    description:
      'Read-only senior DevOps review skill for auditing Terraform/OpenTofu code, remote state backends, and blast radius without mutating infrastructure.',
    publisherEmail: 'harshhaa@devops-skills.dev',
    sourceUrl: 'https://github.com/NotHarshhaa/devops-skills',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 95,
    readmeContent: `---
name: terraform-review
description: Read-only Terraform/OpenTofu infrastructure audit with evidence-backed findings.
---

# Terraform Infrastructure Reviewer

## Protocol
- Stay strictly read-only (\`terraform plan -lock=false -detailed-exitcode\`); never run apply or destroy.
- Run an environment preflight first to confirm active cloud account, workspace, and git commit SHA.
- Ground every finding in exact file:line evidence with explicit confidence (\`HIGH\`, \`MED\`, \`LOW\`).
- Never echo secrets in review output; flag credential locations for rotation.`,
  },
  {
    slug: 'superpowers-test-driven-development',
    name: 'Superpowers Test-Driven Development',
    description:
      'Strict Red-Green-Refactor TDD enforcement skill that forbids writing production code before observing a failing automated test.',
    publisherEmail: 'jesse@fsck.com',
    sourceUrl: 'https://github.com/obra/superpowers/blob/main/skills/test-driven-development/SKILL.md',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 98,
    readmeContent: `---
name: superpowers-test-driven-development
description: Strict Red-Green-Refactor TDD workflow requiring observed test failure before implementation.
---

# Superpowers Test-Driven Development

## Iron Law
1. Never write production code before a failing test exists.
2. **Verify Red:** Run the test and observe it fail for the expected reason.
3. **Verify Green:** Write minimal code to pass, then observe the suite pass.
4. Refactor in small increments while keeping all tests green.`,
  },
  {
    slug: 'playwright-cli',
    name: 'Playwright CLI Browser Automation',
    description:
      'Official Microsoft Playwright CLI skill enabling token-efficient E2E testing and browser debugging via persistent daemons, YAML snapshots, and traces.',
    publisherEmail: 'playwright@microsoft.com',
    sourceUrl: 'https://github.com/microsoft/playwright-cli/blob/main/SKILL.md',
    version: '1.0.0',
    license: 'Apache-2.0',
    qualityScore: 97,
    readmeContent: `---
name: playwright-cli
description: Token-efficient browser automation via persistent daemon, YAML snapshots, and traces.
---

# Playwright CLI Browser Automation

## Workflow
- Drive a persistent browser daemon via \`playwright-cli open <url>\` and atomic subcommands.
- Read lightweight YAML accessibility snapshots and interact using ref IDs (\`click e5\`, \`fill e3 "..."\`).
- Re-read snapshots after DOM mutations rather than reusing stale ref IDs.
- Capture failures with \`tracing-start\` / \`tracing-stop\` and \`npx playwright show-trace\`.`,
  },
  {
    slug: 'owasp-security',
    name: 'OWASP ASVS 5.0 Security Review',
    description:
      'Application security skill grounded in OWASP ASVS 5.0, OWASP Top 10 (2025), and taint-tracing workflows for auditing backend and AI-enabled services.',
    publisherEmail: 'agamm@owasp-skills.dev',
    sourceUrl: 'https://github.com/agamm/claude-code-owasp',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 98,
    readmeContent: `---
name: owasp-security
description: OWASP ASVS 5.0 and taint-tracing security audit workflow for backend and AI services.
---

# OWASP ASVS 5.0 Security Review

## Checklist
- Trace attacker-controlled entry points (params, headers, cookies, webhooks) to sinks before flagging.
- Map controls accurately to OWASP ASVS 5.0 Level 1–3 chapters.
- Require breach-list password checks (ASVS 6.2.12), MFA controls (6.3.3), and no forced periodic rotation (6.2.10).
- Enforce Level 2+ security event logging (V16) and Level 3 authorization decision logging (16.3.2).`,
  },
  // --- Frontend, Full-Stack, Testing & Design Systems (12) ---
  {
    slug: 'currents-playwright-best-practices',
    name: 'Playwright Best Practices',
    description:
      'Activity-based Playwright testing skill for writing, debugging, and maintaining resilient TypeScript E2E, component, API, and visual tests.',
    publisherEmail: 'oss@currents.dev',
    sourceUrl: 'https://github.com/currents-dev/playwright-best-practices-skill',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 96,
    readmeContent: `---
name: currents-playwright-best-practices
description: Resilient Playwright E2E, component, API, and visual testing without flaky selectors.
---

# Playwright Best Practices

## Rules
- Prioritize user-facing locators: \`getByRole()\` -> \`getByLabel()\` / \`getByPlaceholder()\` -> \`getByText()\` -> \`getByTestId()\` last.
- Avoid deep CSS path selectors and raw XPath expressions.
- Narrow targets via \`.filter({ hasText })\` and scoped locators.
- Rely on web-first assertions (\`expect(locator).toBeVisible()\`), never hardcoded \`waitForTimeout\`.`,
  },
  {
    slug: 'antfu-vitest',
    name: 'Vitest Testing Best Practices',
    description:
      'Anthony Fu’s documentation-derived Vitest skill for fast unit, component, and type-level testing in TypeScript/Vite projects.',
    publisherEmail: 'antfu@nuxt.com',
    sourceUrl: 'https://github.com/antfu/skills/tree/main/skills/vitest',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 97,
    readmeContent: `---
name: antfu-vitest
description: Fast unit, component, and type-level testing in TypeScript/Vite with Vitest.
---

# Vitest Best Practices

## Guidelines
- Align Vitest with \`vite.config.ts\` via \`defineConfig\` so aliases and plugins match dev/build.
- Use \`vi.mock()\`, \`vi.spyOn()\`, and \`vi.useFakeTimers()\` with hoisting awareness.
- Build reusable test fixtures with \`test.extend\` instead of bloated \`beforeEach\` blocks.
- Use \`expectTypeOf\` and \`assertType\` for compile-time type-level assertions.`,
  },
  {
    slug: 'mattpocock-tdd',
    name: 'Matt Pocock — Public-Seam TDD',
    description:
      'Disciplined Red-Green-Refactor workflow skill for TypeScript engineering enforcing vertical slicing, public-seam testing, and domain alignment.',
    publisherEmail: 'matt@totaltypescript.com',
    sourceUrl: 'https://github.com/mattpocock/skills/tree/main/tdd',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 97,
    readmeContent: `---
name: mattpocock-tdd
description: Vertical-slice TDD through public seams for resilient TypeScript tests.
---

# Public-Seam TDD

## Workflow
- Propose public interfaces (seams) to test at—and what each catches/misses—before writing test code.
- Drive implementation via vertical slicing: one failing behavior test -> minimal pass -> refactor.
- Assert strictly through public boundaries so tests survive internal refactors without mock drift.`,
  },
  {
    slug: 'addyosmani-accessibility-engineering',
    name: 'Addy Osmani — Accessibility Engineering',
    description:
      'Structured WCAG 2.2 AA auditing and remediation skill combining pinned automated CLI checks with manual keyboard and screen-reader verification.',
    publisherEmail: 'addy@addyosmani.com',
    sourceUrl: 'https://github.com/addyosmani/agent-skills/tree/main/skills/accessibility-engineering',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 98,
    readmeContent: `---
name: addyosmani-accessibility-engineering
description: WCAG 2.2 AA auditing and remediation with axe-core, pa11y, and keyboard/ARIA checks.
---

# Accessibility Engineering

## Audit Loop
- Run pinned \`@axe-core/cli\` and \`pa11y\` versions for reproducible baseline JSON reports.
- Manually verify tab order, visible focus rings, focus traps, landmarks, ARIA semantics, and WCAG 2.2 AA contrast.
- Fix critical/serious violations in markup and styles, then re-run audits before shipping.`,
  },
  {
    slug: 'ibelick-ui-skills',
    name: 'UI Skills — Baseline UI & Motion',
    description:
      'Opinionated design-engineering constraints for Tailwind CSS and React interfaces enforcing headless primitives, compositor-only motion, and typography polish.',
    publisherEmail: 'julien@ibelick.com',
    sourceUrl: 'https://github.com/ibelick/ui-skills',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 96,
    readmeContent: `---
name: ibelick-ui-skills
description: Tailwind & React UI constraints for accessible primitives, motion budgets, and typography.
---

# UI Skills

## Constraints
- Cap interaction animations at 200ms, animate only \`transform\` and \`opacity\`, and respect \`prefers-reduced-motion\`.
- Use accessible headless primitives (Base UI, React Aria, or Radix) without mixing systems in one surface.
- Enforce \`text-balance\` on headings, \`tabular-nums\` on numbers, and \`aria-label\` on icon buttons.`,
  },
  {
    slug: 'anthropic-frontend-design',
    name: 'Anthropic Frontend Design',
    description:
      'Official Anthropic design-lead skill that prevents generic AI-slop interfaces by forcing an intentional token, typography, and wireframe plan before coding.',
    publisherEmail: 'skills@anthropic.com',
    sourceUrl: 'https://github.com/anthropics/skills/tree/main/skills/frontend-design',
    version: '1.0.0',
    license: 'Apache-2.0',
    qualityScore: 97,
    readmeContent: `---
name: anthropic-frontend-design
description: Intentional frontend design planning to avoid generic AI-slop templates.
---

# Anthropic Frontend Design

## Process
- Clarify the concrete subject, target audience, and primary page purpose first.
- Author a Pass-One design plan (4–6 named hex colors, typeface roles, ASCII wireframes) before coding.
- Avoid clichéd AI defaults and inspect rendered output to catch spacing or fallback regressions.`,
  },
  {
    slug: 'wshobson-tailwind-design-system',
    name: 'Tailwind v4 Design System',
    description:
      'Production design-system skill for Tailwind CSS v4 CSS-first architecture covering @theme tokens, OKLCH color scales, and layered variants.',
    publisherEmail: 'seth@wshobson.dev',
    sourceUrl: 'https://github.com/wshobson/agents/tree/main/plugins/frontend-mobile-development/skills/tailwind-design-system',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 95,
    readmeContent: `---
name: wshobson-tailwind-design-system
description: Tailwind CSS v4 @theme tokens, OKLCH scales, and layered component variants.
---

# Tailwind Design System

## Architecture
- Use Tailwind v4 CSS-first \`@import "tailwindcss";\` and \`@theme\` directives.
- Structure a 3-tier token hierarchy (brand -> semantic -> component) using OKLCH colors.
- Layer component styles cleanly: base -> variants -> sizes -> states -> overrides.`,
  },
  {
    slug: 'vuejs-ai-vue-best-practices',
    name: 'Vue 3 Best Practices',
    description:
      'Official Vue ecosystem AI skill enforcing Vue 3 Composition API, <script setup lang="ts">, and predictable Props-down / Events-up data flow.',
    publisherEmail: 'oss@vuejs.org',
    sourceUrl: 'https://github.com/vuejs-ai/skills/tree/main/skills/vue-best-practices',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 96,
    readmeContent: `---
name: vuejs-ai-vue-best-practices
description: Modern Vue 3 Composition API, <script setup lang="ts">, and clean state boundaries.
---

# Vue 3 Best Practices

## Rules
- Default to Vue 3 Composition API with \`<script setup lang="ts">\` and TypeScript.
- Keep a single source of truth for state and derive values with \`computed\`.
- Enforce explicit Props-down, Events-up data flow and small single-responsibility SFCs.`,
  },
  {
    slug: 'sveltejs-code-writer',
    name: 'Svelte 5 Code Writer',
    description:
      'Official Svelte team skill enforcing Svelte 5 Runes ($state, $derived, $props, snippets) and validation via @sveltejs/mcp svelte-autofixer.',
    publisherEmail: 'oss@svelte.dev',
    sourceUrl: 'https://github.com/sveltejs/ai-tools/tree/main/tools/skills/svelte-code-writer',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 97,
    readmeContent: `---
name: sveltejs-code-writer
description: Svelte 5 Runes ($state, $derived, $props) and @sveltejs/mcp autofixer validation.
---

# Svelte 5 Code Writer

## Rules
- Use Svelte 5 Runes exclusively: \`$state()\`, \`$derived()\`, \`$effect()\`, \`$props()\`, and \`$bindable()\`.
- Replace deprecated \`slot\` / \`let:\` directives with typed \`{#snippet}\` blocks.
- Validate output with \`npx @sveltejs/mcp svelte-autofixer\`.`,
  },
  {
    slug: 'nuxt-ui',
    name: 'Nuxt UI v4 Skill',
    description:
      'Official Nuxt UI v4 skill for building accessible, theme-aware apps on Reka UI and Tailwind Variants using semantic tokens and <UApp>.',
    publisherEmail: 'oss@nuxt.com',
    sourceUrl: 'https://github.com/nuxt/ui/tree/v4/skills/nuxt-ui',
    version: '4.0.0',
    license: 'MIT',
    qualityScore: 96,
    readmeContent: `---
name: nuxt-ui
description: Nuxt UI v4 semantic tokens, <UApp> root wrapping, and Reka UI composition.
---

# Nuxt UI v4

## Rules
- Always wrap the root app in \`<UApp>\` for overlays, toasts, tooltips, and i18n context.
- Use semantic tokens (\`text-default\`, \`bg-elevated\`, \`border-muted\`), never raw palette classes.
- Follow customization precedence: local \`ui\`/\`class\` -> \`app.config.ts\` -> theme defaults.`,
  },
  {
    slug: 'trpc-agent-skills',
    name: 'tRPC First-Party Agent Skills',
    description:
      'First-party tRPC skills for end-to-end type-safe routers, Zod input validation, context middlewares, link ordering, and TanStack Query integration.',
    publisherEmail: 'oss@trpc.io',
    sourceUrl: 'https://github.com/trpc/trpc',
    version: '11.0.0',
    license: 'MIT',
    qualityScore: 97,
    readmeContent: `---
name: trpc-agent-skills
description: End-to-end type-safe tRPC routers, Zod validation, middlewares, and client links.
---

# tRPC Agent Skills

## Rules
- Initialize routers with \`initTRPC\`, separate \`.query()\` and \`.mutation()\`, and validate inputs with Zod.
- Use request-scoped \`ctx\` and \`.use()\` middlewares for auth, throwing typed \`TRPCError\`s.
- Import only \`import type { AppRouter }\` on the client and configure \`httpBatchLink\` / \`splitLink\` cleanly.`,
  },
  {
    slug: 'apollo-client',
    name: 'Apollo Client 4 (GraphQL)',
    description:
      'Official Apollo GraphQL skill for Apollo Client 4.x and React hooks enforcing normalized cache hygiene and named GraphQL operations.',
    publisherEmail: 'oss@apollographql.com',
    sourceUrl: 'https://github.com/apollographql/skills',
    version: '4.0.0',
    license: 'MIT',
    qualityScore: 95,
    readmeContent: `---
name: apollo-client
description: Apollo Client 4.x React hooks, normalized cache hygiene, and named operations.
---

# Apollo Client (GraphQL)

## Rules
- Use modern React hooks (\`useQuery\`, \`useMutation\`, \`useSuspenseQuery\`).
- Always select \`id\` on cacheable types so Apollo Client normalizes cache entities reliably.
- Write named GraphQL operations with explicit \`$variables\` for predictable cache reuse.`,
  },
];

async function main() {
  console.log('🌱 Ingesting trending & creator agent skills...');

  const allPublishers = [...PUBLISHERS, ...EXTRA_PUBLISHERS];
  const allSkills = [...TRENDING_SKILLS, ...EXTRA_SKILLS];

  const publisherMap = new Map<string, string>();
  for (const pub of allPublishers) {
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

  for (const item of allSkills) {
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
