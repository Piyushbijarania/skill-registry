'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { Lock, Mail, User, ArrowRight, AlertCircle, ShieldCheck, Layers } from 'lucide-react';
import { AuthSplitLayout } from '@/components/AuthSplitLayout';

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuth();

  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'DEVELOPER' | 'PUBLISHER'>('DEVELOPER');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      await register({ email, password, displayName, role });
      router.push('/catalog');
    } catch (err: any) {
      setError(err.message || 'Failed to create account. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthSplitLayout
      haikuLines={[
        'One prompt builds a game',
        'Verified skills keep it safe',
        'Ship in sixty seconds',
      ]}
    >
      <div className="w-full rounded-2xl bg-[#faf8f3] border border-[#dedad0] shadow-sm p-7 sm:p-8 space-y-6">
      {/* Header */}
      <div className="space-y-1.5">
        <p className="text-xs font-mono uppercase tracking-wider text-[#d9661f]">
          Registry Access
        </p>
        <h1 className="font-serif text-4xl font-normal tracking-tight text-[#111216]">
          Create your account
        </h1>
        <p className="text-base text-zinc-600 leading-relaxed">
          Discover, audit, compose, and publish agent skills.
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
          <label className="block text-sm font-medium text-[#111216]">Display name</label>
          <div className="relative">
            <User className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              required
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="Sarah Chen"
              className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[#fafafa] border border-zinc-200 text-sm text-[#111216] placeholder:text-zinc-400 focus:bg-white focus:outline-none focus:border-[#d9661f] focus:ring-2 focus:ring-[#d9661f]/15 transition-all"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-[#111216]">Email address</label>
          <div className="relative">
            <Mail className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="sarah@developer.io"
              className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[#fafafa] border border-zinc-200 text-sm text-[#111216] placeholder:text-zinc-400 focus:bg-white focus:outline-none focus:border-[#d9661f] focus:ring-2 focus:ring-[#d9661f]/15 transition-all"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-[#111216]">
            Password <span className="text-xs font-normal text-zinc-500">(min 8 chars)</span>
          </label>
          <div className="relative">
            <Lock className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[#fafafa] border border-zinc-200 text-sm text-[#111216] placeholder:text-zinc-400 focus:bg-white focus:outline-none focus:border-[#d9661f] focus:ring-2 focus:ring-[#d9661f]/15 transition-all"
            />
          </div>
        </div>

        {/* Role Selection with Registry Access Preview */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-[#111216]">Account access</label>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setRole('DEVELOPER')}
              className={`p-3 rounded-xl border text-left transition-all ${
                role === 'DEVELOPER'
                  ? 'bg-[#d9661f]/[0.05] border-[#d9661f] ring-1 ring-[#d9661f]/20'
                  : 'bg-[#fafafa] border-zinc-200 hover:border-zinc-300'
              }`}
            >
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#111216]">
                <Layers
                  className={`w-3.5 h-3.5 ${
                    role === 'DEVELOPER' ? 'text-[#d9661f]' : 'text-zinc-400'
                  }`}
                />
                <span>Developer</span>
              </div>
              <p className="mt-1 text-xs text-zinc-500 leading-snug">
                Vote, review &amp; compose collections.
              </p>
            </button>

            <button
              type="button"
              onClick={() => setRole('PUBLISHER')}
              className={`p-3 rounded-xl border text-left transition-all ${
                role === 'PUBLISHER'
                  ? 'bg-[#d9661f]/[0.05] border-[#d9661f] ring-1 ring-[#d9661f]/20'
                  : 'bg-[#fafafa] border-zinc-200 hover:border-zinc-300'
              }`}
            >
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#111216]">
                <ShieldCheck
                  className={`w-3.5 h-3.5 ${
                    role === 'PUBLISHER' ? 'text-[#d9661f]' : 'text-zinc-400'
                  }`}
                />
                <span>Publisher</span>
              </div>
              <p className="mt-1 text-xs text-zinc-500 leading-snug">
                SemVer <code className="font-mono text-[11px]">SKILL.md</code> + SkillSpector audit.
              </p>
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full mt-2 py-2.5 px-4 rounded-xl bg-[#d9661f] hover:bg-[#c25615] active:scale-[0.99] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-all disabled:opacity-50"
        >
          {isSubmitting ? (
            <span className="inline-block animate-pulse">Creating account...</span>
          ) : (
            <>
              Create account
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>

      {/* Footer Link */}
      <p className="text-center text-sm text-zinc-600">
        Already registered?{' '}
        <Link
          href="/auth/login"
          className="text-[#d9661f] hover:text-[#c25615] font-medium underline underline-offset-4"
        >
          Sign in
        </Link>
      </p>
      </div>
    </AuthSplitLayout>
  );
}
