'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Loader2,
  Gavel,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
  ExternalLink,
  Github,
  Star,
  Trophy,
  Clock,
  PlayCircle,
  Link2,
  Calendar,
  Film,
  Sparkles,
  User,
  LogOut,
  Lock,
  ChevronLeft,
  ChevronRight,
  Award,
} from 'lucide-react';
import {
  judgeApi,
  HackathonApiError,
  type JudgeInfo,
  type JudgeCriterion,
  type JudgeProjectSummary,
  type JudgeProjectDetail,
  type JudgeRatingScores,
  type JudgeClaimInfo,
} from '@/lib/hackathon-onboarding-api';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const ACCENT = '#187CF4';

type Tab = 'review' | 'rated';

/** Rotating gradient accents so the project grid feels lively. */
const CARD_ACCENTS: { from: string; to: string }[] = [
  { from: '#187CF4', to: '#00D4FF' },
  { from: '#8B5CF6', to: '#EC4899' },
  { from: '#F59E0B', to: '#EF4444' },
  { from: '#10B981', to: '#3B82F6' },
  { from: '#EC4899', to: '#8B5CF6' },
  { from: '#06B6D4', to: '#22D3EE' },
];

function weightedTotal(scores: JudgeRatingScores, criteria: JudgeCriterion[]): number {
  const sum = criteria.reduce(
    (acc, c) => acc + ((scores as any)[c.key] || 0) * c.weight,
    0,
  );
  return Math.round(sum * 10 * 100) / 100;
}

/** Colour tone for a 1-10 criterion score. */
function scoreTone(v: number): { text: string; bg: string; ring: string } {
  if (v >= 9) return { text: '#4ADE80', bg: 'rgba(74,222,128,0.15)', ring: 'rgba(74,222,128,0.4)' };
  if (v >= 7) return { text: '#9BD0FF', bg: 'rgba(24,124,244,0.16)', ring: 'rgba(24,124,244,0.4)' };
  if (v >= 5) return { text: '#FBBF24', bg: 'rgba(251,191,36,0.15)', ring: 'rgba(251,191,36,0.4)' };
  return { text: '#F87171', bg: 'rgba(248,113,113,0.15)', ring: 'rgba(248,113,113,0.4)' };
}

/** Colour tone for a 0-100 weighted total. */
function totalTone(v: number): string {
  if (v >= 80) return '#4ADE80';
  if (v >= 60) return '#9BD0FF';
  if (v >= 40) return '#FBBF24';
  return '#F87171';
}

function formatDate(value?: string | null): string | null {
  if (!value) return null;
  try {
    return new Date(value).toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  } catch {
    return null;
  }
}

