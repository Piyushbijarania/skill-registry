'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ChevronDown,
  Copy,
  Check,
  Terminal,
  Plug,
  ShieldCheck,
  ArrowRight,
  Code2,
} from 'lucide-react';
import { SkillItem } from '@/components/SkillCard';

export function SkillExpandableRow({ skill }: { skill: SkillItem }) {
  const [expanded, setExpanded] = useState(false);
  const [mode, setMode] = useState<'cli' | 'mcp'>('cli');
  const [copied, setCopied] = useState(false);

  const latestVersion = skill.versions?.[0];
  const versionStr = latestVersion?.version || '1.0.0';
  const license = latestVersion?.license || 'MIT';
  const secStatus = latestVersion?.securityAssessment?.status || 'CLEAN';
  const secScore = latestVersion?.securityAssessment?.score ?? 100;
  const qualityScore = latestVersion?.qualityAssessment?.score ?? 95;
  const publisherName = skill.publisher?.displayName || 'Verified';

  const cliSnippet = `agy skill add ${skill.slug}@${versionStr}`;
  const mcpSnippet = `{
  "method": "tools/call",
  "params": {
    "name": "load_skill",
    "arguments": { "slug": "${skill.slug}" }
  }
}`;

  const activeSnippet = mode === 'cli' ? cliSnippet : mcpSnippet;

  const handleCopy = () => {
    navigator.clipboard.writeText(activeSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="space-y-3">
      {/* Above-Card Title Row (Wafer style) */}
      <div className="flex items-center justify-between px-1">
        <Link
          href={`/skills/${skill.slug}`}
          className="flex items-center gap-2.5 group"
        >
          <span className="w-6 h-6 rounded-md bg-[#1a1c23] border border-[#2a2c35] flex items-center justify-center text-[11px] font-mono font-bold text-amber-400">
            {skill.name.charAt(0).toUpperCase()}
          </span>
          <span className="text-[15px] font-medium text-[#f4f4f5] group-hover:text-amber-400 transition-colors">
            {skill.name}
          </span>
        </Link>

        <span className="inline-flex items-center gap-1 text-xs font-mono text-emerald-400 tabular-nums">
          <ShieldCheck className="w-3.5 h-3.5" />
          {secScore}/100
        </span>
      </div>

      {/* Main Frosted Card */}
      <div className="rounded-2xl bg-[#181a20]/85 border border-[#262832] hover:border-[#323542] transition-colors overflow-hidden">
        <div className="p-6 space-y-5">
          <div className="flex items-start justify-between gap-5">
            <div className="space-y-3 min-w-0">
              <p className="text-sm text-zinc-300 leading-relaxed">
                {skill.description}
              </p>

              <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-zinc-400">
                <span className="inline-flex items-center gap-1">
                  <Code2 className="w-3 h-3 text-amber-400/80" />
                  {skill.slug}
                </span>
                <span className="text-zinc-600">·</span>
                <span>{publisherName}</span>
                <span className="text-zinc-600">·</span>
                <span className="text-zinc-400">MCP Ready</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              aria-label="Toggle quick run snippet"
              className="w-7 h-7 rounded-full bg-[#22252e] hover:bg-[#2c303c] border border-[#323543] flex items-center justify-center text-zinc-300 transition-colors shrink-0"
            >
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  expanded ? 'rotate-180' : ''
                }`}
              />
            </button>
          </div>

          {/* 4-Column Metric Strip */}
          <div className="grid grid-cols-4 gap-4 pt-4 border-t border-[#242630]/80 tabular-nums">
            <div>
              <span className="block text-[11px] font-mono text-zinc-500">Version</span>
              <span className="text-[15px] font-medium text-[#f4f4f5] font-mono">v{versionStr}</span>
            </div>
            <div>
              <span className="block text-[11px] font-mono text-zinc-500">Security</span>
              <span className="text-[15px] font-medium text-emerald-400 font-mono">{secStatus}</span>
            </div>
            <div>
              <span className="block text-[11px] font-mono text-zinc-500">Quality</span>
              <span className="text-[15px] font-medium text-[#f4f4f5] font-mono">{qualityScore}/100</span>
            </div>
            <div className="text-right">
              <span className="block text-[11px] font-mono text-zinc-500">License</span>
              <span className="text-[15px] font-medium text-[#f4f4f5] font-mono uppercase">{license}</span>
            </div>
          </div>
        </div>

        {/* Expandable "Copy & Run" Drawer (Screenshot 5) */}
        {expanded && (
          <div className="bg-[#121318] border-t border-[#262832] p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
              <div className="flex items-center gap-2">
                <span className="text-zinc-400 text-[11px]">Copy &amp; Run</span>
                <div className="inline-flex items-center rounded-md bg-[#181a20] border border-[#262832] p-0.5">
                  <button
                    type="button"
                    onClick={() => setMode('cli')}
                    className={`px-2 py-0.5 rounded text-[11px] inline-flex items-center gap-1 transition-colors ${
                      mode === 'cli' ? 'bg-[#262832] text-amber-400' : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    <Terminal className="w-3 h-3" />
                    CLI
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('mcp')}
                    className={`px-2 py-0.5 rounded text-[11px] inline-flex items-center gap-1 transition-colors ${
                      mode === 'mcp' ? 'bg-[#262832] text-amber-400' : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    <Plug className="w-3 h-3" />
                    MCP
                  </button>
                </div>
              </div>

              <Link
                href={`/skills/${skill.slug}`}
                className="text-[11px] text-amber-400 hover:text-amber-300 inline-flex items-center gap-1"
              >
                <span>Open SKILL.md</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            <div className="relative rounded-lg bg-[#0b0c0f] border border-[#22242c] p-3 font-mono text-xs text-zinc-300 overflow-x-auto">
              <pre className="pr-8 leading-relaxed">{activeSnippet}</pre>
              <button
                type="button"
                onClick={handleCopy}
                className="absolute right-2.5 bottom-2.5 p-1.5 rounded bg-[#181a20] hover:bg-[#24262e] border border-[#2a2c35] text-zinc-400 hover:text-white transition-colors"
                title="Copy snippet"
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
