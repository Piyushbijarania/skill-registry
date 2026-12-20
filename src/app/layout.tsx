import type { Metadata } from 'next';
import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import { AppShell } from '@/components/AppShell';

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
      <body className="min-h-screen bg-[#08090b] text-[#f4f4f5] font-sans selection:bg-[#e07a2b]/30 selection:text-white antialiased">
        <AuthProvider>
          <AppShell>{children}</AppShell>
        </AuthProvider>
      </body>
    </html>
  );
}
