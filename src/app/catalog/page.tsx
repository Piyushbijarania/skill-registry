'use client';

import { Suspense, useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { skillsApi } from '@/lib/api';
import { useDebounce } from '@/hooks/useDebounce';
import { SkillCard, SkillItem } from '@/components/SkillCard';
import {
  Search,
  Package,
  RefreshCw,
  X,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Filter,
} from 'lucide-react';

const CATALOG_CATEGORIES: Array<{ id: string; label: string; query: string }> = [
  { id: 'all', label: 'All', query: '' },
  { id: 'security', label: 'Security & Web3', query: 'security' },
  { id: 'gamedev', label: 'Game Dev', query: 'godot' },
  { id: 'media', label: 'Video & Media', query: 'video' },
  { id: 'frontend', label: 'Frontend & UI', query: 'react' },
  { id: 'learning', label: 'Learning & Docs', query: 'socratic' },
  { id: 'backend', label: 'Backend & Infra', query: 'docker' },
];

function CatalogContent() {
  const searchParams = useSearchParams();
  const initialCat = searchParams.get('cat') || 'all';
  const catObj = CATALOG_CATEGORIES.find((c) => c.id === initialCat);
  const initialQuery = searchParams.get('q') || catObj?.query || '';
  const [activeCat, setActiveCat] = useState(initialCat);
  const [searchTerm, setSearchTerm] = useState(initialQuery);
  const debouncedSearch = useDebounce(searchTerm, 300);

  const [skills, setSkills] = useState<SkillItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  // Filter option: 'all' | 'clean_only'
  const [filterMode, setFilterMode] = useState<'all' | 'clean_only'>('all');

  const fetchSkills = async (searchQuery: string, pageNum: number) => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await skillsApi.list({
        search: searchQuery,
        page: pageNum,
        limit: 12,
      });

      setSkills(res.data);
      if (res.meta) {
        setTotalPages(res.meta.totalPages || 1);
        setTotalCount(res.meta.totalCount || res.data.length);
      }
    } catch (err: any) {
      console.error('Failed to load catalog:', err);
      setError(err.message || 'Unable to connect to registry backend.');
    } finally {
      setIsLoading(false);
    }
  };

  // Sync if URL query param changes
  useEffect(() => {
    const q = searchParams.get('q');
    const cat = searchParams.get('cat');
    if (cat) {
      const match = CATALOG_CATEGORIES.find((c) => c.id === cat);
      if (match) {
        setActiveCat(cat);
        setSearchTerm(match.query);
        setPage(1);
        return;
      }
    }
    if (q !== null && q !== searchTerm) {
      setActiveCat('all');
      setSearchTerm(q);
      setPage(1);
    }
  }, [searchParams]);

  // Fetch when debounced search or page changes
  useEffect(() => {
    fetchSkills(debouncedSearch, page);
  }, [debouncedSearch, page]);

  // Client-side filtering when "clean_only" is active
  const displayedSkills = filterMode === 'clean_only'
    ? skills.filter((s) => {
        const sec = s.versions?.[0]?.securityAssessment;
        return sec?.status === 'CLEAN' && (sec?.score === null || sec?.score === 100);
      })
    : skills;

  return (
    <div className="space-y-6 pb-20 animate-enter">
      {/* Package Registry Search & Header */}
      <div className="p-6 sm:p-7 rounded-2xl bg-[#faf8f3] border border-[#dedad0] space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono text-[#d9661f]">
              <Package className="w-4 h-4" />
              <span>PACKAGE REGISTRY CATALOG</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-normal tracking-tight text-[#111216]">
              Search Agent Skills
            </h1>
          </div>

          {/* Quick Count */}
          <div className="text-xs font-mono text-zinc-600 bg-[#f2efe8] px-3 py-1.5 rounded-full border border-[#dedad0] self-start sm:self-center tabular-nums">
            <span className="text-[#d9661f] font-semibold">{totalCount}</span> packages indexed
          </div>
        </div>

        {/* Search Input */}
        <div className="relative">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setPage(1);
            }}
            placeholder="Search packages by keyword, capability (e.g. solidity, godot, ffmpeg, react)..."
            className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-[#f2efe8] border border-[#dedad0] text-sm text-[#111216] placeholder:text-zinc-400 focus:outline-none focus:border-[#d9661f] focus:ring-1 focus:ring-[#d9661f]/25 font-mono transition-colors"
          />
          {searchTerm && (
            <button
              onClick={() => {
                setSearchTerm('');
                setPage(1);
              }}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1 text-xs font-mono">
          {CATALOG_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setActiveCat(cat.id);
                setSearchTerm(cat.query);
                setPage(1);
              }}
              className={`px-3 py-1 rounded-full border transition-colors ${
                activeCat === cat.id
                  ? 'bg-[#d9661f] text-white font-semibold border-[#d9661f]'
                  : 'bg-[#f2efe8] text-zinc-600 border-[#dedad0] hover:text-[#111216] hover:border-zinc-300'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-zinc-100 text-xs font-mono">
          <div className="flex items-center gap-2">
            <span className="text-zinc-500 flex items-center gap-1">
              <Filter className="w-3.5 h-3.5" />
              Filter:
            </span>
            <button
              onClick={() => setFilterMode('all')}
              className={`px-3 py-1 rounded-lg border transition-colors ${
                filterMode === 'all'
                  ? 'bg-[#111216] text-white font-semibold border-[#111216]'
                  : 'bg-[#f2efe8] text-zinc-600 border-[#dedad0] hover:text-[#111216]'
              }`}
            >
              All Packages
            </button>
            <button
              onClick={() => setFilterMode('clean_only')}
              className={`px-3 py-1 rounded-lg border transition-colors flex items-center gap-1 ${
                filterMode === 'clean_only'
                  ? 'bg-[#111216] text-white font-semibold border-[#111216]'
                  : 'bg-[#f2efe8] text-zinc-600 border-[#dedad0] hover:text-[#111216]'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              100% Clean Security
            </button>
          </div>

          <button
            onClick={() => fetchSkills(debouncedSearch, page)}
            className="px-3 py-1 rounded-lg bg-[#f2efe8] hover:bg-zinc-100 border border-[#dedad0] text-zinc-600 hover:text-[#111216] flex items-center gap-1.5 transition-colors"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin text-[#d9661f]' : ''}`} />
            <span>Reload</span>
          </button>
        </div>
      </div>

      {/* Error Notice */}
      {error && (
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center justify-between">
          <span>{error}</span>
          <button
            onClick={() => fetchSkills(debouncedSearch, page)}
            className="underline underline-offset-2 hover:text-rose-900"
          >
            Retry
          </button>
        </div>
      )}

      {/* Package Results Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div
              key={n}
              className="h-44 rounded-2xl bg-[#faf8f3] border border-[#dedad0] animate-pulse p-5 space-y-3"
            >
              <div className="h-4 bg-zinc-100 rounded w-1/3" />
              <div className="h-6 bg-zinc-100 rounded w-2/3" />
              <div className="h-8 bg-zinc-100 rounded w-full" />
            </div>
          ))}
        </div>
      ) : displayedSkills.length === 0 ? (
        <div className="text-center py-16 space-y-3 rounded-2xl border border-dashed border-zinc-300 bg-[#faf8f3]">
          <Package className="w-8 h-8 text-zinc-400 mx-auto" />
          <p className="text-sm font-medium text-[#111216]">
            No packages found matching &quot;{searchTerm}&quot;
          </p>
          <p className="text-xs text-zinc-500 max-w-sm mx-auto font-mono">
            Try searching for &quot;solidity&quot;, &quot;godot&quot;, &quot;docker&quot;, or &quot;react&quot;.
          </p>
          {searchTerm && (
            <button
              onClick={() => {
                setSearchTerm('');
                setActiveCat('all');
                setPage(1);
              }}
              className="text-xs text-[#d9661f] hover:underline pt-2 font-mono inline-block"
            >
              Clear search query
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {displayedSkills.map((skill) => (
            <SkillCard key={skill.id} skill={skill} />
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-3 pt-6 border-t border-[#dedad0]">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1 || isLoading}
            className="p-2 rounded-lg bg-[#faf8f3] border border-[#dedad0] text-zinc-600 hover:text-[#111216] disabled:opacity-30 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-xs font-mono text-zinc-500 tabular-nums">
            Page {page} of {totalPages}
          </span>
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages || isLoading}
            className="p-2 rounded-lg bg-[#faf8f3] border border-[#dedad0] text-zinc-600 hover:text-[#111216] disabled:opacity-30 transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}

export default function CatalogPage() {
  return (
    <Suspense
      fallback={
        <div className="py-20 text-center text-xs font-mono text-zinc-500 animate-pulse">
          Loading catalog...
        </div>
      }
    >
      <CatalogContent />
    </Suspense>
  );
}
