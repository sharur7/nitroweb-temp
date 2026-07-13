'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  Loader2,
  HeartHandshake,
  AlertCircle,
  Search,
  Users,
  CheckCircle2,
  XCircle,
  RotateCcw,
  ArrowLeft,
  Star,
  MessageSquare,
  IdCard,
  Github,
  Upload,
  User,
  ListChecks,
  Trophy,
  LogOut,
  Send,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import {
  volunteerApi,
  loadScopedToken,
  saveScopedToken,
  clearScopedToken,
  type VolunteerInfo,
  type VolunteerTeam,
  type VolunteerTeamDetail,
  type VolunteerTeamMember,
  type VolunteerVerification,
  type ReviewDecision,
  type TeamReviewStatus,
  type ChatMessage,
  HackathonApiError,
} from '@/lib/hackathon-onboarding-api';

export default function VolunteerPortalClient({
  volunteerId,
  initialToken,
}: {
  volunteerId: string;
  initialToken: string | null;
}) {
  const tokenKey = `volunteer:${volunteerId}`;
  const [booting, setBooting] = useState(true);
  const [token, setToken] = useState<string | null>(null);
  const [volunteer, setVolunteer] = useState<VolunteerInfo | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [signedOut, setSignedOut] = useState(false);
  const ran = useRef(false);

  useEffect(() => {
    if (ran.current) return;
    ran.current = true;

    const existing = loadScopedToken(tokenKey);
    if (existing) {
      volunteerApi
        .me(existing)
        .then((v) => {
          setToken(existing);
          setVolunteer(v);
        })
        .catch(async () => {
          if (initialToken) await verify();
          else setError('Your session expired. Use the link from your email again.');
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
      const res = await volunteerApi.verify(volunteerId, initialToken);
      saveScopedToken(tokenKey, res.token);
      setToken(res.token);
      setVolunteer(res.volunteer);
      setError(null);
    } catch (err) {
      setError(err instanceof HackathonApiError ? err.message : 'Verification failed');
    }
  };

  const signOut = () => {
    clearScopedToken(tokenKey);
    setToken(null);
    setVolunteer(null);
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
        ) : error && !volunteer ? (
          <div className="rounded-[2rem] border border-white/10 bg-[#0A0A0A]/70 p-10 text-center">
            <AlertCircle className="mx-auto h-12 w-12 text-red-400" />
            <h1 className="mt-4 font-poppins text-2xl font-bold">Access error</h1>
            <p className="mt-2 text-sm text-white/60">{error}</p>
          </div>
        ) : !token || !volunteer ? null : !volunteer.name ? (
          <ProfileSetup
            token={token}
            volunteer={volunteer}
            onDone={setVolunteer}
          />
        ) : (
          <Portal token={token} volunteer={volunteer} onSignOut={signOut} />
        )}
      </div>
    </main>
  );
}

function ProfileSetup({
  token,
  volunteer,
  onDone,
}: {
  token: string;
  volunteer: VolunteerInfo;
  onDone: (v: VolunteerInfo) => void;
}) {
  const [name, setName] = useState(volunteer.name ?? '');
  const [current, setCurrent] = useState<VolunteerInfo>(volunteer);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const onFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    setUploading(true);
    try {
      const updated = await volunteerApi.uploadImage(token, file);
      setCurrent(updated);
    } catch (err) {
      setError(err instanceof HackathonApiError ? err.message : 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSaving(true);
    try {
      const updated = await volunteerApi.updateProfile(token, name.trim());
      onDone(updated);
    } catch (err) {
      setError(err instanceof HackathonApiError ? err.message : 'Failed to save');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-[560px] rounded-[2rem] border border-white/10 bg-[#0A0A0A]/70 p-8 sm:p-10">
      <div className="text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-[#187CF4]/10">
          <HeartHandshake className="h-7 w-7 text-[#9BD0FF]" />
        </div>
        <h1 className="mt-6 font-poppins text-2xl font-bold">Set up your profile</h1>
        <p className="mt-2 text-sm text-white/60">
          Add your name and photo to get into the volunteer portal.
        </p>
      </div>

      {error && (
        <div className="mt-6 flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
          <p>{error}</p>
        </div>
      )}

      <form onSubmit={save} className="mt-8 space-y-5">
        <div className="flex items-center gap-4">
          <div className="relative h-20 w-20 overflow-hidden rounded-full border border-white/10 bg-white/5">
            {current.imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={current.imageUrl} alt="" className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <User className="h-8 w-8 text-white/30" />
              </div>
            )}
          </div>
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={onFile} />
          <Button
            type="button"
            variant="outline"
            className="border-white/10"
            disabled={uploading}
            onClick={() => fileRef.current?.click()}
          >
            {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : (
              <>
                <Upload className="h-4 w-4 mr-2" /> Upload photo
              </>
            )}
          </Button>
        </div>
        <div className="space-y-2">
          <Label className="text-sm font-bold text-white/60">Full name *</Label>
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className={FIELD_CLASS}
          />
        </div>
        <Button type="submit" disabled={saving} className={PRIMARY_BTN}>
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Enter Portal'}
        </Button>
      </form>
    </div>
  );
}

type PortalTab =
  | 'teams'
  | 'onboarded'
  | 'resubmit'
  | 'passed'
  | 'assigned'
  | 'verifications';

function Portal({
  token,
  volunteer,
  onSignOut,
}: {
  token: string;
  volunteer: VolunteerInfo;
  onSignOut?: () => void;
}) {
  const [tab, setTab] = useState<PortalTab>('teams');
  const [teams, setTeams] = useState<VolunteerTeam[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [openTeam, setOpenTeam] = useState<VolunteerTeamDetail | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [verifications, setVerifications] = useState<VolunteerVerification[]>([]);
  const [verificationsLoading, setVerificationsLoading] = useState(false);
  const [verificationsLoaded, setVerificationsLoaded] = useState(false);

  const loadTeams = async (q?: string) => {
    setLoading(true);
    try {
      setTeams(await volunteerApi.listTeams(token, q));
    } catch (err) {
      setError(err instanceof HackathonApiError ? err.message : 'Failed to load teams');
    } finally {
      setLoading(false);
    }
  };

  const loadVerifications = async () => {
    setVerificationsLoading(true);
    try {
      setVerifications(await volunteerApi.myVerifications(token));
      setVerificationsLoaded(true);
    } catch (err) {
      setError(err instanceof HackathonApiError ? err.message : 'Failed to load verifications');
    } finally {
      setVerificationsLoading(false);
    }
  };

  useEffect(() => {
    loadTeams();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const t = setTimeout(() => loadTeams(search), 300);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  const openTeamDetail = async (teamId: string) => {
    try {
      setOpenTeam(await volunteerApi.getTeam(token, teamId));
    } catch (err) {
      setError(err instanceof HackathonApiError ? err.message : 'Failed to load team');
    }
  };

  const selectTab = (next: PortalTab) => {
    setTab(next);
    if (next === 'verifications' && !verificationsLoaded && !verificationsLoading) {
      void loadVerifications();
    }
  };

  if (openTeam) {
    return (
      <TeamReview
        token={token}
        team={openTeam}
        onBack={() => {
          setOpenTeam(null);
          loadTeams(search);
          if (tab === 'verifications') void loadVerifications();
        }}
        onUpdated={setOpenTeam}
      />
    );
  }

  const onboardedTeams = teams.filter(
    (t) => t.fullyOnboarded && t.reviewStatus !== 'resubmit',
  );
  const resubmitTeams = teams.filter((t) => t.reviewStatus === 'resubmit');
  const passedTeams = teams.filter((t) => t.reviewStatus === 'passed');
  // Teams personally assigned to this volunteer (they ran the review on them).
  const assignedTeams = teams.filter((t) => t.assignedToMe);
  const showSearch =
    tab === 'teams' ||
    tab === 'onboarded' ||
    tab === 'resubmit' ||
    tab === 'passed' ||
    tab === 'assigned';

  // Two top-level sidebar pages group the underlying tabs.
  const section: 'verify' | 'assigned' =
    tab === 'assigned' || tab === 'verifications' ? 'assigned' : 'verify';

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-poppins text-2xl font-bold tracking-tight sm:text-3xl">
            Volunteer Portal
          </h1>
          <p className="mt-1 text-sm text-white/60">
            {volunteer.university?.name} · Hi {volunteer.name}
          </p>
        </div>
        <div className="flex w-full items-center gap-2 sm:w-auto">
          {showSearch && (
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/40" />
              <Input
                placeholder="Search teams by name…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className={`${FIELD_CLASS} pl-9`}
              />
            </div>
          )}
          {onSignOut && (
            <button
              onClick={onSignOut}
              className="inline-flex flex-shrink-0 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-medium text-white/60 transition-colors hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-300"
              title="Sign out of this device"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Sign out</span>
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-6 lg:flex-row">
        {/* Sidebar */}
        <aside className="lg:w-60 lg:flex-shrink-0">
          <nav className="flex gap-2 lg:flex-col">
            <SideNavItem
              active={section === 'verify'}
              onClick={() => selectTab('teams')}
              icon={<ListChecks className="h-5 w-5" />}
              label="Team Verifications"
              hint="Review & verify teams"
            />
            <SideNavItem
              active={section === 'assigned'}
              onClick={() => selectTab('assigned')}
              icon={<CheckCircle2 className="h-5 w-5" />}
              label="Assigned Teams"
              hint="Teams assigned to you"
            />
          </nav>
        </aside>

        {/* Content column */}
        <div className="min-w-0 flex-1">
          <div className="mb-6 flex flex-wrap gap-2">
            {section === 'verify' ? (
              <>
                <TabButton
                  active={tab === 'teams'}
                  onClick={() => selectTab('teams')}
                  icon={<Users className="h-4 w-4" />}
                  label="All Teams"
                />
                <TabButton
                  active={tab === 'onboarded'}
                  onClick={() => selectTab('onboarded')}
                  icon={<Trophy className="h-4 w-4" />}
                  label="Onboarded Teams"
                  count={onboardedTeams.length}
                />
                <TabButton
                  active={tab === 'resubmit'}
                  onClick={() => selectTab('resubmit')}
                  icon={<RotateCcw className="h-4 w-4" />}
                  label="Re-onboarding"
                  count={resubmitTeams.length}
                />
                <TabButton
                  active={tab === 'passed'}
                  onClick={() => selectTab('passed')}
                  icon={<CheckCircle2 className="h-4 w-4" />}
                  label="Passed Teams"
                  count={passedTeams.length}
                />
              </>
            ) : (
              <>
                <TabButton
                  active={tab === 'assigned'}
                  onClick={() => selectTab('assigned')}
                  icon={<CheckCircle2 className="h-4 w-4" />}
                  label="Assigned Teams"
                  count={assignedTeams.length}
                />
                <TabButton
                  active={tab === 'verifications'}
                  onClick={() => selectTab('verifications')}
                  icon={<ListChecks className="h-4 w-4" />}
                  label="My Verifications"
                  count={verificationsLoaded ? verifications.length : undefined}
                />
              </>
            )}
          </div>

          {error && (
            <div className="mb-6 flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
              <p>{error}</p>
            </div>
          )}

          {tab === 'verifications' ? (
        verificationsLoading ? (
          <div className="flex justify-center py-16">
            <Loader2 className="h-8 w-8 animate-spin text-[#187CF4]" />
          </div>
        ) : verifications.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-12 text-center text-sm text-white/50">
            You haven&apos;t passed any members yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {verifications.map((v) => (
              <button
                key={v.id}
                onClick={() => openTeamDetail(v.teamId)}
                className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-left transition-colors hover:border-[#187CF4]/50"
              >
                <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-white/10 bg-white/5">
                  {v.imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={v.imageUrl} alt="" className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center">
                      <User className="h-5 w-5 text-white/30" />
                    </div>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold text-white">
                    {v.fullName || v.email}
                    {v.isLeader && (
                      <span className="ml-2 rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] uppercase tracking-wider text-white/50">
                        Leader
                      </span>
                    )}
                  </p>
                  <p className="truncate text-xs text-white/50">{v.teamName}</p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-green-500/30 bg-green-500/10 px-2 py-0.5 text-xs text-green-400">
                  <CheckCircle2 className="h-3 w-3" /> Passed
                </span>
              </button>
            ))}
          </div>
        )
      ) : loading ? (
        <div className="flex justify-center py-16">
          <Loader2 className="h-8 w-8 animate-spin text-[#187CF4]" />
        </div>
      ) : (
        (() => {
          const list =
            tab === 'onboarded'
              ? onboardedTeams
              : tab === 'resubmit'
                ? resubmitTeams
                : tab === 'passed'
                  ? passedTeams
                  : tab === 'assigned'
                    ? assignedTeams
                    : teams;
          if (list.length === 0) {
            return (
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-12 text-center text-sm text-white/50">
                {tab === 'onboarded'
                  ? 'No fully onboarded teams yet.'
                  : tab === 'resubmit'
                    ? 'No teams awaiting re-onboarding.'
                    : tab === 'passed'
                      ? 'No passed teams yet.'
                      : tab === 'assigned'
                        ? 'No teams have been assigned to you yet.'
                        : 'No teams found.'}
              </div>
            );
          }
          return (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {list.map((t) => (
                <button
                  key={t.id}
                  onClick={() => openTeamDetail(t.id)}
                  className="group rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-left transition-colors hover:border-[#187CF4]/50"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-poppins font-bold text-white">{t.teamName}</h3>
                    <TeamStatusBadge
                      reviewStatus={t.reviewStatus}
                      fullyOnboarded={t.fullyOnboarded}
                    />
                  </div>
                  <p className="mt-1 text-xs text-white/50">Led by {t.teamLeaderName}</p>
                  <div className="mt-4 flex items-center gap-4 text-xs text-white/60">
                    <span className="inline-flex items-center gap-1">
                      <Users className="h-3.5 w-3.5" /> {t.participantCount} members
                    </span>
                    <span>
                      {t.submittedCount}/{t.participantCount} submitted
                    </span>
                  </div>
                  {t.reviewStatus === 'passed' &&
                    t.provisioningStatus === 'provisioning' && (
                      <div className="mt-3 inline-flex items-center gap-1.5 text-xs text-[#9BD0FF]">
                        <Loader2 className="h-3 w-3 animate-spin" /> Setting up
                        workspace…
                      </div>
                    )}
                  {t.reviewStatus === 'passed' &&
                    t.provisioningStatus === 'failed' && (
                      <div className="mt-3 inline-flex items-center gap-1.5 text-xs text-red-400">
                        <AlertCircle className="h-3 w-3" /> Workspace setup failed
                      </div>
                    )}
                </button>
              ))}
            </div>
          );
          })()
        )}
        </div>
      </div>
    </div>
  );
}

function SideNavItem({
  active,
  onClick,
  icon,
  label,
  hint,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  hint?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-colors ${
        active
          ? 'border-[#187CF4]/50 bg-[#187CF4]/10 text-white'
          : 'border-white/10 bg-white/[0.02] text-white/60 hover:border-white/20 hover:text-white'
      }`}
    >
      <span
        className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl ${
          active ? 'bg-[#187CF4]/20 text-[#9BD0FF]' : 'bg-white/5 text-white/50'
        }`}
      >
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block truncate text-sm font-semibold">{label}</span>
        {hint && (
          <span className="block truncate text-xs text-white/40">{hint}</span>
        )}
      </span>
    </button>
  );
}

function TabButton({
  active,
  onClick,
  icon,
  label,
  count,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  count?: number;
}) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
        active
          ? 'border-[#187CF4]/50 bg-[#187CF4]/10 text-white'
          : 'border-white/10 bg-white/[0.02] text-white/60 hover:text-white'
      }`}
    >
      {icon}
      {label}
      {typeof count === 'number' && (
        <span
          className={`rounded-full px-1.5 py-0.5 text-[10px] ${
            active ? 'bg-[#187CF4]/30 text-white' : 'bg-white/10 text-white/60'
          }`}
        >
          {count}
        </span>
      )}
    </button>
  );
}

function mergeMessages(
  prev: ChatMessage[],
  incoming: ChatMessage[],
): ChatMessage[] {
  const seen = new Set(prev.map((m) => m.id));
  const next = [...prev];
  for (const m of incoming) {
    if (!seen.has(m.id)) {
      seen.add(m.id);
      next.push(m);
    }
  }
  return next;
}

function formatChatTime(iso: string): string {
  const d = new Date(iso);
  if (isNaN(d.getTime())) return '';
  return d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}

/**
 * Polling chat between the volunteer and one of their verified teams.
 * The volunteer's own messages are right-aligned; the team's are left-aligned.
 */
function TeamChat({
  token,
  teamId,
  teamName,
}: {
  token: string;
  teamId: string;
  teamName: string;
}) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const lastAtRef = useRef<string | undefined>(undefined);

  const scrollToBottom = () => {
    requestAnimationFrame(() => {
      const el = scrollRef.current;
      if (el) el.scrollTop = el.scrollHeight;
    });
  };

  useEffect(() => {
    let active = true;
    setLoading(true);
    volunteerApi
      .chatMessages(token, teamId)
      .then((res) => {
        if (!active) return;
        setMessages(res.messages);
        lastAtRef.current = res.messages[res.messages.length - 1]?.createdAt;
        scrollToBottom();
      })
      .catch((err) => {
        if (active)
          setError(
            err instanceof HackathonApiError
              ? err.message
              : 'Failed to load chat',
          );
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [token, teamId]);

  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        const res = await volunteerApi.chatMessages(
          token,
          teamId,
          lastAtRef.current,
        );
        if (res.messages.length) {
          setMessages((prev) => mergeMessages(prev, res.messages));
          lastAtRef.current =
            res.messages[res.messages.length - 1]?.createdAt ??
            lastAtRef.current;
          scrollToBottom();
        }
      } catch {
        /* keep polling */
      }
    }, 4000);
    return () => clearInterval(interval);
  }, [token, teamId]);

  const send = async () => {
    const body = input.trim();
    if (!body || sending) return;
    setSending(true);
    setError(null);
    try {
      const msg = await volunteerApi.chatSend(token, teamId, body);
      setInput('');
      setMessages((prev) => mergeMessages(prev, [msg]));
      lastAtRef.current = msg.createdAt;
      scrollToBottom();
    } catch (err) {
      setError(
        err instanceof HackathonApiError ? err.message : 'Failed to send',
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]">
      <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3">
        <MessageSquare className="h-4 w-4 text-[#187CF4]" />
        <h3 className="font-poppins text-sm font-semibold text-white">
          Team chat
        </h3>
        <span className="truncate text-xs text-white/40">· {teamName}</span>
      </div>

      <div
        ref={scrollRef}
        className="max-h-[360px] min-h-[160px] space-y-3 overflow-y-auto px-5 py-4"
      >
        {loading ? (
          <div className="flex justify-center py-10">
            <Loader2 className="h-6 w-6 animate-spin text-[#187CF4]" />
          </div>
        ) : messages.length === 0 ? (
          <p className="py-10 text-center text-sm text-white/40">
            No messages yet. Say hello to the team.
          </p>
        ) : (
          messages.map((m) => {
            const mine = m.senderRole === 'volunteer';
            return (
              <div
                key={m.id}
                className={`flex flex-col ${mine ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm ${
                    mine
                      ? 'bg-[#187CF4] text-white'
                      : 'border border-white/10 bg-white/[0.04] text-white/90'
                  }`}
                >
                  {!mine && (
                    <p className="mb-0.5 text-xs font-semibold text-[#9BD0FF]">
                      {m.senderName}
                    </p>
                  )}
                  <p className="whitespace-pre-wrap break-words">{m.body}</p>
                </div>
                <span className="mt-1 text-[10px] text-white/30">
                  {formatChatTime(m.createdAt)}
                </span>
              </div>
            );
          })
        )}
      </div>

      {error && <p className="px-5 pb-2 text-xs text-red-400">{error}</p>}

      <div className="flex items-center gap-2 border-t border-white/10 p-3">
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              void send();
            }
          }}
          placeholder="Message the team…"
          className={FIELD_CLASS}
        />
        <Button
          onClick={() => void send()}
          disabled={sending || !input.trim()}
          className="h-10 shrink-0 bg-[#187CF4] px-4 text-white hover:bg-[#1567cf]"
        >
          {sending ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Send className="h-4 w-4" />
          )}
        </Button>
      </div>
    </div>
  );
}

function TeamReview({
  token,
  team,
  onBack,
  onUpdated,
}: {
  token: string;
  team: VolunteerTeamDetail;
  onBack: () => void;
  onUpdated: (t: VolunteerTeamDetail) => void;
}) {
  const [panel, setPanel] = useState<null | 'reject' | 'resubmit'>(null);
  const [passConfirmOpen, setPassConfirmOpen] = useState(false);
  const [reason, setReason] = useState('');
  const [selectedIds, setSelectedIds] = useState<string[]>(
    team.members.map((m) => m.id),
  );
  const [loading, setLoading] = useState<ReviewDecision | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Poll for the background workspace provisioning to finish so the volunteer
  // sees it flip from "provisioning" to "ready" without a manual refresh.
  useEffect(() => {
    if (team.provisioningStatus !== 'provisioning') return;
    const interval = setInterval(async () => {
      try {
        const fresh = await volunteerApi.getTeam(token, team.id);
        onUpdated(fresh);
      } catch {
        /* keep polling */
      }
    }, 4000);
    return () => clearInterval(interval);
  }, [team.provisioningStatus, team.id, token, onUpdated]);

  const submit = async (decision: ReviewDecision) => {
    setError(null);
    if ((decision === 'reject' || decision === 'resubmit') && !reason.trim()) {
      setError('Please add a reason.');
      return;
    }
    if (decision === 'resubmit' && selectedIds.length === 0) {
      setError('Select at least one member to ask for resubmission.');
      return;
    }
    setLoading(decision);
    try {
      const res = await volunteerApi.reviewTeam(
        token,
        team.id,
        decision,
        reason.trim() || undefined,
        decision === 'resubmit' ? selectedIds : undefined,
      );
      const trimmed = reason.trim() || null;
      onUpdated({
        ...team,
        reviewStatus: res.reviewStatus,
        reviewReason: res.reviewReason,
        reviewedAt: res.reviewedAt,
        provisioningStatus: res.provisioningStatus ?? team.provisioningStatus,
        organizationId: res.organizationId ?? team.organizationId,
        members: team.members.map((m) => {
          if (decision === 'resubmit') {
            return selectedIds.includes(m.id)
              ? { ...m, reviewStatus: 'resubmit', reviewReason: trimmed }
              : m;
          }
          if (decision === 'reject') {
            return { ...m, reviewStatus: 'rejected', reviewReason: trimmed };
          }
          return { ...m, reviewStatus: 'passed', reviewReason: null };
        }),
      });
      setPanel(null);
      setReason('');
    } catch (err) {
      setError(err instanceof HackathonApiError ? err.message : 'Review failed');
    } finally {
      setLoading(null);
    }
  };

  const startPanel = (next: 'reject' | 'resubmit') => {
    setError(null);
    setReason(next === team.reviewStatus ? team.reviewReason ?? '' : '');
    if (next === 'resubmit') setSelectedIds(team.members.map((m) => m.id));
    setPanel(next);
  };

  const toggleMember = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const selecting = panel === 'resubmit';

  // A team can only be passed once at least MIN_ONBOARDED_TO_PASS members have
  // fully onboarded (submitted). Mirrors the backend guard.
  const MIN_ONBOARDED_TO_PASS = 4;
  const onboardedCount = team.members.filter(
    (m) => m.status === 'submitted',
  ).length;
  const canPass = onboardedCount >= MIN_ONBOARDED_TO_PASS;

  return (
    <div>
      <button
        onClick={onBack}
        className="mb-6 inline-flex items-center gap-2 text-sm text-white/60 hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" /> Back to teams
      </button>

      <div className="flex flex-wrap items-center gap-3">
        <h1 className="font-poppins text-2xl font-bold tracking-tight">{team.teamName}</h1>
        <TeamStatusBadge reviewStatus={team.reviewStatus} />
      </div>
      <p className="mt-1 text-sm text-white/60">
        Led by {team.teamLeaderName} ({team.teamLeaderEmail})
      </p>

      {team.reviewReason && team.reviewStatus !== 'passed' && (
        <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm text-white/70">
          <span className="font-semibold text-white/80">Last review note:</span>{' '}
          {team.reviewReason}
        </div>
      )}

      {team.reviewStatus === 'passed' && (
        <TeamChat token={token} teamId={team.id} teamName={team.teamName} />
      )}

      {team.reviewStatus === 'passed' && (
        <div className="mt-6">
          {team.provisioningStatus === 'failed' ? (
            <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-5">
              <div className="flex items-center gap-2 text-sm font-semibold text-red-300">
                <AlertCircle className="h-4 w-4" /> Workspace setup failed
              </div>
              <p className="mt-1 text-xs text-red-200/70">
                {team.provisioningError ||
                  'Something went wrong while provisioning the workspace.'}{' '}
                You can retry by passing the team again.
              </p>
              <Button
                onClick={() => setPassConfirmOpen(true)}
                disabled={loading !== null}
                className="mt-3 h-9 bg-green-600 text-white hover:bg-green-500"
              >
                {loading === 'pass' ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    <RotateCcw className="mr-1.5 h-4 w-4" /> Retry setup
                  </>
                )}
              </Button>
            </div>
          ) : team.provisioningStatus === 'completed' || team.organizationId ? (
            <div className="rounded-2xl border border-green-500/30 bg-green-500/10 p-5">
              <div className="flex items-center gap-2 text-sm font-semibold text-green-300">
                <CheckCircle2 className="h-4 w-4" /> Team passed — workspace ready
              </div>
              <p className="mt-1 text-xs text-green-200/70">
                Their NitroCloud workspace is set up with Studio credits and all
                members have been emailed their login details.
              </p>
            </div>
          ) : (
            <div className="rounded-2xl border border-[#187CF4]/30 bg-[#187CF4]/10 p-5">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#9BD0FF]">
                <Loader2 className="h-4 w-4 animate-spin" /> Team passed — setting
                up workspace…
              </div>
              <p className="mt-1 text-xs text-white/60">
                We&apos;re creating the workspace, assigning Studio credits, and
                emailing all members. This runs in the background — feel free to
                move on to the next team.
              </p>
            </div>
          )}
        </div>
      )}

      {/* Team-level review actions */}
      {team.reviewStatus !== 'passed' && (
      <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
        <p className="text-sm font-semibold text-white">Review this team</p>
        <p className="mt-1 text-xs text-white/50">
          Decisions apply to the whole team and email the members.
        </p>

        {error && <p className="mt-3 text-xs text-red-400">{error}</p>}

        {panel === null ? (
          <>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button
              onClick={() => setPassConfirmOpen(true)}
              disabled={loading !== null || !canPass}
              title={
                canPass
                  ? undefined
                  : `A team needs at least ${MIN_ONBOARDED_TO_PASS} onboarded members to be passed.`
              }
              className="h-9 bg-green-600 text-white hover:bg-green-500"
            >
              {loading === 'pass' ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  <CheckCircle2 className="mr-1.5 h-4 w-4" /> Pass team
                </>
              )}
            </Button>
            <Button
              onClick={() => startPanel('resubmit')}
              disabled={loading !== null}
              variant="outline"
              className="h-9 border-amber-500/40 text-amber-300 hover:bg-amber-500/10"
            >
              <RotateCcw className="mr-1.5 h-4 w-4" /> Ask to resubmit
            </Button>
            <Button
              onClick={() => startPanel('reject')}
              disabled={loading !== null}
              variant="outline"
              className="h-9 border-red-500/40 text-red-400 hover:bg-red-500/10"
            >
              <XCircle className="mr-1.5 h-4 w-4" /> Reject team
            </Button>
          </div>
          {!canPass && (
            <p className="mt-2 flex items-center gap-1.5 text-xs text-amber-300/80">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" /> This team has{' '}
              {onboardedCount} onboarded member
              {onboardedCount === 1 ? '' : 's'} — at least{' '}
              {MIN_ONBOARDED_TO_PASS} are required before it can be passed.
            </p>
          )}
          </>
        ) : (
          <div className="mt-4 space-y-3">
            {panel === 'resubmit' && (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label className="text-xs font-bold text-white/60">
                    Who needs to resubmit? ({selectedIds.length}/{team.members.length})
                  </Label>
                  <div className="flex gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() => setSelectedIds(team.members.map((m) => m.id))}
                      className="text-[#187CF4] hover:underline"
                    >
                      Select all
                    </button>
                    <span className="text-white/20">·</span>
                    <button
                      type="button"
                      onClick={() => setSelectedIds([])}
                      className="text-white/50 hover:text-white"
                    >
                      Clear
                    </button>
                  </div>
                </div>
                <div className="max-h-56 space-y-1.5 overflow-y-auto rounded-xl border border-white/10 bg-white/[0.02] p-2">
                  {team.members.map((m) => {
                    const checked = selectedIds.includes(m.id);
                    return (
                      <button
                        type="button"
                        key={m.id}
                        onClick={() => toggleMember(m.id)}
                        className={`flex w-full items-center gap-3 rounded-lg border px-3 py-2 text-left text-sm transition-colors ${
                          checked
                            ? 'border-amber-500/40 bg-amber-500/10'
                            : 'border-white/10 bg-white/[0.02] hover:border-white/20'
                        }`}
                      >
                        <span
                          className={`flex h-4 w-4 flex-shrink-0 items-center justify-center rounded border ${
                            checked
                              ? 'border-amber-400 bg-amber-400 text-black'
                              : 'border-white/30'
                          }`}
                        >
                          {checked && <CheckCircle2 className="h-3 w-3" />}
                        </span>
                        <span className="min-w-0 flex-1 truncate">
                          <span className="text-white">
                            {m.fullName?.trim() || m.email}
                          </span>
                          {m.isLeader && (
                            <span className="ml-2 text-xs text-amber-300">Leader</span>
                          )}
                        </span>
                        <span className="flex-shrink-0 rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] capitalize text-white/50">
                          {m.reviewStatus}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <p className="text-xs text-white/50">
                  All selected by default. Only the selected members will be moved back
                  to re-onboarding and emailed.
                </p>
              </div>
            )}
            <div className="space-y-2">
              <Label className="text-xs font-bold text-white/60">
                Reason ({panel === 'reject' ? 'rejection' : 'resubmission'})
              </Label>
              <Input
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Explain what needs to change…"
                className={FIELD_CLASS}
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                onClick={() => submit(panel)}
                disabled={loading !== null}
                className={
                  panel === 'reject'
                    ? 'h-9 bg-red-600 text-white hover:bg-red-500'
                    : 'h-9 bg-amber-500 text-black hover:bg-amber-400'
                }
              >
                {loading !== null ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : panel === 'reject' ? (
                  <>
                    <XCircle className="mr-1.5 h-4 w-4" /> Confirm reject
                  </>
                ) : (
                  <>
                    <RotateCcw className="mr-1.5 h-4 w-4" /> Send resubmit request
                    {selectedIds.length > 0 && ` (${selectedIds.length})`}
                  </>
                )}
              </Button>
              <Button
                onClick={() => {
                  setPanel(null);
                  setError(null);
                }}
                disabled={loading !== null}
                variant="outline"
                className="h-9 border-white/10 text-white/70"
              >
                Cancel
              </Button>
            </div>
          </div>
        )}
      </div>
      )}

      <Dialog
        open={passConfirmOpen}
        onOpenChange={(o) => {
          if (loading === null) setPassConfirmOpen(o);
        }}
      >
        <DialogContent className="max-w-md border-white/10 bg-[#0b0f19] text-white">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-white">
              <CheckCircle2 className="h-5 w-5 text-green-400" />
              Pass this team?
            </DialogTitle>
            <DialogDescription className="text-white/60">
              You&apos;re about to mark{' '}
              <span className="font-semibold text-white/80">{team.teamName}</span>{' '}
              as passed. Their workspace, Studio credits, and login emails for all{' '}
              {team.members.length} member{team.members.length === 1 ? '' : 's'}{' '}
              will be set up automatically in the background — you don&apos;t need
              to wait. This can&apos;t be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="mt-2 gap-2 sm:gap-2">
            <Button
              variant="outline"
              onClick={() => setPassConfirmOpen(false)}
              disabled={loading !== null}
              className="h-9 border-white/10 bg-transparent text-white/70 hover:bg-white/5 hover:text-white"
            >
              Cancel
            </Button>
            <Button
              onClick={async () => {
                await submit('pass');
                setPassConfirmOpen(false);
              }}
              disabled={loading !== null}
              className="h-9 bg-green-600 text-white hover:bg-green-500"
            >
              {loading === 'pass' ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  <CheckCircle2 className="mr-1.5 h-4 w-4" /> Yes, pass team
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <div className="mt-8 space-y-5">
        {team.members.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-8 text-center text-sm text-white/50">
            No onboarding records for this team yet.
          </div>
        ) : (
          team.members.map((m) => (
            <MemberCard
              key={m.id}
              member={m}
              selectable={selecting}
              selected={selectedIds.includes(m.id)}
              onToggle={() => toggleMember(m.id)}
            />
          ))
        )}
      </div>
    </div>
  );
}

function MemberCard({
  member,
  selectable,
  selected,
  onToggle,
}: {
  member: VolunteerTeamMember;
  selectable: boolean;
  selected: boolean;
  onToggle: () => void;
}) {
  const badge = {
    pending: 'border-white/15 bg-white/5 text-white/60',
    passed: 'border-green-500/30 bg-green-500/10 text-green-400',
    rejected: 'border-red-500/30 bg-red-500/10 text-red-400',
    resubmit: 'border-amber-500/30 bg-amber-500/10 text-amber-300',
  }[member.reviewStatus];

  return (
    <div
      className={`rounded-2xl border bg-white/[0.03] p-5 transition-colors ${
        selectable && selected
          ? 'border-amber-500/50'
          : 'border-white/10'
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          {selectable && (
            <input
              type="checkbox"
              checked={selected}
              onChange={onToggle}
              className="h-4 w-4 accent-amber-500"
            />
          )}
          <div className="relative h-12 w-12 overflow-hidden rounded-full border border-white/10 bg-white/5">
            {member.imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={member.imageUrl} alt="" className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <User className="h-5 w-5 text-white/30" />
              </div>
            )}
          </div>
          <div>
            <p className="font-semibold text-white">
              {member.fullName || member.email}
              {member.isLeader && (
                <span className="ml-2 rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] uppercase tracking-wider text-white/50">
                  Leader
                </span>
              )}
            </p>
            <p className="text-xs text-white/50">{member.email}</p>
          </div>
        </div>
        <span className={`rounded-full border px-2.5 py-0.5 text-xs capitalize ${badge}`}>
          {member.reviewStatus}
        </span>
      </div>

      <div className="mt-4 flex flex-wrap gap-2 text-xs">
        <Pill ok={member.emailVerified} label="Email" />
        <Pill ok={member.discordJoined} label="Discord" icon={<MessageSquare className="h-3 w-3" />} />
        <Pill ok={member.starred} label="Star" icon={<Star className="h-3 w-3" />} />
        <Pill ok={!!member.studentIdUrl} label="Student ID" icon={<IdCard className="h-3 w-3" />} />
      </div>

      <div className="mt-3 flex flex-wrap gap-3 text-xs text-white/60">
        {member.githubUrl && (
          <a href={member.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-[#9BD0FF]">
            <Github className="h-3 w-3" /> GitHub
          </a>
        )}
        {member.studentIdUrl && (
          <a href={member.studentIdUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-[#9BD0FF]">
            <IdCard className="h-3 w-3" /> View student ID
          </a>
        )}
      </div>

      {member.studentIdUrl && (
        <div className="mt-3 overflow-hidden rounded-xl border border-white/10 bg-black/30">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={member.studentIdUrl} alt="Student ID" className="max-h-56 w-full object-contain" />
        </div>
      )}
    </div>
  );
}

function TeamStatusBadge({
  reviewStatus,
  fullyOnboarded,
}: {
  reviewStatus: TeamReviewStatus;
  fullyOnboarded?: boolean;
}) {
  if (reviewStatus === 'passed') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-green-500/30 bg-green-500/10 px-2 py-0.5 text-xs text-green-400">
        <CheckCircle2 className="h-3 w-3" /> Passed
      </span>
    );
  }
  if (reviewStatus === 'rejected') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-red-500/30 bg-red-500/10 px-2 py-0.5 text-xs text-red-400">
        <XCircle className="h-3 w-3" /> Rejected
      </span>
    );
  }
  if (reviewStatus === 'resubmit') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-xs text-amber-300">
        <RotateCcw className="h-3 w-3" /> Resubmit
      </span>
    );
  }
  // pending — fall back to onboarding progress if provided
  if (fullyOnboarded) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-[#187CF4]/30 bg-[#187CF4]/10 px-2 py-0.5 text-xs text-[#9BD0FF]">
        Ready to review
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2 py-0.5 text-xs text-white/60">
      In progress
    </span>
  );
}

function Pill({
  ok,
  label,
  icon,
}: {
  ok: boolean;
  label: string;
  icon?: React.ReactNode;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 ${
        ok
          ? 'border-green-500/30 bg-green-500/10 text-green-400'
          : 'border-white/10 bg-white/5 text-white/40'
      }`}
    >
      {icon}
      {label}
    </span>
  );
}

const FIELD_CLASS =
  'bg-muted/70 border-border text-foreground placeholder:text-foreground/30 h-12 rounded-xl focus-visible:ring-signal-blue';
const PRIMARY_BTN =
  'h-12 w-full rounded-xl bg-white text-sm font-black uppercase tracking-widest text-black transition-all hover:bg-[#187CF4] hover:text-white disabled:opacity-60';
