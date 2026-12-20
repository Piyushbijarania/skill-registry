'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Search,
  ShieldCheck,
  Terminal,
  Plug,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  User,
  Lock,
} from 'lucide-react';
import { PixelDitherBand } from '@/components/PixelDitherBand';
import { Reveal } from '@/components/Reveal';
import { STARTER_PACKS, buildPackAiPrompt } from '@/lib/starterPacks';

const CREATOR_STRIP = [
  'ThePrimeagen',
  'Theo / t3.gg',
  'Vercel Labs',
  'Anthropic',
  'Trail of Bits',
  'Supabase',
  'Cloudflare',
  'Stripe',
  'Solana Foundation',
  'Jane Street',
];

const WORKFLOW_STEPS = [
  {
    num: '01',
    tag: 'Discover',
    title: 'Start with what your agent needs',
    desc: 'Search 108+ indexed skills by keyword or describe your goal in natural language. Grounded retrieval returns real packages with zero hallucinations.',
    note: 'AI Discovery ranks candidates using keyword relevance and SkillSpector security scores.',
  },
  {
    num: '02',
    tag: 'Audit',
    title: 'Inspect every line before loading',
    desc: 'Every SKILL.md release is SHA-256 hashed and scanned by SkillSpector for destructive shell commands, remote pipes, secret leaks, and prompt injection.',
    note: 'Unsafe instructions are flagged immediately with line numbers and remediation steps.',
  },
  {
    num: '03',
    tag: 'Load',
    title: 'Connect Claude Code or Cursor via MCP',
    desc: 'Point your AI client to stdio or POST /mcp once. Your agent can discover, security-scan, and load verified SKILL.md instructions on demand.',
    note: 'Works with Claude Code, Cursor, Codex, and any MCP-compatible runtime.',
  },
];

const CREATOR_DECK = [
  {
    handle: '@theprimeagen',
    name: 'ThePrimeagen',
    skill: 'primeagen-99-neovim-agent',
    role: 'Neovim AI Agent · @files & #rules',
    score: '100',
    rotate: '-rotate-6 translate-y-4',
  },
  {
    handle: '@t3dotgg',
    name: 'Theo (t3.gg)',
    skill: 'tstack-full-send',
    role: 'Full-Send PR & Multi-Model Council',
    score: '100',
    rotate: '-rotate-3 translate-y-2',
  },
  {
    handle: '@trailofbits',
    name: 'Trail of Bits',
    skill: 'trailofbits-security-audit',
    role: 'Differential Security & Constant-Time',
    score: '100',
    rotate: '-rotate-1 translate-y-1',
  },
  {
    handle: '@poteto',
    name: 'Poteto (Cursor)',
    skill: 'pstack-workflow',
    role: 'Prove It Works · Root-Cause Discipline',
    score: '100',
    rotate: 'rotate-1 translate-y-1',
  },
  {
    handle: '@janestreet',
    name: 'Jane Street',
    skill: 'janestreet-socratic-tutor',
    role: 'Socratic Tutor · Skill Maps & Review',
    score: '100',
    rotate: 'rotate-3 translate-y-2',
  },
  {
    handle: '@stripe',
    name: 'Stripe',
    skill: 'stripe-best-practices',
    role: 'Checkout, Idempotency & Webhooks',
    score: '100',
    rotate: 'rotate-6 translate-y-4',
  },
];

const CATEGORIES = [
  { label: 'Security & Web3', cat: 'security' },
  { label: 'Game Dev', cat: 'gamedev' },
  { label: 'Video & Media', cat: 'media' },
  { label: 'Frontend & UI', cat: 'frontend' },
  { label: 'Learning & Docs', cat: 'learning' },
  { label: 'Backend & Infra', cat: 'backend' },
];

