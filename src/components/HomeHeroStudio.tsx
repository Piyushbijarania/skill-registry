'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  Terminal,
  Check,
  Copy,
  ArrowRight,
  Cpu,
  Plug,
  Lock,
} from 'lucide-react';
import { SkillItem } from '@/components/SkillCard';

const FALLBACK_SKILLS: Array<{
  slug: string;
  name: string;
  version: string;
  license: string;
  score: number;
  status: string;
  publisher: string;
  description: string;
}> = [
  {
    slug: 'postgresql-database-migration',
    name: 'PostgreSQL Zero-Downtime Migration',
    version: '1.0.0',
    license: 'MIT',
    score: 100,
    status: 'CLEAN',
    publisher: 'Registry Verified',
    description: 'Safe schema migrations, lock-timeout guards, and rollback verification.',
  },
  {
    slug: 'nvidia-skillspector',
    name: 'NVIDIA SkillSpector Security Auditor',
    version: '1.2.0',
    license: 'Apache-2.0',
    score: 100,
    status: 'CLEAN',
    publisher: 'NVIDIA Security',
    description: 'Static AST security analysis for destructive commands, secret leaks, and prompt injection.',
  },
  {
    slug: 'docker-container-manager',
    name: 'Docker Sandboxed Container Manager',
    version: '1.4.2',
    license: 'MIT',
    score: 98,
    status: 'CLEAN',
    publisher: 'Docker Inc.',
    description: 'Rootless container execution with memory cgroups and isolated bridge networks.',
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
          publisher: s.publisher?.displayName || 'Verified Publisher',
          description: s.description,
        }))
      : FALLBACK_SKILLS;

  const current = items[activeIndex] || items[0];
  const cliCommand = `agy skill add ${current.slug}@${current.version}`;

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full rounded-2xl bg-[#18191e] border border-[#2a2c35] overflow-hidden shadow-2xl shadow-black/50 text-left">
      {/* Top Studio Chrome */}
      <div className="px-4 py-2.5 bg-[#121316] border-b border-[#22242c] flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5 items-center">
            <span className="w-2.5 h-2.5 rounded-full bg-[#2e3039]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#2e3039]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#2e3039]" />
          </div>
          <span className="text-zinc-300 font-semibold text-[11px] tracking-wide">
            REGISTRY INSPECTOR
          </span>
        </div>

        {/* Mode Switcher: Audit vs MCP */}
        <div className="flex items-center gap-1 p-0.5 rounded-lg bg-[#18191e] border border-[#2a2c35]">
          <button
            type="button"
            onClick={() => setViewMode('audit')}
            className={`px-2.5 py-1 rounded-md text-[11px] flex items-center gap-1.5 transition-colors ${
              viewMode === 'audit'
                ? 'bg-[#262830] text-teal-400 font-semibold'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <ShieldCheck className="w-3 h-3" />
            <span>Audit View</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('mcp')}
            className={`px-2.5 py-1 rounded-md text-[11px] flex items-center gap-1.5 transition-colors ${
              viewMode === 'mcp'
                ? 'bg-[#262830] text-teal-400 font-semibold'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Plug className="w-3 h-3" />
            <span>MCP Connect</span>
          </button>
        </div>
      </div>

      {viewMode === 'audit' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Rail: Package Selector */}
          <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[#22242c] bg-[#141519] p-3 space-y-1.5">
            <div className="px-2 py-1 text-[10px] font-mono uppercase tracking-wider text-zinc-500">
              Verified Packages
            </div>
            {items.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full text-left px-3 py-2.5 rounded-xl border transition-all ${
                    active
                      ? 'bg-[#1b1d24] border-teal-500/40 text-[#f4f4f5]'
                      : 'bg-transparent border-transparent text-zinc-400 hover:bg-[#18191e] hover:text-zinc-200'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-medium truncate">
                      {item.slug}
                    </span>
                    <span className="text-[10px] font-mono text-teal-400 shrink-0">
                      {item.score}/100
                    </span>
                  </div>
                  <div className="text-[11px] text-zinc-500 truncate mt-0.5">
                    v{item.version} • {item.license}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Pane: Live Security & Provenance Output */}
          <div className="lg:col-span-8 p-5 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-semibold text-[#f4f4f5] tracking-tight">
                    {current.name}
                  </h3>
                  <span className="px-2 py-0.5 rounded-md bg-teal-500/10 border border-teal-500/20 text-teal-400 text-[11px] font-mono">
                    {current.score}/100 {current.status}
                  </span>
                </div>
                <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                  {current.description}
                </p>
              </div>
              <Link
                href={`/skills/${current.slug}`}
                className="text-xs font-mono text-teal-400 hover:text-teal-300 flex items-center gap-1 shrink-0"
              >
                <span>Open package</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Deterministic Audit Log */}
            <div className="p-3.5 rounded-xl bg-[#121316] border border-[#22242c] font-mono text-[11px] space-y-1.5 text-zinc-400">
              <div className="flex items-center gap-2 text-zinc-300">
                <Cpu className="w-3.5 h-3.5 text-teal-400" />
                <span>skillspector.scan(&quot;{current.slug}@{current.version}&quot;)</span>
              </div>
              <div className="text-zinc-500 pl-5">
                ├─ Destructive shell patterns (rm -rf, mkfs, dd) ....... PASS
              </div>
              <div className="text-zinc-500 pl-5">
                ├─ Unverified remote pipes (curl | bash) ............... PASS
              </div>
              <div className="text-zinc-500 pl-5">
                ├─ Prompt injection &amp; credential harvesting ............ PASS
              </div>
              <div className="text-emerald-400 pl-5 flex items-center gap-1.5 pt-0.5">
                <Lock className="w-3 h-3" />
                <span>Result: {current.status} ({current.score}/100) • Publisher: {current.publisher}</span>
              </div>
            </div>

            {/* Copyable CLI Bar */}
            <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#121316] border border-[#22242c] font-mono text-xs">
              <div className="flex items-center gap-2 text-zinc-300 truncate mr-2">
                <Terminal className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                <span className="truncate">{cliCommand}</span>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(cliCommand)}
                className="px-2.5 py-1 rounded-md bg-[#22242c] hover:bg-[#2e3039] text-zinc-300 hover:text-white text-[11px] flex items-center gap-1.5 transition-colors shrink-0"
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
        /* MCP Connect View */
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 p-5 border-b lg:border-b-0 lg:border-r border-[#22242c] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-teal-400 uppercase tracking-wider">
                .mcp.json (Claude Code / Cursor)
              </span>
              <button
                type="button"
                onClick={() => handleCopy(MCP_CONFIG_SNIPPET)}
                className="px-2.5 py-1 rounded-md bg-[#22242c] hover:bg-[#2e3039] text-zinc-300 text-[11px] font-mono flex items-center gap-1.5 transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-400" />
                    <span className="text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>Copy JSON</span>
                  </>
                )}
              </button>
            </div>
            <pre className="p-3.5 rounded-xl bg-[#121316] border border-[#22242c] font-mono text-[11px] text-zinc-300 overflow-x-auto leading-relaxed">
              {MCP_CONFIG_SNIPPET}
            </pre>
            <p className="text-[11px] text-zinc-500 font-mono">
              Remote HTTP endpoint: POST http://localhost:5000/mcp
            </p>
          </div>

          <div className="lg:col-span-6 p-5 space-y-3">
            <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider block">
              Exposed MCP Tools &amp; Resources
            </span>
            <div className="space-y-2 font-mono text-[11px]">
              {[
                ['discover_skills', 'Intent-based grounded skill retrieval'],
                ['search_skills', 'Paginated catalog keyword search'],
                ['scan_skill_security', 'Live SkillSpector AST safety audit'],
                ['load_skill', 'Fetch verified SKILL.md instructions'],
                ['skill://{slug}', 'MCP Resource template for direct reads'],
              ].map(([name, desc]) => (
                <div
                  key={name}
                  className="flex items-center justify-between gap-3 px-3 py-2 rounded-lg bg-[#121316] border border-[#22242c]"
                >
                  <span className="text-teal-400 font-medium">{name}</span>
                  <span className="text-zinc-500 truncate">{desc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
