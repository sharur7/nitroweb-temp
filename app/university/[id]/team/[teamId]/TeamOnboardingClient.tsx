'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Loader2,
  Mail,
  CheckCircle2,
  User,
  MessageSquare,
  Star,
  GitFork,
  IdCard,
  Github,
  Upload,
  Rocket,
  AlertCircle,
  PartyPopper,
  Calendar,
  GraduationCap,
  Sparkles,
  Users,
  ArrowRight,
  LogOut,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

function DiscordIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 18" fill="currentColor" className={className} aria-hidden>
      <path d="M20.317 1.492A19.79 19.79 0 0 0 15.432 0c-.21.375-.454.88-.622 1.28a18.27 18.27 0 0 0-5.62 0A12.6 12.6 0 0 0 8.56 0 19.74 19.74 0 0 0 3.67 1.494C.57 6.084-.27 10.56.15 14.972a19.9 19.9 0 0 0 6.05 3.03c.49-.664.925-1.37 1.3-2.112a12.9 12.9 0 0 1-2.05-.978c.172-.126.34-.257.503-.39a14.2 14.2 0 0 0 12.094 0c.165.14.333.27.505.39-.654.386-1.34.714-2.053.98.375.74.81 1.446 1.3 2.11a19.8 19.8 0 0 0 6.054-3.03c.5-5.11-.838-9.545-3.51-13.48ZM8.02 12.26c-1.166 0-2.124-1.074-2.124-2.39 0-1.316.94-2.39 2.124-2.39 1.192 0 2.14 1.084 2.124 2.39 0 1.316-.94 2.39-2.124 2.39Zm7.96 0c-1.166 0-2.124-1.074-2.124-2.39 0-1.316.94-2.39 2.124-2.39 1.19 0 2.14 1.084 2.124 2.39 0 1.316-.933 2.39-2.124 2.39Z" />
    </svg>
  );
}
import {
  memberApi,
  loadScopedToken,
  saveScopedToken,
  clearScopedToken,
  type MemberState,
  HackathonApiError,
} from '@/lib/hackathon-onboarding-api';
import { getAvatarById } from '@/components/creator-pass/avatars';
import {
  avatarIdForMember,
  ensureMemberProfilePhoto,
} from '@/lib/hackathon-member-avatar';

const STAR_REPO_DEFAULT = 'nitrocloudofficial/nitrostack';
const DISCORD_DEFAULT = 'https://discord.gg/vb5n9rjtBR';
const X_PROFILE_URL = 'https://x.com/nitrostackai';

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.727-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
    </svg>
  );
}

function parseUniversityDates(dateStr: string) {
  const rangeMatch = dateStr.match(/^([A-Za-z]+)\s+(\d+)-(\d+),\s+(\d{4})$/);
  if (rangeMatch) {
    const [, month, day1, day2, year] = rangeMatch;
    return {
      day1: `${month} ${day1}, ${year}`,
      day2: `${month} ${day2}, ${year}`,
    };
  }
  return {
    day1: dateStr,
    day2: dateStr,
  };
}

type Section = 'general' | 'discord' | 'x' | 'star' | 'studentId';

const SECTION_ORDER: Section[] = ['general', 'discord', 'x', 'star', 'studentId'];

function isSectionComplete(id: Section, member: MemberState): boolean {
  switch (id) {
    case 'general':
      return !!member.fullName?.trim();
    case 'discord':
      return member.discordJoined;
    case 'x':
      return !!member.xFollowed && !!member.xUrl;
    case 'star':
      return (member.starred && (member.forked ?? true)) || !!member.starSkipped;
    case 'studentId':
      return !!member.studentIdUrl;
  }
}