export default function LandingPage() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [activeStep, setActiveStep] = useState(0);
  const [activePackIdx, setActivePackIdx] = useState(0);
  const [deckVisible, setDeckVisible] = useState(false);

  const stepRefs = useRef<Array<HTMLDivElement | null>>([]);
  const deckRef = useRef<HTMLDivElement>(null);

  // Scroll-to-reveal observer for 01 Discover -> 02 Audit -> 03 Load
  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    stepRefs.current.forEach((el, idx) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveStep(idx);
          }
        },
        { rootMargin: '-38% 0px -38% 0px', threshold: 0.05 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  // Scroll-into-view observer for Creator Card Deck
  useEffect(() => {
    const el = deckRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDeckVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/catalog?q=${encodeURIComponent(query.trim())}`);
    } else {
      router.push('/catalog');
    }
  };

  return (
    <div className="min-h-screen bg-[#fafafa] text-[#111216] selection:bg-[#d9661f]/20 selection:text-[#111216]">
      {/* Minimal Editorial Header */}
      <header className="sticky top-0 z-40 bg-[#fafafa]/90 backdrop-blur-md border-b border-zinc-200/70">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-14 flex items-center justify-between">
          <Link href="/" className="font-serif text-xl font-semibold tracking-tight text-[#111216]">
            skill-registry
          </Link>

          <nav className="flex items-center gap-6 text-sm font-medium text-zinc-600">
            <Link href="/packs" className="hover:text-[#111216] transition-colors">
              Starter Packs
            </Link>
            <Link href="/catalog" className="hover:text-[#111216] transition-colors">
              Catalog
            </Link>
            <Link href="/discover" className="hover:text-[#111216] transition-colors hidden sm:inline">
              AI Discovery
            </Link>
            <Link href="/compose" className="hover:text-[#111216] transition-colors hidden md:inline">
              Composer
            </Link>
            <Link
              href="/auth/login"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#111216] text-white hover:bg-zinc-800 transition-colors"
            >
              <User className="w-3.5 h-3.5" />
              <span>Sign in</span>
            </Link>
          </nav>
        </div>
      </header>

      {/* 1. Light Editorial Hero with Pixel-Dithered Copper Accent */}
      <section className="relative overflow-hidden pt-16 sm:pt-24 pb-16">
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-y-0 left-0 w-64 opacity-25 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(#d9661f 1.5px, transparent 1.5px), radial-gradient(#f59e0b 1px, transparent 1px)',
            backgroundSize: '18px 18px, 11px 11px',
            backgroundPosition: '0 0, 5px 5px',
            maskImage: 'linear-gradient(to right, black, transparent)',
            WebkitMaskImage: 'linear-gradient(to right, black, transparent)',
          }}
        />
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-y-0 right-0 w-64 opacity-25 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(#d9661f 1.5px, transparent 1.5px), radial-gradient(#f59e0b 1px, transparent 1px)',
            backgroundSize: '18px 18px, 11px 11px',
            backgroundPosition: '0 0, 5px 5px',
            maskImage: 'linear-gradient(to left, black, transparent)',
            WebkitMaskImage: 'linear-gradient(to left, black, transparent)',
          }}
        />

        <div className="relative z-10 max-w-3xl mx-auto px-5 text-center space-y-7 animate-enter">
          <h1 className="font-serif text-5xl sm:text-7xl font-normal tracking-tight text-[#111216] leading-[1.04]">
            <span className="font-sans font-semibold tracking-tighter lining-nums tabular-nums">108+</span>{' '}
            audited skills.
            <br />
            Ready for your agent.
          </h1>

          <p className="text-base sm:text-lg text-zinc-600 max-w-2xl mx-auto leading-relaxed">
            Skills your stack already trusts—and anyone can use. Pick verified capabilities,
            security-scan every line, and load them into Claude, ChatGPT, or Cursor in one click.
          </p>

          <form
            onSubmit={handleSearch}
            className="max-w-xl mx-auto flex items-center p-1.5 rounded-2xl bg-white border-2 border-[#d9661f]/80 shadow-sm focus-within:border-[#d9661f] transition-colors"
          >
            <Search className="w-4 h-4 text-zinc-400 ml-3 shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search skills (e.g. build a game, edit reels, solidity, react)..."
              className="flex-1 px-3 py-2.5 text-base text-[#111216] placeholder:text-zinc-400 bg-transparent focus:outline-none"
            />
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-[#d9661f] hover:bg-[#c25615] active:scale-[0.98] text-white text-sm font-semibold transition-all shrink-0"
            >
              Explore skills
            </button>
          </form>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-4 max-w-2xl mx-auto text-left text-sm text-zinc-600">
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="w-5 h-5 text-[#d9661f] shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-[#111216] block">Safe to run</span>
                <span>Scanned for dangerous commands</span>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Plug className="w-5 h-5 text-[#d9661f] shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-[#111216] block">1-Click AI &amp; MCP</span>
                <span>Works in ChatGPT, Claude &amp; Cursor</span>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Terminal className="w-5 h-5 text-[#d9661f] shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-[#111216] block">No-code friendly</span>
                <span>Copy plain-English skill prompts</span>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-5 pt-16">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-zinc-500 border-t border-zinc-200 pt-6">
            <span className="text-zinc-400">Indexed from</span>
            {CREATOR_STRIP.map((name) => (
              <Link
                key={name}
                href={`/catalog?q=${encodeURIComponent(name.split(' ')[0])}`}
                className="font-medium text-zinc-700 hover:text-[#d9661f] transition-colors"
              >
                {name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <PixelDitherBand from="#fafafa" to="#111216" accent="#e07a2b" />

      {/* 2. Dark Obsidian Section: Scroll-Linked 01 -> 02 -> 03 Storytelling */}
      <section className="bg-[#111216] text-[#f4f4f5] py-20 sm:py-28 px-5">
        <div className="max-w-5xl mx-auto space-y-16">
          <Reveal>
            <div className="text-center space-y-3 max-w-2xl mx-auto">
              <h2 className="font-serif text-4xl sm:text-6xl font-normal tracking-tight leading-[1.06]">
                Agent skills that
                <br />
                pass security gates
              </h2>
              <p className="text-base text-zinc-400 leading-relaxed">
                Scroll through how a skill moves from discovery to static verification to live
                agent execution.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Scroll-Trigger Steps */}
            <div className="lg:col-span-5 space-y-6 lg:py-8">
              {WORKFLOW_STEPS.map((step, idx) => {
                const isCurrent = idx === activeStep;
                return (
                  <div
                    key={step.num}
                    ref={(el) => {
                      stepRefs.current[idx] = el;
                    }}
                    onClick={() => setActiveStep(idx)}
                    className={`cursor-pointer pl-5 py-6 lg:min-h-[180px] border-l-2 transition-all duration-300 ${
                      isCurrent
                        ? 'border-[#e07a2b] text-[#f4f4f5] opacity-100'
                        : 'border-zinc-800 text-zinc-500 opacity-55 hover:opacity-85'
                    }`}
                  >
                    <span className="inline-block text-[11px] font-mono px-2 py-0.5 rounded bg-[#1b1d24] border border-[#2a2c35] text-zinc-300 mb-2.5">
                      {step.num} {step.tag}
                    </span>
                    <h3 className="text-lg font-semibold">{step.title}</h3>
                    <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                      {step.desc}
                    </p>
                    <div
                      className={`mt-3 p-3 rounded-lg bg-[#191b22] border border-[#2a2c35] text-sm text-zinc-300 flex items-start gap-2 transition-all duration-300 ${
                        isCurrent ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-1 pointer-events-none h-0 p-0 overflow-hidden border-0 mt-0'
                      }`}
                    >
                      <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                      <span>{step.note}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right Sticky Preview Card (swaps dynamically on scroll) */}
            <div className="lg:col-span-7 lg:sticky lg:top-24">
              {activeStep === 0 && (
                <div
                  key="step-discover"
                  className="animate-panel rounded-2xl bg-[#fafafa] text-[#111216] p-6 shadow-2xl space-y-5"
                >
                  <div className="flex items-start justify-between gap-3 border-b border-zinc-200 pb-4">
                    <div>
                      <div className="text-sm font-semibold">01 · MCP Registry Query</div>
                      <div className="text-xs text-zinc-500 font-mono mt-0.5">
                        tools/call → discover_skills(&quot;security audit &amp; smart contracts&quot;)
                      </div>
                    </div>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-amber-50 text-[#d9661f] border border-amber-200">
                      POST /mcp
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs text-zinc-500">
                      <span className="font-medium text-[#111216]">Grounded matches</span>
                      <span className="font-mono">108 indexed</span>
                    </div>

                    {[
                      ['trailofbits-security-audit', 'Trail of Bits · Differential review', '100/100'],
                      ['cyfrin-solskill-solidity', 'Cyfrin · Foundry & invariant fuzzing', '100/100'],
                      ['owasp-security', 'agamm · OWASP ASVS 5.0 taint-tracing', '100/100'],
                      ['solana-dev-skill', 'Solana Foundation · @solana/kit', '100/100'],
                    ].map(([slug, sub, score], i) => (
                      <div
                        key={slug}
                        className="flex items-center justify-between gap-3 py-2 border-b border-zinc-100 last:border-b-0"
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-mono font-semibold text-[#111216] truncate">
                            {slug}
                          </div>
                          <div className="text-[11px] text-zinc-500 truncate">{sub}</div>
                        </div>
                        <div className="flex items-center gap-2.5 shrink-0">
                          <span className="text-xs font-mono font-semibold text-emerald-700 tabular-nums">
                            {score}
                          </span>
                          <Link
                            href={`/skills/${slug}`}
                            className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                              i === 2
                                ? 'bg-white border border-zinc-300 text-zinc-700 hover:bg-zinc-50'
                                : 'bg-[#111216] text-white hover:bg-zinc-800'
                            }`}
                          >
                            {i === 2 ? 'Inspect' : 'Load'}
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeStep === 1 && (
                <div
                  key="step-audit"
                  className="animate-panel rounded-2xl bg-[#fafafa] text-[#111216] p-6 shadow-2xl space-y-5"
                >
                  <div className="flex items-start justify-between gap-3 border-b border-zinc-200 pb-4">
                    <div>
                      <div className="text-sm font-semibold">02 · SkillSpector AST Audit</div>
                      <div className="text-xs text-zinc-500 font-mono mt-0.5">
                        tools/call → scan_skill_security(&quot;trailofbits-security-audit&quot;)
                      </div>
                    </div>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                      100/100 CLEAN
                    </span>
                  </div>

                  <div className="space-y-2.5 font-mono text-xs">
                    <div className="p-3 rounded-xl bg-zinc-100 border border-zinc-200 flex items-center justify-between">
                      <span className="text-zinc-700">Destructive shell (rm -rf, mkfs, dd)</span>
                      <span className="text-emerald-700 font-semibold">PASS</span>
                    </div>
                    <div className="p-3 rounded-xl bg-zinc-100 border border-zinc-200 flex items-center justify-between">
                      <span className="text-zinc-700">Unverified remote pipes (curl | bash)</span>
                      <span className="text-emerald-700 font-semibold">PASS</span>
                    </div>
                    <div className="p-3 rounded-xl bg-zinc-100 border border-zinc-200 flex items-center justify-between">
                      <span className="text-zinc-700">Credential &amp; prompt-injection patterns</span>
                      <span className="text-emerald-700 font-semibold">PASS</span>
                    </div>
                    <div className="p-3 rounded-xl bg-[#111216] text-zinc-200 flex items-center gap-2 text-[11px]">
                      <Lock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span className="truncate">sha256:9f2c8b14a70e4c81...3d12 (VERIFIED)</span>
                    </div>
                  </div>
                </div>
              )}

              {activeStep === 2 && (
                <div
                  key="step-load"
                  className="animate-panel rounded-2xl bg-[#fafafa] text-[#111216] p-6 shadow-2xl space-y-5"
                >
                  <div className="flex items-start justify-between gap-3 border-b border-zinc-200 pb-4">
                    <div>
                      <div className="text-sm font-semibold">03 · Live MCP Runtime Load</div>
                      <div className="text-xs text-zinc-500 font-mono mt-0.5">
                        .mcp.json → Claude Code / Cursor / Codex
                      </div>
                    </div>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                      CONNECTED
                    </span>
                  </div>

                  <pre className="p-4 rounded-xl bg-[#111216] text-zinc-200 font-mono text-xs overflow-x-auto leading-relaxed">
{`{
  "mcpServers": {
    "skill-registry": {
      "command": "node",
      "args": ["backend/dist/mcp/stdio.js"]
    }
  }
}`}
                  </pre>

                  <div className="flex items-center justify-between text-xs text-zinc-600 pt-1">
                    <span>4 tools + 109 MCP resources ready</span>
                    <Link
                      href="/catalog"
                      className="font-mono font-semibold text-[#d9661f] hover:underline inline-flex items-center gap-1"
                    >
                      Browse skills <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* 3. Security Proof Split */}
          <Reveal>
            <div className="pt-12 border-t border-zinc-800/80 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 rounded-2xl bg-[#181a20] border border-[#282a34] p-6 space-y-4">
                <div className="text-xs font-mono text-zinc-400">SkillSpector Static Gate</div>
                <div className="space-y-3">
                  <div className="p-3.5 rounded-xl bg-[#111216] border border-rose-500/25 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
                      <div>
                        <div className="text-xs font-mono text-zinc-200">unverified-pipe-script</div>
                        <div className="text-[11px] text-zinc-500">curl | bash &amp; rm -rf / detected</div>
                      </div>
                    </div>
                    <span className="font-mono text-xs text-rose-400 tabular-nums">0/100</span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#111216] border border-emerald-500/25 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <div>
                        <div className="text-xs font-mono text-zinc-200">trailofbits-security-audit</div>
                        <div className="text-[11px] text-zinc-500">Zero destructive commands · SHA-256</div>
                      </div>
                    </div>
                    <span className="font-mono text-xs text-emerald-400 tabular-nums">100/100</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-4">
                <div className="font-sans font-semibold text-6xl sm:text-7xl text-[#f4f4f5] lining-nums tabular-nums">
                  108+
                </div>
                <p className="text-base text-zinc-400 leading-relaxed">
                  Verified skills across 6 ecosystems. Browse by domain or query them live from your
                  editor via MCP.
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {CATEGORIES.map((c) => (
                    <Link
                      key={c.cat}
                      href={`/catalog?cat=${c.cat}`}
                      className="px-3.5 py-1.5 rounded-full bg-[#181a20] hover:bg-[#22252e] border border-[#2a2c36] text-sm text-zinc-300 hover:text-amber-400 transition-colors"
                    >
                      {c.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <PixelDitherBand from="#111216" to="#fafafa" accent="#e07a2b" />

      {/* 4. Light Editorial Section: Larger Creator Deck with Staggered Reveal */}
      <section className="bg-[#fafafa] text-[#111216] py-24 sm:py-32 px-5 overflow-hidden">
        <div className="max-w-6xl mx-auto text-center space-y-14">
          <Reveal>
            <div className="space-y-4 max-w-xl mx-auto">
              <h2 className="font-serif text-4xl sm:text-6xl font-normal tracking-tight leading-[1.05]">
                The creators behind the skills
              </h2>
              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                Every package preserves upstream attribution, license lineage, and source repository
                links—from solo craftspeople to security labs.
              </p>
            </div>
          </Reveal>

          {/* Staggered Scroll-In Fanned Creator Card Deck */}
          <div
            ref={deckRef}
            className="flex flex-wrap lg:flex-nowrap items-center justify-center gap-4 lg:-space-x-3 py-6"
          >
            {CREATOR_DECK.map((card, idx) => (
              <Link
                key={card.skill}
                href={`/skills/${card.skill}`}
                style={{ transitionDelay: `${idx * 75}ms` }}
                className={`w-52 sm:w-56 text-left p-5 rounded-2xl bg-white border border-zinc-200 shadow-lg hover:shadow-xl hover:-translate-y-3 hover:z-20 transition-all duration-500 ease-out will-change-transform ${
                  deckVisible
                    ? `opacity-100 scale-100 ${card.rotate}`
                    : 'opacity-0 translate-y-10 scale-95 rotate-0'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-mono text-zinc-400 mb-4">
                  <span className="truncate">{card.handle}</span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-semibold text-[11px]">
                    {card.score}
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-lg bg-[#fafafa] border border-zinc-200 flex items-center justify-center font-serif font-semibold text-sm text-[#d9661f] shrink-0">
                    {card.name.charAt(0)}
                  </span>
                  <div className="font-semibold text-base text-[#111216] truncate">
                    {card.name}
                  </div>
                </div>
                <div className="text-xs text-zinc-600 mt-3 line-clamp-2 leading-relaxed">
                  {card.role}
                </div>
                <div className="mt-5 pt-3 border-t border-zinc-100 text-[11px] font-mono text-[#d9661f] truncate">
                  {card.skill}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4b. Calm Interactive Starter Pack Selector (Zero Card-Grid Clutter) */}
      <section className="bg-[#fafafa] text-[#111216] pb-24 sm:pb-32 px-5 border-t border-zinc-200/80 pt-20">
        <div className="max-w-5xl mx-auto space-y-12">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2 max-w-xl">
                <span className="text-xs font-mono uppercase tracking-widest text-[#d9661f] block">
                  Zero Terminal · Starter Packs
                </span>
                <h2 className="font-serif text-4xl sm:text-5xl font-normal tracking-tight leading-[1.06]">
                  Pick a goal. Launch in one click.
                </h2>
              </div>
              <Link
                href="/packs"
                className="text-sm font-mono font-semibold text-[#d9661f] hover:underline inline-flex items-center gap-1.5 shrink-0"
              >
                <span>All {STARTER_PACKS.length} packs</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left: Quiet Editorial List */}
            <div className="lg:col-span-5 flex flex-col justify-between divide-y divide-zinc-200/80 border-y border-zinc-200/80">
              {STARTER_PACKS.map((pack, idx) => {
                const selected = idx === activePackIdx;
                return (
                  <button
                    key={pack.id}
                    type="button"
                    onClick={() => setActivePackIdx(idx)}
                    onMouseEnter={() => setActivePackIdx(idx)}
                    className={`w-full text-left py-4 px-3 flex items-center justify-between gap-4 transition-colors ${
                      selected ? 'bg-zinc-100/80' : 'hover:bg-zinc-100/40'
                    }`}
                  >
                    <div className="flex items-baseline gap-3 min-w-0">
                      <span
                        className={`font-mono text-xs tabular-nums ${
                          selected ? 'text-[#d9661f] font-semibold' : 'text-zinc-400'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span
                        className={`text-base truncate ${
                          selected ? 'font-semibold text-[#111216]' : 'text-zinc-600'
                        }`}
                      >
                        {pack.title}
                      </span>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 transition-transform ${
                        selected ? 'text-[#d9661f] translate-x-0.5' : 'text-zinc-300'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right: Single Calm Focused Preview */}
            {(() => {
              const pack = STARTER_PACKS[activePackIdx] || STARTER_PACKS[0];
              const encoded = encodeURIComponent(buildPackAiPrompt(pack));
              return (
                <div
                  key={pack.id}
                  className="lg:col-span-7 animate-panel rounded-2xl bg-[#111216] text-[#f4f4f5] p-7 sm:p-9 flex flex-col justify-between gap-8"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-amber-400 uppercase tracking-wider">{pack.badge}</span>
                      <span className="text-emerald-400">{pack.skillSlugs.length} verified skills</span>
                    </div>

                    <h3 className="font-serif text-3xl sm:text-4xl font-normal tracking-tight">
                      {pack.title}
                    </h3>

                    <p className="text-base text-zinc-400 leading-relaxed">
                      {pack.tagline}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-2">
                      {pack.skillSlugs.map((slug) => (
                        <Link
                          key={slug}
                          href={`/skills/${slug}`}
                          className="text-xs font-mono px-2.5 py-1 rounded-lg bg-[#1b1d24] border border-[#2a2c36] text-zinc-300 hover:border-amber-400/60 hover:text-amber-300 transition-colors"
                        >
                          {slug}
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-zinc-800">
                    <a
                      href={`https://chatgpt.com/?q=${encoded}`}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-2.5 rounded-xl bg-[#d9661f] hover:bg-[#c25615] text-white text-sm font-semibold transition-colors"
                    >
                      Open in ChatGPT
                    </a>
                    <a
                      href={`https://claude.ai/new?q=${encoded}`}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-2.5 rounded-xl bg-[#1b1d24] hover:bg-[#242731] border border-[#2f323d] text-zinc-100 text-sm font-medium transition-colors"
                    >
                      Open in Claude
                    </a>
                    <Link
                      href={`/compose?pack=${pack.id}`}
                      className="ml-auto text-xs font-mono text-zinc-400 hover:text-amber-400 transition-colors"
                    >
                      Customize →
                    </Link>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      </section>

      <PixelDitherBand from="#fafafa" to="#c85a17" accent="#e07a2b" />

      {/* 5. Bold Copper CTA Band */}
      <section className="bg-[#c85a17] text-white py-20 sm:py-28 px-5 text-center relative overflow-hidden">
        <Reveal>
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h2 className="font-serif text-4xl sm:text-6xl font-normal tracking-tight leading-[1.06]">
              Agent tooling now has a verified skill registry
            </h2>
            <p className="text-base sm:text-lg text-amber-100/90 leading-relaxed">
              Start with our 108+ audited catalog, compose custom SKILL.md bundles, or connect
              Claude Code &amp; Cursor via MCP in seconds.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link
                href="/catalog"
                className="px-5 py-3 rounded-xl bg-white text-[#111216] hover:bg-zinc-100 active:scale-[0.98] text-sm font-semibold inline-flex items-center gap-1.5 transition-all"
              >
                <span>Browse 108+ Skills</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/discover"
                className="px-5 py-3 rounded-xl bg-[#111216] text-white hover:bg-zinc-900 active:scale-[0.98] text-sm font-semibold transition-all"
              >
                Try AI Discovery
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      <PixelDitherBand from="#c85a17" to="#fafafa" accent="#e07a2b" />

      {/* Clean Light Footer */}
      <footer className="bg-[#fafafa] text-zinc-600 py-14 px-5 border-t border-zinc-200">
        <div className="max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-8 text-sm">
          <div className="col-span-2 sm:col-span-1 space-y-2">
            <div className="font-serif text-lg font-semibold text-[#111216]">skill-registry</div>
            <p className="text-zinc-500 leading-relaxed">
              Verified capabilities for autonomous AI agents. Audited by SkillSpector.
            </p>
          </div>
          <div className="space-y-2">
            <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
              Registry
            </div>
            <ul className="space-y-1.5">
              <li><Link href="/catalog" className="hover:text-[#111216]">Catalog</Link></li>
              <li><Link href="/discover" className="hover:text-[#111216]">AI Discovery</Link></li>
              <li><Link href="/compose" className="hover:text-[#111216]">Skill Composer</Link></li>
            </ul>
          </div>
          <div className="space-y-2">
            <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
              Categories
            </div>
            <ul className="space-y-1.5">
              <li><Link href="/catalog?cat=security" className="hover:text-[#111216]">Security &amp; Web3</Link></li>
              <li><Link href="/catalog?cat=gamedev" className="hover:text-[#111216]">Game Dev</Link></li>
              <li><Link href="/catalog?cat=media" className="hover:text-[#111216]">Video &amp; Media</Link></li>
            </ul>
          </div>
          <div className="space-y-2">
            <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
              Developers
            </div>
            <ul className="space-y-1.5">
              <li>
                <a
                  href="https://github.com/Piyushbijarania/skill-registry"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#111216]"
                >
                  GitHub
                </a>
              </li>
              <li><Link href="/auth/login" className="hover:text-[#111216]">Sign in</Link></li>
              <li><Link href="/auth/register" className="hover:text-[#111216]">Register</Link></li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
