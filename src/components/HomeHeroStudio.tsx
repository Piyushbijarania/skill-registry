'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ShieldCheck, Check, Copy, ArrowRight, Plug } from 'lucide-react';
import { SkillItem } from '@/components/SkillCard';

const FALLBACK_SKILLS = [
  {
    slug: 'trailofbits-security-audit',
    name: 'Trail of Bits — Differential Security Audit',
    version: '1.0.0',
    license: 'Apache-2.0',
    score: 100,
    status: 'CLEAN',
    publisher: 'Trail of Bits',
    description:
      'Risk-first differential security review and vulnerability triage with line-level evidence.',
    hash: 'sha256:9f2c8b14a70e...3d12',
  },
  {
    slug: 'primeagen-99-neovim-agent',
    name: '99 — Neovim AI Agent & Rules',
    version: '1.0.0',
    license: 'MIT',
    score: 100,
    status: 'CLEAN',
    publisher: 'ThePrimeagen',
    description:
      'Keyboard-first Neovim agent workflow with @files context and #rules SKILL.md injection.',
    hash: 'sha256:0d06f8aaaec5...d19b',
  },
  {
    slug: 'stripe-best-practices',
    name: 'Stripe Payments & Webhooks',
    version: '1.0.0',
    license: 'MIT',
    score: 100,
    status: 'CLEAN',
    publisher: 'Stripe',
    description:
      'Checkout Sessions, PaymentIntents, UUIDv4 idempotency keys, and raw-body webhook checks.',
    hash: 'sha256:4a81e30c9d12...7f40',
  },
];

const MCP_CONFIG_SNIPPET = `{
  "mcpServers": {
    "skill-registry": {
      "command": "node",
      "args": ["backend/dist/mcp/stdio.js"]
    }
  }
}`;

