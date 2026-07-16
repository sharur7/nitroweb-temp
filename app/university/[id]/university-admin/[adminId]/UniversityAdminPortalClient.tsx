'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  Loader2,
  AlertCircle,
  Search,
  Users,
  CheckCircle2,
  Clock,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Mail,
  Crown,
  Copy,
  Check,
  User,
  GraduationCap,
  ShieldCheck,
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import {
  universityAdminApi,
  loadScopedToken,
  saveScopedToken,
  clearScopedToken,
  type UniversityAdminInfo,
  type UniversityAdminTeam,
  type UniversityAdminTeamDetail,
  HackathonApiError,
} from '@/lib/hackathon-onboarding-api';

const FIELD_CLASS =
  'border-white/10 bg-white/[0.03] text-white placeholder:text-white/30 focus-visible:ring-[#187CF4]/40';
const PAGE_SIZE = 12;

export default function UniversityAdminPortalClient({
  adminId,
  initialToken,
}: {
  adminId: string;
  initialToken: string | null;
}) {
  const tokenKey = `universityAdmin:${adminId}`;
  const [booting, setBooting] = useState(true);
  const [token, setToken] = useState<string | null>(null);
  const [admin, setAdmin] = useState<UniversityAdminInfo | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [signedOut, setSignedOut] = useState(false);
  const ran = useRef(false);

  useEffect(() => {
    if (ran.current) return;
    ran.current = true;

    const existing = loadScopedToken(tokenKey);
    if (existing) {
      universityAdminApi
        .me(existing)
        .then((a) => {
          setToken(existing);
          setAdmin(a);
        })
        .catch(async () => {
          if (initialToken) await verify();
          else
            setError(
              'Your session expired. Use the link from your email again.',
            );
        })
        .finally(() => setBooting(false));
      return;
    }
    if (initialToken) {
      verify().finally(() => setBooting(false));
    } else {
      setError('Missing verification token. Please use the link from your email.');
      setBooting(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const verify = async () => {
    if (!initialToken) return;
    try {
      const res = await universityAdminApi.verify(adminId, initialToken);
      saveScopedToken(tokenKey, res.token);
      setToken(res.token);
      setAdmin(res.admin);
      setError(null);
    } catch (err) {
      setError(
        err instanceof HackathonApiError ? err.message : 'Verification failed',
      );
    }
  };

  const signOut = () => {
    clearScopedToken(tokenKey);
    setToken(null);
    setAdmin(null);
    setError(null);
    setSignedOut(true);
  };

  if (booting) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-[#187CF4]" />
      </div>
    );
  }

  return (
    <main className="relative min-h-screen bg-background text-foreground">
      <div className="mx-auto w-full max-w-[960px] px-4 py-24 sm:py-28">
        {signedOut ? (
          <div className="rounded-[2rem] border border-white/10 bg-[#0A0A0A]/70 p-10 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03]">
              <LogOut className="h-7 w-7 text-white/50" />
            </div>
            <h1 className="mt-4 font-poppins text-2xl font-bold">Signed out</h1>
            <p className="mt-2 text-sm text-white/60">
              Your session has been cleared. Open the link from your invitation
              email again to sign back in.
            </p>
          </div>
        ) : error && !admin ? (
          <div className="rounded-[2rem] border border-white/10 bg-[#0A0A0A]/70 p-10 text-center">
            <AlertCircle className="mx-auto h-12 w-12 text-red-400" />
            <h1 className="mt-4 font-poppins text-2xl font-bold">Access error</h1>
            <p className="mt-2 text-sm text-white/60">{error}</p>
          </div>
        ) : !token || !admin ? null : (
          <Portal token={token} admin={admin} onSignOut={signOut} />
        )}
      </div>
    </main>
  );
}

function Portal({
  token,
  admin,
  onSignOut,
}: {
  token: string;
  admin: UniversityAdminInfo;
  onSignOut: () => void;
}) {
  const [teams, setTeams] = useState<UniversityAdminTeam[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  const [openTeam, setOpenTeam] = useState<UniversityAdminTeamDetail | null>(
    null,
  );
  const [openTeamLoading, setOpenTeamLoading] = useState(false);

  const loadTeams = async () => {
    setLoading(true);
    try {
      setTeams(await universityAdminApi.listTeams(token));
    } catch (err) {
      setError(
        err instanceof HackathonApiError ? err.message : 'Failed to load teams',
      );
    } finally {
      setLoading(false);
    }
  };

  const openTeamDetail = async (teamId: string) => {
    setOpenTeamLoading(true);
    setOpenTeam(null);
    try {
      setOpenTeam(await universityAdminApi.getTeam(token, teamId));
    } catch (err) {
      setError(
        err instanceof HackathonApiError ? err.message : 'Failed to load team',
      );
    } finally {
      setOpenTeamLoading(false);
    }
  };

  useEffect(() => {
    loadTeams();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    setPage(1);
  }, [search]);

  // Dashboard totals are always computed from the full team list so they stay
  // accurate regardless of the search filter below.
  const totalParticipants = teams.reduce(
    (sum, t) => sum + (t.participantCount || 0),
    0,
  );
  const verifiedStudents = teams.reduce(
    (sum, t) => sum + (t.verifiedCount || 0),
    0,
  );
  const onboardedCount = teams.filter((t) => t.fullyOnboarded).length;

  // Search filters the visible list client-side (all teams are already loaded).
  const q = search.trim().toLowerCase();
  const filteredTeams = q
    ? teams.filter(
        (t) =>
          t.teamName.toLowerCase().includes(q) ||
          t.teamLeaderName.toLowerCase().includes(q) ||
          t.teamLeaderEmail.toLowerCase().includes(q),
      )
    : teams;

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-poppins text-2xl font-bold tracking-tight sm:text-3xl">
            University Admin Portal
          </h1>
          <p className="mt-1 text-sm text-white/60">
            {admin.university?.name} · Hi {admin.name || admin.email}
          </p>
        </div>
        <div className="flex w-full items-center gap-2 sm:w-auto">
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/40" />
            <Input
              placeholder="Search teams by name…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={`${FIELD_CLASS} pl-9`}
            />
          </div>
          <button
            onClick={onSignOut}
            className="inline-flex flex-shrink-0 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-medium text-white/60 transition-colors hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-300"
            title="Sign out of this device"
          >
            <LogOut className="h-4 w-4" />
            <span className="hidden sm:inline">Sign out</span>
          </button>
        </div>
      </div>

      {/* Mini dashboard */}
      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard
          icon={<Users className="h-5 w-5 text-[#9BD0FF]" />}
          label="Registered teams"
          value={teams.length}
        />
        <StatCard
          icon={<GraduationCap className="h-5 w-5 text-[#9BD0FF]" />}
          label="Registered students"
          value={totalParticipants}
        />
        <StatCard
          icon={<ShieldCheck className="h-5 w-5 text-[#9BD0FF]" />}
          label="Verified students"
          value={verifiedStudents}
        />
        <StatCard
          icon={<CheckCircle2 className="h-5 w-5 text-green-400" />}
          label="Fully onboarded teams"
          value={onboardedCount}
        />
      </div>

      {error && (
        <div className="mb-6 flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
          <p>{error}</p>
        </div>
      )}

      {loading ? (
        <div className="flex justify-center py-16">
          <Loader2 className="h-8 w-8 animate-spin text-[#187CF4]" />
        </div>
      ) : filteredTeams.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-12 text-center text-sm text-white/50">
          {search
            ? 'No teams match your search.'
            : 'No teams have registered yet.'}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {paginate(filteredTeams, page).map((t) => (
              <button
                key={t.id}
                onClick={() => openTeamDetail(t.id)}
                className="group rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-left transition-colors hover:border-[#187CF4]/50"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="truncate font-poppins font-bold text-white">
                    {t.teamName}
                  </h3>
                  {t.fullyOnboarded ? (
                    <span className="inline-flex flex-shrink-0 items-center gap-1 rounded-full border border-green-500/30 bg-green-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-green-400">
                      <CheckCircle2 className="h-3 w-3" /> Onboarded
                    </span>
                  ) : (
                    <span className="inline-flex flex-shrink-0 items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white/50">
                      <Clock className="h-3 w-3" /> In progress
                    </span>
                  )}
                </div>
                <p className="mt-1 truncate text-xs text-white/50">
                  Led by {t.teamLeaderName}
                </p>
                <p className="truncate text-xs text-white/40">
                  {t.teamLeaderEmail}
                </p>
                <div className="mt-4 flex flex-wrap gap-2 text-xs">
                  <Stat label="Members" value={t.participantCount} />
                  <Stat label="Verified" value={t.verifiedCount} />
                  <Stat label="Submitted" value={t.submittedCount} />
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <p className="text-[11px] text-white/30">
                    Registered {formatDate(t.createdAt)}
                  </p>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#9BD0FF] opacity-0 transition-opacity group-hover:opacity-100">
                    <Mail className="h-3 w-3" /> View emails
                  </span>
                </div>
              </button>
            ))}
          </div>
          <Pagination page={page} total={filteredTeams.length} onPage={setPage} />
        </>
      )}

      <TeamDetailDialog
        team={openTeam}
        loading={openTeamLoading}
        onClose={() => setOpenTeam(null)}
      />
    </div>
  );
}

function TeamDetailDialog({
  team,
  loading,
  onClose,
}: {
  team: UniversityAdminTeamDetail | null;
  loading: boolean;
  onClose: () => void;
}) {
  const open = loading || !!team;
  const allEmails = team
    ? team.members.map((m) => m.email).join(', ')
    : '';
  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="max-w-lg border-white/10 bg-[#0A0A0A] text-white">
        <DialogHeader>
          <DialogTitle className="font-poppins">
            {team ? team.teamName : 'Team'}
          </DialogTitle>
          <DialogDescription className="text-white/50">
            {team
              ? `Led by ${team.teamLeaderName} · ${team.members.length} member${
                  team.members.length === 1 ? '' : 's'
                }`
              : 'Loading team…'}
          </DialogDescription>
        </DialogHeader>

        {loading || !team ? (
          <div className="flex justify-center py-10">
            <Loader2 className="h-7 w-7 animate-spin text-[#187CF4]" />
          </div>
        ) : (
          <div className="space-y-3">
            {team.members.length > 1 && (
              <div className="flex justify-end">
                <CopyButton
                  value={allEmails}
                  label="Copy all emails"
                  copiedLabel="Copied all"
                />
              </div>
            )}
            <div className="max-h-[50vh] space-y-2 overflow-y-auto pr-1">
              {team.members.map((m) => (
                <div
                  key={m.id}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3"
                >
                  <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-white/10 bg-white/5">
                    {m.imageUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={m.imageUrl}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center">
                        <User className="h-4 w-4 text-white/30" />
                      </div>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="flex items-center gap-1.5 truncate text-sm font-semibold text-white">
                      {m.fullName || m.email}
                      {m.isLeader && (
                        <Crown className="h-3.5 w-3.5 shrink-0 text-amber-400" />
                      )}
                    </p>
                    <a
                      href={`mailto:${m.email}`}
                      className="flex items-center gap-1 truncate text-xs text-[#9BD0FF] hover:underline"
                    >
                      <Mail className="h-3 w-3 shrink-0" /> {m.email}
                    </a>
                  </div>
                  {m.emailVerified ? (
                    <span
                      className="inline-flex shrink-0 items-center gap-1 rounded-full border border-green-500/30 bg-green-500/10 px-2 py-0.5 text-[10px] text-green-400"
                      title="Email verified"
                    >
                      <CheckCircle2 className="h-3 w-3" /> Verified
                    </span>
                  ) : (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] text-white/50">
                      <Clock className="h-3 w-3" /> Pending
                    </span>
                  )}
                  <CopyButton value={m.email} />
                </div>
              ))}
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

function CopyButton({
  value,
  label,
  copiedLabel,
}: {
  value: string;
  label?: string;
  copiedLabel?: string;
}) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard may be unavailable; ignore */
    }
  };
  return (
    <button
      onClick={copy}
      className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-xs text-white/70 transition-colors hover:text-white"
      title={label || 'Copy email'}
    >
      {copied ? (
        <Check className="h-3.5 w-3.5 text-green-400" />
      ) : (
        <Copy className="h-3.5 w-3.5" />
      )}
      {label && <span>{copied ? copiedLabel || 'Copied' : label}</span>}
    </button>
  );
}

function StatCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
}) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#187CF4]/10">
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-xs text-white/50">{label}</p>
        <p className="font-poppins text-xl font-bold text-white">{value}</p>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.03] px-2 py-1 text-white/60">
      <span className="font-semibold text-white">{value}</span> {label}
    </span>
  );
}

function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return '';
  }
}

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
    <div className="mt-6 flex flex-col items-center justify-between gap-3 sm:flex-row">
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