export default function JudgePortalClient({
  judge,
  token,
  onSignOut,
}: {
  judge: JudgeInfo;
  token: string;
  onSignOut?: () => void;
}) {
  const [tab, setTab] = useState<Tab>('review');
  const [criteria, setCriteria] = useState<JudgeCriterion[]>([]);
  const [projects, setProjects] = useState<JudgeProjectSummary[]>([]);
  const [hackathonClosed, setHackathonClosed] = useState(false);
  const [pairedJudge, setPairedJudge] = useState<{ id: string; name?: string | null; email: string } | null>(judge.pairedJudge || null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  const load = async () => {
    try {
      setLoading(true);
      const bundle = await judgeApi.projects(token);
      setCriteria(bundle.criteria);
      setProjects(bundle.projects);
      setHackathonClosed(!!bundle.hackathonClosed);
      if (bundle.pairedJudge) {
        setPairedJudge(bundle.pairedJudge);
      }
      setError(null);
    } catch (err) {
      setError(
        err instanceof HackathonApiError ? err.message : 'Failed to load projects',
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const reviewList = projects.filter((p) => !p.ratedByMe);
  const ratedList = projects.filter((p) => p.ratedByMe);
  const list = tab === 'review' ? reviewList : ratedList;

  useEffect(() => {
    setPage(1);
  }, [tab]);

  if (openId) {
    return (
      <ProjectDetail
        token={token}
        submissionId={openId}
        criteria={criteria}
        hackathonClosed={hackathonClosed}
        onBack={() => setOpenId(null)}
        onSaved={() => {
          setOpenId(null);
          load();
        }}
      />
    );
  }

  return (
    <main className="relative min-h-screen bg-background text-foreground">
      {/* Ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-80 opacity-60"
        style={{
          background:
            'radial-gradient(60% 100% at 50% 0%, rgba(24,124,244,0.18) 0%, rgba(24,124,244,0) 70%)',
        }}
      />

      <div className="relative mx-auto w-full max-w-[1200px] px-5 pt-24 pb-12 sm:px-8 sm:pt-28 sm:pb-16">
        {/* Header */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-[#187CF4]/25 to-[#00D4FF]/10 shadow-lg shadow-[#187CF4]/10">
              <Gavel className="h-7 w-7 text-[#9BD0FF]" />
            </div>
            <div>
              <h1 className="font-poppins text-3xl font-bold tracking-tight">
                Judge Portal
              </h1>
              <p className="mt-0.5 text-sm text-white/50">
                {judge.university?.name}
                {judge.track?.name ? ` · ${judge.track.name}` : ''}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {pairedJudge && (
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-2 text-sm font-medium text-purple-300">
                👥 Paired with {pairedJudge.name || pairedJudge.email}
              </span>
            )}
            {judge.track?.name && (
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#187CF4]/30 bg-[#187CF4]/10 px-4 py-2 text-sm font-medium text-[#9BD0FF]">
                <Trophy className="h-4 w-4" /> {judge.track.name}
              </span>
            )}
            {judge.judgeType && (
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-2 text-sm font-medium text-amber-300">
                {judge.judgeType === 'technical'
                  ? '🛠️ Technical Judge'
                  : judge.judgeType === 'industry'
                  ? '💼 Industry Judge'
                  : '🌐 General Judge'}
              </span>
            )}
            {(hackathonClosed || judge.university?.hackathonClosed) && (
              <>
                <Link
                  href={`/university/${judge.university?.id}/certificate/judge/${judge.id}`}
                  target="_blank"
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-400 transition-colors hover:bg-emerald-500/20"
                >
                  <Award className="h-4 w-4" /> My Certificate
                </Link>
                {pairedJudge && (
                  <Link
                    href={`/university/${judge.university?.id}/certificate/judge/${pairedJudge.id}`}
                    target="_blank"
                    className="inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-2 text-sm font-medium text-purple-300 transition-colors hover:bg-purple-500/20"
                  >
                    <Award className="h-4 w-4" /> {pairedJudge.name || 'Partner'}&apos;s Certificate
                  </Link>
                )}
              </>
            )}
            {onSignOut && (
              <button
                onClick={onSignOut}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-medium text-white/60 transition-colors hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-300"
                title="Sign out of this device"
              >
                <LogOut className="h-4 w-4" /> Sign out
              </button>
            )}
          </div>
        </div>

        {/* Stat strip */}
        {!loading && !error && (
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
            <StatChip
              label="Total projects"
              value={projects.length}
              icon={<Sparkles className="h-4 w-4" />}
              tone="#9BD0FF"
            />
            <StatChip
              label="Awaiting review"
              value={reviewList.length}
              icon={<Clock className="h-4 w-4" />}
              tone="#FBBF24"
            />
            <StatChip
              label="Rated by you"
              value={ratedList.length}
              icon={<CheckCircle2 className="h-4 w-4" />}
              tone="#4ADE80"
            />
          </div>
        )}

        {hackathonClosed && (
          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-200">
            <Lock className="mt-0.5 h-5 w-5 shrink-0" />
            <p>
              This hackathon has been closed. Judging is now locked and scores
              can no longer be changed.
            </p>
          </div>
        )}

        {/* Tabs */}
        <div className="mt-8 inline-flex rounded-xl border border-white/10 bg-white/[0.03] p-1">
          <TabButton active={tab === 'review'} onClick={() => setTab('review')}>
            To review ({reviewList.length})
          </TabButton>
          <TabButton active={tab === 'rated'} onClick={() => setTab('rated')}>
            Rated ({ratedList.length})
          </TabButton>
        </div>

        {/* Body */}
        <div className="mt-7">
          {loading ? (
            <div className="flex items-center justify-center py-24">
              <Loader2 className="h-8 w-8 animate-spin text-[#187CF4]" />
            </div>
          ) : error ? (
            <div className="flex flex-col items-center gap-3 py-16 text-center">
              <AlertCircle className="h-10 w-10 text-red-400" />
              <p className="text-sm text-white/60">{error}</p>
              <button
                onClick={load}
                className="rounded-lg border border-white/10 px-4 py-2 text-sm text-white/80 hover:bg-white/5"
              >
                Retry
              </button>
            </div>
          ) : list.length === 0 ? (
            <div className="flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.02] py-24 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03]">
                {tab === 'review' ? (
                  <Clock className="h-8 w-8 text-white/40" />
                ) : (
                  <CheckCircle2 className="h-8 w-8 text-white/40" />
                )}
              </div>
              <p className="text-sm text-white/60">
                {tab === 'review'
                  ? 'No projects waiting for your review right now.'
                  : "You haven't rated any projects yet."}
              </p>
            </div>
          ) : (
            <>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {paginate(list, page).map((p, i) => (
                  <ProjectCard
                    key={p.id}
                    project={p}
                    accent={CARD_ACCENTS[i % CARD_ACCENTS.length]}
                    onOpen={() => setOpenId(p.id)}
                  />
                ))}
              </div>
              <Pagination page={page} total={list.length} onPage={setPage} />
            </>
          )}
        </div>
      </div>
    </main>
  );
}

const PAGE_SIZE = 12;

/** Return the slice of `items` for the given 1-based page. */
function paginate<T>(items: T[], page: number): T[] {
  const start = (page - 1) * PAGE_SIZE;
  return items.slice(start, start + PAGE_SIZE);
}

function Pagination({
  page,
  total,
  onPage,
}: {
  page: number;
  total: number;
  onPage: (p: number) => void;
}) {
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  if (totalPages <= 1) return null;
  const from = (page - 1) * PAGE_SIZE + 1;
  const to = Math.min(page * PAGE_SIZE, total);
  return (
    <div className="mt-8 flex flex-col items-center justify-between gap-3 sm:flex-row">
      <p className="text-xs text-white/40">
        Showing {from}–{to} of {total}
      </p>
      <div className="flex items-center gap-2">
        <button
          onClick={() => onPage(Math.max(1, page - 1))}
          disabled={page <= 1}
          className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-sm text-white/70 transition-colors hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft className="h-4 w-4" /> Prev
        </button>
        <span className="px-1 text-sm text-white/60">
          {page} / {totalPages}
        </span>
        <button
          onClick={() => onPage(Math.min(totalPages, page + 1))}
          disabled={page >= totalPages}
          className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-sm text-white/70 transition-colors hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

function StatChip({
  label,
  value,
  icon,
  tone,
}: {
  label: string;
  value: number;
  icon: React.ReactNode;
  tone: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
      <span
        className="flex h-9 w-9 items-center justify-center rounded-xl"
        style={{ backgroundColor: `${tone}22`, color: tone }}
      >
        {icon}
      </span>
      <div>
        <p className="font-poppins text-xl font-bold leading-none text-white">
          {value}
        </p>
        <p className="mt-1 text-xs text-white/45">{label}</p>
      </div>
    </div>
  );
}

function TabButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`rounded-lg px-5 py-2 text-sm font-medium transition-colors ${
        active ? 'bg-[#187CF4] text-white' : 'text-white/60 hover:text-white'
      }`}
    >
      {children}
    </button>
  );
}

function ProjectCard({
  project,
  accent,
  onOpen,
}: {
  project: JudgeProjectSummary;
  accent: { from: string; to: string };
  onOpen: () => void;
}) {
  const submitted = formatDate(project.submittedAt);
  const score = project.myWeightedTotal ?? 0;
  return (
    <button
      onClick={onOpen}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] text-left transition-all duration-200 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.04] hover:shadow-xl hover:shadow-black/30"
    >
      {/* Accent header */}
      <div
        className="relative h-24 overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${accent.from} 0%, ${accent.to} 100%)`,
        }}
      >
        <div
          aria-hidden
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 20%, rgba(255,255,255,0.5) 0, transparent 40%), radial-gradient(circle at 80% 60%, rgba(255,255,255,0.3) 0, transparent 35%)',
          }}
        />
        <div className="absolute left-4 top-4 flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-black/30 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
            <User className="h-3 w-3" />
            {project.teamName}
          </span>
        </div>
        {project.ratedByMe ? (
          <span
            className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-black/40 px-2.5 py-1 text-xs font-bold text-white backdrop-blur-sm"
            style={{ color: totalTone(score) }}
          >
            <Star className="h-3 w-3 fill-current" />
            {score}
          </span>
        ) : (
          <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-black/30 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
            New
          </span>
        )}
        {project.trackName && (
          <span className="absolute bottom-3 left-4 truncate text-xs font-medium text-white/90">
            {project.trackName}
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="line-clamp-2 font-poppins text-lg font-semibold text-white">
          {project.ideaTitle || 'Untitled project'}
        </h3>
        {project.claimedBy && (
          <div className="mt-2.5 inline-flex w-fit items-center gap-1.5 rounded-lg border border-purple-500/30 bg-purple-500/15 px-2.5 py-1 text-xs font-medium text-purple-300">
            {project.claimedBy.isMe
              ? '📌 Judging in Progress (You)'
              : `👥 In Progress by ${project.claimedBy.judgeName}`}
          </div>
        )}
        {project.ideaDescription && (
          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-white/55">
            {project.ideaDescription}
          </p>
        )}
        {project.ratedByMe && (
          <div className="mt-3 flex items-center justify-between rounded-xl border border-[#187CF4]/30 bg-[#187CF4]/[0.08] px-3.5 py-2.5">
            <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#9BD0FF]">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" /> Score
            </span>
            <span
              className="text-base font-extrabold"
              style={{ color: totalTone(score) }}
            >
              {score} / 100
            </span>
          </div>
        )}
        <div className="mt-auto flex items-center justify-between pt-5">
          {submitted ? (
            <span className="inline-flex items-center gap-1.5 text-xs text-white/40">
              <Calendar className="h-3.5 w-3.5" /> {submitted}
            </span>
          ) : (
            <span />
          )}
          <span
            className="inline-flex items-center gap-1.5 text-sm font-semibold"
            style={{ color: accent.to }}
          >
            {project.ratedByMe ? 'Edit rating' : 'Review & rate'}
            <ArrowLeft className="h-4 w-4 rotate-180 transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </button>
  );
}

