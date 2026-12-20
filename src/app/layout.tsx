import type { Metadata } from 'next';
import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import { Navbar } from '@/components/Navbar';
import { Shield } from 'lucide-react';

export const metadata: Metadata = {
  metadataBase: new URL('http://localhost:3000'),
  title: 'AI Skill Registry — Verified Capabilities for Autonomous Agents',
  description:
    'Discover, security-scan, and load SKILL.md capabilities into Claude Code, Cursor, or your own agent via MCP or CLI.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#121316] text-[#f4f4f5] font-sans flex flex-col selection:bg-teal-500/30 selection:text-white antialiased">
        <AuthProvider>
          {/* Subtle Architectural Grid + Top Radial Hairline */}
          <div
            aria-hidden="true"
            className="fixed inset-0 -z-10 pointer-events-none bg-[radial-gradient(ellipse_60%_35%_at_50%_0%,rgba(20,184,166,0.08),transparent)]"
          />

          <Navbar />

          <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8">
            {children}
          </main>

          <footer className="w-full border-t border-[#22242c] bg-[#121316] py-6 text-xs text-zinc-500">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <Shield className="w-3.5 h-3.5 text-teal-400" />
                <span>SkillSpector Static Audit • SHA-256 Provenance • MCP Native</span>
              </div>
              <p className="font-mono text-zinc-500">ai-skill-registry v1.0.0</p>
            </div>
          </footer>
        </AuthProvider>
      </body>
    </html>
  );
}
