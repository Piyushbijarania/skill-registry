'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ShieldCheck, AlertTriangle, Check, Copy } from 'lucide-react';
import { getPlainSafetySummary } from '@/lib/safetyLabel';

export interface SkillItem {
  id: string;
  slug: string;
  name: string;
  description: string;
  publisher?: {
    id: string;
    displayName: string;
    email: string;
  };
  versions?: Array<{
    version: string;
    license?: string;
    contentHash?: string;
    securityAssessment?: {
      status: string;
      score: number | null;
    } | null;
    qualityAssessment?: {
      score: number | null;
    } | null;
  }>;
  _count?: {
    reviews: number;
    votes: number;
  };
}

export function SkillCard({ skill }: { skill: SkillItem }) {
  const [copied, setCopied] = useState(false);
  const latestVersion = skill.versions?.[0];
  const versionStr = latestVersion?.version || '1.0.0';
  const secStatus = latestVersion?.securityAssessment?.status || 'NOT_SCANNED';
  const secScore = latestVersion?.securityAssessment?.score;
  const safety = getPlainSafetySummary(secStatus, secScore);
  const installCmd = `agy skill add ${skill.slug}@${versionStr}`;

  const handleCopyInstall = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(installCmd);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <Link
      href={`/skills/${skill.slug}`}
      className="group flex flex-col justify-between p-5 rounded-2xl bg-[#faf8f3] border border-[#dedad0] hover:border-[#d9661f]/60 hover:-translate-y-0.5 hover:shadow-md transition-all duration-150"
    >
      <div className="space-y-2.5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-[17px] font-semibold text-[#111216] group-hover:text-[#d9661f] transition-colors tracking-tight truncate">
            {skill.name}
          </h3>

          {secStatus === 'CLEAN' ? (
            <span
              title={safety.detail}
              className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-mono tabular-nums shrink-0"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              {safety.label} · {secScore ?? 100}
            </span>
          ) : secStatus === 'FINDINGS_DETECTED' ? (
            <span
              title={safety.detail}
              className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-xs font-mono tabular-nums shrink-0"
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              {safety.label} · {secScore ?? 0}
            </span>
          ) : (
            <span title={safety.detail} className="text-zinc-400 text-xs font-mono shrink-0">
              {safety.label}
            </span>
          )}
        </div>

        <p className="text-[15px] text-zinc-600 line-clamp-2 leading-relaxed">
          {skill.description}
        </p>
      </div>

      <div className="pt-4 mt-4 border-t border-[#e8e5dc] flex items-center justify-between gap-2 text-[13px] font-mono text-zinc-500 tabular-nums">
        <div className="flex items-center gap-1.5 truncate">
          <span className="text-[#d9661f] font-medium truncate">{skill.slug}</span>
          <span>·</span>
          <span className="text-zinc-600">v{versionStr}</span>
          <span>·</span>
          <span className="uppercase">{latestVersion?.license || 'MIT'}</span>
        </div>

        <button
          type="button"
          onClick={handleCopyInstall}
          className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-zinc-400 hover:text-[#111216] hover:bg-zinc-100 transition-colors shrink-0"
          title={`Copy: ${installCmd}`}
        >
          {copied ? (
            <Check className="w-3.5 h-3.5 text-emerald-600" />
          ) : (
            <Copy className="w-3.5 h-3.5" />
          )}
        </button>
      </div>
    </Link>
  );
}