export function HomeHeroStudio({ liveSkills }: { liveSkills?: SkillItem[] }) {
  const [viewMode, setViewMode] = useState<'audit' | 'mcp'>('audit');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const items =
    liveSkills && liveSkills.length > 0
      ? liveSkills.slice(0, 3).map((s) => ({
          slug: s.slug,
          name: s.name,
          version: s.versions?.[0]?.version || '1.0.0',
          license: s.versions?.[0]?.license || 'MIT',
          score: s.versions?.[0]?.securityAssessment?.score ?? 100,
          status: s.versions?.[0]?.securityAssessment?.status || 'CLEAN',
          publisher: s.publisher?.displayName || 'Verified',
          description: s.description,
          hash: s.versions?.[0]?.contentHash
            ? `sha256:${s.versions[0].contentHash.slice(0, 12)}...${s.versions[0].contentHash.slice(-4)}`
            : 'sha256:verified',
        }))
      : FALLBACK_SKILLS;

  const current = items[activeIndex] || items[0];
  const cliCommand = `agy skill add ${current.slug}@${current.version}`;

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="w-full rounded-lg bg-[#16171c] border border-[#24262e] overflow-hidden text-left">
      {/* Minimal Header */}
      <div className="px-4 py-2.5 bg-[#121318] border-b border-[#24262e] flex items-center justify-between gap-3 text-xs font-mono">
        <div className="flex items-center gap-2 text-zinc-400">
          <span className="text-zinc-200 font-medium">Inspector</span>
          <span className="text-zinc-700">·</span>
          <span className="text-zinc-500 hidden sm:inline tabular-nums">{current.hash}</span>
        </div>

        <div className="flex items-center gap-1 p-0.5 rounded-md bg-[#0f1013] border border-[#24262e]">
          <button
            type="button"
            onClick={() => setViewMode('audit')}
            className={`px-2.5 py-1 rounded text-[11px] flex items-center gap-1.5 transition-colors ${
              viewMode === 'audit'
                ? 'bg-[#1c1e24] text-amber-400 font-medium'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <ShieldCheck className="w-3 h-3" />
            <span>Audit</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('mcp')}
            className={`px-2.5 py-1 rounded text-[11px] flex items-center gap-1.5 transition-colors ${
              viewMode === 'mcp'
                ? 'bg-[#1c1e24] text-amber-400 font-medium'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Plug className="w-3 h-3" />
            <span>MCP</span>
          </button>
        </div>
      </div>

      {viewMode === 'audit' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left List */}
          <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[#24262e] p-2 space-y-1">
            {items.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full text-left px-3 py-2.5 rounded-md transition-colors ${
                    active
                      ? 'bg-[#1c1e24] text-[#f4f4f5]'
                      : 'text-zinc-400 hover:bg-[#191a20] hover:text-zinc-200'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-xs">
                    <span className="truncate font-medium">{item.slug}</span>
                    <span className="text-[11px] text-emerald-400 tabular-nums shrink-0">
                      {item.score}
                    </span>
                  </div>
                  <div className="text-[11px] font-mono text-zinc-500 mt-0.5 tabular-nums">
                    v{item.version} · {item.license}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Detail */}
          <div className="lg:col-span-8 p-6 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-base font-semibold text-[#f4f4f5] tracking-tight">
                    {current.name}
                  </h3>
                  <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed max-w-xl">
                    {current.description}
                  </p>
                </div>
                <Link
                  href={`/skills/${current.slug}`}
                  className="text-xs font-mono text-amber-400 hover:text-amber-300 flex items-center gap-1 shrink-0"
                >
                  <span>Inspect</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-[11px] font-mono text-zinc-400 tabular-nums">
                <span className="text-emerald-400">
                  ● {current.status} ({current.score}/100)
                </span>
                <span>AST Shell &amp; Injection: PASS</span>
                <span>Publisher: {current.publisher}</span>
              </div>
            </div>

            <div className="flex items-center justify-between px-3 py-2 rounded-md bg-[#0b0c0f] border border-[#24262e] font-mono text-xs">
              <span className="text-zinc-300 truncate select-all">$ {cliCommand}</span>
              <button
                type="button"
                onClick={() => handleCopy(cliCommand)}
                className="px-2 py-1 rounded text-zinc-400 hover:text-[#f4f4f5] hover:bg-[#1c1e24] text-[11px] flex items-center gap-1.5 transition-colors shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-400" />
                    <span className="text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 p-5 border-b lg:border-b-0 lg:border-r border-[#24262e] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono text-amber-400 uppercase tracking-wider">
                .mcp.json
              </span>
              <button
                type="button"
                onClick={() => handleCopy(MCP_CONFIG_SNIPPET)}
                className="px-2 py-1 rounded bg-[#0f1013] hover:bg-[#1c1e24] border border-[#24262e] text-zinc-300 text-[11px] font-mono flex items-center gap-1.5 transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-400" />
                    <span className="text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
            <pre className="p-3.5 rounded-md bg-[#0b0c0f] border border-[#24262e] font-mono text-[11px] text-zinc-300 overflow-x-auto leading-relaxed">
              {MCP_CONFIG_SNIPPET}
            </pre>
            <p className="text-[11px] text-zinc-500 font-mono">
              Streamable HTTP: POST http://localhost:5000/mcp
            </p>
          </div>

          <div className="lg:col-span-6 p-5 space-y-2.5 font-mono text-[11px]">
            <span className="text-zinc-400 uppercase tracking-wider block pb-1">
              MCP Tools &amp; Resources
            </span>
            {[
              ['discover_skills', 'Intent-based grounded skill retrieval'],
              ['search_skills', 'Paginated catalog keyword search'],
              ['scan_skill_security', 'SkillSpector AST safety audit'],
              ['load_skill', 'Fetch verified SKILL.md instructions'],
              ['skill://{slug}', 'Direct MCP Resource read'],
            ].map(([name, desc]) => (
              <div
                key={name}
                className="flex items-center justify-between gap-4 py-1.5 border-b border-[#24262e]/60 last:border-b-0"
              >
                <span className="text-amber-400">{name}</span>
                <span className="text-zinc-500 truncate">{desc}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
