'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Search, ArrowRight, Sparkles, Layers } from 'lucide-react';
import { HomeHeroStudio } from '@/components/HomeHeroStudio';
import { SkillCard, SkillItem } from '@/components/SkillCard';
import { skillsApi } from '@/lib/api';

export default function HomePage() {
  const router = useRouter();
  const [heroSearch, setHeroSearch] = useState('');
  const [liveSkills, setLiveSkills] = useState<SkillItem[]>([]);
  const [loadingSkills, setLoadingSkills] = useState(true);

  useEffect(() => {
    let active = true;
    skillsApi
      .list({ limit: 6 })
      .then((res) => {
        if (active && Array.isArray(res.data)) {
          setLiveSkills(res.data);
        }
      })
      .catch(() => {
        // Fallback handled gracefully in UI
      })
      .finally(() => {
        if (active) setLoadingSkills(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (heroSearch.trim()) {
      router.push(`/catalog?q=${encodeURIComponent(heroSearch.trim())}`);
    } else {
      router.push('/catalog');
    }
  };

  return (
    <div className="w-full space-y-24 pb-20 pt-6">
      {/* 1. Focused Hero + Live Registry & MCP Inspector */}
      <section className="animate-enter space-y-10">
        <div className="max-w-3xl mx-auto text-center space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#18191e] border border-[#2a2c35] text-zinc-300 text-[11px] font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-400" />
            <span>MCP-Native Agent Skill Registry</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-[#f4f4f5] leading-[1.08]">
            Verified skills for autonomous agents.
          </h1>

          <p className="text-sm sm:text-base text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            Discover, security-scan, and load <code className="font-mono text-zinc-200">SKILL.md</code>{' '}
            capabilities into Claude Code, Cursor, or your own agent via MCP or CLI.
          </p>

          {/* Search & Primary Actions */}
          <div className="max-w-xl mx-auto pt-2 space-y-3">
            <form onSubmit={handleHeroSearch} className="relative">
              <Search className="w-4 h-4 text-zinc-500 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={heroSearch}
                onChange={(e) => setHeroSearch(e.target.value)}
                placeholder="Search skills (e.g. postgresql, security, docker)..."
                className="w-full pl-11 pr-24 py-3 rounded-xl bg-[#18191e] border border-[#2a2c35] text-sm text-[#f4f4f5] placeholder:text-zinc-500 focus:outline-none focus:border-teal-500/70 focus:ring-1 focus:ring-teal-500/30 font-mono transition-all"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 px-4 py-1.5 rounded-lg bg-teal-500 hover:bg-teal-400 active:scale-[0.98] text-[#121316] text-xs font-semibold transition-all"
              >
                Search
              </button>
            </form>

            <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-zinc-400">
              <Link
                href="/discover"
                className="inline-flex items-center gap-1.5 text-teal-400 hover:text-teal-300 transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>AI Intent Discovery</span>
              </Link>
              <span className="text-zinc-700">•</span>
              <Link
                href="/compose"
                className="inline-flex items-center gap-1.5 hover:text-[#f4f4f5] transition-colors"
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Compose Skill Bundle</span>
              </Link>
            </div>
          </div>
        </div>

        <HomeHeroStudio liveSkills={liveSkills} />
      </section>

      {/* 2. Live Registry Catalog Preview */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#22242c] pb-4">
          <div>
            <span className="text-[11px] font-mono text-teal-400 uppercase tracking-wider">
              Live Registry
            </span>
            <h2 className="text-2xl font-bold tracking-tight text-[#f4f4f5]">
              Audited Packages
            </h2>
          </div>
          <Link
            href="/catalog"
            className="text-xs text-teal-400 hover:text-teal-300 font-mono flex items-center gap-1"
          >
            <span>Browse full catalog</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {loadingSkills ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-52 rounded-xl bg-[#18191e] border border-[#22242c] animate-pulse"
              />
            ))}
          </div>
        ) : liveSkills.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {liveSkills.map((skill) => (
              <SkillCard key={skill.id} skill={skill} />
            ))}
          </div>
        ) : (
          <div className="p-8 rounded-2xl bg-[#18191e] border border-[#22242c] text-center space-y-2">
            <p className="text-sm text-zinc-300 font-medium">
              No public skills loaded yet.
            </p>
            <p className="text-xs text-zinc-500 font-mono">
              Ensure the database is seeded with <code className="text-zinc-300">npm run prisma:seed</code> or open the{' '}
              <Link href="/catalog" className="text-teal-400 underline">
                Catalog
              </Link>
              .
            </p>
          </div>
        )}
      </section>

      {/* 3. How a Skill Enters Your Agent (3-Step Pipeline) */}
      <section className="rounded-2xl bg-[#18191e] border border-[#2a2c35] p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <span className="text-[11px] font-mono text-teal-400 uppercase tracking-wider">
              Verification Pipeline
            </span>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#f4f4f5]">
              From Registry to Agent Runtime
            </h2>
          </div>
          <span className="text-xs font-mono text-zinc-500">
            Zero-trust static verification
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-xl bg-[#121316] border border-[#22242c] space-y-2.5">
            <span className="text-xs font-mono text-teal-400 font-semibold">01 / PUBLISH &amp; HASH</span>
            <h3 className="text-sm font-semibold text-[#f4f4f5]">Immutable SHA-256 Releases</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Every SemVer <code className="font-mono text-zinc-300">SKILL.md</code> release is hashed and stored with publisher identity and license lineage.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-[#121316] border border-[#22242c] space-y-2.5">
            <span className="text-xs font-mono text-teal-400 font-semibold">02 / SKILLSPECTOR AUDIT</span>
            <h3 className="text-sm font-semibold text-[#f4f4f5]">Static Security Scoring</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Automated AST rules scan for destructive shell commands, remote pipe execution, secret leaks, and prompt injection before any agent loads it.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-[#121316] border border-[#22242c] space-y-2.5">
            <span className="text-xs font-mono text-teal-400 font-semibold">03 / MCP OR CLI LOAD</span>
            <h3 className="text-sm font-semibold text-[#f4f4f5]">Live Agent Integration</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Claude Code and Cursor discover, security-scan, and load skills on demand via <code className="font-mono text-zinc-300">stdio</code> or <code className="font-mono text-zinc-300">POST /mcp</code>.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
