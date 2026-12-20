export interface SeedPublisher {
  email: string;
  displayName: string;
  role: string;
}

export interface SeedSkill {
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

export const EXTRA_PUBLISHERS: SeedPublisher[] = [
  // Blockchain, Smart Contracts, Fintech & Security
  { email: 'devrel@solana.org', displayName: 'Solana Foundation', role: 'PUBLISHER' },
  { email: 'mobile@solanamobile.com', displayName: 'Solana Mobile', role: 'PUBLISHER' },
  { email: 'ai@helius.dev', displayName: 'Helius Labs', role: 'PUBLISHER' },
  { email: 'skills@cyfrin.io', displayName: 'Cyfrin', role: 'PUBLISHER' },
  { email: 'security@openzeppelin.com', displayName: 'OpenZeppelin', role: 'PUBLISHER' },
  { email: 'oss@cryptoskills.dev', displayName: 'naruto11eth (CryptoSkills)', role: 'PUBLISHER' },
  { email: 'audit@shahnilsharma.dev', displayName: 'Shahnilsharma', role: 'PUBLISHER' },
  { email: 'elias@shokunin.dev', displayName: 'Elias Oulkadi', role: 'PUBLISHER' },
  { email: 'ai@stripe.com', displayName: 'Stripe', role: 'PUBLISHER' },
  { email: 'davila7@claude-templates.dev', displayName: 'Daniel Avila (davila7)', role: 'PUBLISHER' },
  // Game Development
  { email: 'oss@coding-solo.dev', displayName: 'Coding-Solo', role: 'PUBLISHER' },
  { email: 'oss@coplay.dev', displayName: 'CoplayDev', role: 'PUBLISHER' },
  { email: 'oss@unrealmcp.dev', displayName: 'chongdashu', role: 'PUBLISHER' },
  { email: 'oss@cloudaix.dev', displayName: 'CloudAI-X', role: 'PUBLISHER' },
  { email: 'oss@gokayfem.dev', displayName: 'gokayfem', role: 'PUBLISHER' },
  { email: 'oss@chrisgliddon.dev', displayName: 'chrisgliddon', role: 'PUBLISHER' },
  { email: 'oss@akillness.dev', displayName: 'akillness', role: 'PUBLISHER' },
  { email: 'oss@thedivergentai.dev', displayName: 'thedivergentai', role: 'PUBLISHER' },
  { email: 'oss@gamedev-skills.dev', displayName: 'gamedev-skills', role: 'PUBLISHER' },
  // Video, Reels, Image, Audio & Diagram Generation
  { email: 'oss@kajisho5.dev', displayName: 'kajisho5', role: 'PUBLISHER' },
  { email: 'skills@bfl.ai', displayName: 'Black Forest Labs', role: 'PUBLISHER' },
  { email: 'skills@comfy.org', displayName: 'Comfy-Org', role: 'PUBLISHER' },
  { email: 'oss@lingyichen.dev', displayName: 'LingyiChen-AI', role: 'PUBLISHER' },
  { email: 'oss@videozero.dev', displayName: 'VideoZero', role: 'PUBLISHER' },
  { email: 'oss@spillwave.dev', displayName: 'SpillwaveSolutions', role: 'PUBLISHER' },
  { email: 'skills@elevenlabs.io', displayName: 'ElevenLabs', role: 'PUBLISHER' },
  { email: 'skills@smallest.ai', displayName: 'Smallest AI', role: 'PUBLISHER' },
  { email: 'oss@hugohe3.dev', displayName: 'hugohe3', role: 'PUBLISHER' },
  { email: 'oss@kdense.ai', displayName: 'K-Dense-AI', role: 'PUBLISHER' },
  { email: 'oss@yctimlin.dev', displayName: 'yctimlin', role: 'PUBLISHER' },
  { email: 'oss@veelenga.dev', displayName: 'veelenga', role: 'PUBLISHER' },
  { email: 'oss@cathrynlavery.dev', displayName: 'cathrynlavery', role: 'PUBLISHER' },
  // Learning, Teaching, Docs & UI/UX / Color / Motion
  { email: 'skills@janestreet.com', displayName: 'Jane Street (janestreet)', role: 'PUBLISHER' },
  { email: 'oss@malkreide.dev', displayName: 'malkreide', role: 'PUBLISHER' },
  { email: 'oss@ryankung.dev', displayName: 'Ryan Kung (RyanKung)', role: 'PUBLISHER' },
  { email: 'oss@ktaletsk.dev', displayName: 'ktaletsk', role: 'PUBLISHER' },
  { email: 'oss@github.com', displayName: 'GitHub (awesome-copilot)', role: 'PUBLISHER' },
  { email: 'oss@softaworks.dev', displayName: 'Softaworks', role: 'PUBLISHER' },
  { email: 'oss@mintlify.com', displayName: 'Mintlify', role: 'PUBLISHER' },
  { email: 'oss@ui.shadcn.com', displayName: 'shadcn (shadcn-ui)', role: 'PUBLISHER' },
  { email: 'oss@nextlevelbuilder.dev', displayName: 'nextlevelbuilder', role: 'PUBLISHER' },
  { email: 'oss@jakub.kr', displayName: 'Jakub Krehel (jakubkrehel)', role: 'PUBLISHER' },
  { email: 'paul@impeccable.style', displayName: 'Paul Bakaus (pbakaus)', role: 'PUBLISHER' },
  { email: 'oss@greensock.com', displayName: 'GreenSock (GSAP)', role: 'PUBLISHER' },
  { email: 'oss@patricio0312rev.dev', displayName: 'patricio0312rev', role: 'PUBLISHER' },
];

export const EXTRA_SKILLS: SeedSkill[] = [
  // =========================================================================
  // A. BLOCKCHAIN, SMART CONTRACTS, FINTECH & HIGH-SECURITY (15)
  // =========================================================================
  {
    slug: 'solana-dev-skill',
    name: 'Solana End-to-End Development Skill',
    description:
      'Official Solana Foundation agent skill for modern Solana programs and client dApps using @solana/kit, Anchor, and Pinocchio.',
    publisherEmail: 'devrel@solana.org',
    sourceUrl: 'https://github.com/solana-foundation/solana-dev-skill',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 97,
    readmeContent: `---
name: solana-dev-skill
description: Modern Solana programs and client dApps using @solana/kit, Anchor, and Pinocchio.
---

# Solana End-to-End Development

## Rules
- Use \`@solana/kit\` and transaction v1 formatting (SIMD-0385) instead of legacy \`@solana/web3.js\` v1.
- Integrate Wallet Standard connections for client signing and dApp authentication.
- Run fast local program tests using Surfpool, LiteSVM, or Mollusk.
- Enforce Anchor/Pinocchio account validation and signer checks on every instruction.`,
  },
  {
    slug: 'solana-mobile-mwa',
    name: 'Solana Mobile & MWA Stack Skill',
    description:
      'Official Solana Mobile agent skill for building Android, React Native, and Expo dApps with Mobile Wallet Adapter (MWA) flows.',
    publisherEmail: 'mobile@solanamobile.com',
    sourceUrl: 'https://github.com/solana-mobile/solana-mobile-skills',
    version: '1.0.0',
    license: 'Apache-2.0',
    qualityScore: 95,
    readmeContent: `---
name: solana-mobile-mwa
description: Mobile Wallet Adapter (MWA) and Solana Mobile Stack for Android, React Native, and Expo.
---

# Solana Mobile & MWA

## Rules
- Implement Mobile Wallet Adapter (MWA) session and authorization flows for native signing.
- Configure Android and Expo toolchains for Solana Mobile Stack (SMS) and dApp Store builds.
- Handle embedded wallet fallback cleanly alongside MWA session management.`,
  },
  {
    slug: 'helius-solana-infra',
    name: 'Helius Solana Infrastructure Skill',
    description:
      'Official Helius Labs agent skill for querying Solana assets via DAS, estimating dynamic priority fees, and streaming real-time webhooks.',
    publisherEmail: 'ai@helius.dev',
    sourceUrl: 'https://github.com/helius-labs/core-ai',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 96,
    readmeContent: `---
name: helius-solana-infra
description: Helius DAS API, dynamic priority fee estimation, and real-time Solana webhooks.
---

# Helius Solana Infrastructure

## Rules
- Query \`getPriorityFeeEstimate\` dynamically across fee tiers; never hardcode static priority fees.
- Use the Digital Asset Standard (DAS) API (\`getAsset\`, \`searchAssets\`, \`getAssetProof\`) for NFTs and cNFTs.
- Prefer Enhanced Transaction Webhooks or Laserstream WebSockets over polling RPCs.`,
  },
  {
    slug: 'cyfrin-solskill-solidity',
    name: 'Cyfrin Solskill Solidity & Foundry',
    description:
      'Production-grade Solidity and Foundry engineering skill by Cyfrin to eliminate AI-hallucinated smart contract anti-patterns.',
    publisherEmail: 'skills@cyfrin.io',
    sourceUrl: 'https://github.com/Cyfrin/solskill',
    version: '1.0.0',
    license: 'AGPL-3.0',
    qualityScore: 98,
    readmeContent: `---
name: cyfrin-solskill-solidity
description: Production Solidity and Foundry engineering with invariant fuzzing and CEI security.
---

# Cyfrin Solskill

## Rules
- Follow standard Foundry layout (\`src/\`, \`test/\`, \`script/\`) with \`vm.prank\`, \`vm.deal\`, and \`vm.warp\`.
- Require unit, stateful, and invariant fuzz tests—never rely on compilation alone.
- Enforce Checks-Effects-Interactions (CEI), strict access control, and safe oracle math.`,
  },
  {
    slug: 'openzeppelin-upgrade-contracts',
    name: 'OpenZeppelin Upgradeable Contracts',
    description:
      'Authoritative OpenZeppelin skill for safely authoring, initializing, and upgrading proxy-based Solidity smart contracts.',
    publisherEmail: 'security@openzeppelin.com',
    sourceUrl: 'https://github.com/OpenZeppelin/openzeppelin-skills',
    version: '1.0.0',
    license: 'AGPL-3.0',
    qualityScore: 98,
    readmeContent: `---
name: openzeppelin-upgrade-contracts
description: EIP-1967, ERC-7201 namespaced storage, and UUPS/Transparent proxy upgrade safety.
---

# OpenZeppelin Upgradeable Contracts

## Rules
- Enforce EIP-1967 proxy slots and ERC-7201 namespaced storage layouts to prevent storage collisions.
- Disable initializers on implementation contracts and validate storage compatibility before upgrades.
- Import audited OpenZeppelin Contracts v5 primitives rather than custom proxy or access code.`,
  },
  {
    slug: 'cryptoskills-foundry',
    name: 'CryptoSkills Foundry Workflow',
    description:
      'Open-source Web3 agent skill providing up-to-date Foundry (forge, cast, anvil) syntax, cheatcodes, and Solidity testing patterns.',
    publisherEmail: 'oss@cryptoskills.dev',
    sourceUrl: 'https://github.com/naruto11eth/cryptoskills',
    version: '1.0.0',
    license: 'Apache-2.0',
    qualityScore: 94,
    readmeContent: `---
name: cryptoskills-foundry
description: Modern Foundry forge/cast/anvil testing, cheatcodes, and broadcast deployment scripts.
---

# CryptoSkills Foundry

## Rules
- Write Solidity-native unit, fork, and fuzz tests executed with \`forge test\`.
- Assert explicitly with \`vm.expectRevert\` and \`vm.expectEmit\`.
- Structure deterministic deployments using \`vm.startBroadcast()\` and \`vm.stopBroadcast()\`.`,
  },
  {
    slug: 'cryptoskills-hardhat',
    name: 'CryptoSkills Hardhat Engineering',
    description:
      'Agent skill for TypeScript-based Ethereum smart contract compilation, testing, and deployment workflows using modern Hardhat.',
    publisherEmail: 'oss@cryptoskills.dev',
    sourceUrl: 'https://github.com/naruto11eth/cryptoskills',
    version: '1.0.0',
    license: 'Apache-2.0',
    qualityScore: 93,
    readmeContent: `---
name: cryptoskills-hardhat
description: Modern Hardhat TypeScript testing, network forking, and contract verification workflows.
---

# CryptoSkills Hardhat

## Rules
- Use TypeScript test suites with ethers/viem rather than legacy Truffle patterns.
- Configure deterministic deployment modules and fork validation before mainnet release.
- Enforce gas reporting and contract size checks in the build pipeline.`,
  },
  {
    slug: 'wshobson-solidity-security',
    name: 'Solidity Smart Contract Security',
    description:
      'Focused EVM security skill teaching agents to prevent reentrancy, access control bugs, and unsafe external calls in Solidity.',
    publisherEmail: 'seth@wshobson.dev',
    sourceUrl: 'https://github.com/wshobson/agents',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 97,
    readmeContent: `---
name: wshobson-solidity-security
description: EVM reentrancy prevention, CEI enforcement, and access-control hardening.
---

# Solidity Smart Contract Security

## Rules
- Enforce Checks-Effects-Interactions (CEI): validate, update state, then make external calls.
- Pair CEI with OpenZeppelin \`ReentrancyGuard\` (\`nonReentrant\`) on multi-contract flows.
- Validate low-level call return values and use custom errors with strict role modifiers.`,
  },
  {
    slug: 'smart-contracts-auditor',
    name: 'Smart Contracts Auditor Skill',
    description:
      'Adversarial smart contract auditing skill for EVM/Solidity, Solana, and Cosmos codebases with Impact x Likelihood scoring.',
    publisherEmail: 'audit@shahnilsharma.dev',
    sourceUrl: 'https://github.com/Shahnilsharma/smart-contracts-auditor-skill',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 96,
    readmeContent: `---
name: smart-contracts-auditor
description: Adversarial smart contract audit across EVM, Solana, and Cosmos with PoC verification.
---

# Smart Contracts Auditor

## Protocol
- Map entry points, shared mutable state, and cross-contract call paths before auditing.
- Score findings by Impact x Likelihood against OWASP Smart Contract Top 10 and MEV/oracle pitfalls.
- Require internal validation and PoC pathways before reporting vulnerabilities.`,
  },
  {
    slug: 'trailofbits-differential-review',
    name: 'Trail of Bits Differential Review',
    description:
      'Risk-first, evidence-based security review skill for auditing pull requests, commits, and diffs for regressions and blast radius.',
    publisherEmail: 'security@trailofbits.com',
    sourceUrl: 'https://github.com/trailofbits/skills',
    version: '1.0.0',
    license: 'CC-BY-SA-4.0',
    qualityScore: 98,
    readmeContent: `---
name: trailofbits-differential-review
description: Risk-first differential PR security review with blast-radius and git-history analysis.
---

# Differential Security Review

## Checklist
- Inspect git history and blame to spot re-introduced historical vulnerabilities.
- Compute blast radius and transitive callers across modified functions.
- Flag untested security-critical logic deltas with evidence-backed Markdown findings.`,
  },
  {
    slug: 'trailofbits-constant-time',
    name: 'Trail of Bits Constant-Time Analysis',
    description:
      'Cryptographic security skill that statically compiles and inspects assembly/bytecode to detect timing side-channel vulnerabilities.',
    publisherEmail: 'security@trailofbits.com',
    sourceUrl: 'https://github.com/trailofbits/skills',
    version: '1.0.0',
    license: 'CC-BY-SA-4.0',
    qualityScore: 97,
    readmeContent: `---
name: trailofbits-constant-time
description: Static assembly/bytecode inspection for cryptographic timing side-channels.
---

# Constant-Time Analysis

## Rules
- Inspect emitted assembly/bytecode statically for C, C++, Go, and Rust crypto implementations.
- Flag secret-dependent branches, variable-time divisions, and secret-indexed table lookups.
- Verify compiler optimizations do not re-introduce variable-time instructions on secret paths.`,
  },
  {
    slug: 'shokunin-auth-architect',
    name: 'Shokunin Auth & WebAuthn Architect',
    description:
      'Production authentication and authorization skill covering WebAuthn/Passkeys, OAuth 2.0/OIDC, MFA, and RBAC/ABAC aligned with OWASP and NIST SP 800-63B.',
    publisherEmail: 'elias@shokunin.dev',
    sourceUrl: 'https://github.com/EliasOulkadi/shokunin',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 96,
    readmeContent: `---
name: shokunin-auth-architect
description: WebAuthn/Passkeys, OAuth 2.0/OIDC PKCE, and RBAC/ABAC architecture and auditing.
---

# Shokunin Auth Architect

## Rules
- Implement phishing-resistant WebAuthn/Passkeys aligned with NIST SP 800-63B.
- Enforce OAuth 2.0 PKCE, state validation, and exact redirect URI verification.
- Use HTTP-only/Secure cookies, refresh token rotation, and strict RBAC/ABAC checks.`,
  },
  {
    slug: 'stripe-best-practices',
    name: 'Stripe Payments & Webhooks',
    description:
      'Official Stripe agent skill enforcing production-grade Checkout Sessions, PaymentIntents, idempotency keys, and atomic webhook handlers.',
    publisherEmail: 'ai@stripe.com',
    sourceUrl: 'https://github.com/stripe/ai',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 99,
    readmeContent: `---
name: stripe-best-practices
description: Stripe Checkout Sessions, PaymentIntents, idempotency keys, and raw-body webhook verification.
---

# Stripe Best Practices

## Rules
- Prefer Checkout Sessions for standard flows and PaymentIntents for custom embedded flows; avoid legacy Charges API.
- Verify webhooks using \`stripe.webhooks.constructEvent()\` on raw unparsed request body bytes.
- Deduplicate events atomically via a UNIQUE constraint on \`event.id\` and pass UUIDv4 idempotency keys on mutations.`,
  },
  {
    slug: 'plaid-fintech-integration',
    name: 'Plaid Fintech Banking Integration',
    description:
      'Expert agent skill for Plaid API integration covering Link token exchanges, incremental /transactions/sync, ACH Auth, and error recovery.',
    publisherEmail: 'davila7@claude-templates.dev',
    sourceUrl: 'https://github.com/davila7/claude-code-templates',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 94,
    readmeContent: `---
name: plaid-fintech-integration
description: Plaid Link token exchange, cursor-based /transactions/sync, and webhook verification.
---

# Plaid Fintech Integration

## Rules
- Exchange short-lived \`link_token\` / \`public_token\` server-side; never store raw \`access_token\` in plaintext.
- Use \`/transactions/sync\` cursor-based updates instead of legacy \`/transactions/get\` polling.
- Handle \`ITEM_LOGIN_REQUIRED\` via Plaid Link update mode and verify webhook signatures.`,
  },
  {
    slug: 'pci-dss-compliance',
    name: 'PCI DSS v4.0 Payment Compliance',
    description:
      'Security compliance skill guiding agents to build payment systems aligned with PCI DSS 12 Core Requirements and cardholder data minimization.',
    publisherEmail: 'seth@wshobson.dev',
    sourceUrl: 'https://github.com/wshobson/agents',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 97,
    readmeContent: `---
name: pci-dss-compliance
description: PCI DSS v4.0 cardholder data minimization, tokenization, and log scrubbing.
---

# PCI DSS v4.0 Compliance

## Rules
- Never store Sensitive Authentication Data (CVV/CVC2, PINs, track data) after authorization.
- Minimize PCI scope with payment gateway tokenization and mask displayed PANs (first 6 / last 4).
- Enforce TLS 1.2/1.3, CDE segmentation, and programmatic scrubbing of PANs/secrets from logs.`,
  },

  // =========================================================================
  // B. GAME DEVELOPMENT (15)
  // =========================================================================
  {
    slug: 'godot-mcp',
    name: 'Godot MCP Server',
    description:
      'Model Context Protocol server enabling AI coding agents to launch Godot projects, inspect scene trees, and capture runtime debug output.',
    publisherEmail: 'oss@coding-solo.dev',
    sourceUrl: 'https://github.com/Coding-Solo/godot-mcp',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 95,
    readmeContent: `---
name: godot-mcp
description: MCP server for launching Godot projects, manipulating scene trees, and reading debug logs.
---

# Godot MCP Server

## Capabilities
- Combine CLI commands with a GDScript bridge for programmatic scene and node manipulation.
- Capture runtime stdout and debug logs for closed-loop error self-correction.
- Launch the Godot editor or run active scenes directly from agent tools.`,
  },
  {
    slug: 'unity-mcp',
    name: 'Unity MCP Integration',
    description:
      'Bridges AI coding assistants directly to the Unity Editor via FastMCP WebSockets and a C# main-thread plugin.',
    publisherEmail: 'oss@coplay.dev',
    sourceUrl: 'https://github.com/CoplayDev/unity-mcp',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 96,
    readmeContent: `---
name: unity-mcp
description: FastMCP WebSocket bridge and C# Roslyn-validated Unity Editor integration.
---

# Unity MCP Integration

## Capabilities
- Route MCP tool calls into \`MCPForUnity\` on the Unity main thread.
- Validate C# script edits with Roslyn compilation checks before saving.
- Manage Scene hierarchies, GameObjects, assets, and automated tests from agent tools.`,
  },
  {
    slug: 'unreal-mcp',
    name: 'Unreal Engine MCP Plugin',
    description:
      'C++ Unreal Engine plugin exposing Blueprint manipulation, UMG UI controls, and editor session management to AI agents via MCP.',
    publisherEmail: 'oss@unrealmcp.dev',
    sourceUrl: 'https://github.com/chongdashu/unreal-mcp',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 95,
    readmeContent: `---
name: unreal-mcp
description: C++ Unreal Engine 5.5-5.7 plugin for Blueprint, UMG, and Editor MCP control.
---

# Unreal Engine MCP Plugin

## Capabilities
- Embed \`UnrealMCP\` C++ plugin in \`Plugins/\` for live Unreal Editor automation.
- Read, create, and wire Blueprint nodes and level blueprints programmatically.
- Manipulate UMG widgets and manage UE 5.5–5.7 asset workflows via MCP.`,
  },
  {
    slug: 'threejs-react-three-fiber',
    name: 'Three.js & React Three Fiber',
    description:
      'Agent skill for building declarative 3D scenes with Three.js r186, React Three Fiber v9, and Drei v10 without deprecated APIs.',
    publisherEmail: 'oss@cloudaix.dev',
    sourceUrl: 'https://github.com/CloudAI-X/threejs-skills/tree/main/skills/threejs-react-three-fiber',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 96,
    readmeContent: `---
name: threejs-react-three-fiber
description: Declarative 3D scenes with Three.js r186, React Three Fiber v9, and Drei v10.
---

# Three.js & React Three Fiber

## Rules
- Use \`useFrame((state, delta) => ...)\` instead of \`requestAnimationFrame\`.
- Read \`state.clock.elapsedTime\` rather than \`getElapsedTime()\` inside \`useFrame\`.
- Import addons from \`three/addons/...\` instead of legacy \`three/examples/jsm/...\`.`,
  },
  {
    slug: 'threejs-shaders-tsl',
    name: 'Three.js Shaders & TSL Nodes',
    description:
      'Guides AI agents on authoring GLSL ShaderMaterial pipelines and Three.js Shading Language (TSL) node materials for WebGPU.',
    publisherEmail: 'oss@cloudaix.dev',
    sourceUrl: 'https://github.com/CloudAI-X/threejs-skills/tree/main/skills/threejs-shaders',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 95,
    readmeContent: `---
name: threejs-shaders-tsl
description: WebGPU TSL node materials and GLSL ShaderMaterial patterns for Three.js.
---

# Three.js Shaders & TSL

## Rules
- Import node materials (\`MeshStandardNodeMaterial\`, \`MeshBasicNodeMaterial\`) from \`"three/webgpu"\`.
- Use \`positionLocal\` for vertex displacement so skinning, morphs, and instancing work.
- Set \`map.colorSpace = THREE.SRGBColorSpace\` instead of deprecated \`sRGBEncoding\`.`,
  },
  {
    slug: 'threejs-fundamentals',
    name: 'Three.js Core Fundamentals',
    description:
      'Enforces modern Three.js r186 scene setup, renderer configuration, timing, and GPU memory disposal patterns.',
    publisherEmail: 'oss@cloudaix.dev',
    sourceUrl: 'https://github.com/CloudAI-X/threejs-skills/tree/main/skills/threejs-fundamentals',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 95,
    readmeContent: `---
name: threejs-fundamentals
description: Modern Three.js r186 renderer setup, Timer timing, and GPU resource disposal.
---

# Three.js Fundamentals

## Rules
- Use \`THREE.Timer\` instead of deprecated \`THREE.Clock\`, and \`THREE.PCFShadowMap\` over \`PCFSoftShadowMap\`.
- Explicitly call \`geometry.dispose()\` and \`material.dispose()\` on cleanup.
- Handle \`WebGLRenderer\` / \`WebGPURenderer\` initialization and resize lifecycles cleanly.`,
  },
  {
    slug: 'shader-art-coding',
    name: 'Shader Art Coding (GLSL / WebGL2)',
    description:
      'Structured workflow for writing, debugging, and optimizing procedural GLSL ES 3.00 fragment shaders, SDF raymarching, and multipass effects.',
    publisherEmail: 'oss@gokayfem.dev',
    sourceUrl: 'https://github.com/gokayfem/shader-skills/tree/main/skills/shader-art-coding',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 95,
    readmeContent: `---
name: shader-art-coding
description: Procedural GLSL ES 3.00 fragment shaders, SDF raymarching, and multipass buffers.
---

# Shader Art Coding

## Rules
- Author clean GLSL ES 3.00 fragment shaders for WebGL2 and Shadertoy \`mainImage\` pipelines.
- Build SDFs, FBM noise, and PCG hashes in inspectable stages with channel debug views.
- Use multipass ping-pong framebuffers cleanly for stateful GPU simulations.`,
  },
  {
    slug: 'bevy-core-concepts',
    name: 'Bevy Core Concepts (Rust)',
    description:
      'Teaches AI agents Bevy 0.20 app/plugin architecture, schedule selection (Update vs FixedUpdate), and exclusive world system boundaries.',
    publisherEmail: 'oss@chrisgliddon.dev',
    sourceUrl: 'https://github.com/chrisgliddon/bevy-skills/tree/main/skills/bevy-core-concepts',
    version: '0.20.0',
    license: 'MIT',
    qualityScore: 96,
    readmeContent: `---
name: bevy-core-concepts
description: Bevy 0.20 Plugin architecture, FixedUpdate vs Update schedules, and system ordering.
---

# Bevy Core Concepts

## Rules
- Organize gameplay systems into modular \`Plugin\` implementations on \`App\`.
- Run deterministic physics and netcode in \`FixedUpdate\`; keep render-rate logic in \`Update\`.
- Order dependent systems with \`.chain()\` and limit exclusive \`&mut World\` systems.`,
  },
  {
    slug: 'bevy-ecs-components',
    name: 'Bevy ECS Components & Hooks',
    description:
      'Covers modern Bevy 0.20 ECS patterns including #[require(...)] component dependencies, SparseSet storage, and lifecycle hooks.',
    publisherEmail: 'oss@chrisgliddon.dev',
    sourceUrl: 'https://github.com/chrisgliddon/bevy-skills/tree/main/skills/bevy-ecs-components',
    version: '0.20.0',
    license: 'MIT',
    qualityScore: 96,
    readmeContent: `---
name: bevy-ecs-components
description: Bevy 0.20 #[require(...)], SparseSet storage, and component lifecycle hooks.
---

# Bevy ECS Components

## Rules
- Use \`#[require(...)]\` attributes instead of legacy bundles for component dependencies.
- Use \`#[component(storage = "SparseSet")]\` for high-churn per-frame tags.
- React to mutations with \`on_add\`, \`on_insert\`, \`on_discard\`, and \`on_remove\` hooks.`,
  },
  {
    slug: 'rapier-physics-engine',
    name: 'Rapier 2D/3D Physics Engine',
    description:
      'Agent skill for integrating dimforge/rapier deterministic Rust and WASM physics pipelines across Bevy, Godot, and WebGL games.',
    publisherEmail: 'oss@akillness.dev',
    sourceUrl: 'https://github.com/akillness/jeo-skills/tree/main/.agent-skills/rapier',
    version: '1.0.0',
    license: 'Apache-2.0',
    qualityScore: 94,
    readmeContent: `---
name: rapier-physics-engine
description: Deterministic Rust and WASM 2D/3D rigid-body, collider, and joint physics via Rapier.
---

# Rapier Physics Engine

## Rules
- Configure fixed-timestep rigid-body, collider, and joint pipelines in \`rapier2d\` / \`rapier3d\`.
- Enable deterministic simulation and SIMD/parallelism for reproducible cross-platform physics.
- Integrate Rust crates or WASM bindings cleanly into Bevy, Godot, or browser game loops.`,
  },
  {
    slug: 'godot-procedural-generation',
    name: 'Godot Procedural Generation',
    description:
      'Enforces thread-safe, seeded, and frame-budget-safe procedural generation patterns in Godot 4 using WorkerThreadPool and FastNoiseLite.',
    publisherEmail: 'oss@thedivergentai.dev',
    sourceUrl: 'https://github.com/thedivergentai/Game-Dev-Agentic-Skills/tree/main/skills/godot-procedural-generation',
    version: '1.0.0',
    license: 'LGPL-3.0',
    qualityScore: 95,
    readmeContent: `---
name: godot-procedural-generation
description: Thread-safe WorkerThreadPool terrain/chunk generation and FastNoiseLite in Godot 4.
---

# Godot Procedural Generation

## Rules
- Offload chunk and terrain generation to \`WorkerThreadPool\`; never block the Main Thread.
- Pre-bake \`FastNoiseLite\` maps into an \`Image\` or \`Array\` instead of sampling per-frame.
- Use seeded \`RandomNumberGenerator.new()\` and never touch \`SceneTree\` from worker threads.`,
  },
  {
    slug: 'godot-gdscript-4',
    name: 'Godot 4 GDScript 2.0',
    description:
      'Enforces modern GDScript 2.0 static typing, annotations, async signals, and Godot 3-to-4 migration practices.',
    publisherEmail: 'oss@gamedev-skills.dev',
    sourceUrl: 'https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/main/skills/godot/godot-gdscript',
    version: '4.0.0',
    license: 'Apache-2.0',
    qualityScore: 95,
    readmeContent: `---
name: godot-gdscript-4
description: Godot 4 GDScript 2.0 static typing, @export/@onready annotations, and await signals.
---

# Godot 4 GDScript 2.0

## Rules
- Enforce strict static typing on variables, parameters, and return types.
- Use \`@export\` and \`@onready\` annotations and \`await\` instead of legacy \`yield\`.
- Decouple node hierarchies with signals flowing up and method calls flowing down.`,
  },
  {
    slug: 'phaser-core',
    name: 'Phaser Core Web Engine',
    description:
      'Guides AI agents in structuring Phaser 3.90+ and Phaser 4.x browser games with clean Phaser.Scene lifecycles and asset pipelines.',
    publisherEmail: 'oss@gamedev-skills.dev',
    sourceUrl: 'https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/main/skills/web-engines/phaser-core',
    version: '3.90.0',
    license: 'Apache-2.0',
    qualityScore: 94,
    readmeContent: `---
name: phaser-core
description: Phaser 3.90+/4.x Scene lifecycles, scale manager, and texture atlas loading.
---

# Phaser Core Web Engine

## Rules
- Configure \`Phaser.Game\` with explicit scale manager, physics, and renderer settings.
- Separate Boot, Preload, Main, and UI into dedicated \`Phaser.Scene\` lifecycles.
- Preload texture atlases and audio in \`preload()\` before scene instantiation.`,
  },
  {
    slug: 'pygame-core',
    name: 'PyGame-CE Core Loop',
    description:
      'Playbook for building 2D Python games with pygame-ce (2.5.8+) using delta-time loops, sprite groups, and headless testing.',
    publisherEmail: 'oss@gamedev-skills.dev',
    sourceUrl: 'https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/main/skills/other-engines/pygame-core',
    version: '2.5.8',
    license: 'Apache-2.0',
    qualityScore: 94,
    readmeContent: `---
name: pygame-core
description: 2D Python games with pygame-ce delta-time loops, sprite groups, and headless CI tests.
---

# PyGame-CE Core Loop

## Rules
- Structure games around an event-update-draw loop with delta-time (\`dt\`) movement scaling.
- Manage entities via \`pygame.sprite.Group\` and \`Rect\`/\`FRect\`, pre-converting surfaces with \`convert_alpha()\`.
- Support \`SDL_VIDEODRIVER=dummy\` for automated headless loop testing.`,
  },
  {
    slug: 'gamedev-physics-tuning',
    name: 'Cross-Engine Physics Tuning',
    description:
      'Engine-neutral discipline skill for diagnosing and fixing physics jitter, tunneling, unstable stacking, and frame-rate-dependent motion.',
    publisherEmail: 'oss@gamedev-skills.dev',
    sourceUrl: 'https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/main/skills/disciplines/physics-tuning',
    version: '1.0.0',
    license: 'Apache-2.0',
    qualityScore: 95,
    readmeContent: `---
name: gamedev-physics-tuning
description: Fixed-timestep simulation, CCD anti-tunneling, damping, and collision matrix tuning.
---

# Cross-Engine Physics Tuning

## Rules
- Decouple physics from render FPS with fixed timesteps and visual transform interpolation.
- Enable Continuous Collision Detection (CCD) on fast projectiles to prevent tunneling.
- Tune damping, solver iterations, and explicit collision layer/mask matrices.`,
  },

  // =========================================================================
  // C. VIDEO, REELS, IMAGE, AUDIO & DIAGRAM GENERATION (15)
  // =========================================================================
  {
    slug: 'ffmpeg-video-editor',
    name: 'FFmpeg Local Video & Reels Editor',
    description:
      'Typed Python stdlib wrappers and an MCP server around FFmpeg for cutting, joining, reframing reels, burning captions, and normalizing audio loudness.',
    publisherEmail: 'oss@kajisho5.dev',
    sourceUrl: 'https://github.com/kajisho5/ffmpeg-skill',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 96,
    readmeContent: `---
name: ffmpeg-video-editor
description: FFmpeg MCP server and wrappers for reels reframing, captioning, and -14 LUFS loudness.
---

# FFmpeg Video & Reels Editor

## Rules
- Always run \`probe.py\` first to inspect exact duration, framerate, codecs, and VFR status.
- Use lossless keyframe stream-copying when filters/re-encoding are unnecessary.
- Support \`--dry-run\` and normalize short-form/reel audio to \`-14 LUFS\` integrated loudness.`,
  },
  {
    slug: 'flux-image-generation',
    name: 'FLUX Prompting & BFL API Skill',
    description:
      'Official Black Forest Labs agent skill for structured FLUX.1/FLUX.2 prompting, model selection, and asynchronous image generation via the BFL API.',
    publisherEmail: 'skills@bfl.ai',
    sourceUrl: 'https://github.com/black-forest-labs/skills',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 97,
    readmeContent: `---
name: flux-image-generation
description: Structured FLUX.1/FLUX.2 narrative prompting, typography routing, and BFL API polling.
---

# FLUX Prompting & BFL API

## Rules
- Express composition in positive prose: \`[Subject] + [Action] + [Style] + [Context] + [Lighting] + [Camera]\`; avoid negative prompts.
- Wrap exact rendered text in quotes and route typography-heavy prompts to \`flux-2-flex\` with \`#RRGGBB\` hex colors.
- Poll \`/v1/get_result\` with backoff and download immediately before the 10-minute URL expiry.`,
  },
  {
    slug: 'comfy-cloud-media-skills',
    name: 'Comfy Cloud & Local Media Skills',
    description:
      'Official Comfy-Org agent skills for generating images, video, audio, and 3D assets via Comfy Cloud MCP or local ComfyUI.',
    publisherEmail: 'skills@comfy.org',
    sourceUrl: 'https://github.com/Comfy-Org/comfy-skills',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 96,
    readmeContent: `---
name: comfy-cloud-media-skills
description: Image, video, audio, and 3D asset generation via Comfy Cloud MCP or local ComfyUI.
---

# Comfy Cloud & Local Media

## Rules
- Route \`comfy-cloud\` via hosted MCP without local keys, and check \`server_info\` first for \`comfy-local\`.
- Query available models, node schemas, and templates dynamically at runtime—never hardcode from memory.
- Keep skills Markdown-only with clean frontmatter and validate plugin manifests.`,
  },
  {
    slug: 'comfyui-workflow-builder',
    name: 'ComfyUI Workflow JSON Builder',
    description:
      'Translates natural language prompts into valid, drag-and-drop Litegraph UI ComfyUI workflow JSONs across SD1.5, SDXL, FLUX, Wan2.2, and HunyuanVideo.',
    publisherEmail: 'oss@lingyichen.dev',
    sourceUrl: 'https://github.com/LingyiChen-AI/comfyui-workflow-skill',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 94,
    readmeContent: `---
name: comfyui-workflow-builder
description: Generates drag-and-drop Litegraph ComfyUI workflow JSONs for FLUX, SDXL, and Wan2.2 video.
---

# ComfyUI Workflow JSON Builder

## Rules
- Output Litegraph UI canvas JSON (\`nodes\`, \`links\`, \`version: 0.4\`) for direct drag-and-drop import.
- Include \`"randomize"\` after the seed integer in \`widgets_values\` for KSampler/RandomNoise nodes.
- Guarantee acyclic DAG integrity ending in an active output node (\`SaveImage\`, \`SaveVideo\`).`,
  },
  {
    slug: 'threejs-3d-graphics',
    name: 'Three.js & WebGPU/TSL 3D Graphics',
    description:
      'Modular agent skill bundle teaching modern Three.js r186, WebGPURenderer, Three.js Shading Language (TSL), and PBR materials.',
    publisherEmail: 'oss@cloudaix.dev',
    sourceUrl: 'https://github.com/CloudAI-X/threejs-skills',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 95,
    readmeContent: `---
name: threejs-3d-graphics
description: Three.js r186 WebGPURenderer, TSL node shaders, PBR materials, and RenderPipeline.
---

# Three.js & WebGPU/TSL 3D Graphics

## Rules
- Prefer \`WebGPURenderer\` with node-based TSL shaders over legacy WebGL 1 raw GLSL strings.
- Use \`Timer\` and \`HDRLoader\` instead of deprecated \`Clock\` and legacy loader aliases.
- Use modern \`RenderPipeline\` post-processing and dispose geometries/materials on unmount.`,
  },
  {
    slug: 'motion-canvas-video',
    name: 'Motion Canvas Programmatic Video',
    description:
      'Agent skill reference for authoring procedural 2D animations and synced video scenes in Motion Canvas using generators and reactive signals.',
    publisherEmail: 'oss@videozero.dev',
    sourceUrl: 'https://github.com/VideoZero/skills',
    version: '1.0.0',
    license: 'Apache-2.0',
    qualityScore: 94,
    readmeContent: `---
name: motion-canvas-video
description: Procedural 2D animations and synced video scenes in Motion Canvas with generators and signals.
---

# Motion Canvas Video

## Rules
- Author scene timelines with \`function*\` generators using \`yield\` and \`yield*\` for sub-animations.
- Use reactive signal properties (\`node.x(100, 1)\`) and \`@signal()\` decorators.
- Manage refs with \`createRef()\`, \`makeRef()\`, and add incoming content before \`slideTransition()\`.`,
  },
  {
    slug: 'whisper-media-transcribe',
    name: 'Whisper Context-Grounded Transcription',
    description:
      'Claude Code skill that transcribes audio and video files with OpenAI Whisper while grounding proper nouns and jargon against local markdown files.',
    publisherEmail: 'oss@spillwave.dev',
    sourceUrl: 'https://github.com/SpillwaveSolutions/whisper-transcribe',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 94,
    readmeContent: `---
name: whisper-media-transcribe
description: Context-grounded audio/video transcription with OpenAI Whisper and local markdown glossaries.
---

# Whisper Media Transcribe

## Rules
- Scan local \`*.md\` files first to extract domain jargon, project names, and proper nouns.
- Run \`openai-whisper\` across \`.mp3\`, \`.wav\`, \`.m4a\`, \`.mp4\`, and \`.webm\` with explicit model/language flags.
- Persist both the raw transcript and context-grounded post-processed markdown.`,
  },
  {
    slug: 'elevenlabs-audio-skills',
    name: 'ElevenLabs TTS & Scribe Audio',
    description:
      'Official ElevenLabs agent skills for integrating text-to-speech, Scribe speech-to-text, sound effects, music generation, and voice agents.',
    publisherEmail: 'skills@elevenlabs.io',
    sourceUrl: 'https://github.com/elevenlabs/skills',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 97,
    readmeContent: `---
name: elevenlabs-audio-skills
description: ElevenLabs TTS streaming, Scribe STT diarization, sound effects, and voice agents.
---

# ElevenLabs Audio Skills

## Rules
- Import \`@elevenlabs/elevenlabs-js\` for JS/TS projects—avoid the deprecated \`elevenlabs\` v1.x package.
- Pick models by latency/quality tradeoff (\`eleven_flash_v2_5\` for ultra-low-latency streaming).
- Enable Scribe speaker diarization, keyterm prompting, and word-level timestamps.`,
  },
  {
    slug: 'smallest-tts-voice-streaming',
    name: 'Smallest AI Waves TTS Streaming',
    description:
      'Official Smallest AI agent skill for low-latency multilingual text-to-speech, voice cloning, and real-time audio streaming via Waves v1.',
    publisherEmail: 'skills@smallest.ai',
    sourceUrl: 'https://github.com/smallest-inc/skills',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 94,
    readmeContent: `---
name: smallest-tts-voice-streaming
description: Sub-100ms multilingual TTS, voice cloning, and WebSocket/SSE audio streaming via Waves v1.
---

# Smallest AI Waves TTS

## Rules
- Target the unified \`/waves/v1/tts\` endpoint rather than legacy per-model paths.
- Use \`lightning_v3.1\` for multilingual/cloning or \`lightning_v3.1_pro\` for English+Hindi code-switching.
- Stream over HTTP, SSE, or WebSockets for ~100ms time-to-first-audio-chunk.`,
  },
  {
    slug: 'anthropic-canvas-design',
    name: 'Anthropic Canvas Design & Poster Art',
    description:
      'Official Anthropic skill that pairs an original visual design philosophy with programmatic .pdf/.png poster and editorial artifact rendering.',
    publisherEmail: 'skills@anthropic.com',
    sourceUrl: 'https://github.com/anthropics/skills',
    version: '1.0.0',
    license: 'Apache-2.0',
    qualityScore: 96,
    readmeContent: `---
name: anthropic-canvas-design
description: Editorial .pdf/.png poster and visual artifact design with strict refinement passes.
---

# Anthropic Canvas Design

## Rules
- Author a concise visual philosophy first, then render the single-page \`.pdf\` or \`.png\` artifact.
- Maintain ~90% visual design to ~10% essential text, treating typography as sparse accent.
- Run a refinement pass to fix overlaps, clipping, and alignment.`,
  },
  {
    slug: 'ppt-master-slides',
    name: 'PPT Master PowerPoint Generator',
    description:
      'AI presentation workflow skill that converts topics, PDFs, or images into natively editable PowerPoint (.pptx) decks via spatial layouts.',
    publisherEmail: 'oss@hugohe3.dev',
    sourceUrl: 'https://github.com/hugohe3/ppt-master',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 94,
    readmeContent: `---
name: ppt-master-slides
description: Generates natively editable .pptx presentations from topics, PDFs, or images.
---

# PPT Master Slides

## Rules
- Follow a single routing profile (\`generate\`, \`beautify-pptx\`, \`image-to-pptx\`) per run.
- Map spatial layouts to native DrawingML shapes, rich text frames, and data-backed charts.
- Keep every slide element natively editable in PowerPoint.`,
  },
  {
    slug: 'scientific-slides-generator',
    name: 'Scientific Slides & Beamer Builder',
    description:
      'Research presentation skill for building conference talks, seminar decks, and thesis defenses in PowerPoint or LaTeX Beamer.',
    publisherEmail: 'oss@kdense.ai',
    sourceUrl: 'https://github.com/K-Dense-AI/scientific-agent-skills',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 95,
    readmeContent: `---
name: scientific-slides-generator
description: Conference and research slide decks in LaTeX Beamer or PptxGenJS/python-pptx.
---

# Scientific Slides Generator

## Rules
- Keep bullets as brief verbal prompts paired with high-resolution figures, schematics, and citations.
- Choose LaTeX Beamer for math-heavy talks or PptxGenJS/python-pptx for editable decks.
- Render and visually validate generated PPTX slides before delivery.`,
  },
  {
    slug: 'mcp-excalidraw-canvas',
    name: 'MCP Excalidraw Live Canvas',
    description:
      'MCP server and agent skill for creating, batch-patching, visually verifying, and exporting Excalidraw diagrams on a live WebSocket canvas.',
    publisherEmail: 'oss@yctimlin.dev',
    sourceUrl: 'https://github.com/yctimlin/mcp_excalidraw',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 96,
    readmeContent: `---
name: mcp-excalidraw-canvas
description: Live WebSocket Excalidraw MCP canvas with screenshot verification and batch patching.
---

# MCP Excalidraw Canvas

## Rules
- Use \`batch_create_elements\` and patch operations to mutate vector shapes with clean IDs.
- Run a verify-fix loop with \`get_canvas_screenshot\` to catch overlapping shapes or clipped labels.
- Avoid diagonal spaghetti arrows and prefer standalone text over bound background text.`,
  },
  {
    slug: 'claude-mermaid-diagrams',
    name: 'Claude Mermaid Live Preview',
    description:
      'MCP server and skill playbook for authoring, live-reloading, and exporting Mermaid flowcharts, sequence, ER, and state diagrams to SVG, PNG, or PDF.',
    publisherEmail: 'oss@veelenga.dev',
    sourceUrl: 'https://github.com/veelenga/claude-mermaid',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 95,
    readmeContent: `---
name: claude-mermaid-diagrams
description: Live-reloading Mermaid diagram authoring and SVG/PNG/PDF export via MCP.
---

# Claude Mermaid Live Preview

## Rules
- Pair \`mermaid_preview\` and \`mermaid_save\` MCP tools for live browser iteration.
- Separate concurrent layouts with distinct \`preview_id\` tags.
- Keep routing clean and export final assets to SVG, PNG, or PDF.`,
  },
  {
    slug: 'editorial-svg-diagram-design',
    name: 'Editorial HTML+SVG Diagram Design',
    description:
      'Progressive-disclosure agent skill for generating 54 types of editorial-quality, self-contained HTML + inline SVG diagrams without Mermaid slop.',
    publisherEmail: 'oss@cathrynlavery.dev',
    sourceUrl: 'https://github.com/cathrynlavery/diagram-design',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 96,
    readmeContent: `---
name: editorial-svg-diagram-design
description: Editorial self-contained HTML + inline SVG architecture diagrams on a 4px/8px grid.
---

# Editorial HTML+SVG Diagram Design

## Rules
- Ban drop shadows and rainbow pastel fills; apply the "One Accent" rule to 1–2 focal nodes.
- Compile to a zero-build, self-contained \`.html\` file with inline SVG on a 4px/8px grid.
- Omit redundant connectors when spatial proximity already implies relationship.`,
  },

  // =========================================================================
  // D. LEARNING, TEACHING, DOCS & UI/UX / COLOR / MOTION (15)
  // =========================================================================
  {
    slug: 'janestreet-socratic-tutor',
    name: 'Jane Street — Socratic Tutor',
    description:
      'Turns an AI coding agent into a structured personal tutor that teaches through active questioning, Skill Maps, and spaced review checks.',
    publisherEmail: 'skills@janestreet.com',
    sourceUrl: 'https://github.com/janestreet/agent_skills/tree/main/socratic-tutor',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 98,
    readmeContent: `---
name: janestreet-socratic-tutor
description: Active-questioning Socratic tutor with diagnostic placement and spaced review.
---

# Socratic Tutor

## Rules
- Run diagnostic placement questions to decompose a topic into a 0–5 mastery Skill Map.
- Enforce "one question at a time" and end every turn immediately after a single probing question.
- Never spoon-feed answers; schedule spaced-review checks on earlier concepts.`,
  },
  {
    slug: 'malkreide-socratic-method',
    name: 'Socratic Method Cognitive Partner',
    description:
      'Transforms coding agents into a Socratic partner using a 5-stage questioning progression grounded in the Generation Effect.',
    publisherEmail: 'oss@malkreide.dev',
    sourceUrl: 'https://github.com/malkreide/socratic-method-skill',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 95,
    readmeContent: `---
name: malkreide-socratic-method
description: 5-stage Socratic questioning workflow grounded in the Generation Effect.
---

# Socratic Method Skill

## Rules
- Refuse to deliver direct answers or full solutions—guide the learner to derive them.
- Follow the 5-stage loop: Assess -> Guide -> Counterexample & Hypotheticals -> Adapt -> Confirm.
- Prompt the learner to articulate the final rule in their own words.`,
  },
  {
    slug: 'ryankung-socratic-learning',
    name: 'Socratic Self-Study & Textbook Tutor',
    description:
      'Self-study skill that parses textbooks, PDFs, or codebases into segment-by-segment interactive lessons with zero conversational filler.',
    publisherEmail: 'oss@ryankung.dev',
    sourceUrl: 'https://github.com/RyanKung/socratic-learning',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 95,
    readmeContent: `---
name: ryankung-socratic-learning
description: Segment-by-segment interactive study from textbooks, PDFs, and codebases.
---

# Socratic Learning

## Rules
- Strip greetings and filler so every line is a factual building block or direct question.
- Deliver sourced material segment-by-segment with worked examples and ASCII diagrams/tables.
- Keep exercise solutions hidden until requested and persist learning records across sessions.`,
  },
  {
    slug: 'ktaletsk-learn-codebase',
    name: 'Learn Codebase — Mental Model Tutor',
    description:
      'Anti-vibe-coding tutor built to help developers build real mental models of unfamiliar repositories via predictions and a learning journal.',
    publisherEmail: 'oss@ktaletsk.dev',
    sourceUrl: 'https://github.com/ktaletsk/learn-codebase',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 96,
    readmeContent: `---
name: ktaletsk-learn-codebase
description: Anti-vibe-coding repository tutor with predict-before-reveal and learning journals.
---

# Learn Codebase

## Rules
- Enforce "predict before revealing" so learners hypothesize module behavior before seeing code.
- Respond with clarifying Socratic prompts and graduated hints instead of upfront code dumps.
- Track concept mastery (\`Confused\`, \`Learning\`, \`Confident\`) in \`.claude/learning-journal.md\`.`,
  },
  {
    slug: 'github-acquire-codebase-knowledge',
    name: 'GitHub — Acquire Codebase Knowledge',
    description:
      'Maps existing repositories into a standardized 7-file onboarding suite under docs/codebase/ backed by concrete file-path evidence.',
    publisherEmail: 'oss@github.com',
    sourceUrl: 'https://github.com/github/awesome-copilot/tree/main/skills/acquire-codebase-knowledge',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 97,
    readmeContent: `---
name: github-acquire-codebase-knowledge
description: Standardized 7-file repository onboarding docs backed by verified file-path evidence.
---

# Acquire Codebase Knowledge

## Rules
- Document only directly verifiable facts from files and outputs; mark unknowns \`[TODO]\`.
- Produce the 7-file suite: \`STACK.md\`, \`STRUCTURE.md\`, \`ARCHITECTURE.md\`, \`CONVENTIONS.md\`, \`INTEGRATIONS.md\`, \`TESTING.md\`, \`CONCERNS.md\`.
- Include an evidence section with exact file paths in every generated doc.`,
  },
  {
    slug: 'anthropic-doc-coauthoring',
    name: 'Anthropic Doc Co-Authoring',
    description:
      'Structured 3-stage technical writing workflow for PRDs, RFCs, and design docs with iterative curation and fresh-reader testing.',
    publisherEmail: 'skills@anthropic.com',
    sourceUrl: 'https://github.com/anthropics/skills/tree/main/skills/doc-coauthoring',
    version: '1.0.0',
    license: 'Apache-2.0',
    qualityScore: 97,
    readmeContent: `---
name: anthropic-doc-coauthoring
description: 3-stage PRD, RFC, and design-doc co-authoring with fresh-reader testing.
---

# Doc Co-Authoring

## Stages
1. **Context Gathering:** Capture doc type, audience, constraints, and target impact.
2. **Refinement & Structure:** Draft section-by-section via option brainstorming and curation.
3. **Reader Testing:** Simulate a fresh-context reader to catch blind spots and ambiguities.`,
  },
  {
    slug: 'softaworks-mermaid-diagrams',
    name: 'Softaworks Mermaid Diagrams',
    description:
      'Teaches coding agents to generate clean, syntax-safe Mermaid flowcharts, sequence flows, ERDs, and C4 architectures.',
    publisherEmail: 'oss@softaworks.dev',
    sourceUrl: 'https://github.com/softaworks/agent-toolkit/tree/main/skills/mermaid-diagrams',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 95,
    readmeContent: `---
name: softaworks-mermaid-diagrams
description: Syntax-safe Mermaid flowcharts, sequence diagrams, ERDs, and C4 architecture views.
---

# Mermaid Diagrams

## Rules
- Enforce "one diagram, one concept" by splitting complex systems into focused views.
- Wrap labels containing spaces, reserved words, or delimiters (\`[]\`, \`()\`, \`{}\`) in double quotes.
- Use self-documenting node IDs and \`%%\` inline comments for non-obvious edges.`,
  },
  {
    slug: 'mintlify-docs-skill',
    name: 'Mintlify Docs Skill',
    description:
      'Official Mintlify agent skill for authoring documentation sites with docs.json, MDX frontmatter rules, and interactive components.',
    publisherEmail: 'oss@mintlify.com',
    sourceUrl: 'https://github.com/mintlify/docs/tree/main/agent-context/context/skills/mintlify',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 96,
    readmeContent: `---
name: mintlify-docs-skill
description: Mintlify docs.json configuration, MDX frontmatter, and <Steps>/<MDX> components.
---

# Mintlify Docs Skill

## Rules
- Use \`docs.json\` for navigation, theme, and redirects instead of deprecated \`mint.json\`.
- Require valid frontmatter titles on every MDX file and \`<Steps>\` for sequential guides.
- Separate dashboard-only settings from repository code changes.`,
  },
  {
    slug: 'shadcn-ui-official',
    name: 'shadcn/ui Official Skill',
    description:
      'Official context-aware skill teaching agents to inspect components.json, run CLI component installs, and use semantic Tailwind tokens.',
    publisherEmail: 'oss@ui.shadcn.com',
    sourceUrl: 'https://github.com/shadcn-ui/ui',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 98,
    readmeContent: `---
name: shadcn-ui-official
description: Inspect components.json, install primitives via CLI, and enforce semantic Tailwind tokens.
---

# shadcn/ui Official Skill

## Rules
- Inspect \`components.json\` and run \`npx shadcn@latest info --json\` before adding components.
- Install components via \`npx shadcn@latest add\` rather than reinventing primitives manually.
- Use semantic tokens (\`bg-primary\`, \`text-muted-foreground\`) instead of hardcoded colors.`,
  },
  {
    slug: 'nextlevelbuilder-ui-ux-pro-max',
    name: 'UI/UX Pro Max Intelligence',
    description:
      'Design intelligence skill backed by an offline BM25 search engine over curated UI styles, product color palettes, and font pairings.',
    publisherEmail: 'oss@nextlevelbuilder.dev',
    sourceUrl: 'https://github.com/nextlevelbuilder/ui-ux-pro-max-skill',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 95,
    readmeContent: `---
name: nextlevelbuilder-ui-ux-pro-max
description: Offline BM25 search over UI styles, niche color palettes, and font pairings.
---

# UI/UX Pro Max

## Capabilities
- Run bundled BM25 search over curated UI style, color palette, and typography datasets.
- Map product niches to appropriate palettes, chart types, and UX anti-patterns.
- Apply stack-specific rules for React, Next.js, Vue, Svelte, Tailwind, and Flutter.`,
  },
  {
    slug: 'jakubkrehel-better-colors',
    name: 'Better Colors (OKLCH & APCA)',
    description:
      'Perceptually uniform color system skill using OKLCH math, sRGB/P3 gamut clamping, and APCA contrast verification across light and dark modes.',
    publisherEmail: 'oss@jakub.kr',
    sourceUrl: 'https://github.com/jakubkrehel/skills',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 98,
    readmeContent: `---
name: jakubkrehel-better-colors
description: OKLCH perceptual color ramps, P3 gamut clamping, and APCA contrast verification.
---

# Better Colors (OKLCH)

## Rules
- Use \`oklch(L C H / alpha)\` syntax to eliminate HSL hue drift across ramps.
- Clamp chroma to sRGB bounds and wrap wide-gamut colors in \`@media (color-gamut: p3)\`.
- Verify contrast with APCA and fix failures by adjusting only Lightness (\`L\`).`,
  },
  {
    slug: 'pbakaus-impeccable',
    name: 'Impeccable Design (DESIGN.md)',
    description:
      'Design vocabulary and UI-refinement skill replacing generic AI tropes with a structured DESIGN.md token system and clear color roles.',
    publisherEmail: 'paul@impeccable.style',
    sourceUrl: 'https://github.com/pbakaus/impeccable',
    version: '1.0.0',
    license: 'Apache-2.0',
    qualityScore: 97,
    readmeContent: `---
name: pbakaus-impeccable
description: Structured DESIGN.md token system and anti-cliché UI refinement rules.
---

# Impeccable Design

## Rules
- Standardize design tokens in a root \`DESIGN.md\` with YAML frontmatter.
- Block generic AI clichés (purple-to-blue gradients, nested card-in-card layouts).
- Restrict color to semantic roles in *Operate + Read* interfaces and enforce \`65-75ch\` prose width.`,
  },
  {
    slug: 'greensock-gsap-skills',
    name: 'GSAP Official Animation Skills',
    description:
      'Official GreenSock skill suite covering core tweens, timelines, ScrollTrigger, Flip/SplitText plugins, and 60fps performance patterns.',
    publisherEmail: 'oss@greensock.com',
    sourceUrl: 'https://github.com/greensock/gsap-skills',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 97,
    readmeContent: `---
name: greensock-gsap-skills
description: 60fps GSAP timelines, ScrollTrigger, useGSAP() cleanup, and reduced-motion matchMedia.
---

# GSAP Official Skills

## Rules
- Animate GPU transform shortcuts (\`x\`, \`y\`, \`scale\`, \`rotation\`) instead of layout-thrashing \`top\`/\`left\`.
- Use \`autoAlpha\` instead of raw \`opacity\` so hidden elements stop blocking pointer events.
- Enforce \`useGSAP()\` / \`gsap.context()\` cleanup and \`gsap.matchMedia()\` for reduced motion.`,
  },
  {
    slug: 'patricio0312rev-framer-motion-animator',
    name: 'Framer Motion Animator',
    description:
      'Declarative React animation skill for micro-interactions, layoutId morphs, and staggered transitions with reduced-motion accessibility.',
    publisherEmail: 'oss@patricio0312rev.dev',
    sourceUrl: 'https://github.com/patricio0312rev/skillset/tree/main/templates/frontend/framer-motion-animator',
    version: '1.0.0',
    license: 'MIT',
    qualityScore: 95,
    readmeContent: `---
name: patricio0312rev-framer-motion-animator
description: GPU-composited Framer Motion springs, AnimatePresence, and useReducedMotion.
---

# Framer Motion Animator

## Rules
- Animate only \`opacity\` and \`transform\`, using \`layout\` / \`layoutId\` for shared-element morphs.
- Wrap conditional unmounting views in \`<AnimatePresence>\` for clean exit transitions.
- Respect \`useReducedMotion\` and prefer natural spring physics over linear tweens.`,
  },
  {
    slug: 'full-stack-skills-design-skills',
    name: 'Full-Stack Design & Figma Handoff',
    description:
      'Modular UI/UX design-workflow skill covering product specs, navigation maps, continuity audits, and Figma/Sketch/Adobe XD handoff.',
    publisherEmail: 'oss@full-stack-skills.dev',
    sourceUrl: 'https://github.com/full-stack-skills/design-skills',
    version: '1.0.0',
    license: 'Apache-2.0',
    qualityScore: 94,
    readmeContent: `---
name: full-stack-skills-design-skills
description: UI/UX spec authoring, navigation maps, continuity reviews, and Figma handoff.
---

# Full-Stack Design Skills

## Workflow
- Route tasks through \`ui-design-spec\`, \`ui-design-feature\`, and \`ui-design-nav\` before coding.
- Define menu maps, permission matrices, and navigation flows upfront.
- Run \`ui-design-continuity\` and \`ui-design-review\` for cross-screen consistency.`,
  },
];
