export interface StarterPack {
  id: string;
  badge: string;
  title: string;
  tagline: string;
  audience: string;
  skillSlugs: string[];
  promptSummary: string;
}

export const STARTER_PACKS: StarterPack[] = [
  {
    id: 'vibe-code-game',
    badge: 'No-Code Friendly',
    title: 'Vibe-Code a 3D Game',
    tagline:
      'Build a playable 3D or Godot game from scratch by describing what you want—even with zero coding experience.',
    audience: 'Streamers, indie creators & first-time builders',
    skillSlugs: [
      'godot-mcp',
      'threejs-react-three-fiber',
      'gamedev-physics-tuning',
      'superpowers-systematic-debugging',
    ],
    promptSummary:
      'Act as my game dev co-pilot. Help me build a playable 3D/Godot game step-by-step using clean fixed-timestep physics, React Three Fiber or Godot scene trees, and systematic debugging without breaking working mechanics.',
  },
  {
    id: 'viral-reels-studio',
    badge: 'Creator Pipeline',
    title: 'Auto-Clip & Edit Viral Reels',
    tagline:
      'Turn long streams and VODs into captioned TikToks, Shorts, thumbnails, and AI voiceovers in one workflow.',
    audience: 'YouTubers, Twitch/Kick streamers & video editors',
    skillSlugs: [
      'ffmpeg-video-editor',
      'whisper-media-transcribe',
      'flux-image-generation',
      'elevenlabs-audio-skills',
    ],
    promptSummary:
      'Help me turn raw video/VODs into short-form vertical reels: probe media specs first, transcribe audio accurately with Whisper, normalize audio to -14 LUFS with FFmpeg, generate punchy FLUX thumbnails, and add ElevenLabs voiceovers.',
  },
  {
    id: 'ship-saas-fast',
    badge: 'Full-Stack Bundle',
    title: 'Launch a Paid SaaS App',
    tagline:
      'Go from idea to live web app with user accounts, a Postgres database, and real Stripe checkout.',
    audience: 'Indie hackers & startup founders',
    skillSlugs: [
      'vercel-react-best-practices',
      'supabase-postgres-best-practices',
      'better-auth-best-practices',
      'stripe-best-practices',
    ],
    promptSummary:
      'Help me build and launch a full-stack SaaS app using React/Next.js best practices, Supabase Postgres with Row-Level Security, Better Auth sessions, and Stripe Checkout + verified webhooks.',
  },
  {
    id: 'security-fortress',
    badge: 'High-Assurance',
    title: 'Smart Contract & Security Fortress',
    tagline:
      'Audit Solidity, Solana, and backend APIs to catch reentrancy, injection, and auth bugs before launch.',
    audience: 'Web3 teams, fintech & security engineers',
    skillSlugs: [
      'trailofbits-security-audit',
      'cyfrin-solskill-solidity',
      'owasp-security',
      'solana-dev-skill',
    ],
    promptSummary:
      'Perform a strict security review of my code: check Solidity CEI & Foundry invariant tests, Solana account/signer validation, and OWASP ASVS 5.0 taint tracing from inputs to sinks.',
  },
  {
    id: 'learn-anything-fast',
    badge: 'Interactive Tutor',
    title: 'Learn Any Codebase or Topic Fast',
    tagline:
      'Turn your AI into a Socratic coach that teaches through active questions, mental models, and diagrams.',
    audience: 'Students, self-learners & onboarding devs',
    skillSlugs: [
      'janestreet-socratic-tutor',
      'ktaletsk-learn-codebase',
      'softaworks-mermaid-diagrams',
      'anthropic-doc-coauthoring',
    ],
    promptSummary:
      'Teach me this topic or codebase interactively using Socratic questioning (one question at a time, predict-before-reveal, and clean Mermaid diagrams) instead of dumping walls of text.',
  },
];

export function buildPackAiPrompt(pack: StarterPack): string {
  return [
    `I want to use the "${pack.title}" skill pack (${pack.skillSlugs.join(', ')}).`,
    pack.promptSummary,
    `Ask me what I want to build first and guide me step-by-step.`,
  ].join('\n\n');
}
