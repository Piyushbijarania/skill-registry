'use client';

import Link from 'next/link';
import { Logo } from '@/components/Logo';

export function AuthSplitLayout({
  children,
  haikuLines = [
    'Agent wants a skill',
    'Unscanned script from GitHub',
    'SkillSpector says no',
  ],
}: {
  children: React.ReactNode;
  haikuLines?: [string, string, string];
}) {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-[#f5f2eb] text-[#111216] selection:bg-[#d9661f]/20">
      {/* Left Form Column */}
      <div className="lg:col-span-7 flex flex-col justify-between px-6 sm:px-12 py-8">
        <header className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            <Logo className="w-6 h-6" />
            <span className="font-serif text-2xl font-semibold tracking-tight text-[#111216] group-hover:text-[#d9661f] transition-colors">
              skill-registry
            </span>
          </Link>
          <Link
            href="/catalog"
            className="text-sm font-medium text-zinc-600 hover:text-[#111216] transition-colors"
          >
            Browse Catalog →
          </Link>
        </header>

        <main className="w-full max-w-[440px] mx-auto py-10 animate-enter">
          {children}
        </main>

        <footer className="text-xs font-mono text-zinc-500 flex items-center justify-between">
          <span>SkillSpector Audited · MCP Native</span>
          <span>108+ Verified Skills</span>
        </footer>
      </div>

      {/* Right Creative Illustrated Panel (Fly.io inspired) */}
      <div className="hidden lg:flex lg:col-span-5 relative overflow-hidden bg-[#f2d9c2] border-l border-[#dedad0]">
        <img
          src="/images/auth-illustration.jpg"
          alt="AI agent skills emerging from verified crates"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Soft top readability scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-[#2b1d2e]/65 via-[#2b1d2e]/30 to-transparent"
        />

        {/* Haiku Overlay */}
        <div className="relative z-10 p-10 xl:p-12 text-white space-y-4 max-w-md">
          <blockquote className="font-serif text-2xl xl:text-[26px] leading-snug tracking-tight drop-shadow-sm">
            {haikuLines[0]}
            <br />
            {haikuLines[1]}
            <br />
            {haikuLines[2]}
          </blockquote>
          <p className="text-sm font-mono text-amber-100/90">
            — A haiku by <span className="underline underline-offset-4">skill-registry</span>
          </p>
        </div>
      </div>
    </div>
  );
}