export default function TeamOnboardingClient({
  universityId,
  teamId,
  universityName,
  universityDate,
  universityLogo,
  individual = false,
}: {
  universityId: string;
  teamId: string;
  universityName: string;
  universityDate: string;
  universityLogo?: string;
  individual?: boolean;
}) {
  const tokenKey = `member:${teamId}`;
  const [booting, setBooting] = useState(true);
  const [token, setToken] = useState<string | null>(null);
  const [member, setMember] = useState<MemberState | null>(null);
  const [section, setSection] = useState<Section>('general');
  const [globalError, setGlobalError] = useState<string | null>(null);

  useEffect(() => {
    const existing = loadScopedToken(tokenKey);
    if (!existing) {
      setBooting(false);
      return;
    }
    memberApi
      .me(existing)
      .then((m) => {
        setToken(existing);
        setMember(m);
      })
      .catch(() => clearScopedToken(tokenKey))
      .finally(() => setBooting(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onVerified = (t: string, m: MemberState) => {
    saveScopedToken(tokenKey, t);
    setToken(t);
    setMember(m);
  };

  const onLogout = () => {
    clearScopedToken(tokenKey);
    setToken(null);
    setMember(null);
    setGlobalError(null);
    setSection('general');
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
        {globalError && (
          <div className="mb-6 flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
            <p>{globalError}</p>
          </div>
        )}

        {!token || !member ? (
          <EmailVerification
            universityId={universityId}
            teamId={teamId}
            universityName={universityName}
            universityDate={universityDate}
            universityLogo={universityLogo}
            onVerified={onVerified}
          />
        ) : member.status === 'submitted' ? (
          <SubmittedView
            member={member}
            onLogout={onLogout}
            individual={individual || member.university?.participationMode === 'individual'}
          />
        ) : (
          <OnboardingWizard
            token={token}
            member={member}
            setMember={setMember}
            section={section}
            setSection={setSection}
            onError={setGlobalError}
            individual={individual || member.university?.participationMode === 'individual'}
          />
        )}
      </div>
    </main>
  );
}

// ─── Email verification ───

function HackathonEventHeader({
  name,
  date,
  logo,
}: {
  name: string;
  date: string;
  logo?: string;
}) {
  const { day1, day2 } = parseUniversityDates(date);
  const showTwoDays = day1 !== day2;

  return (
    <div className="mb-10 flex flex-col items-center text-center">
      <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 backdrop-blur-md">
        <Calendar className="h-3.5 w-3.5 text-[#9BD0FF]" aria-hidden />
        <span className="font-poppins text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9BD0FF]">
          Hackathon Date: {date}
        </span>
      </div>

      <div className="mt-8 flex items-center gap-4 sm:gap-5">
        <div className="relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl bg-black ring-1 ring-white/15 sm:h-16 sm:w-16">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="NitroStack" className="h-full w-full object-contain p-2.5" />
        </div>
        <span aria-hidden className="font-poppins text-2xl font-black text-white/40 sm:text-3xl">
          ×
        </span>
        <div className="relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl bg-black ring-1 ring-white/15 sm:h-16 sm:w-16">
          {logo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={logo}
              alt={name}
              className="h-full w-full object-contain p-1.5"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
              }}
            />
          ) : (
            <GraduationCap className="h-7 w-7 text-[#9BD0FF]" />
          )}
        </div>
      </div>

      <h1 className="mt-8 w-full max-w-4xl px-2 font-poppins text-2xl font-bold leading-[1.15] tracking-[-0.03em] sm:text-3xl lg:text-4xl">
        NitroStack ×{' '}
        <span className="bg-gradient-to-r from-[#187CF4] via-[#05A3FD] to-white bg-clip-text text-transparent">
          {name}
        </span>{' '}
        Hackathon
      </h1>

      <div className="mt-4 space-y-1 font-poppins text-sm text-white/60 sm:text-base">
        <p>{day1}</p>
        {showTwoDays && <p>{day2}</p>}
      </div>
    </div>
  );
}

function EmailVerification({
  universityId,
  teamId,
  universityName,
  universityDate,
  universityLogo,
  onVerified,
}: {
  universityId: string;
  teamId: string;
  universityName: string;
  universityDate: string;
  universityLogo?: string;
  onVerified: (token: string, member: MemberState) => void;
}) {
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await memberApi.requestOtp(universityId, teamId, email.trim());
      setOtpSent(true);
    } catch (err) {
      setError(err instanceof HackathonApiError ? err.message : 'Failed to send code');
    } finally {
      setLoading(false);
    }
  };

  const verify = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await memberApi.verifyOtp(
        universityId,
        teamId,
        email.trim(),
        otp.trim(),
      );
      onVerified(res.token, res.member);
    } catch (err) {
      setError(err instanceof HackathonApiError ? err.message : 'Verification failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <HackathonEventHeader
        name={universityName}
        date={universityDate}
        logo={universityLogo}
      />
      <div className="rounded-[2rem] border border-white/10 bg-[#0A0A0A]/70 p-8 sm:p-10 backdrop-blur-md">
        <div className="flex flex-col items-center text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-[#187CF4]/10">
            <Mail className="h-7 w-7 text-[#9BD0FF]" />
          </div>
          <h2 className="mt-6 font-poppins text-2xl font-bold tracking-tight sm:text-3xl">
            Verify your email
          </h2>
          <p className="mt-2 max-w-md font-poppins text-sm text-white/60">
            Enter the email you registered with. We&apos;ll send you a 6-digit code
            to start your onboarding.
          </p>
        </div>

      {error && (
        <div className="mt-6 flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
          <p>{error}</p>
        </div>
      )}

      {!otpSent ? (
        <form onSubmit={sendOtp} className="mt-8 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm font-bold text-white/60">
              Email
            </Label>
            <Input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@university.edu"
              className={FIELD_CLASS}
            />
          </div>
          <Button type="submit" disabled={loading} className={PRIMARY_BTN}>
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Send Code'}
          </Button>
        </form>
      ) : (
        <form onSubmit={verify} className="mt-8 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="otp" className="text-sm font-bold text-white/60">
              Verification code
            </Label>
            <Input
              id="otp"
              inputMode="numeric"
              required
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="123456"
              className={FIELD_CLASS}
            />
            <p className="text-xs text-white/40">
              Sent to {email}.{' '}
              <button
                type="button"
                onClick={() => setOtpSent(false)}
                className="underline hover:text-white"
              >
                Use a different email
              </button>
            </p>
          </div>
          <Button type="submit" disabled={loading} className={PRIMARY_BTN}>
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Verify & Continue'}
          </Button>
        </form>
      )}
      </div>
    </>
  );
}

