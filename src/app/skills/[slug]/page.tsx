'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { skillsApi, communityApi } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import { getPlainSafetySummary } from '@/lib/safetyLabel';
import {
  ShieldCheck,
  AlertTriangle,
  Star,
  Terminal,
  Check,
  Copy,
  User,
  Calendar,
  Layers,
  ArrowLeft,
  ThumbsUp,
  ThumbsDown,
  ExternalLink,
  MessageSquare,
  FileText,
  GitBranch,
  Lock,
  Code2,
  Download,
  Sparkles,
} from 'lucide-react';

export default function SkillDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const { user } = useAuth();

  const [skill, setSkill] = useState<any | null>(null);
  const [selectedVersion, setSelectedVersion] = useState<any | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copiedInstall, setCopiedInstall] = useState(false);
  const [copiedMcp, setCopiedMcp] = useState(false);
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [copiedHash, setCopiedHash] = useState(false);
  const [origin, setOrigin] = useState('http://localhost:3000');

  // Active view tab: 'readme' | 'security' | 'versions' | 'reviews'
  const [activeTab, setActiveTab] = useState<'readme' | 'security' | 'versions' | 'reviews'>('readme');

  // Community review state
  const [reviews, setReviews] = useState<any[]>([]);
  const [ratingInput, setRatingInput] = useState(5);
  const [commentInput, setCommentInput] = useState('');
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);
  const [reviewError, setReviewError] = useState<string | null>(null);

  // Voting state
  const [userVote, setUserVote] = useState<number | null>(null);
  const [netVotes, setNetVotes] = useState<number>(0);

  const fetchSkillDetails = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await skillsApi.getBySlug(slug);
      const data = res.data;
      setSkill(data);
      if (data.versions && data.versions.length > 0) {
        setSelectedVersion(data.versions[0]);
      }
      setReviews(data.reviews || []);
      setNetVotes(data._count?.votes || 0);
    } catch (err: any) {
      console.error('Failed to load skill details:', err);
      setError(err.message || 'Skill not found or server unavailable.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setOrigin(window.location.origin);
    }
    if (slug) {
      fetchSkillDetails();
    }
  }, [slug]);

  const rawPath = `/api/v1/skills/${slug}/raw${selectedVersion?.version ? `?version=${selectedVersion.version}` : ''}`;
  const curlCommand = `mkdir -p .agents/skills/${slug} && curl -fsSL ${origin}${rawPath} -o .agents/skills/${slug}/SKILL.md`;
  const mcpSnippet = JSON.stringify(
    {
      tool: 'load_skill',
      arguments: {
        slug,
        version: selectedVersion?.version || '1.0.0',
      },
    },
    null,
    2
  );

  const copyInstall = () => {
    navigator.clipboard.writeText(curlCommand);
    setCopiedInstall(true);
    setTimeout(() => setCopiedInstall(false), 2000);
  };

  const copyMcp = () => {
    navigator.clipboard.writeText(mcpSnippet);
    setCopiedMcp(true);
    setTimeout(() => setCopiedMcp(false), 2000);
  };

  const copyPrompt = () => {
    const promptText = `Use this verified skill ("${skill?.name || slug}") for my task:\n\n${selectedVersion?.readmeContent || skill?.description || ''}`;
    navigator.clipboard.writeText(promptText);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 2000);
  };

  const copySha256 = () => {
    if (selectedVersion?.contentHash) {
      navigator.clipboard.writeText(selectedVersion.contentHash);
      setCopiedHash(true);
      setTimeout(() => setCopiedHash(false), 2000);
    }
  };

  const handleVote = async (value: number) => {
    if (!user) {
      alert('Please sign in to vote on skills.');
      return;
    }
    try {
      const res = await communityApi.vote(slug, value);
      setUserVote(res.data.userVote);
      setNetVotes(res.data.netScore);
    } catch (err: any) {
      alert(err.message || 'Failed to submit vote');
    }
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      alert('Please sign in to leave a review.');
      return;
    }
    setIsSubmittingReview(true);
    setReviewError(null);

    try {
      const res = await communityApi.submitReview(slug, {
        rating: ratingInput,
        comment: commentInput.trim() || undefined,
      });

      setReviews((prev) => [res.data.review, ...prev.filter((r) => r.userId !== user.id)]);
      setCommentInput('');
      alert('Review submitted successfully!');
    } catch (err: any) {
      setReviewError(err.message || 'Failed to submit review');
    } finally {
      setIsSubmittingReview(false);
    }
  };

  if (isLoading) {
    return (
      <div className="py-20 space-y-6 max-w-6xl mx-auto animate-pulse">
        <div className="h-6 bg-zinc-200 rounded w-1/4" />
        <div className="h-10 bg-zinc-200 rounded w-2/3" />
        <div className="h-64 bg-[#faf8f3] border border-[#dedad0] rounded-2xl" />
      </div>
    );
  }

  if (error || !skill) {
    return (
      <div className="py-20 text-center space-y-4 max-w-md mx-auto">
        <AlertTriangle className="w-10 h-10 text-rose-700 mx-auto" />
        <h1 className="font-serif text-3xl sm:text-4xl font-normal tracking-tight text-[#111216]">Package Not Found</h1>
        <p className="text-xs text-zinc-600">{error || 'This skill does not exist or has been removed.'}</p>
        <Link
          href="/catalog"
          className="inline-flex items-center gap-1.5 text-xs text-[#d9661f] hover:text-[#c25615] pt-2 font-mono"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Catalog
        </Link>
      </div>
    );
  }

  const secAssessment = selectedVersion?.securityAssessment;
  const secStatus = secAssessment?.status || 'NOT_SCANNED';
  const secScore = secAssessment?.score;
  const findings: any[] = secAssessment?.findings
    ? typeof secAssessment.findings === 'string'
      ? JSON.parse(secAssessment.findings)
      : secAssessment.findings
    : [];

  return (
    <div className="space-y-6 pb-20 max-w-6xl mx-auto animate-enter">
      {/* Breadcrumb Navigation */}
      <div className="flex items-center gap-2 text-xs font-mono text-zinc-500">
        <Link href="/catalog" className="hover:text-[#d9661f] transition-colors">
          packages
        </Link>
        <span>/</span>
        <span className="text-[#d9661f] font-semibold">{skill.slug}</span>
      </div>

      {/* Package Top Banner */}
      <div className="p-6 rounded-2xl bg-[#faf8f3] border border-[#dedad0] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs tabular-nums">
              <h1 className="font-serif text-3xl sm:text-4xl font-normal tracking-tight text-[#111216]">
                {skill.name}
              </h1>
              <span className="px-2.5 py-0.5 rounded-full bg-[#f2efe8] text-[#111216] text-[11px] font-medium border border-[#dedad0]">
                v{selectedVersion?.version || '1.0.0'}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#d9661f]/10 text-[#d9661f] text-[11px] font-medium border border-[#d9661f]/25">
                Public
              </span>
              <span className="text-zinc-300">·</span>
              <span className="text-zinc-500 text-[11px]">
                Published {new Date(skill.createdAt).toLocaleDateString()}
              </span>
            </div>

            <p className="text-sm sm:text-base text-zinc-600 max-w-3xl leading-relaxed">
              {skill.description}
            </p>
          </div>

          {/* Quick Vote Score */}
          <div className="flex items-center gap-1.5 self-start p-1 rounded-xl bg-[#f2efe8] border border-[#dedad0] text-xs font-mono shrink-0 tabular-nums">
            <button
              onClick={() => handleVote(1)}
              className={`p-1.5 rounded-lg transition-colors ${
                userVote === 1
                  ? 'bg-emerald-50 text-emerald-700'
                  : 'text-zinc-500 hover:text-emerald-700'
              }`}
              title="Upvote skill"
            >
              <ThumbsUp className="w-3.5 h-3.5" />
            </button>
            <span className="px-1.5 font-bold text-[#111216]">{netVotes}</span>
            <button
              onClick={() => handleVote(-1)}
              className={`p-1.5 rounded-lg transition-colors ${
                userVote === -1
                  ? 'bg-rose-50 text-rose-700'
                  : 'text-zinc-500 hover:text-rose-700'
              }`}
              title="Downvote skill"
            >
              <ThumbsDown className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Tabs Bar */}
        <div className="flex flex-wrap items-center gap-1.5 border-t border-zinc-100 pt-3 text-xs font-mono">
          <button
            onClick={() => setActiveTab('readme')}
            className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
              activeTab === 'readme'
                ? 'bg-[#d9661f] text-white font-semibold'
                : 'text-zinc-600 hover:text-[#111216] hover:bg-[#f2efe8]'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Readme (SKILL.md)</span>
          </button>

          <button
            onClick={() => setActiveTab('security')}
            className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 tabular-nums ${
              activeTab === 'security'
                ? 'bg-[#d9661f] text-white font-semibold'
                : 'text-zinc-600 hover:text-[#111216] hover:bg-[#f2efe8]'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Security Audit</span>
            {secScore !== null && secScore !== undefined && (
              <span
                className={`px-1.5 py-0.5 rounded-full text-[10px] ${
                  activeTab === 'security'
                    ? 'bg-[#faf8f3]/20 text-white'
                    : 'bg-[#f2efe8] border border-[#dedad0] text-[#111216]'
                }`}
              >
                {secScore}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('versions')}
            className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 tabular-nums ${
              activeTab === 'versions'
                ? 'bg-[#d9661f] text-white font-semibold'
                : 'text-zinc-600 hover:text-[#111216] hover:bg-[#f2efe8]'
            }`}
          >
            <GitBranch className="w-3.5 h-3.5" />
            <span>Versions ({skill.versions?.length || 1})</span>
          </button>

          <button
            onClick={() => setActiveTab('reviews')}
            className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 tabular-nums ${
              activeTab === 'reviews'
                ? 'bg-[#d9661f] text-white font-semibold'
                : 'text-zinc-600 hover:text-[#111216] hover:bg-[#f2efe8]'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Reviews ({reviews.length})</span>
          </button>
        </div>
      </div>

      {/* 2-Column Split: Main Content (8 cols) + Sidebar (4 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Tab Content (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          {/* Tab 1: Readme (SKILL.md) */}
          {activeTab === 'readme' && (
            <div className="p-6 rounded-2xl bg-[#faf8f3] border border-[#dedad0] space-y-4">
              <div className="flex items-center justify-between text-xs font-mono text-zinc-500 border-b border-zinc-100 pb-3">
                <span className="flex items-center gap-1.5 text-[#d9661f] font-semibold">
                  <FileText className="w-3.5 h-3.5" />
                  SPECIFICATION: SKILL.md
                </span>
                <span className="text-[11px] text-zinc-500">Standard Antigravity Format</span>
              </div>
              <div className="p-4 rounded-xl bg-[#f2efe8] border border-[#dedad0] font-mono text-sm text-[#111216] whitespace-pre-wrap leading-relaxed overflow-x-auto">
                {selectedVersion?.readmeContent || 'No instructions provided for this version.'}
              </div>
            </div>
          )}

          {/* Tab 2: Security Audit Report */}
          {activeTab === 'security' && (
            <div className="p-6 rounded-2xl bg-[#faf8f3] border border-[#dedad0] space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-100 pb-4">
                <div>
                  <span className="text-[11px] font-mono text-[#d9661f] uppercase tracking-wider block">
                    NVIDIA SKILLSPECTOR ENGINE
                  </span>
                  <h3 className="text-base font-bold text-[#111216]">
                    AST Static Analysis &amp; Sandboxing Report
                  </h3>
                </div>

                <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#f2efe8] border border-[#dedad0] font-mono text-xs tabular-nums">
                  <span className="text-zinc-500">Score:</span>
                  <span
                    className={`font-bold text-sm ${
                      secScore && secScore >= 80
                        ? 'text-emerald-700'
                        : secScore && secScore >= 50
                        ? 'text-amber-700'
                        : 'text-rose-700'
                    }`}
                  >
                    {secScore !== null && secScore !== undefined ? `${secScore}/100` : 'Unassessed'}
                  </span>
                </div>
              </div>

              {/* Notice */}
              <div className="p-3.5 rounded-xl bg-[#f2efe8] border border-[#dedad0] text-[11px] font-mono text-zinc-600">
                Static analysis inspects AST execution paths for destructive commands (rm -rf, mkfs), secret leaks, and reverse shells.
              </div>

              {/* Findings */}
              <div className="space-y-3">
                <h4 className="text-xs font-mono text-zinc-500 uppercase tracking-wider tabular-nums">
                  Findings ({findings.length})
                </h4>

                {findings.length === 0 ? (
                  <div className="p-6 rounded-xl bg-emerald-50 border border-emerald-200 text-center space-y-2">
                    <ShieldCheck className="w-8 h-8 text-emerald-700 mx-auto" />
                    <h5 className="text-sm font-semibold text-emerald-700">Clean Audit — 0 Threats Detected</h5>
                    <p className="text-xs text-emerald-700/80 max-w-md mx-auto">
                      No dangerous shell commands or credential exfiltration attempts found in this version.
                    </p>
                  </div>
                ) : (
                  findings.map((f, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-xl bg-[#f2efe8] border border-[#dedad0] space-y-2.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-rose-50 text-rose-700 border border-rose-200">
                          {f.severity}
                        </span>
                        {f.line && (
                          <span className="text-xs font-mono text-zinc-500 tabular-nums">Line {f.line}</span>
                        )}
                      </div>
                      <h5 className="text-sm font-semibold text-[#111216]">{f.title}</h5>
                      <p className="text-sm text-zinc-600">{f.description}</p>
                      {f.remediation && (
                        <div className="p-2.5 rounded-lg bg-[#faf8f3] border border-[#dedad0] text-sm text-zinc-600">
                          <span className="text-[#d9661f] font-semibold block">Remediation:</span>
                          <p>{f.remediation}</p>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* Tab 3: Versions List */}
          {activeTab === 'versions' && (
            <div className="p-6 rounded-2xl bg-[#faf8f3] border border-[#dedad0] space-y-4">
              <h3 className="text-sm font-bold text-[#111216] font-mono uppercase tracking-wider">
                Release History &amp; Provenance
              </h3>
              <div className="space-y-2">
                {skill.versions?.map((v: any) => (
                  <div
                    key={v.id}
                    onClick={() => setSelectedVersion(v)}
                    className={`p-3.5 rounded-xl border font-mono text-xs flex items-center justify-between cursor-pointer transition-colors ${
                      selectedVersion?.id === v.id
                        ? 'bg-[#d9661f]/5 border-[#d9661f]'
                        : 'bg-[#f2efe8] border-[#dedad0] hover:border-zinc-300'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 tabular-nums">
                        <span className="font-bold text-[#111216]">v{v.version}</span>
                        {selectedVersion?.id === v.id && (
                          <span className="px-2 py-0.5 rounded-full bg-[#d9661f]/10 text-[#d9661f] text-[10px] font-semibold">
                            Selected
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-zinc-500 truncate max-w-sm">
                        SHA-256: {v.contentHash || 'No hash recorded'}
                      </p>
                    </div>
                    <span className="text-zinc-500 text-[11px] tabular-nums">
                      {new Date(v.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 4: Reviews */}
          {activeTab === 'reviews' && (
            <div className="space-y-6">
              {/* Form */}
              <form
                onSubmit={handleReviewSubmit}
                className="p-6 rounded-2xl bg-[#faf8f3] border border-[#dedad0] space-y-4"
              >
                <h4 className="text-sm font-semibold text-[#111216] flex items-center gap-2">
                  <Star className="w-4 h-4 text-[#d9661f]" />
                  Leave a Rating &amp; Review
                </h4>

                {reviewError && (
                  <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs">
                    {reviewError}
                  </div>
                )}

                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRatingInput(star)}
                      className="p-1 hover:scale-110 transition-transform"
                    >
                      <Star
                        className={`w-5 h-5 ${
                          star <= ratingInput
                            ? 'text-[#d9661f] fill-[#d9661f]'
                            : 'text-zinc-300'
                        }`}
                      />
                    </button>
                  ))}
                </div>

                <textarea
                  rows={2}
                  value={commentInput}
                  onChange={(e) => setCommentInput(e.target.value)}
                  placeholder="Share your experience using this skill in an AI agent..."
                  className="w-full p-3 rounded-xl bg-[#f2efe8] border border-[#dedad0] text-xs text-[#111216] placeholder:text-zinc-400 focus:outline-none focus:border-[#d9661f] focus:ring-1 focus:ring-[#d9661f]/25 transition-colors resize-none"
                />

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={isSubmittingReview}
                    className="px-4 py-2 rounded-xl bg-[#d9661f] hover:bg-[#c25615] text-white font-semibold text-xs transition-colors disabled:opacity-50"
                  >
                    {isSubmittingReview ? 'Submitting...' : 'Submit Review'}
                  </button>
                </div>
              </form>

              {/* Reviews List */}
              <div className="space-y-3">
                {reviews.length === 0 ? (
                  <p className="text-xs text-zinc-500 py-6 text-center font-mono">
                    No reviews yet. Be the first to review this skill!
                  </p>
                ) : (
                  reviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="p-4 rounded-2xl bg-[#faf8f3] border border-[#dedad0] space-y-2"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-[#111216]">
                          {rev.user?.displayName || 'Community Developer'}
                        </span>
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map((s) => (
                            <Star
                              key={s}
                              className={`w-3 h-3 ${
                                s <= rev.rating ? 'text-[#d9661f] fill-[#d9661f]' : 'text-zinc-300'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      {rev.comment && <p className="text-sm text-zinc-600">{rev.comment}</p>}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Sidebar (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          {/* 1. Install Box */}
          <div className="p-5 rounded-2xl bg-[#faf8f3] border border-[#dedad0] space-y-3">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#d9661f] block font-semibold">
              Install SKILL.md
            </span>
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#f2efe8] border border-[#dedad0] font-mono text-xs">
              <div className="flex items-center gap-2 text-[#111216] truncate mr-2">
                <Terminal className="w-4 h-4 text-[#d9661f] shrink-0" />
                <span className="truncate select-all" title={curlCommand}>
                  {curlCommand}
                </span>
              </div>
              <button
                onClick={copyInstall}
                className="p-1.5 rounded-lg bg-[#faf8f3] hover:bg-zinc-100 border border-[#dedad0] text-[#111216] transition-colors shrink-0"
                title="Copy curl install command"
              >
                {copiedInstall ? (
                  <Check className="w-3.5 h-3.5 text-emerald-700" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-zinc-500" />
                )}
              </button>
            </div>

            <div className="space-y-2 pt-1">
              <p
                className={`text-xs px-3 py-2 rounded-xl border ${
                  secStatus === 'CLEAN'
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                    : secStatus === 'FINDINGS_DETECTED'
                    ? 'bg-rose-50 border-rose-200 text-rose-800'
                    : 'bg-[#f2efe8] border-[#dedad0] text-zinc-700'
                }`}
              >
                {getPlainSafetySummary(secStatus, secScore).detail}
              </p>

              <button
                type="button"
                onClick={copyPrompt}
                className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-[#111216] hover:bg-zinc-800 text-white text-sm font-semibold transition-colors"
              >
                {copiedPrompt ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>Copied! Paste into ChatGPT or Claude</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    <span>Copy AI Prompt (No-Code)</span>
                  </>
                )}
              </button>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href={`https://chatgpt.com/?q=${encodeURIComponent(
                    `Use the "${skill.name}" skill (${origin}/skills/${slug}):\n\n${(
                      selectedVersion?.readmeContent || skill.description || ''
                    ).slice(0, 1400)}`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#f2efe8] hover:bg-[#e8e4da] border border-[#dedad0] text-[#111216] text-xs font-medium transition-colors"
                >
                  <span>Open in ChatGPT</span>
                  <ExternalLink className="w-3 h-3 opacity-60" />
                </a>
                <a
                  href={`https://claude.ai/new?q=${encodeURIComponent(
                    `Use the "${skill.name}" skill (${origin}/skills/${slug}):\n\n${(
                      selectedVersion?.readmeContent || skill.description || ''
                    ).slice(0, 1400)}`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#f2efe8] hover:bg-[#e8e4da] border border-[#dedad0] text-[#111216] text-xs font-medium transition-colors"
                >
                  <span>Open in Claude</span>
                  <ExternalLink className="w-3 h-3 opacity-60" />
                </a>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href={rawPath}
                  download="SKILL.md"
                  className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#d9661f] hover:bg-[#c25615] text-white text-xs font-semibold transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download SKILL.md</span>
                </a>
                <button
                  type="button"
                  onClick={copyMcp}
                  className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#f2efe8] hover:bg-[#e8e4da] border border-[#dedad0] text-[#111216] text-xs font-medium transition-colors"
                >
                  {copiedMcp ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-700" />
                      <span>Copied MCP</span>
                    </>
                  ) : (
                    <>
                      <Code2 className="w-3.5 h-3.5 text-[#d9661f]" />
                      <span>MCP load_skill</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* 2. Repository & Source */}
          <div className="p-5 rounded-2xl bg-[#faf8f3] border border-[#dedad0] space-y-3 font-mono text-xs">
            <span className="text-[11px] uppercase tracking-wider text-zinc-500 block">
              Repository
            </span>
            <div className="space-y-2">
              <a
                href={skill.sourceUrl || 'https://github.com/Piyushbijarania/skill-registry'}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between gap-2 text-[#d9661f] hover:text-[#c25615] hover:underline"
              >
                <span className="truncate">
                  {(skill.sourceUrl || `https://github.com/Piyushbijarania/skill-registry`).replace(
                    /^https?:\/\/(www\.)?/,
                    ''
                  )}
                </span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
              <div className="flex items-center justify-between text-zinc-500 text-[11px] pt-2 border-t border-zinc-100">
                <span>Source Type</span>
                <span className="text-[#111216] uppercase">{skill.sourceType || 'GITHUB'}</span>
              </div>
            </div>
          </div>

          {/* 3. Metadata & License */}
          <div className="p-5 rounded-2xl bg-[#faf8f3] border border-[#dedad0] space-y-3 font-mono text-xs">
            <span className="text-[11px] uppercase tracking-wider text-zinc-500 block">
              Package Metadata
            </span>
            <div className="space-y-2 text-zinc-500 text-[11px] tabular-nums">
              <div className="flex items-center justify-between">
                <span>Version</span>
                <span className="text-[#111216] font-bold">
                  {selectedVersion?.version || '1.0.0'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>License</span>
                <span className="text-[#d9661f] font-semibold uppercase">
                  {selectedVersion?.license || 'Apache-2.0'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>Total Versions</span>
                <span className="text-[#111216]">
                  {skill.versions?.length || 1}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>Security Assessment</span>
                <span
                  className={`font-bold ${
                    secStatus === 'CLEAN'
                      ? 'text-emerald-700'
                      : secStatus === 'FINDINGS_DETECTED'
                      ? 'text-rose-700'
                      : 'text-zinc-500'
                  }`}
                >
                  {secScore !== null && secScore !== undefined ? `${secScore}/100` : secStatus}
                </span>
              </div>
            </div>

            {/* SHA-256 Digest */}
            {selectedVersion?.contentHash && (
              <div className="pt-2 border-t border-zinc-100 space-y-1">
                <div className="flex items-center justify-between text-[10px] text-zinc-500 uppercase">
                  <span>SHA-256 Provenance</span>
                  <button
                    onClick={copySha256}
                    className="text-[#d9661f] hover:underline flex items-center gap-1"
                  >
                    {copiedHash ? 'Copied' : 'Copy'}
                  </button>
                </div>
                <p className="text-[10px] text-zinc-600 truncate bg-[#f2efe8] p-2 rounded-lg border border-[#dedad0]">
                  {selectedVersion.contentHash}
                </p>
              </div>
            )}
          </div>

          {/* 4. Publisher Card */}
          <Link
            href={`/catalog?q=${encodeURIComponent(skill.publisher?.displayName || '')}`}
            className="block p-5 rounded-2xl bg-[#faf8f3] border border-[#dedad0] hover:border-[#d9661f]/60 transition-colors space-y-3 group"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">
                Publisher
              </span>
              <span className="text-[11px] font-mono text-[#d9661f] group-hover:underline">
                View all →
              </span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#d9661f]/10 border border-[#d9661f]/25 text-[#d9661f] flex items-center justify-center font-bold shrink-0">
                <User className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#111216] group-hover:text-[#d9661f] transition-colors truncate">
                  {skill.publisher?.displayName || 'Registered Publisher'}
                </p>
                <p className="text-xs text-zinc-500 font-mono truncate">
                  {skill.publisher?.email || 'publisher@registry.local'}
                </p>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
