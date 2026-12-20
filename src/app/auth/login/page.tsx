'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { Lock, Mail, ArrowRight, AlertCircle, ShieldCheck, Layers } from 'lucide-react';
import { AuthSplitLayout } from '@/components/AuthSplitLayout';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      await login(email, password);
      router.push('/catalog');
    } catch (err: any) {
      setError(err.message || 'Failed to sign in. Please verify your credentials.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthSplitLayout>
      <div className="w-full rounded-2xl bg-[#faf8f3] border border-[#dedad0] shadow-sm p-7 sm:p-8 space-y-6">
      {/* Header */}
      <div className="space-y-1.5">
        <p className="text-xs font-mono uppercase tracking-wider text-[#d9661f]">
          Registry Access
        </p>
        <h1 className="font-serif text-4xl font-normal tracking-tight text-[#111216]">
          Sign in to your account
        </h1>
        <p className="text-base text-zinc-600 leading-relaxed">
          Rate verified packages, compose bundles, or publish audited skills.
        </p>
      </div>

      {/* Error Alert */}
      {error && (
        <div className="flex items-center gap-2.5 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-[#111216]">Email address</label>
          <div className="relative">
            <Mail className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="developer@registry.dev"
              className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[#fafafa] border border-zinc-200 text-sm text-[#111216] placeholder:text-zinc-400 focus:bg-white focus:outline-none focus:border-[#d9661f] focus:ring-2 focus:ring-[#d9661f]/15 transition-all"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-[#111216]">Password</label>
          <div className="relative">
            <Lock className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[#fafafa] border border-zinc-200 text-sm text-[#111216] placeholder:text-zinc-400 focus:bg-white focus:outline-none focus:border-[#d9661f] focus:ring-2 focus:ring-[#d9661f]/15 transition-all"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full mt-2 py-2.5 px-4 rounded-xl bg-[#d9661f] hover:bg-[#c25615] active:scale-[0.99] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-all disabled:opacity-50"
        >
          {isSubmitting ? (
            <span className="inline-block animate-pulse">Authenticating...</span>
          ) : (
            <>
              Sign in
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>

      {/* Subtle Registry Access Preview */}
      <div className="pt-5 border-t border-zinc-100 grid grid-cols-2 gap-2.5">
        <div className="p-3 rounded-xl bg-[#fafafa] border border-zinc-200/80 space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#111216]">
            <Layers className="w-3.5 h-3.5 text-[#d9661f]" />
            <span>Developer</span>
          </div>
          <p className="text-xs text-zinc-500 leading-snug">
            Vote, review &amp; compose skill collections.
          </p>
        </div>
        <div className="p-3 rounded-xl bg-[#fafafa] border border-zinc-200/80 space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#111216]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#d9661f]" />
            <span>Publisher</span>
          </div>
          <p className="text-xs text-zinc-500 leading-snug">
            Publish SemVer <code className="font-mono text-[11px]">SKILL.md</code> + SkillSpector audit.
          </p>
        </div>
      </div>

      {/* Footer Link */}
      <p className="text-center text-sm text-zinc-600">
        Don&apos;t have an account yet?{' '}
        <Link
          href="/auth/register"
          className="text-[#d9661f] hover:text-[#c25615] font-medium underline underline-offset-4"
        >
          Create an account
        </Link>
      </p>
      </div>
    </AuthSplitLayout>
  );
}