// ─── Onboarding wizard ───

function OnboardingWizard({
  token,
  member,
  setMember,
  section,
  setSection,
  onError,
  individual = false,
}: {
  token: string;
  member: MemberState;
  setMember: (m: MemberState) => void;
  section: Section;
  setSection: (s: Section) => void;
  onError: (msg: string | null) => void;
  individual?: boolean;
}) {
  const [submitting, setSubmitting] = useState(false);

  const requireStudentId = member.university?.requireStudentId !== false;
  const sectionOrder: Section[] = requireStudentId
    ? SECTION_ORDER
    : ['general', 'discord', 'x', 'star'];
  const steps: { id: Section; done: boolean }[] = sectionOrder.map((id) => ({
    id,
    done: isSectionComplete(id, member),
  }));

  const allDone = steps.every((s) => s.done);

  const frontierIndex = steps.findIndex((s) => !s.done);
  const maxAccessibleIndex =
    frontierIndex === -1 ? steps.length - 1 : frontierIndex;

  const advanceFrom = (current: Section) => {
    const idx = sectionOrder.indexOf(current);
    if (idx >= 0 && idx < sectionOrder.length - 1) {
      setSection(sectionOrder[idx + 1]);
    }
  };

  const submit = async () => {
    onError(null);
    setSubmitting(true);
    try {
      const withPhoto = await ensureMemberProfilePhoto(token, member);
      if (withPhoto !== member) {
        setMember(withPhoto);
      }
      const updated = await memberApi.submit(token);
      setMember(updated);
    } catch (err) {
      onError(err instanceof HackathonApiError ? err.message : 'Submit failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <div className="mb-8 text-center">
        <h1 className="font-poppins text-2xl font-bold tracking-tight sm:text-3xl">
          Welcome{member.fullName ? `, ${member.fullName.split(' ')[0]}` : ''}
        </h1>
        <p className="mt-2 font-poppins text-sm text-white/60">
          {individual ? (
            'Complete each step to finish onboarding.'
          ) : (
            <>
              Complete each step to finish onboarding for{' '}
              <span className="text-white">{member.team?.teamName}</span>.
            </>
          )}
        </p>
        {member.reviewStatus === 'resubmit' && member.reviewReason && (
          <div className="mt-4 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-300 text-left">
            <p className="font-bold">A volunteer asked you to update your submission:</p>
            <p className="mt-1">{member.reviewReason}</p>
          </div>
        )}
      </div>

      <div className="mb-8 mx-auto flex w-full max-w-sm items-center px-2 sm:max-w-md">
        {steps.map((s, i) => {
          const canAccess = i <= maxAccessibleIndex;
          return (
            <React.Fragment key={s.id}>
              {i > 0 && (
                <div
                  className={`mx-1 h-px min-w-6 flex-1 transition-colors ${
                    steps[i - 1].done ? 'bg-green-500/50' : 'bg-white/15'
                  }`}
                  aria-hidden
                />
              )}
              <button
                type="button"
                onClick={() => canAccess && setSection(s.id)}
                disabled={!canAccess}
                aria-label={`Step ${i + 1}${s.done ? ', completed' : ''}`}
                className={`relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border text-sm font-semibold transition-colors ${
                  section === s.id
                    ? 'border-[#187CF4] bg-[#187CF4]/10 text-white shadow-[0_0_0_4px_rgba(24,124,244,0.12)]'
                    : s.done
                      ? 'border-green-500/30 bg-green-500/10 text-green-400'
                      : canAccess
                        ? 'border-white/10 bg-[#0A0A0A] text-white/60 hover:text-white'
                        : 'cursor-not-allowed border-white/5 bg-[#0A0A0A] text-white/25'
                }`}
              >
                {s.done ? <CheckCircle2 className="h-4 w-4" /> : i + 1}
              </button>
            </React.Fragment>
          );
        })}
      </div>

      <div className="rounded-[2rem] border border-white/10 bg-[#0A0A0A] p-6 sm:p-8 shadow-xl">
        {section === 'general' && (
          <GeneralStep
            token={token}
            member={member}
            setMember={setMember}
            onError={onError}
            onStepComplete={() => advanceFrom('general')}
          />
        )}
        {section === 'discord' && (
          <DiscordStep
            token={token}
            member={member}
            setMember={setMember}
            onError={onError}
            onStepComplete={() => advanceFrom('discord')}
            individual={individual}
          />
        )}
        {section === 'x' && (
          <XFollowStep
            token={token}
            member={member}
            setMember={setMember}
            onError={onError}
            onStepComplete={() => advanceFrom('x')}
          />
        )}
        {section === 'star' && (
          <StarStep
            token={token}
            member={member}
            setMember={setMember}
            onError={onError}
            onStepComplete={() => advanceFrom('star')}
          />
        )}
        {section === 'studentId' && requireStudentId && (
          <StudentIdStep
            token={token}
            member={member}
            setMember={setMember}
            onError={onError}
            onSubmit={submit}
            submitting={submitting}
            allDone={allDone}
          />
        )}
        {!requireStudentId && section === 'star' && (
          <div className="mt-6">
            <Button
              type="button"
              disabled={!allDone || submitting || member.status === 'submitted'}
              onClick={submit}
              className={PRIMARY_BTN}
            >
              {submitting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : member.status === 'submitted' ? (
                'Submitted'
              ) : (
                'Submit onboarding'
              )}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

interface StepProps {
  token: string;
  member: MemberState;
  setMember: (m: MemberState) => void;
  onError: (msg: string | null) => void;
  onStepComplete?: () => void;
  individual?: boolean;
}

function GeneralStep({ token, member, setMember, onError, onStepComplete }: StepProps) {
  const [fullName, setFullName] = useState(member.fullName ?? '');
  const [xUrl, setXUrl] = useState(member.xUrl ?? '');
  const [linkedinUrl, setLinkedinUrl] = useState(member.linkedinUrl ?? '');
  const [instagramUrl, setInstagramUrl] = useState(member.instagramUrl ?? '');
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [saved, setSaved] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const defaultAvatar = getAvatarById(avatarIdForMember(member));

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    onError(null);
    if (!fullName.trim()) {
      onError('Please enter your full name.');
      return;
    }
    setSaving(true);
    setSaved(false);
    try {
      const updated = await memberApi.updateGeneral(token, {
        fullName: fullName.trim(),
        xUrl: xUrl.trim() || undefined,
        linkedinUrl: linkedinUrl.trim() || undefined,
        instagramUrl: instagramUrl.trim() || undefined,
      });
      const wasComplete = isSectionComplete('general', member);
      setMember(updated);
      setSaved(true);
      if (!wasComplete && isSectionComplete('general', updated)) {
        onStepComplete?.();
      }
    } catch (err) {
      onError(err instanceof HackathonApiError ? err.message : 'Failed to save');
    } finally {
      setSaving(false);
    }
  };

  const onFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    onError(null);
    setUploading(true);
    try {
      const { member: updated } = await memberApi.uploadImage(token, file);
      const wasComplete = isSectionComplete('general', member);
      setMember(updated);
      if (!wasComplete && isSectionComplete('general', updated)) {
        onStepComplete?.();
      }
    } catch (err) {
      onError(err instanceof HackathonApiError ? err.message : 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <form onSubmit={save} className="space-y-5">
      <StepHeader
        title="Your profile"
        desc="Only your name is required. Photo is optional — we'll pick a character if you skip. GitHub comes in the star step."
      />

      <div className="flex items-center gap-4">
        <div className="relative h-20 w-20 overflow-hidden rounded-full border border-white/10 bg-[#0d1929]">
          {member.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={member.imageUrl} alt="" className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              {defaultAvatar.render({ className: 'h-full w-full' })}
            </div>
          )}
        </div>
        <div>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={onFile}
          />
          <Button
            type="button"
            variant="outline"
            onClick={() => fileRef.current?.click()}
            disabled={uploading}
            className="border-white/10"
          >
            {uploading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <>
                <Upload className="h-4 w-4 mr-2" />{' '}
                {member.imageUrl ? 'Change photo' : 'Upload photo (optional)'}
              </>
            )}
          </Button>
          {!member.imageUrl && (
            <p className="mt-2 max-w-xs text-xs text-white/45">
              No photo? We&apos;ll auto-pick this character for your profile.
            </p>
          )}
        </div>
      </div>

      <Field label="Full name" value={fullName} onChange={setFullName} required />
      <div className="flex items-start gap-3 rounded-xl border border-[#187CF4]/50 bg-[#0d1929] px-4 py-3.5 text-sm leading-relaxed text-[#c8e6ff] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
        <p>
          Social links are optional. Add them if you want to be tagged when projects are shared.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Field label="X (optional)" value={xUrl} onChange={setXUrl} />
        <Field label="LinkedIn (optional)" value={linkedinUrl} onChange={setLinkedinUrl} />
        <Field label="Instagram (optional)" value={instagramUrl} onChange={setInstagramUrl} />
      </div>

      <Button type="submit" disabled={saving} className={PRIMARY_BTN}>
        {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : saved ? 'Saved' : 'Save profile'}
      </Button>
    </form>
  );
}

function DiscordStep({ token, member, setMember, onError, onStepComplete }: StepProps) {
  const [loading, setLoading] = useState(false);
  const [opened, setOpened] = useState(false);
  const discordUrl = member.university?.discordInviteUrl || DISCORD_DEFAULT;

  const markJoined = async () => {
    onError(null);
    setLoading(true);
    try {
      const updated = await memberApi.markDiscordJoined(token);
      setMember(updated);
      onStepComplete?.();
    } catch (err) {
      onError(err instanceof HackathonApiError ? err.message : 'Failed');
    } finally {
      setLoading(false);
    }
  };

  if (member.discordJoined) {
    return (
      <div className="space-y-5">
        <StepHeader
          title="Join the Discord community"
          desc="This is where all announcements, mentors, and updates live."
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex items-center gap-3 rounded-2xl border border-green-500/30 bg-green-500/10 p-4 text-sm text-green-400"
        >
          <PartyPopper className="h-5 w-5 shrink-0" /> You have joined the Discord server.
        </motion.div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <StepHeader
        title="Join the Discord community"
        desc="Announcements, mentors, and updates are posted in this server."
      />

      {/* Playful hero card */}
      <div className="relative overflow-hidden rounded-3xl border border-[#5865F2]/40 bg-gradient-to-br from-[#5865F2]/25 via-[#5865F2]/10 to-transparent p-8 text-center">
        {/* floating sparkles */}
        {[
          { top: '14%', left: '10%', delay: 0 },
          { top: '22%', left: '84%', delay: 0.6 },
          { top: '68%', left: '16%', delay: 1.1 },
          { top: '60%', left: '88%', delay: 0.3 },
        ].map((s, i) => (
          <motion.div
            key={i}
            className="pointer-events-none absolute text-[#9BD0FF]"
            style={{ top: s.top, left: s.left }}
            animate={{ y: [0, -10, 0], opacity: [0.3, 1, 0.3], rotate: [0, 20, 0] }}
            transition={{ duration: 3, delay: s.delay, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Sparkles className="h-4 w-4" />
          </motion.div>
        ))}

        <motion.div
          className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-[#5865F2] shadow-[0_0_40px_rgba(88,101,242,0.55)]"
          animate={{ y: [0, -8, 0], rotate: [-3, 3, -3] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <DiscordIcon className="h-10 w-10 text-white" />
          <motion.span
            className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-[11px] font-black text-white shadow-lg"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
          >
            !
          </motion.span>
        </motion.div>

        <p className="mt-5 font-poppins text-lg font-bold text-white">
          Open Discord, then confirm you joined
        </p>
        <div className="mt-3 flex items-center justify-center gap-2 text-sm text-white/70">
          <span className="flex items-center gap-1.5">
            <motion.span
              className="h-2 w-2 rounded-full bg-green-400"
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            Live now
          </span>
          <span className="text-white/30">•</span>
          <span className="flex items-center gap-1.5">
            <Users className="h-4 w-4 text-[#9BD0FF]" /> builders chatting
          </span>
        </div>

        <a
          href={discordUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-6 block"
          onClick={() => setOpened(true)}
        >
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            <Button
              type="button"
              className="group h-14 w-full rounded-2xl bg-[#5865F2] text-base font-bold text-white shadow-[0_0_30px_rgba(88,101,242,0.5)] hover:bg-[#4752c4]"
            >
              <DiscordIcon className="mr-2 h-5 w-5" />
              Open Discord
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </motion.div>
        </a>
      </div>

      {/* Confirm join — nudged once they've opened the invite */}
      <AnimatePresence>
        {opened ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-center"
          >
            <p className="text-sm text-white/70">
              Joined the server? Confirm to continue.
            </p>
            <motion.div
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Button
                type="button"
                onClick={markJoined}
                disabled={loading}
                className="h-12 w-full rounded-xl bg-green-500 text-sm font-black uppercase tracking-widest text-white hover:bg-green-600 disabled:opacity-60"
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    <CheckCircle2 className="mr-2 h-4 w-4" /> Yes, I&apos;ve joined!
                  </>
                )}
              </Button>
            </motion.div>
          </motion.div>
        ) : (
          <button
            type="button"
            onClick={markJoined}
            disabled={loading}
            className="mx-auto block text-xs text-white/40 underline underline-offset-4 transition-colors hover:text-white/70"
          >
            {loading ? 'Saving…' : "I'm already in the server"}
          </button>
        )}
      </AnimatePresence>
    </div>
  );
}

function XFollowStep({ token, member, setMember, onError, onStepComplete }: StepProps) {
  const [profile, setProfile] = useState(member.xUrl ?? '');
  const [loading, setLoading] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const awaitingReturn = useRef(false);
  const leftPage = useRef(false);

  useEffect(() => {
    const onVisibility = () => {
      if (!awaitingReturn.current) return;
      if (document.visibilityState === 'hidden') leftPage.current = true;
      if (leftPage.current && document.visibilityState === 'visible') setShowProfile(true);
    };
    const onBlur = () => {
      if (awaitingReturn.current) leftPage.current = true;
    };
    const onFocus = () => {
      if (awaitingReturn.current && leftPage.current) setShowProfile(true);
    };
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('blur', onBlur);
    window.addEventListener('focus', onFocus);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('blur', onBlur);
      window.removeEventListener('focus', onFocus);
    };
  }, []);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    onError(null);
    setLoading(true);
    try {
      const updated = await memberApi.markXFollowed(token, profile.trim());
      setMember(updated);
      onStepComplete?.();
    } catch (err) {
      onError(err instanceof HackathonApiError ? err.message : 'Failed');
    } finally {
      setLoading(false);
    }
  };

  if (member.xFollowed && member.xUrl) {
    return (
      <div className="space-y-5">
        <StepHeader
          title="Follow NitroStack on X"
          desc="Updates, prizes, and later challenges are posted on this account."
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex items-center gap-3 rounded-2xl border border-green-500/30 bg-green-500/10 p-4 text-sm text-green-400"
        >
          <CheckCircle2 className="h-5 w-5 shrink-0" />
          <a href={member.xUrl} target="_blank" rel="noreferrer" className="underline">
            {member.xUrl.replace(/^https?:\/\/(www\.)?/, '')}
          </a>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <StepHeader
        title="Follow NitroStack on X"
        desc="Updates, prizes, and later challenges are posted on this account."
      />
      <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-white/10 via-white/[0.04] to-transparent p-8 text-center">
        <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-black ring-1 ring-white/20">
          <XIcon className="h-9 w-9 text-white" />
        </div>
        <p className="mt-5 font-poppins text-lg font-bold text-white">Follow @nitrostackai</p>
        <a
          href={X_PROFILE_URL}
          target="_blank"
          rel="noreferrer"
          className="mt-6 block"
          onClick={() => {
            awaitingReturn.current = true;
          }}
        >
          <Button
            type="button"
            className="group h-14 w-full rounded-2xl bg-white text-base font-bold text-black hover:bg-white/90"
          >
            <XIcon className="mr-2 h-4 w-4" />
            Follow on X
            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Button>
        </a>
      </div>
      <AnimatePresence>
        {showProfile && (
          <motion.form
            onSubmit={save}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <Field
              label="Your X username or profile URL"
              value={profile}
              onChange={setProfile}
              placeholder="@you or https://x.com/you"
              required
            />
            <p className="text-xs text-white/50">
              We will verify this username or profile link.
            </p>
            <Button type="submit" disabled={loading || !profile.trim()} className={PRIMARY_BTN}>
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Save'}
            </Button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function StarStep({ token, member, setMember, onError, onStepComplete }: StepProps) {
  const [username, setUsername] = useState(member.githubUsername ?? '');
  const [loading, setLoading] = useState(false);
  const [skipping, setSkipping] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [githubClicked, setGithubClicked] = useState(false);
  const repo = member.university?.starRepo || STAR_REPO_DEFAULT;
  const repoUrl = `https://github.com/${repo}`;
  const forkUrl = `https://github.com/${repo}/fork`;
  const canSkip = member.canSkipStar ?? (member.starVerificationFailures ?? 0) >= 7;

  const verify = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    onError(null);
    setLoading(true);
    try {
      const updated = await memberApi.verifyStar(token, username.trim());
      setMember(updated);
      onStepComplete?.();
    } catch (err) {
      const message =
        err instanceof HackathonApiError
          ? err.message
          : 'Verification failed. Please star and fork the repository and try again.';
      setError(message);
      onError(message);
      try {
        const refreshed = await memberApi.me(token);
        setMember(refreshed);
      } catch {
        // Keep local state if refresh fails.
      }
    } finally {
      setLoading(false);
    }
  };

  const skip = async () => {
    setError(null);
    onError(null);
    setSkipping(true);
    try {
      const updated = await memberApi.skipStar(token);
      setMember(updated);
      onStepComplete?.();
    } catch (err) {
      const message =
        err instanceof HackathonApiError
          ? err.message
          : 'Could not skip star & fork verification right now.';
      setError(message);
      onError(message);
    } finally {
      setSkipping(false);
    }
  };

  const isCompleted = member.starred && (member.forked ?? true);

  if (isCompleted) {
    return (
      <div className="space-y-5">
        <StepHeader
          title="Star & Fork the NitroStack repo"
          desc="Star and fork are verified."
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex items-center gap-3 rounded-2xl border border-yellow-400/30 bg-yellow-400/10 p-4 text-sm text-yellow-300"
        >
          <div className="flex items-center gap-1 shrink-0">
            <Star className="h-5 w-5 fill-yellow-300 text-yellow-300" />
            <GitFork className="h-5 w-5 text-yellow-300" />
          </div>
          Star and fork verified for @{member.githubUsername}.
        </motion.div>
      </div>
    );
  }

  if (member.starSkipped) {
    return (
      <div className="space-y-5">
        <StepHeader
          title="Star & Fork the NitroStack repo"
          desc="You skipped star & fork verification after multiple attempts."
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.04] p-4 text-sm text-white/75"
        >
          <Star className="h-5 w-5 shrink-0 text-white/50" />
          Star &amp; Fork step skipped. You can continue with the rest of onboarding.
        </motion.div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <StepHeader
        title="Star & Fork the NitroStack repo"
        desc="Star and fork the NitroStack repository on GitHub, then enter your username so we can verify it."
      />

      {/* Playful star & fork hero */}
      <div className="relative overflow-hidden rounded-3xl border border-yellow-400/30 bg-gradient-to-br from-yellow-400/20 via-amber-500/10 to-transparent p-8 text-center">
        {[
          { top: '18%', left: '12%', delay: 0, size: 'h-3 w-3' },
          { top: '24%', left: '82%', delay: 0.5, size: 'h-4 w-4' },
          { top: '66%', left: '18%', delay: 1, size: 'h-3.5 w-3.5' },
          { top: '58%', left: '86%', delay: 0.8, size: 'h-3 w-3' },
        ].map((s, i) => (
          <motion.div
            key={i}
            className="pointer-events-none absolute text-yellow-300/70"
            style={{ top: s.top, left: s.left }}
            animate={{ scale: [0.6, 1, 0.6], opacity: [0.2, 1, 0.2], rotate: [0, 40, 0] }}
            transition={{ duration: 2.6, delay: s.delay, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Star className={`${s.size} fill-current`} />
          </motion.div>
        ))}

        <motion.div
          className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-yellow-400 to-amber-500 shadow-[0_0_40px_rgba(250,204,21,0.5)]"
          animate={{ rotate: [-6, 6, -6], y: [0, -6, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="flex items-center gap-1">
            <Star className="h-8 w-8 fill-black text-black" />
            <GitFork className="h-7 w-7 text-black stroke-[2.5]" />
          </div>
        </motion.div>

        <p className="mt-5 font-poppins text-lg font-bold text-white">
          Star and fork the repository
        </p>
        <p className="mt-2 text-sm text-white/60">
          This step is required before you can continue.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <a
            href={repoUrl}
            target="_blank"
            rel="noreferrer"
            onClick={() => setGithubClicked(true)}
          >
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button
                type="button"
                className="group h-12 w-full rounded-2xl bg-gradient-to-r from-yellow-400 to-amber-500 text-sm font-bold text-black shadow-[0_0_20px_rgba(250,204,21,0.35)] hover:from-yellow-300 hover:to-amber-400"
              >
                <Github className="mr-2 h-4 w-4" />
                1. Star {repo}
                <Star className="ml-1.5 h-4 w-4 fill-black transition-transform group-hover:rotate-[72deg]" />
              </Button>
            </motion.div>
          </a>
          <a
            href={forkUrl}
            target="_blank"
            rel="noreferrer"
            onClick={() => setGithubClicked(true)}
          >
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button
                type="button"
                className="group h-12 w-full rounded-2xl border border-yellow-400/40 bg-black/40 text-sm font-bold text-yellow-300 shadow-md backdrop-blur-md hover:bg-yellow-400/10"
              >
                <GitFork className="mr-2 h-4 w-4" />
                2. Fork {repo}
              </Button>
            </motion.div>
          </a>
        </div>
      </div>

      {/* Verify form */}
      <form onSubmit={verify} className="space-y-4">
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400"
          >
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
            <p>{error}</p>
          </motion.div>
        )}
        <Field
          label="Your GitHub username"
          value={username}
          onChange={(value) => {
            setUsername(value);
            if (error) setError(null);
          }}
          placeholder="username"
          required
        />
        <motion.div
          animate={githubClicked ? { scale: [1, 1.02, 1] } : {}}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Button type="submit" disabled={loading || skipping} className={PRIMARY_BTN}>
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <>
                <GitFork className="mr-1.5 h-4 w-4" />
                <Star className="mr-2 h-4 w-4 fill-current" /> Verify my Star &amp; Fork
              </>
            )}
          </Button>
        </motion.div>
        {canSkip && (
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <p className="text-sm text-white/60">
              Still stuck after 7 tries? You can skip this step and continue onboarding.
            </p>
            <Button
              type="button"
              variant="outline"
              disabled={loading || skipping}
              onClick={skip}
              className="mt-3 rounded-xl border-white/15 bg-transparent text-white hover:bg-white/5"
            >
              {skipping ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                'Skip star & fork verification'
              )}
            </Button>
          </div>
        )}
      </form>
    </div>
  );
}

function StudentIdStep({
  token,
  member,
  setMember,
  onError,
  onSubmit,
  submitting,
  allDone,
}: StepProps & {
  onSubmit: () => void;
  submitting: boolean;
  allDone: boolean;
}) {
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const onFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    onError(null);
    setUploading(true);
    try {
      const { member: updated } = await memberApi.uploadStudentId(token, file);
      setMember(updated);
    } catch (err) {
      onError(err instanceof HackathonApiError ? err.message : 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-5">
      <StepHeader
        title="Upload your student ID"
        desc="Upload a clear photo of your student ID card so volunteers can verify you."
      />
      {member.studentIdUrl && (
        <div className="overflow-hidden rounded-xl border border-white/10 bg-white/5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={member.studentIdUrl} alt="Student ID" className="max-h-64 w-full object-contain" />
        </div>
      )}
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={onFile}
      />
      <Button
        type="button"
        variant="outline"
        onClick={() => fileRef.current?.click()}
        disabled={uploading}
        className="border-white/10 h-12"
      >
        {uploading ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <>
            <Upload className="h-4 w-4 mr-2" />
            {member.studentIdUrl ? 'Replace student ID' : 'Upload student ID'}
          </>
        )}
      </Button>

      <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.02] p-6 text-center">
        <p className="text-sm text-white/60">
          {allDone
            ? 'All steps complete! Submit your onboarding for review.'
            : 'Finish every step above to enable submission.'}
        </p>
        <Button
          type="button"
          onClick={onSubmit}
          disabled={!allDone || submitting}
          className={`${PRIMARY_BTN} mt-4 max-w-xs mx-auto`}
        >
          {submitting ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <>
              <Rocket className="h-4 w-4 mr-2" /> Submit Onboarding
            </>
          )}
        </Button>
      </div>
    </div>
  );
}

function SubmittedView({
  member,
  onLogout,
  individual = false,
}: {
  member: MemberState;
  onLogout: () => void;
  individual?: boolean;
}) {
  return (
    <div className="rounded-[2rem] border border-green-500/30 bg-green-500/[0.03] p-8 sm:p-12 text-center backdrop-blur-md">
      <PartyPopper className="mx-auto h-14 w-14 text-green-400" />
      <h1 className="mt-6 font-poppins text-3xl font-bold tracking-tight">
        Onboarding submitted!
      </h1>
      <p className="mt-3 max-w-md mx-auto font-poppins text-sm text-white/65">
        {individual
          ? `${member.fullName || 'Your'} onboarding is submitted. Check your email for updates.`
          : <>Onboarding for <span className="text-white">{member.team?.teamName}</span> is submitted. Check your email for updates.</>}
      </p>
      {member.reviewStatus === 'passed' && (
        <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-green-500/30 bg-green-500/10 px-4 py-2 text-sm text-green-400">
          <CheckCircle2 className="h-4 w-4" /> Verified by a volunteer
        </div>
      )}
      <Button
        type="button"
        variant="outline"
        onClick={onLogout}
        className="mt-8 rounded-xl border-white/15 bg-transparent text-white hover:bg-white/5"
      >
        <LogOut className="mr-2 h-4 w-4" />
        Log out
      </Button>
    </div>
  );
}

// ─── Small building blocks ───

function StepHeader({ title, desc }: { title: string; desc: string }) {
  return (
    <div>
      <h2 className="font-poppins text-xl font-bold tracking-tight text-white">{title}</h2>
      <p className="mt-1 font-poppins text-sm text-white/55">{desc}</p>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div className="space-y-2">
      <Label className="text-sm font-bold text-white/60">{label}</Label>
      <Input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        className={FIELD_CLASS}
      />
    </div>
  );
}

const FIELD_CLASS =
  'bg-muted/70 border-border text-foreground placeholder:text-foreground/30 h-12 rounded-xl focus-visible:ring-signal-blue';
const PRIMARY_BTN =
  'h-12 w-full rounded-xl bg-white text-sm font-black uppercase tracking-widest text-black transition-all hover:bg-[#187CF4] hover:text-white disabled:opacity-60';