function ProjectDetail({
  token,
  submissionId,
  criteria,
  hackathonClosed,
  onBack,
  onSaved,
}: {
  token: string;
  submissionId: string;
  criteria: JudgeCriterion[];
  hackathonClosed?: boolean;
  onBack: () => void;
  onSaved: () => void;
}) {
  const [detail, setDetail] = useState<JudgeProjectDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [scores, setScores] = useState<JudgeRatingScores>({
    technicalQuality: 7,
    innovationCreativity: 7,
    realWorldImpact: 7,
    demoPresentation: 7,
    completeness: 7,
    communityVisibility: 7,
  });
  const [comment, setComment] = useState('');
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [aiSummary, setAiSummary] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [claiming, setClaiming] = useState(false);
  const [claimedBy, setClaimedBy] = useState<JudgeClaimInfo | null>(null);

  const runAiAnalysis = async () => {
    if (analyzing) return;
    setAnalyzing(true);
    try {
      const res = await judgeApi.analyze(token, submissionId);
      setAiSummary(res.summary);
    } catch (err) {
      console.error('AI Analysis failed:', err);
    } finally {
      setAnalyzing(false);
    }
  };

  const handleToggleClaim = async () => {
    if (claiming) return;
    setClaiming(true);
    try {
      if (claimedBy?.isMe) {
        await judgeApi.unclaim(token, submissionId);
        setClaimedBy(null);
      } else {
        const res = await judgeApi.claim(token, submissionId);
        setClaimedBy(res.claimedBy);
      }
    } catch (err: any) {
      console.error('Failed to update claim:', err);
    } finally {
      setClaiming(false);
    }
  };

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const d = await judgeApi.project(token, submissionId);
        setDetail(d);
        if (d.project?.aiSummary) {
          setAiSummary(d.project.aiSummary);
        }
        if (d.project?.claimedBy) {
          setClaimedBy(d.project.claimedBy);
        }
        if (d.myRating) {
          setScores(d.myRating.scores);
          setComment(d.myRating.comment || '');
        }
        setError(null);
      } catch (err) {
        setError(
          err instanceof HackathonApiError ? err.message : 'Failed to load project',
        );
      } finally {
        setLoading(false);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [submissionId]);

  const total = useMemo(
    () => weightedTotal(scores, criteria.length ? criteria : (detail?.criteria ?? [])),
    [scores, criteria, detail],
  );

  const save = async () => {
    try {
      setSaving(true);
      setSaveError(null);
      await judgeApi.rate(token, submissionId, { ...scores, comment });
      onSaved();
    } catch (err) {
      setSaveError(
        err instanceof HackathonApiError ? err.message : 'Failed to save rating',
      );
    } finally {
      setSaving(false);
    }
  };

  const activeCriteria = criteria.length ? criteria : (detail?.criteria ?? []);
  const locked = !!hackathonClosed || !!detail?.hackathonClosed;
  const p = detail?.project;
  const submitted = formatDate(p?.submittedAt);

  const links: { href: string; icon: React.ReactNode; label: string }[] = [];
  if (p?.mcpUrl)
    links.push({
      href: p.mcpUrl,
      icon: <ExternalLink className="h-4 w-4" />,
      label: p.appName || 'Deployed MCP',
    });
  if (p?.githubUrl)
    links.push({
      href: p.githubUrl,
      icon: <Github className="h-4 w-4" />,
      label: 'GitHub',
    });
  if (p?.redditUrl)
    links.push({
      href: p.redditUrl,
      icon: <Link2 className="h-4 w-4" />,
      label: 'Reddit post',
    });
  if (p?.xPostUrl)
    links.push({
      href: p.xPostUrl,
      icon: <Link2 className="h-4 w-4" />,
      label: 'X post',
    });
  if (p?.youtubeUrl)
    links.push({
      href: p.youtubeUrl,
      icon: <Link2 className="h-4 w-4" />,
      label: 'YouTube',
    });
  if (p?.linkedinUrl)
    links.push({
      href: p.linkedinUrl,
      icon: <Link2 className="h-4 w-4" />,
      label: 'LinkedIn',
    });
  p?.otherLinks?.forEach((l) =>
    links.push({
      href: l.url,
      icon: <Link2 className="h-4 w-4" />,
      label: l.label || 'Link',
    }),
  );

  return (
    <main className="relative min-h-screen bg-background text-foreground">
      <div className="mx-auto w-full max-w-[1400px] px-5 pt-24 pb-12 sm:px-8 sm:pt-28 sm:pb-16">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" /> Back to projects
          </button>

          {p && (
            <div>
              {claimedBy?.isMe ? (
                <button
                  onClick={handleToggleClaim}
                  disabled={claiming}
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/15 px-4 py-2 text-xs font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/25"
                >
                  {claiming ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />}
                  ✓ Marked as Judging (Release claim)
                </button>
              ) : (
                <button
                  onClick={handleToggleClaim}
                  disabled={claiming || locked}
                  className="inline-flex items-center gap-2 rounded-full border border-purple-500/40 bg-purple-500/15 px-4 py-2 text-xs font-semibold text-purple-300 transition-colors hover:bg-purple-500/25 disabled:opacity-50"
                >
                  {claiming ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Gavel className="h-3.5 w-3.5 text-purple-400" />}
                  {claimedBy ? `In Progress by ${claimedBy.judgeName}` : 'Mark as Judging'}
                </button>
              )}
            </div>
          )}
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-28">
            <Loader2 className="h-8 w-8 animate-spin text-[#187CF4]" />
          </div>
        ) : error || !p ? (
          <div className="flex flex-col items-center gap-3 py-24 text-center">
            <AlertCircle className="h-10 w-10 text-red-400" />
            <p className="text-sm text-white/60">{error || 'Project not found.'}</p>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-8">
            {/* ── LEFT: video + info (YouTube-style) ── */}
            <div className="space-y-6">
              {/* Video */}
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-black shadow-xl shadow-black/40">
                {p.videoUrl ? (
                  <video
                    src={p.videoUrl}
                    controls
                    playsInline
                    className="aspect-video w-full bg-black"
                  />
                ) : (
                  <div className="flex aspect-video w-full flex-col items-center justify-center gap-3 text-white/40">
                    <Film className="h-10 w-10" />
                    <p className="text-sm">No demo video submitted</p>
                  </div>
                )}
              </div>

              {/* Title + meta */}
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  {p.trackName && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#187CF4]/30 bg-[#187CF4]/10 px-3 py-1 text-xs font-semibold text-[#9BD0FF]">
                      <Trophy className="h-3.5 w-3.5" /> {p.trackName}
                    </span>
                  )}
                  {submitted && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-white/50">
                      <Calendar className="h-3.5 w-3.5" /> Submitted {submitted}
                    </span>
                  )}
                </div>
                <h1 className="mt-3 font-poppins text-2xl font-bold tracking-tight sm:text-3xl">
                  {p.ideaTitle || 'Untitled project'}
                </h1>
                <div className="mt-3 flex items-center gap-3 border-b border-white/10 pb-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#187CF4]/30 to-[#00D4FF]/10 text-sm font-bold text-[#9BD0FF]">
                    {p.teamName?.[0]?.toUpperCase() || 'T'}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{p.teamName}</p>
                    {p.teamLeaderName && (
                      <p className="text-xs text-white/45">
                        Led by {p.teamLeaderName}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Description */}
              {p.ideaDescription && (
                <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                  <p className="mb-2 text-xs font-bold uppercase tracking-wider text-white/40">
                    About this project
                  </p>
                  <p className="whitespace-pre-wrap text-sm leading-relaxed text-white/75">
                    {p.ideaDescription}
                  </p>
                </div>
              )}

              {/* AI Analysis */}
              <div className="rounded-2xl border border-[#187CF4]/20 bg-[#187CF4]/[0.02] p-5 relative overflow-hidden">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#9BD0FF] flex items-center gap-1.5">
                    <Sparkles className="h-4 w-4 text-[#187CF4]" /> AI Code Analysis
                  </p>
                  {p.githubUrl ? (
                    <button
                      onClick={runAiAnalysis}
                      disabled={analyzing}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9BD0FF] border border-[#187CF4]/30 hover:border-[#187CF4]/60 bg-[#187CF4]/10 hover:bg-[#187CF4]/20 px-2.5 py-1 rounded-lg transition-colors disabled:opacity-50"
                    >
                      {analyzing ? (
                        <>
                          <Loader2 className="h-3 w-3 animate-spin" /> Analyzing...
                        </>
                      ) : aiSummary ? (
                        'Re-analyze Repository'
                      ) : (
                        'Run AI Review'
                      )}
                    </button>
                  ) : null}
                </div>

                {!p.githubUrl ? (
                  <p className="text-xs text-white/40 italic">
                    No GitHub repository submitted for this project.
                  </p>
                ) : analyzing ? (
                  <div className="flex flex-col items-center justify-center py-6 gap-2">
                    <Loader2 className="h-6 w-6 animate-spin text-[#187CF4]" />
                    <p className="text-xs text-white/50 animate-pulse">
                      Parsing repository README, package.json and running AI analysis...
                    </p>
                  </div>
                ) : aiSummary ? (
                  <div className="prose prose-invert max-w-none text-sm text-white/85 leading-relaxed">
                    <ReactMarkdown
                      remarkPlugins={[remarkGfm]}
                      components={{
                        h1: ({ children }) => <h1 className="text-lg font-bold text-white mt-5 mb-2 border-b border-white/10 pb-1">{children}</h1>,
                        h2: ({ children }) => <h2 className="text-base font-bold text-white mt-5 mb-2 border-b border-white/10 pb-1">{children}</h2>,
                        h3: ({ children }) => <h3 className="text-sm font-bold text-[#9BD0FF] mt-4 mb-1.5">{children}</h3>,
                        p: ({ children }) => <p className="text-sm text-white/80 leading-relaxed mb-3">{children}</p>,
                        ul: ({ children }) => <ul className="list-disc list-inside space-y-1 mb-3 text-sm text-white/80 pl-1">{children}</ul>,
                        ol: ({ children }) => <ol className="list-decimal list-inside space-y-1 mb-3 text-sm text-white/80 pl-1">{children}</ol>,
                        li: ({ children }) => <li className="text-sm text-white/80 leading-relaxed mb-0.5">{children}</li>,
                        code: ({ children, className }) => {
                          const isInline = !className;
                          return isInline ? (
                            <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs text-[#9BD0FF] font-mono">{children}</code>
                          ) : (
                            <code className="block rounded-lg bg-black/50 p-3 text-xs text-white/90 font-mono overflow-x-auto my-2 border border-white/10">{children}</code>
                          );
                        },
                        strong: ({ children }) => <strong className="font-semibold text-white">{children}</strong>,
                        blockquote: ({ children }) => <blockquote className="border-l-2 border-[#187CF4] pl-3 italic text-white/70 my-2">{children}</blockquote>,
                      }}
                    >
                      {aiSummary}
                    </ReactMarkdown>
                  </div>
                ) : (
                  <div className="text-xs text-white/50 leading-relaxed">
                    Click the button above to analyze the repository files (README, dependencies, and structure) to summarize the innovation angle, data sources, integrations, and whether NitroStack was used.
                  </div>
                )}
              </div>

              {/* Links / social posts */}
              {links.length > 0 && (
                <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                  <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white/40">
                    <Link2 className="h-4 w-4" /> Links & social posts
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    {links.map((l, i) => (
                      <LinkChip key={i} href={l.href} icon={l.icon}>
                        {l.label}
                      </LinkChip>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* ── RIGHT: scoring panel (sticky) ── */}
            <div className="lg:sticky lg:top-6 lg:self-start">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="font-poppins text-lg font-semibold">
                      Your rating
                    </h2>
                    <p className="text-xs text-white/45">
                      Score each criterion from 1 to 10
                    </p>
                  </div>
                </div>

                {/* Weighted total headline */}
                <div className="mt-5 flex items-center justify-between rounded-2xl border border-white/10 bg-black/30 px-5 py-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-white/40">
                    Weighted total
                  </span>
                  <span
                    className="font-poppins text-3xl font-bold"
                    style={{ color: totalTone(total) }}
                  >
                    {total}
                    <span className="text-base text-white/30"> / 100</span>
                  </span>
                </div>

                <div className="mt-6 space-y-6">
                  {activeCriteria.map((c) => (
                    <CriterionInput
                      key={c.key}
                      criterion={c}
                      value={(scores as any)[c.key]}
                      onChange={(v) =>
                        setScores((s) => ({ ...s, [c.key]: v }) as JudgeRatingScores)
                      }
                    />
                  ))}
                </div>

                <div className="mt-6">
                  <label className="mb-2 block text-sm font-medium text-white/70">
                    Private notes (optional)
                  </label>
                  <textarea
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    rows={3}
                    placeholder="Anything worth remembering about this project…"
                    className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-[#187CF4]/50 focus:outline-none"
                  />
                </div>

                {saveError && (
                  <p className="mt-4 flex items-center gap-2 text-sm text-red-400">
                    <AlertCircle className="h-4 w-4" /> {saveError}
                  </p>
                )}

                {locked && (
                  <p className="mt-4 flex items-center gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-200">
                    <Lock className="h-4 w-4 shrink-0" /> The hackathon is closed
                    — ratings can no longer be submitted or changed.
                  </p>
                )}

                <button
                  onClick={save}
                  disabled={saving || locked}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#187CF4] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#1567cf] disabled:opacity-60"
                >
                  {saving ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : (
                    <CheckCircle2 className="h-5 w-5" />
                  )}
                  {detail?.myRating ? 'Update rating' : 'Submit rating'}
                </button>
                {detail?.myRating?.ratedAt && (
                  <p className="mt-3 text-center text-xs text-white/40">
                    Last rated {formatDate(detail.myRating.ratedAt)}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

function LinkChip({
  href,
  icon,
  children,
}: {
  href: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-white/80 transition-colors hover:border-[#187CF4]/40 hover:bg-[#187CF4]/10 hover:text-white"
    >
      {icon}
      {children}
    </a>
  );
}

function CriterionInput({
  criterion,
  value,
  onChange,
}: {
  criterion: JudgeCriterion;
  value: number;
  onChange: (v: number) => void;
}) {
  const tone = scoreTone(value);
  const pct = ((value - 1) / 9) * 100;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <p className="font-medium text-white">
          {criterion.label}{' '}
          <span className="text-xs font-normal text-white/40">
            {Math.round(criterion.weight * 100)}%
          </span>
        </p>
        <span
          className="flex h-8 w-10 flex-shrink-0 items-center justify-center rounded-lg text-sm font-bold ring-1"
          style={{ backgroundColor: tone.bg, color: tone.text, borderColor: tone.ring }}
        >
          {value}
        </span>
      </div>
      <p className="mt-1 text-xs leading-relaxed text-white/45">
        {criterion.description}
      </p>
      <input
        type="range"
        min={1}
        max={10}
        step={1}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-full outline-none"
        style={{
          background: `linear-gradient(to right, ${tone.text} 0%, ${tone.text} ${pct}%, rgba(255,255,255,0.1) ${pct}%, rgba(255,255,255,0.1) 100%)`,
        }}
      />
      <div className="mt-1 flex justify-between text-[10px] text-white/30">
        <span>1</span>
        <span>10</span>
      </div>
    </div>
  );
}
