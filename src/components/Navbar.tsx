'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { Logo } from '@/components/Logo';
import {
  Search,
  Sparkles,
  Layers,
  Github,
  LogOut,
  User as UserIcon,
  Compass,
} from 'lucide-react';

export function Navbar() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [navSearch, setNavSearch] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (navSearch.trim()) {
      router.push(`/catalog?q=${encodeURIComponent(navSearch.trim())}`);
    } else {
      router.push('/catalog');
    }
  };

  const navLinkClass = (href: string, accent = false) => {
    const active = pathname === href || pathname.startsWith(`${href}/`);
    if (active) {
      return 'px-2.5 py-1.5 rounded-md bg-[#1f2127] text-[#f4f4f5] border border-[#2e3039] transition-colors flex items-center gap-1.5';
    }
    if (accent) {
      return 'px-2.5 py-1.5 rounded-md text-teal-400 hover:text-teal-300 hover:bg-teal-500/10 transition-colors flex items-center gap-1.5';
    }
    return 'px-2.5 py-1.5 rounded-md text-zinc-400 hover:text-[#f4f4f5] hover:bg-[#18191e] transition-colors flex items-center gap-1.5';
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#22242c] bg-[#121316]/90 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
          <div className="p-1.5 rounded-lg bg-[#18191e] border border-[#2e3039] flex items-center justify-center group-hover:border-teal-500/50 transition-colors">
            <Logo className="w-5 h-5" />
          </div>
          <div className="flex items-center gap-2">
            <span className="font-semibold tracking-tight text-[#f4f4f5] group-hover:text-white transition-colors text-sm">
              skill-registry
            </span>
            <span className="hidden lg:inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-teal-500/10 border border-teal-500/20 text-[10px] text-teal-400 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400" />
              MCP
            </span>
          </div>
        </Link>

        {/* Global Command Search */}
        <form
          onSubmit={handleSearchSubmit}
          className="flex-1 max-w-md mx-2 hidden sm:flex items-center"
        >
          <div className="relative w-full">
            <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              ref={searchInputRef}
              type="text"
              value={navSearch}
              onChange={(e) => setNavSearch(e.target.value)}
              placeholder="Search skills, publishers, or slugs..."
              className="w-full pl-9 pr-14 py-1.5 rounded-lg bg-[#18191e] border border-[#2a2c35] text-xs text-[#f4f4f5] placeholder:text-zinc-500 focus:outline-none focus:border-teal-500/70 focus:ring-1 focus:ring-teal-500/30 transition-all font-mono"
            />
            {navSearch.trim() ? (
              <button
                type="submit"
                className="absolute right-1 top-1/2 -translate-y-1/2 px-2 py-0.5 rounded bg-teal-500 text-[#121316] text-[10px] font-semibold transition-colors"
              >
                Go
              </button>
            ) : (
              <kbd className="absolute right-2.5 top-1/2 -translate-y-1/2 px-1.5 py-0.5 rounded bg-[#22242c] border border-[#2e3039] text-[10px] font-mono text-zinc-500 pointer-events-none">
                /
              </kbd>
            )}
          </div>
        </form>

        {/* Navigation Links */}
        <nav className="flex items-center gap-1 text-xs font-medium shrink-0">
          <Link href="/catalog" className={navLinkClass('/catalog')}>
            <Compass className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Catalog</span>
          </Link>
          <Link href="/discover" className={navLinkClass('/discover', true)}>
            <Sparkles className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Discover</span>
          </Link>
          <Link href="/compose" className={navLinkClass('/compose')}>
            <Layers className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Compose</span>
          </Link>
        </nav>

        {/* Right Actions: GitHub & Auth */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="https://github.com/Piyushbijarania/skill-registry"
            target="_blank"
            rel="noreferrer"
            className="p-1.5 text-zinc-400 hover:text-[#f4f4f5] hover:bg-[#18191e] rounded-md transition-colors"
            title="GitHub Repository"
          >
            <Github className="w-4 h-4" />
          </a>

          {user ? (
            <div className="flex items-center gap-1.5">
              <div className="flex items-center gap-2 px-2 py-1 rounded-lg bg-[#18191e] border border-[#2e3039] text-xs">
                <div className="w-4 h-4 rounded-full bg-teal-500/20 text-teal-400 flex items-center justify-center">
                  <UserIcon className="w-2.5 h-2.5" />
                </div>
                <span className="font-medium text-[#f4f4f5] text-xs hidden sm:inline">
                  {user.displayName}
                </span>
                <span className="text-[10px] px-1.5 py-0.2 rounded bg-[#262830] text-teal-400 uppercase font-mono">
                  {user.role}
                </span>
              </div>
              <button
                onClick={logout}
                className="p-1.5 text-zinc-400 hover:text-rose-400 hover:bg-[#18191e] rounded-md transition-colors"
                title="Log out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-1.5">
              <Link
                href="/auth/login"
                className="text-xs font-medium px-2.5 py-1.5 rounded-lg bg-[#18191e] hover:bg-[#262830] text-zinc-300 border border-[#2e3039] transition-colors"
              >
                Sign in
              </Link>
              <Link
                href="/auth/register"
                className="text-xs font-semibold px-2.5 py-1.5 rounded-lg bg-teal-500 hover:bg-teal-400 text-[#121316] transition-colors"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
