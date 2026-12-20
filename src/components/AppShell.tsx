'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { Logo } from '@/components/Logo';
import {
  Compass,
  Sparkles,
  Layers,
  BookOpen,
  PanelLeft,
  Search,
  LogOut,
  User as UserIcon,
  X,
  Package,
  UploadCloud,
  Boxes,
} from 'lucide-react';

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();

  const [collapsed, setCollapsed] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);

  const isAuthPage = pathname.startsWith('/auth/');
  const isLandingPage = pathname === '/';

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = document.activeElement?.tagName;
      if (e.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA') {
        e.preventDefault();
        setSearchOpen(true);
        setTimeout(() => searchInputRef.current?.focus(), 20);
      } else if (e.key === 'Escape' && searchOpen) {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [searchOpen]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchOpen(false);
    if (searchQuery.trim()) {
      router.push(`/catalog?q=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      router.push('/catalog');
    }
  };

  if (isLandingPage || isAuthPage) {
    return <>{children}</>;
  }

  const navItems = [
    { href: '/', label: 'Home', icon: Package },
    { href: '/packs', label: 'Starter Packs', icon: Boxes },
    { href: '/catalog', label: 'Catalog', icon: Compass },
    { href: '/discover', label: 'AI Discovery', icon: Sparkles },
    { href: '/compose', label: 'Composer', icon: Layers },
    { href: '/publish', label: 'Publish & Scan', icon: UploadCloud },
  ];

  return (
    <div className="h-screen overflow-hidden bg-[#e7e4dc] text-[#111216] flex p-0 sm:p-2.5 gap-0 sm:gap-2.5">
      {/* Fixed Left Sidebar Rail (never auto-collapses on scroll) */}
      <aside
        className={`hidden md:flex flex-col justify-between shrink-0 h-full py-5 px-3 transition-all duration-200 ${
          collapsed ? 'w-16' : 'w-56'
        }`}
      >
        <div className="space-y-6">
          {/* Top Brand + Manual Collapse Toggle */}
          <div className={`flex items-center ${collapsed ? 'justify-center' : 'justify-between px-1.5'}`}>
            {!collapsed && (
              <Link href="/" className="flex items-center gap-2 group">
                <Logo className="w-5 h-5" />
                <span className="font-serif font-semibold tracking-tight text-lg text-[#111216] group-hover:text-[#d9661f] transition-colors">
                  skill-registry
                </span>
              </Link>
            )}
            <button
              type="button"
              onClick={() => setCollapsed((prev) => !prev)}
              className="p-1.5 rounded-md text-zinc-500 hover:text-[#111216] hover:bg-zinc-200/70 transition-colors"
              title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {collapsed ? <Logo className="w-4 h-4" /> : <PanelLeft className="w-4 h-4" />}
            </button>
          </div>

          {/* Primary Nav */}
          <nav className="space-y-1">
            {navItems.map(({ href, label, icon: Icon }) => {
              const active =
                href === '/'
                  ? pathname === '/'
                  : pathname === href || pathname.startsWith(`${href}/`);
              return (
                <Link
                  key={href}
                  href={href}
                  title={collapsed ? label : undefined}
                  className={`flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                    collapsed ? 'justify-center' : ''
                  } ${
                    active
                      ? 'bg-[#faf8f3] text-[#111216] border border-[#dad6cb] shadow-xs'
                      : 'text-zinc-600 hover:text-[#111216] hover:bg-[#dedad0]/60 border border-transparent'
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-[#d9661f]' : 'text-zinc-500'}`} />
                  {!collapsed && <span>{label}</span>}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Meta & Account */}
        <div className="space-y-1 pt-4 border-t border-zinc-200">
          <a
            href="https://github.com/Piyushbijarania/skill-registry"
            target="_blank"
            rel="noreferrer"
            title={collapsed ? 'GitHub & Docs' : undefined}
            className={`flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm text-zinc-600 hover:text-[#111216] hover:bg-zinc-200/60 transition-colors ${
              collapsed ? 'justify-center' : ''
            }`}
          >
            <BookOpen className="w-4 h-4 shrink-0 text-zinc-500" />
            {!collapsed && <span>GitHub</span>}
          </a>

          {user ? (
            <div
              className={`flex items-center ${
                collapsed ? 'justify-center' : 'justify-between px-2.5'
              } py-2 rounded-lg text-sm text-[#111216]`}
            >
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-5 h-5 rounded-full bg-[#d9661f] text-white flex items-center justify-center shrink-0 font-bold text-[11px]">
                  {user.displayName?.[0]?.toUpperCase() || <UserIcon className="w-3 h-3" />}
                </div>
                {!collapsed && <span className="truncate font-medium">{user.displayName}</span>}
              </div>
              {!collapsed && (
                <button
                  type="button"
                  onClick={logout}
                  className="p-1 text-zinc-500 hover:text-rose-600 transition-colors"
                  title="Log out"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          ) : (
            <Link
              href="/auth/login"
              title={collapsed ? 'Sign in' : undefined}
              className={`flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm text-zinc-600 hover:text-[#111216] hover:bg-zinc-200/60 transition-colors ${
                collapsed ? 'justify-center' : ''
              }`}
            >
              <div className="w-5 h-5 rounded-full bg-white border border-zinc-200 flex items-center justify-center shrink-0">
                <UserIcon className="w-3 h-3 text-[#d9661f]" />
              </div>
              {!collapsed && <span>Sign in</span>}
            </Link>
          )}
        </div>
      </aside>

      {/* Main Rounded Scrollable Warm-Stone Workspace Canvas (eye-friendly, non-glare) */}
      <div className="flex-1 min-w-0 h-full overflow-y-auto sm:rounded-2xl bg-[#f3f0e8] border border-[#dad6cb] relative flex flex-col">
        {/* Mobile Top Bar + Desktop Floating Search Pill */}
        <div className="relative z-20 flex items-center justify-between md:justify-end px-5 sm:px-8 pt-4">
          <div className="flex md:hidden items-center gap-3">
            <Link href="/" className="flex items-center gap-2">
              <Logo className="w-5 h-5" />
              <span className="font-serif font-semibold text-base text-[#111216]">skill-registry</span>
            </Link>
            <div className="flex items-center gap-1 text-sm text-zinc-600">
              <Link href="/packs" className="px-2 py-1 hover:text-[#111216]">Packs</Link>
              <Link href="/catalog" className="px-2 py-1 hover:text-[#111216]">Catalog</Link>
              <Link href="/discover" className="px-2 py-1 hover:text-[#111216]">Discover</Link>
              <Link href="/compose" className="px-2 py-1 hover:text-[#111216]">Compose</Link>
              <Link href="/publish" className="px-2 py-1 hover:text-[#111216]">Publish</Link>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setSearchOpen(true);
              setTimeout(() => searchInputRef.current?.focus(), 20);
            }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white hover:bg-zinc-50 border border-zinc-200 text-zinc-500 hover:text-[#111216] text-xs transition-colors shadow-2xs"
            title="Quick search (/)"
          >
            <Search className="w-3.5 h-3.5" />
            <kbd className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-zinc-100 border border-zinc-200 text-zinc-600">
              /
            </kbd>
          </button>
        </div>

        {/* Command Search Modal */}
        {searchOpen && (
          <div
            className="fixed inset-0 z-50 bg-black/30 backdrop-blur-xs flex items-start justify-center pt-24 px-4"
            onClick={() => setSearchOpen(false)}
          >
            <form
              onSubmit={handleSearchSubmit}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-2xl bg-white border border-zinc-200 shadow-2xl overflow-hidden"
            >
              <div className="flex items-center px-4 py-3.5 gap-3">
                <Search className="w-4 h-4 text-[#d9661f] shrink-0" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search 108+ skills, creators, or slugs..."
                  className="flex-1 bg-transparent text-sm text-[#111216] placeholder:text-zinc-400 focus:outline-none font-mono"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="p-1 text-zinc-400 hover:text-zinc-700"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="px-4 py-2 bg-[#fafafa] border-t border-zinc-200 flex items-center justify-between text-[11px] font-mono text-zinc-500">
                <span>Press Enter to search catalog</span>
                <span>ESC to close</span>
              </div>
            </form>
          </div>
        )}

        {/* Page Content */}
        <main className="relative z-10 flex-1 w-full max-w-5xl mx-auto px-6 sm:px-10 py-8">
          {children}
        </main>
      </div>
    </div>
  );
}
