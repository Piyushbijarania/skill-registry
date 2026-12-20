'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  Copy,
  Check,
  ExternalLink,
  Layers,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';
import { STARTER_PACKS, buildPackAiPrompt, StarterPack } from '@/lib/starterPacks';

export default function StarterPacksPage() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyPrompt = (pack: StarterPack) => {
    navigator.clipboard.writeText(buildPackAiPrompt(pack));
    setCopiedId(pack.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-10 pb-20 max-w-5xl mx-auto animate-enter">
      {/* Header */}
      <div className="space-y-3 pt-2">
        <p className="font-mono text-xs uppercase tracking-widest text-[#d9661f]">
          Zero Setup · Ready for ChatGPT, Claude &amp; Cursor
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-normal tracking-tight text-[#111216]">
          Creator Starter Packs
        </h1>
        <p className="text-base text-zinc-600 max-w-2xl leading-relaxed">
          Don&apos;t know where to start? Pick a goal-based bundle below. Copy the prompt into
          ChatGPT or Claude in one click—no terminal or coding background required.
        </p>
      </div>

      {/* Starter Packs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {STARTER_PACKS.map((pack) => {
          const promptText = buildPackAiPrompt(pack);
          const encodedPrompt = encodeURIComponent(promptText);
          const isCopied = copiedId === pack.id;

          return (
            <div
              key={pack.id}
              className="rounded-2xl bg-[#faf8f3] border border-[#dedad0] p-6 sm:p-7 flex flex-col justify-between gap-6 hover:border-[#d9661f]/60 transition-colors"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="px-3 py-1 rounded-full bg-[#d9661f]/10 border border-[#d9661f]/25 text-[#d9661f] text-xs font-mono font-semibold">
                    {pack.badge}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-mono text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Safe to run
                  </span>
                </div>

                <div className="space-y-2">
                  <h2 className="font-serif text-2xl font-normal text-[#111216] tracking-tight">
                    {pack.title}
                  </h2>
                  <p className="text-[15px] text-zinc-600 leading-relaxed">
                    {pack.tagline}
                  </p>
                  <p className="text-xs font-mono text-zinc-500">
                    Best for: {pack.audience}
                  </p>
                </div>

                {/* Included Skills */}
                <div className="space-y-2 pt-1">
                  <span className="text-xs font-mono uppercase tracking-wider text-zinc-500 block">
                    Includes {pack.skillSlugs.length} audited skills
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {pack.skillSlugs.map((slug) => (
                      <Link
                        key={slug}
                        href={`/skills/${slug}`}
                        className="px-2.5 py-1 rounded-lg bg-[#f2efe8] hover:bg-[#e8e4da] border border-[#dedad0] text-xs font-mono text-[#111216] hover:text-[#d9661f] transition-colors"
                      >
                        {slug}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              {/* Actions: Copy Prompt + Open in ChatGPT/Claude + Customize */}
              <div className="space-y-2.5 pt-4 border-t border-[#e8e5dc]">
                <button
                  type="button"
                  onClick={() => handleCopyPrompt(pack)}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#d9661f] hover:bg-[#c25615] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                >
                  {isCopied ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Copied! Paste into ChatGPT or Claude</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copy Pack Prompt (1-Click)</span>
                    </>
                  )}
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={`https://chatgpt.com/?q=${encodedPrompt}`}
                    target="_blank"
                    rel="noreferrer"
                    className="py-2 px-3 rounded-xl bg-[#111216] hover:bg-zinc-800 text-white text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span>Open in ChatGPT</span>
                    <ExternalLink className="w-3 h-3 opacity-70" />
                  </a>
                  <a
                    href={`https://claude.ai/new?q=${encodedPrompt}`}
                    target="_blank"
                    rel="noreferrer"
                    className="py-2 px-3 rounded-xl bg-[#f2efe8] hover:bg-[#e8e4da] border border-[#dedad0] text-[#111216] text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <span>Open in Claude</span>
                    <ExternalLink className="w-3 h-3 opacity-60" />
                  </a>
                </div>

                <Link
                  href={`/compose?pack=${pack.id}`}
                  className="pt-1 text-xs font-mono text-[#d9661f] hover:underline inline-flex items-center gap-1"
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>Customize &amp; export bundle in Composer</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
