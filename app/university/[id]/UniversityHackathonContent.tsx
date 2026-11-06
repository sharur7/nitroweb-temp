'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowDown,
  CheckCircle2,
  Calendar,
  Code2,
  Cpu,
  GraduationCap,
  Plus,
  Trash2,
  Users,
  AlertCircle,
  Trophy,
  Gift,
  Briefcase,
  Coins,
  Rocket,
  Megaphone,
  Star,
  Zap,
  Mail,
  Phone,
  Gavel,
  ScrollText,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Timeline } from '@/components/ui/timeline';
import { track, identifyWithUserEmail } from '@/lib/posthog';

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface UniversityContactPerson {
  name?: string;
  email?: string;
  phone?: string;
  designation?: string;
}

interface PrizeItem {
  rank: number;
  amount: number;
  label?: string;
  gift?: string;
}

interface HackathonContentItem {
  title: string;
  description: string;
}

interface HackathonTimeline {
  startAt?: string;
  submissionDeadlineAt?: string;
  judgingAt?: string;
  winnerAnnouncementAt?: string;
}

interface University {
  id: string;
  name: string;
  logo?: string;
  date: string;
  venue?: string;
  eventTime?: string;
  registrationClosed?: boolean;
  discordInviteUrl?: string;
  contactPerson?: UniversityContactPerson | null;
  kind?: 'university' | 'community';
  participationMode?: 'team' | 'individual';
  teamSize?: number;
  winnerMode?: 'tracks' | 'overall';
  prizesConfigured?: boolean;
  prizeDisplayMode?: 'amount' | 'cash-prizes' | 'hidden';
  prizePoolAmount?: string | null;
  registrationRules?: HackathonContentItem[];
  registrationTimeline?: HackathonTimeline;
  judgingCriteria?: HackathonContentItem[];
  judgesDescription?: string;
  organizerBrand?: 'nitrostack' | 'mcp-to-the-moon';
  rankPrizes?: PrizeItem[];
  tracks?: { id: string; name: string; winnersCount?: number; rankPrizes?: PrizeItem[] }[];
  createdAt: string;
  updatedAt: string;
}

interface UniversityHackathonContentProps {
  university: University;
  apiBase: string;
  variant?: 'university' | 'community';
}

const TIMELINE_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function dateFromParts(month: string, day: string, year: string): Date | null {
  const monthIndex = TIMELINE_MONTHS.findIndex(
    (name) => name.toLowerCase() === month.slice(0, 3).toLowerCase(),
  );
  const dayNum = Number(day);
  const yearNum = Number(year);
  if (monthIndex < 0 || !dayNum || !yearNum) return null;
  return new Date(yearNum, monthIndex, dayNum);
}

function parseHackathonRange(dateStr: string): { start: Date; end: Date } | null {
  const sameMonth = dateStr.match(/^([A-Za-z]+)\s+(\d+)-(\d+),\s+(\d{4})$/);
  if (sameMonth) {
    const [, month, startDay, endDay, year] = sameMonth;
    const start = dateFromParts(month, startDay, year);
    const end = dateFromParts(month, endDay, year);
    return start && end ? { start, end } : null;
  }
  const sameYear = dateStr.match(/^([A-Za-z]+)\s+(\d+)\s+-\s+([A-Za-z]+)\s+(\d+),\s+(\d{4})$/);
  if (sameYear) {
    const [, startMonth, startDay, endMonth, endDay, year] = sameYear;
    const start = dateFromParts(startMonth, startDay, year);
    const end = dateFromParts(endMonth, endDay, year);
    return start && end ? { start, end } : null;
  }
  const full = dateStr.match(/^([A-Za-z]+)\s+(\d+),\s+(\d{4})\s+-\s+([A-Za-z]+)\s+(\d+),\s+(\d{4})$/);
  if (full) {
    const [, startMonth, startDay, startYear, endMonth, endDay, endYear] = full;
    const start = dateFromParts(startMonth, startDay, startYear);
    const end = dateFromParts(endMonth, endDay, endYear);
    return start && end ? { start, end } : null;
  }
  return null;
}

function enumerateHackathonDays(start: Date, end: Date): Date[] {
  const days: Date[] = [];
  const cursor = new Date(start.getFullYear(), start.getMonth(), start.getDate());
  const last = new Date(end.getFullYear(), end.getMonth(), end.getDate());
  const finalDay = last < cursor ? cursor : last;
  while (cursor <= finalDay && days.length < 31) {
    days.push(new Date(cursor));
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
}

function formatTimelineDay(date: Date): string {
  return date.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function parseUniversityDates(dateStr: string) {
  const range = parseHackathonRange(dateStr);
  if (range) {
    return {
      day1: formatTimelineDay(range.start),
      day2: formatTimelineDay(range.end),
    };
  }
  return {
    day1: dateStr,
    day2: dateStr,
  };
}

// Per-university prize pool overrides. Add an entry keyed by the Mongo id
// to display a different prize amount for that specific university page.
// `full` is used in body copy, `short` in badges and stat blocks.
const PRIZE_POOL_OVERRIDES: Record<string, { full: string; short: string }> = {
  '6a4a2243c305f1c3b0341da2': { full: '₹7,00,000', short: '₹7L' },
};

const DEFAULT_PRIZE_POOL = { full: '₹10,00,000', short: '₹10L' } as const;

const DEFAULT_REGISTRATION_RULES: HackathonContentItem[] = [
  {
    title: 'Eligibility',
    description:
      'Students, professionals, and participants of any age, nationality, or professional background can participate.',
  },
  {
    title: 'Technology requirements',
    description:
      'Participants must use NitroStack technology to build their MCP servers and related applications as required by the hackathon.',
  },
  {
    title: 'Submission deadline',
    description:
      'Projects must be completed and submitted within the specified hackathon timeframe.',
  },
  {
    title: 'Mandatory participation requirements',
    description:
      'Participants must complete all specified requirements, including joining Discord, starring the GitHub repository, posting on social media, recording a project video, and following the event instructions.',
  },
];

const DEFAULT_JUDGING_CRITERIA: HackathonContentItem[] = [
  {
    title: 'Problem-Solution Fit and Impact',
    description:
      'The significance of the problem, the effectiveness of the solution, and why MCP is the right technology for the use case.',
  },
  {
    title: 'Presentation and User Experience',
    description:
      'The quality of the presentation, UI/UX, software usability, interface design, and project demonstration video.',
  },
  {
    title: 'Depth of MCP Integration',
    description:
      'How extensively the project uses MCP, including its server, MCP Apps, widgets, and other relevant capabilities.',
  },
];

function formatTimelineDate(value: string | undefined): string {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}

function timelineCards(events: { title: string; desc?: string }[]) {
  return (
    <div className="grid gap-3">
      {events.map((event) => (
        <Card key={event.title} className="border-white/10 bg-white/[0.02] shadow-sm">
          <CardContent className="px-5 py-4">
            <p className="font-bold text-sm text-white font-poppins">{event.title}</p>
            {event.desc && (
              <p className="leading-relaxed text-white/55 font-poppins text-xs mt-1">
                {event.desc}
              </p>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function timelineEntry(
  title: string,
  dateLabel: string,
  events: { title: string; desc?: string }[],
) {
  return {
    title,
    content: (
      <div className="space-y-4">
        <p className="text-foreground text-sm md:text-base font-bold font-poppins">
          {dateLabel}
        </p>
        {timelineCards(events)}
      </div>
    ),
  };
}

function formatDaySpan(start: Date, end: Date): string {
  if (start.getTime() === end.getTime()) return formatTimelineDay(start);
  if (start.getFullYear() === end.getFullYear() && start.getMonth() === end.getMonth()) {
    const month = start.toLocaleDateString(undefined, { month: 'short' });
    return `${month} ${start.getDate()}–${end.getDate()}, ${start.getFullYear()}`;
  }
  if (start.getFullYear() === end.getFullYear()) {
    const left = start.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
    const right = end.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
    return `${left} – ${right}, ${start.getFullYear()}`;
  }
  return `${formatTimelineDay(start)} – ${formatTimelineDay(end)}`;
}

function communityDayTimeline(
  range: { start: Date; end: Date },
  eventTime: string,
  extras: { title: string; date: string; description: string }[],
) {
  const days = enumerateHackathonDays(range.start, range.end);
  const first = days[0];
  const last = days[days.length - 1];
  const middle = days.slice(1, -1);
  const dayEntries = days.length === 1
    ? [
        timelineEntry('Day 1', formatTimelineDay(first), [
          { title: 'Hackathon starts', desc: eventTime || 'Building begins.' },
          { title: 'Hackathon closes', desc: 'Submissions close.' },
        ]),
      ]
    : [
        timelineEntry('Day 1 — Start', formatTimelineDay(first), [
          { title: 'Hackathon starts', desc: eventTime || 'Building begins.' },
        ]),
        ...(middle.length
          ? [
              timelineEntry(
                middle.length === 1 ? 'Day 2' : `Day 2–${middle.length + 1}`,
                formatDaySpan(middle[0], middle[middle.length - 1]),
                [{ title: 'Hackathon continues', desc: eventTime || undefined }],
              ),
            ]
          : []),
        timelineEntry(`Day ${days.length} — Close`, formatTimelineDay(last), [
          { title: 'Hackathon closes', desc: eventTime || 'Submissions close.' },
        ]),
      ];
  const extraEntries = extras.map((item) => ({
    title: item.title,
    content: (
      <div className="space-y-3">
        <p className="text-foreground text-sm md:text-base font-bold font-poppins">
          {item.date}
        </p>
        <Card className="border-white/10 bg-white/[0.02] shadow-sm">
          <CardContent className="px-5 py-4">
            <p className="leading-relaxed text-white/55 font-poppins text-xs">
              {item.description}
            </p>
          </CardContent>
        </Card>
      </div>
    ),
  }));
  return [...dayEntries, ...extraEntries];
}

function formatPrizeAmount(amount: number): string {
  if (!amount) return '';
  return `$${amount.toLocaleString('en-US')}`;
}

function isLegacyDefaultPrizeSet(prizes: PrizeItem[]): boolean {
  const defaults = [24000, 16000, 8000];
  return (
    prizes.length === defaults.length &&
    prizes.every((prize, index) => prize.rank === index + 1 && prize.amount === defaults[index] && !prize.gift)
  );
}

function visiblePrizeItems(prizes: PrizeItem[] | undefined, configured?: boolean): PrizeItem[] {
  const meaningful = (prizes || []).filter((prize) => (prize.amount || 0) > 0 || !!prize.gift);
  if (configured) return meaningful;
  return isLegacyDefaultPrizeSet(meaningful) ? [] : meaningful;
}

function PrizeCard({ prize }: { prize: PrizeItem }) {
  const rankStyles = [
    'border-yellow-300/40 bg-yellow-300/[0.08]',
    'border-zinc-300/30 bg-zinc-200/[0.06]',
    'border-orange-400/30 bg-orange-400/[0.07]',
  ];
  const rankLabel = prize.label || `${prize.rank}${prize.rank === 1 ? 'st' : prize.rank === 2 ? 'nd' : prize.rank === 3 ? 'rd' : 'th'}`;
  return (
    <article className={`rounded-2xl border p-6 ${rankStyles[prize.rank - 1] || 'border-white/10 bg-white/[0.03]'}`}>
      <div className="flex items-center justify-between">
        <span className="font-poppins text-xs font-bold uppercase tracking-[0.16em] text-yellow-300">{rankLabel}</span>
        <Trophy className="h-4 w-4 text-yellow-300" />
      </div>
      {prize.amount > 0 && (
        <p className="mt-5 font-poppins text-4xl font-black tracking-tight text-white">{formatPrizeAmount(prize.amount)}</p>
      )}
      {prize.gift && (
        <p className="mt-3 font-poppins text-sm leading-relaxed text-white/70">{prize.gift}</p>
      )}
    </article>
  );
}

export default function UniversityHackathonContent({
  university,
  apiBase,
  variant = 'university',
}: UniversityHackathonContentProps) {
  const isCommunity = variant === 'community' || university.kind === 'community';
  const isIndividual = isCommunity && university.participationMode === 'individual';
  const teamSize = isIndividual ? 1 : (isCommunity ? university.teamSize || 4 : 4);
  const extraMemberCount = Math.max(0, teamSize - 1);
  const [teamName, setTeamName] = useState('');
  const [leaderName, setLeaderName] = useState('');
  const [leaderEmail, setLeaderEmail] = useState('');
  const [memberEmails, setMemberEmails] = useState<string[]>(
    () => Array.from({ length: extraMemberCount }, () => ''),
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successData, setSuccessData] = useState<any | null>(null);

  const { day1, day2 } = parseUniversityDates(university.date);
  const visibleOverallPrizes = visiblePrizeItems(
    university.rankPrizes,
    university.prizesConfigured,
  );
  const visibleTrackPrizes = (university.tracks || []).map((track) => ({
    ...track,
    rankPrizes: visiblePrizeItems(track.rankPrizes, university.prizesConfigured || track.rankPrizes?.some((prize) => (prize.amount || 0) > 0 || !!prize.gift)),
  }));
  const computedPrizeTotal = (university.winnerMode === 'tracks'
    ? visibleTrackPrizes.flatMap((track) => track.rankPrizes || [])
    : visibleOverallPrizes
  ).reduce((sum, prize) => sum + (prize.amount || 0), 0);
  const computedPrizePool = isCommunity
    ? {
        full: computedPrizeTotal ? `$${computedPrizeTotal.toLocaleString('en-US')}` : 'Prizes',
        short: computedPrizeTotal ? `$${computedPrizeTotal.toLocaleString('en-US')}` : 'Prizes',
      }
    : (PRIZE_POOL_OVERRIDES[university.id] ?? DEFAULT_PRIZE_POOL);
  const configuredPrizeAmount = university.prizePoolAmount?.trim();
  const prizePool = configuredPrizeAmount
    ? { full: configuredPrizeAmount, short: configuredPrizeAmount }
    : computedPrizePool;
  const prizeDisplayMode = university.prizeDisplayMode || 'amount';
  const hasVisiblePrizes = computedPrizeTotal > 0 || !!configuredPrizeAmount;
  const showNumericPrizes =
    isCommunity && prizeDisplayMode === 'amount' && hasVisiblePrizes;
  const showHighLevelPrizes =
    isCommunity && !showNumericPrizes && prizeDisplayMode !== 'hidden';
  const showPrizeSection = isCommunity
    ? showNumericPrizes || showHighLevelPrizes
    : prizeDisplayMode !== 'hidden';
  const prizeHeadline = showHighLevelPrizes
    ? 'Prizes will be awarded'
    : `${prizePool.full} in cash, credits & goodies`;
  const registrationRules = university.registrationRules?.length
    ? university.registrationRules
    : DEFAULT_REGISTRATION_RULES;
  const judgingCriteria = university.judgingCriteria?.length
    ? university.judgingCriteria
    : DEFAULT_JUDGING_CRITERIA;
  const organizerBrand = university.organizerBrand || 'nitrostack';
  const organizerName =
    organizerBrand === 'mcp-to-the-moon' ? 'MCP to the Moon' : 'NitroStack';
  const organizerLogo =
    organizerBrand === 'mcp-to-the-moon'
      ? '/assets/mcptothemoon.png'
      : '/logo.png';
  const registrationClosed = university.registrationClosed === true;

  const configuredTimeline = university.registrationTimeline || {};
  const configuredTimelineData = [
    configuredTimeline.startAt
      ? {
          title: 'Hackathon starts',
          date: formatTimelineDate(configuredTimeline.startAt),
          description: isIndividual ? 'Building begins.' : 'Teams begin building.',
        }
      : null,
    configuredTimeline.submissionDeadlineAt
      ? {
          title: 'Hackathon ends & submissions close',
          date: formatTimelineDate(configuredTimeline.submissionDeadlineAt),
          description: 'Projects must be completed and submitted by this deadline.',
        }
      : null,
    configuredTimeline.judgingAt
      ? {
          title: 'Judging',
          date: formatTimelineDate(configuredTimeline.judgingAt),
          description: 'Judges evaluate the submitted projects.',
        }
      : null,
    configuredTimeline.winnerAnnouncementAt
      ? {
          title: 'Winner announcement',
          date: formatTimelineDate(configuredTimeline.winnerAnnouncementAt),
          description: 'Hackathon results and winners are announced.',
        }
      : null,
  ].filter(
    (
      item,
    ): item is { title: string; date: string; description: string } => !!item,
  );
  const hackathonRange = isCommunity ? parseHackathonRange(university.date || '') : null;
  const timelineData = hackathonRange
    ? communityDayTimeline(
        hackathonRange,
        university.eventTime?.trim() || '',
        configuredTimelineData.filter(
          (item) => item.title === 'Judging' || item.title === 'Winner announcement',
        ),
      )
    : configuredTimelineData.length
    ? configuredTimelineData.map((item) => ({
        title: item.title,
        content: (
          <div className="space-y-3">
            <p className="text-foreground text-sm md:text-base font-bold font-poppins">
              {item.date}
            </p>
            <Card className="border-white/10 bg-white/[0.02] shadow-sm">
              <CardContent className="px-5 py-4">
                <p className="leading-relaxed text-white/55 font-poppins text-xs">
                  {item.description}
                </p>
              </CardContent>
            </Card>
          </div>
        ),
      }))
    : [
    {
      title: "Day 1 — Kickoff & Build",
      content: (
        <div className="space-y-4">
          <p className="text-foreground text-sm md:text-base font-bold font-poppins">{day1}</p>
          <div className="grid gap-3">
            {(isCommunity
              ? [
                  { title: "Hackathon Starts", desc: isIndividual ? "Build starts." : "Teams start building." },
                ]
              : [
                  { title: "Keynote Speech", desc: "Opening remarks by the university leads and NitroStack team." },
                  { title: "MCP Introduction", desc: "An introduction to Model Context Protocol." },
                  { title: "NitroStack Walkthrough", desc: "A walkthrough of scaffolding an MCP server with NitroStack." },
                  { title: "Hackathon Starts", desc: "Build starts." },
                ]
            ).map((event, idx) => (
              <Card key={idx} className="border-white/10 bg-white/[0.02] shadow-sm">
                <CardContent className="px-5 py-4">
                  <p className="font-bold text-sm text-white font-poppins">{event.title}</p>
                  <p className="leading-relaxed text-white/55 font-poppins text-xs mt-1">
                    {event.desc}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )
    },
    {
      title: "Day 2 — Ship & Showcase",
      content: (
        <div className="space-y-4">
          <p className="text-foreground text-sm md:text-base font-bold font-poppins">{day2}</p>
          <div className="grid gap-3">
            {[
              { title: "Hackathon Ends", desc: "Submissions close. Code must be pushed to GitHub with a live deployment." },
              { title: "Judging Starts", desc: "Judges review live deployments and repository architecture." },
              { title: "Closing Ceremony", desc: "Winners announced, prizes distributed, and closing remarks." }
            ].map((event, idx) => (
              <Card key={idx} className="border-white/10 bg-white/[0.02] shadow-sm">
                <CardContent className="px-5 py-4">
                  <p className="font-bold text-sm text-white font-poppins">{event.title}</p>
                  <p className="leading-relaxed text-white/55 font-poppins text-xs mt-1">
                    {event.desc}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )
    }
    ];

  const handleMemberChange = (index: number, val: string) => {
    const updated = [...memberEmails];
    updated[index] = val;
    setMemberEmails(updated);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (registrationClosed) return;
    setErrorMsg(null);
    setIsSubmitting(true);

    const uniqueParticipants = new Set<string>();
    if (leaderEmail.trim()) {
      uniqueParticipants.add(leaderEmail.trim().toLowerCase());
    }
    memberEmails.forEach((email) => {
      if (email.trim()) {
        uniqueParticipants.add(email.trim().toLowerCase());
      }
    });

    if (uniqueParticipants.size !== teamSize) {
      setErrorMsg(
        teamSize === 1
          ? 'Individual registration requires exactly one email.'
          : `A team must consist of exactly ${teamSize} unique members (including the team leader). Please check for duplicate email addresses.`,
      );
      setIsSubmitting(false);
      return;
    }

    const payload = {
      universityId: university.id,
      teamName: isIndividual ? leaderName.trim() : teamName.trim(),
      teamLeaderEmail: leaderEmail.trim(),
      teamLeaderName: leaderName.trim(),
      participants: Array.from(uniqueParticipants),
    };

    try {
      const leaderEmailNormAttempt = leaderEmail.trim().toLowerCase();
      track('university_hackathon_registration_attempt', {
        university_id: university.id,
        university_name: university.name,
        team_name: payload.teamName,
        universityId: university.id,
        universityName: university.name,
        teamName: payload.teamName,
        user_email: leaderEmailNormAttempt,
      });

      const res = await fetch(`${apiBase}/hackathon/university/register-team`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Failed to register team.');
      }

      setSuccessData(data.data);
      const leaderEmailNorm = leaderEmail.trim().toLowerCase();
      const teamLeaderUserId =
        typeof data.data?.teamLeaderUserId === 'string' && data.data.teamLeaderUserId.trim()
          ? data.data.teamLeaderUserId.trim()
          : typeof data.data?.teamLeaderId === 'string' && data.data.teamLeaderId.trim()
            ? data.data.teamLeaderId.trim()
            : data.data.id;
      if (teamLeaderUserId && leaderEmailNorm) {
        identifyWithUserEmail(teamLeaderUserId, leaderEmailNorm, {
          first_name: leaderName.trim().split(/\s+/)[0],
          last_name: leaderName.trim().split(/\s+/).slice(1).join(' ') || undefined,
          name: leaderName.trim() || undefined,
        });
      }
      const successBase = {
        university_id: university.id,
        university_name: university.name,
        team_id: data.data.id,
        team_name: payload.teamName,
        team_size: teamSize,
        is_individual: isIndividual,
        user_email: leaderEmailNorm,
      };
      track('university_hackathon_registration_success', {
        universityId: university.id,
        universityName: university.name,
        teamId: data.data.id,
        ...successBase,
      });
      track('university_hackathon_registration_submitted', { ...successBase });
      track('hackathon_registration_submitted', { ...successBase });
    } catch (err: any) {
      setErrorMsg(err.message || 'An unexpected error occurred. Please try again.');
      track('university_hackathon_registration_failed', {
        university_id: university.id,
        university_name: university.name,
        error_code: 'registration_failed',
        universityId: university.id,
        universityName: university.name,
        error: err.message,
        user_email: leaderEmail.trim().toLowerCase(),
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const scrollToRegister = () => {
    document.getElementById('register-form-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="relative overflow-hidden bg-background text-foreground min-h-screen">
      <Background />

      {registrationClosed && (
        <div className="relative z-10 border-b border-white/10 bg-white/[0.04] py-3 px-4 text-center backdrop-blur-md">
          <p className="font-poppins text-xs font-bold uppercase tracking-[0.18em] text-white/70 sm:text-sm">
            <AlertCircle className="inline h-3.5 w-3.5 mr-1.5 mb-0.5" />
            Registrations are closed for this hackathon
          </p>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative px-4 pt-28 pb-16 sm:px-6 sm:pt-36 sm:pb-20 lg:pt-44 lg:pb-28">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 backdrop-blur-md"
          >
            <Calendar className="h-3.5 w-3.5 text-[#9BD0FF]" aria-hidden />
            <span className="font-poppins text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9BD0FF]">
              Hackathon Date: {university.date}
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
            className="mt-8 flex items-center gap-5 sm:gap-7"
          >
            <div className="relative h-16 w-16 overflow-hidden rounded-2xl bg-black ring-1 ring-white/15 sm:h-20 sm:w-20">
              <Image src={organizerLogo} alt={organizerName} fill sizes="80px" className="object-contain p-3" />
            </div>
            <span aria-hidden className="font-poppins text-3xl font-black text-white/40 sm:text-4xl">×</span>
            <div className="relative h-16 w-16 overflow-hidden rounded-2xl bg-black ring-1 ring-white/15 sm:h-20 sm:w-20 flex items-center justify-center">
              {university.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={university.logo} alt={university.name} className="h-full w-full object-contain p-1.5" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
              ) : (
                <GraduationCap className="h-8 w-8 text-[#9BD0FF]" />
              )}
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: EASE }}
            className="mt-10 max-w-4xl font-poppins text-4xl font-bold leading-[1.05] tracking-[-0.035em] sm:text-5xl lg:text-6xl"
          >
            Announcing {organizerName} Hackathon at{' '}
            <span className="bg-gradient-to-r from-[#187CF4] via-[#05A3FD] to-white bg-clip-text text-transparent">
              {university.name}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3, ease: EASE }}
            className="mt-6 max-w-2xl font-poppins text-base text-white/65 sm:text-lg"
          >
            {`A build sprint on ${university.date}. Register below.`}
          </motion.p>

          {/* Prize highlight pill */}
          {showPrizeSection && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35, ease: EASE }}
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-yellow-400/30 bg-yellow-400/[0.08] px-5 py-2 backdrop-blur-md"
          >
            <Trophy className="h-4 w-4 text-yellow-400" />
            <span className="font-poppins text-sm font-bold text-yellow-300">
              {prizeHeadline}
            </span>
          </motion.div>
          )}

          {!registrationClosed && (
            <>
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.4, ease: EASE }}
                className="mt-10"
              >
                <Button
                  onClick={scrollToRegister}
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 font-poppins text-sm font-bold uppercase tracking-wider text-black transition-all hover:bg-[#187CF4] hover:text-white h-auto"
                >
                  <Users className="h-4 w-4" />
                  {isIndividual ? 'Register' : 'Register Your Team'}
                  <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                </Button>
              </motion.div>

            </>
          )}
        </div>
      </section>

      {/* Prize Pool Section */}
      {showPrizeSection && (
      <section className="relative px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto w-full max-w-[1200px]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, ease: EASE }}
            className="relative overflow-hidden rounded-2xl border border-yellow-400/30 bg-gradient-to-br from-yellow-400/[0.07] to-transparent p-8 sm:p-10 backdrop-blur-md"
          >
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-10">
              <div className="shrink-0">
                <p className="font-poppins text-[11px] font-bold uppercase tracking-[0.18em] text-yellow-400 mb-2">Prize Pool</p>
                <p className="font-poppins text-4xl font-black text-white tracking-tight sm:text-5xl">
                  {showHighLevelPrizes ? 'Prizes' : prizePool.short}
                </p>
                <p className="mt-1 font-poppins text-sm text-white/50">
                  {showHighLevelPrizes
                    ? 'awarded to winning submissions'
                    : isCommunity
                      ? 'in cash and gifts'
                      : 'in cash, credits & rewards'}
                </p>
              </div>
              <div className="h-px w-full bg-white/10 sm:h-20 sm:w-px" />
              <div className="grid grid-cols-2 gap-4 sm:gap-5 flex-1">
                {(isCommunity
                  ? showHighLevelPrizes
                    ? [
                        { icon: Trophy, label: 'For winning submissions' },
                        { icon: Gift, label: 'Cash and gifts' },
                      ]
                    : [
                        { icon: Trophy, label: 'Published prizes' },
                        { icon: Cpu, label: 'Build on NitroStack' },
                      ]
                  : [
                      { icon: Trophy, label: 'Cash prizes' },
                      { icon: Cpu, label: 'AI credits' },
                      { icon: Gift, label: 'Goodies & swag' },
                      { icon: Briefcase, label: 'Internship opportunities' },
                    ]
                ).map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-black/40">
                      <Icon className="h-4 w-4 text-yellow-400" />
                    </div>
                    <span className="font-poppins text-sm font-semibold text-white/80">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      )}

      {showNumericPrizes && (visibleOverallPrizes.length > 0 || visibleTrackPrizes.some((track) => track.rankPrizes.length > 0)) && (
        <section className="relative px-4 py-8 sm:px-6">
          <div className="mx-auto w-full max-w-[1200px]">
            <div className="mb-6 text-center">
              <p className="font-poppins text-[11px] font-bold uppercase tracking-[0.18em] text-yellow-400">Awards</p>
              <h2 className="mt-2 font-poppins text-3xl font-bold text-white">
                {university.winnerMode === 'tracks' ? 'Track prizes' : 'Overall winners'}
              </h2>
            </div>
            {university.winnerMode === 'tracks'
              ? visibleTrackPrizes.filter((track) => track.rankPrizes.length > 0).map((track) => (
                  <div key={track.id} className="mb-8">
                    <p className="mb-3 font-poppins text-sm font-bold uppercase tracking-wider text-white/50">{track.name}</p>
                    <div className="grid gap-4 md:grid-cols-3">
                      {track.rankPrizes.map((prize) => (
                        <PrizeCard key={prize.rank} prize={prize} />
                      ))}
                    </div>
                  </div>
                ))
              : (
                  <div className="grid gap-4 md:grid-cols-3">
                    {visibleOverallPrizes.map((prize) => (
                      <PrizeCard key={prize.rank} prize={prize} />
                    ))}
                  </div>
                )}
          </div>
        </section>
      )}

      {/* Internship & Career Section */}
      {!isCommunity && (
      <section className="relative px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto w-full max-w-[1200px]">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8 items-center">
            <div>
              <p className="font-poppins text-[11px] font-bold uppercase tracking-[0.18em] text-[#9BD0FF] mb-3">
                Career Opportunities
              </p>
              <h2 className="font-poppins text-3xl font-bold tracking-[-0.025em] text-foreground sm:text-4xl leading-[1.1]">
                Internship interviews and referrals
              </h2>
              <p className="mt-4 font-poppins text-sm text-white/65 sm:text-base leading-relaxed">
                NitroStack engineers judge the hackathon. Top teams can get an internship interview or a referral letter.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  { title: 'Internship interviews', desc: 'Top teams can interview with NitroStack engineers.' },
                  { title: 'Referral letters', desc: 'Finalists receive a formal referral from NitroStack to support their internship and job applications.' },
                ].map((item) => (
                  <li key={item.title} className="flex items-start gap-3">
                    <div className="flex h-5 w-5 shrink-0 mt-0.5 items-center justify-center rounded-full bg-[#05A3FD]/20">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#05A3FD]" />
                    </div>
                    <div>
                      <p className="font-poppins text-sm font-bold text-foreground">{item.title}</p>
                      <p className="font-poppins text-xs text-white/55 mt-0.5">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* FOMO stat block */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                { stat: prizePool.short, label: 'total prize pool — cash, credits & goodies' },
                { stat: '48hrs', label: 'to build and ship a real MCP integration' },
              ].map((item, i) => (
                <motion.div
                  key={item.stat}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.45, delay: i * 0.07, ease: EASE }}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md"
                >
                  <p className="font-poppins text-3xl font-black text-white tracking-tight">{item.stat}</p>
                  <p className="mt-2 font-poppins text-xs text-white/55 leading-relaxed">{item.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
      )}

      {/* What You Get Section */}
      <section className="relative px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto w-full max-w-[1200px]">
          <div className="mb-10 text-center">
            <p className="font-poppins text-[11px] font-bold uppercase tracking-[0.18em] text-[#9BD0FF] mb-2">Why participate</p>
            <h2 className="font-poppins text-3xl font-bold tracking-[-0.025em] text-foreground sm:text-4xl">
              What you get
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            {(isCommunity
              ? [
                  {
                    icon: Code2,
                    title: 'Ship a real MCP server',
                    desc: 'A deployable MCP integration that runs on production infrastructure and can go on your portfolio.',
                  },
                  ...(showPrizeSection
                    ? [{
                        icon: Trophy,
                        title: 'Compete for prizes',
                        desc: showHighLevelPrizes
                          ? 'Winning submissions receive prizes.'
                          : 'The prize pool and winner breakdown are listed above.',
                      }]
                    : []),
                  {
                    icon: Cpu,
                    title: 'Build on NitroStack',
                    desc: 'Use NitroStack to scaffold, deploy, and demo your MCP during the hackathon.',
                  },
                ]
              : [
              {
                icon: Code2,
                title: 'Ship a real MCP server',
                desc: 'A deployable MCP integration that runs on production infrastructure and can go on your portfolio.',
              },
              {
                icon: Cpu,
                title: 'AI credits',
                desc: 'Participants get language-model credits for the event, and can keep using them afterward.',
              },
              {
                icon: Gift,
                title: 'Merch',
                desc: 'Stickers and other NitroStack merch. Top teams may receive hoodies.',
              },
            ]
            ).map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.07, ease: EASE }}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur-md"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-black/40 mb-5">
                  <Icon className="h-5 w-5 text-[#9BD0FF]" />
                </div>
                <h3 className="font-poppins text-base font-bold text-foreground">{title}</h3>
                <p className="mt-2 font-poppins text-sm text-white/60 leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {isCommunity && (
        <section className="relative px-4 pb-4 sm:px-6">
          <div className="mx-auto w-full max-w-[1200px]">
            <div className="mb-8 text-center">
              <p className="font-poppins text-[11px] font-bold uppercase tracking-[0.18em] text-[#9BD0FF] mb-2">
                For every participant
              </p>
              <h2 className="font-poppins text-3xl font-bold tracking-[-0.025em] text-foreground sm:text-4xl">
                Benefits
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  icon: Coins,
                  title: 'Free 1.5M tokens',
                  desc: 'Each participant gets 1.5 million tokens to build with during the hackathon.',
                },
                {
                  icon: Briefcase,
                  title: 'Internship opportunity',
                  desc: 'Strong submissions can be considered for an internship at NitroStack.',
                },
                {
                  icon: Rocket,
                  title: 'Incubation program',
                  desc: 'Selected projects can continue in the NitroStack incubation program.',
                },
                {
                  icon: Megaphone,
                  title: 'Shoutout from the biggest MCP community',
                  desc: 'Standout work is shared with the MCP community.',
                },
                {
                  icon: Gift,
                  title: '1 month free NitroStack subscription',
                  desc: 'Participants receive one month of NitroStack at no charge.',
                },
              ].map(({ icon: Icon, title, desc }) => (
                <article
                  key={title}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
                >
                  <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-black/40">
                    <Icon className="h-4 w-4 text-[#9BD0FF]" />
                  </div>
                  <h3 className="font-poppins text-base font-bold text-foreground">{title}</h3>
                  <p className="mt-2 font-poppins text-sm leading-relaxed text-white/60">{desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {isCommunity && (
        <section className="relative px-4 py-12 sm:px-6 sm:py-16">
          <div className="mx-auto w-full max-w-[1200px]">
            <div className="mb-8 text-center">
              <p className="font-poppins text-[11px] font-bold uppercase tracking-[0.18em] text-[#9BD0FF] mb-2">
                Participation
              </p>
              <h2 className="font-poppins text-3xl font-bold tracking-[-0.025em] text-foreground sm:text-4xl">
                Rules
              </h2>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {registrationRules.map((rule) => (
                <article
                  key={rule.title}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
                >
                  <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-black/40">
                    <ScrollText className="h-4 w-4 text-[#9BD0FF]" />
                  </div>
                  <h3 className="font-poppins text-base font-bold text-foreground">
                    {rule.title}
                  </h3>
                  <p className="mt-2 font-poppins text-sm leading-relaxed text-white/60">
                    {rule.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {isCommunity && (
        <section className="relative px-4 py-12 sm:px-6 sm:py-16">
          <div className="mx-auto w-full max-w-[1200px]">
            <div className="mb-8 text-center">
              <p className="font-poppins text-[11px] font-bold uppercase tracking-[0.18em] text-[#9BD0FF] mb-2">
                Evaluation
              </p>
              <h2 className="font-poppins text-3xl font-bold tracking-[-0.025em] text-foreground sm:text-4xl">
                Judging criteria
              </h2>
            </div>
            <div className="grid gap-4 lg:grid-cols-3">
              {judgingCriteria.map((criterion, index) => (
                <article
                  key={criterion.title}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-black/40">
                      <Gavel className="h-4 w-4 text-[#9BD0FF]" />
                    </div>
                    <span className="font-poppins text-xs font-bold text-white/30">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="font-poppins text-base font-bold text-foreground">
                    {criterion.title}
                  </h3>
                  <p className="mt-2 font-poppins text-sm leading-relaxed text-white/60">
                    {criterion.description}
                  </p>
                </article>
              ))}
            </div>
            <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <p className="font-poppins text-sm font-bold text-white">
                Judges
              </p>
              <p className="mt-2 font-poppins text-sm leading-relaxed text-white/60">
                {university.judgesDescription ||
                  'The hackathon will primarily be judged by members of the NitroStack team.'}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Timeline Section */}
      <section className="w-full py-10 lg:py-12 bg-background" id="timeline">
        <div className="container mx-auto px-4 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, ease: EASE }}
            className="flex flex-col items-center text-center gap-4 mb-10"
          >
            <span className="bg-muted/70 text-foreground border border-border px-4 py-1 rounded-full text-xs font-bold font-poppins uppercase tracking-wider">
              Schedule
            </span>
            <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl font-poppins text-foreground">
              Timeline
            </h2>
          </motion.div>
          <Timeline data={timelineData} />
        </div>
      </section>

      {/* Registration Section */}
      <section id="register-form-section" className="relative px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto w-full max-w-[800px]">
          <div className="mb-10 text-center">
            <h2 className="font-poppins text-3xl font-bold leading-tight tracking-[-0.025em] text-foreground sm:text-4xl">
              {registrationClosed
                ? 'Registration Closed'
                : isIndividual
                  ? 'Register'
                  : 'Register Your Team'}
            </h2>
            <p className="mt-3 font-poppins text-sm text-white/65 sm:text-base">
              {registrationClosed
                ? isIndividual
                  ? 'Registration for this hackathon is closed.'
                  : 'Team registration for this hackathon is no longer open.'
                : isIndividual
                  ? 'Enter your name and email. A confirmation will be sent to you.'
                  : 'Fill in your team details below. Confirmation emails will be sent to all participants instantly upon registration.'}
            </p>
          </div>

          <AnimatePresence mode="wait">
            {registrationClosed ? (
              <motion.div
                key="closed"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 sm:p-10 text-center backdrop-blur-md"
              >
                <AlertCircle className="mx-auto h-12 w-12 text-[#FF9999]" aria-hidden />
                <h3 className="mt-5 font-poppins text-2xl font-bold tracking-tight text-foreground">
                  Registrations are closed
                </h3>
                <p className="mt-3 font-poppins text-sm text-white/65 max-w-md mx-auto">
                  {isIndividual
                    ? `Registration for the ${university.name} hackathon has closed. If you already registered, check your inbox for onboarding instructions.`
                    : `Team registration for the ${university.name} hackathon has closed. If your team already registered, check your inbox for onboarding instructions.`}
                </p>
              </motion.div>
            ) : successData ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="rounded-[2rem] border border-green-500/30 bg-green-500/[0.03] p-8 sm:p-10 text-center backdrop-blur-md"
              >
                <CheckCircle2 className="mx-auto h-12 w-12 text-green-400" aria-hidden />
                <h3 className="mt-5 font-poppins text-2xl font-bold tracking-tight text-foreground">
                  You are registered
                </h3>
                <p className="mt-3 font-poppins text-sm text-white/65 max-w-md mx-auto">
                  {isIndividual
                    ? <>{successData.teamLeaderName} is registered. A confirmation was sent to {successData.teamLeaderEmail}.</>
                    : <>Team <strong className="text-white">{successData.teamName}</strong> is registered. Confirmation emails were sent to everyone on the team.</>}
                </p>
                {!isIndividual && (
                <div className="mt-6 border-t border-white/10 pt-6 text-left max-w-md mx-auto space-y-2">
                  <p className="text-xs text-white/50 uppercase tracking-wider font-bold">Registration Details</p>
                  <p className="text-sm"><span className="text-white/60">Leader:</span> {successData.teamLeaderName} ({successData.teamLeaderEmail})</p>
                  <p className="text-sm"><span className="text-white/60">Participants:</span></p>
                  <ul className="list-disc list-inside text-sm text-white/70 pl-2">
                    {successData.participants.map((email: string) => (
                      <li key={email}>{email}</li>
                    ))}
                  </ul>
                </div>
                )}
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="flex flex-col gap-6 rounded-[2rem] border border-white/10 bg-[#0A0A0A]/70 p-6 sm:p-10 backdrop-blur-md"
              >
                {errorMsg && (
                  <div className="flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
                    <div>
                      <p className="font-bold">Registration Error</p>
                      <p className="mt-0.5">{errorMsg}</p>
                    </div>
                  </div>
                )}

                {!isIndividual && (
                <div className="space-y-2">
                  <Label htmlFor="teamName" className="text-sm font-bold text-white/60">
                    Team Name *
                  </Label>
                  <Input
                    id="teamName"
                    value={teamName}
                    onChange={(e) => setTeamName(e.target.value)}
                    required
                    placeholder="e.g. The Lambda Builders"
                    className={FIELD_CLASS}
                  />
                </div>
                )}

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="leaderName" className="text-sm font-bold text-white/60">
                      {isIndividual ? 'Your Name *' : 'Team Leader Name *'}
                    </Label>
                    <Input
                      id="leaderName"
                      value={leaderName}
                      onChange={(e) => setLeaderName(e.target.value)}
                      required
                      placeholder="e.g. Alice Vance"
                      className={FIELD_CLASS}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="leaderEmail" className="text-sm font-bold text-white/60">
                      {isIndividual ? 'Your Email *' : 'Team Leader Email *'}
                    </Label>
                    <Input
                      id="leaderEmail"
                      type="email"
                      value={leaderEmail}
                      onChange={(e) => setLeaderEmail(e.target.value)}
                      required
                      placeholder="e.g. leader@university.edu"
                      className={FIELD_CLASS}
                    />
                  </div>
                </div>

                {extraMemberCount > 0 && (
                <div className="space-y-3">
                  <div>
                    <Label className="text-sm font-bold text-white/60">
                      Additional Team Member Emails * (Exactly {extraMemberCount} required)
                    </Label>
                  </div>

                  {memberEmails.map((email, idx) => (
                    <div key={idx} className="flex gap-2 items-center">
                      <Input
                        type="email"
                        value={email}
                        onChange={(e) => handleMemberChange(idx, e.target.value)}
                        required
                        placeholder={`Member #${idx + 1} Email *`}
                        className={FIELD_CLASS}
                      />
                    </div>
                  ))}
                </div>
                )}

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-2 h-14 w-full rounded-xl bg-white text-base font-black uppercase tracking-widest text-black transition-all hover:bg-[#187CF4] hover:text-white disabled:opacity-60"
                >
                  {isSubmitting
                    ? 'Registering...'
                    : isIndividual
                      ? 'Register'
                      : 'Register your team'}
                </Button>
              </motion.form>
            )}
          </AnimatePresence>

          {/* University Contact Person Box */}
          {university.contactPerson &&
            (university.contactPerson.name ||
              university.contactPerson.email ||
              university.contactPerson.phone) && (
              <div className="mt-8 rounded-2xl border border-white/10 bg-foreground/[0.02] p-5 sm:p-6 backdrop-blur-md dark:border-white/10 dark:bg-white/[0.02]">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#187CF4] dark:text-[#9BD0FF]">
                  <Users className="h-4 w-4" />
                  <span>University Contact &amp; Support</span>
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    {university.contactPerson.name && (
                      <p className="font-poppins text-base font-bold text-foreground">
                        {university.contactPerson.name}
                        {university.contactPerson.designation && (
                          <span className="ml-2 font-normal text-xs text-foreground/60 dark:text-white/60">
                            ({university.contactPerson.designation})
                          </span>
                        )}
                      </p>
                    )}
                    <p className="mt-0.5 text-xs text-foreground/60 dark:text-white/60">
                      Have questions about team registration or university logistics? Reach out to the coordinator.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    {university.contactPerson.email && (
                      <a
                        href={`mailto:${university.contactPerson.email}`}
                        className="inline-flex items-center gap-2 rounded-xl border border-foreground/10 bg-foreground/[0.04] px-3.5 py-2 text-xs font-medium text-foreground hover:border-[#187CF4]/40 hover:text-[#187CF4] transition-colors dark:border-white/10 dark:bg-white/[0.04] dark:hover:border-[#9BD0FF]/40 dark:hover:text-[#9BD0FF]"
                      >
                        <Mail className="h-3.5 w-3.5 text-[#187CF4] dark:text-[#9BD0FF]" />
                        <span>{university.contactPerson.email}</span>
                      </a>
                    )}
                    {university.contactPerson.phone && (
                      <a
                        href={`tel:${university.contactPerson.phone}`}
                        className="inline-flex items-center gap-2 rounded-xl border border-foreground/10 bg-foreground/[0.04] px-3.5 py-2 text-xs font-medium text-foreground hover:border-[#187CF4]/40 hover:text-[#187CF4] transition-colors dark:border-white/10 dark:bg-white/[0.04] dark:hover:border-[#9BD0FF]/40 dark:hover:text-[#9BD0FF]"
                      >
                        <Phone className="h-3.5 w-3.5 text-[#187CF4] dark:text-[#9BD0FF]" />
                        <span>{university.contactPerson.phone}</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            )}
        </div>
      </section>
    </main>
  );
}

function Background() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className="absolute left-1/2 top-0 h-[60vh] w-[120vw] -translate-x-1/2"
        style={{
          background:
            'radial-gradient(50% 50% at 50% 0%, rgba(24,124,244,0.22) 0%, rgba(24,124,244,0.08) 30%, transparent 70%)',
        }}
      />
      <div
        className="absolute left-1/2 top-[30%] h-[500px] w-[80vw] -translate-x-1/2 rounded-[100%] opacity-20 blur-3xl"
        style={{
          background:
            'radial-gradient(circle at center, rgba(5,163,253,0.35) 0%, rgba(123,97,255,0.12) 40%, transparent 70%)',
        }}
      />
    </div>
  );
}

const FIELD_CLASS =
  'bg-muted/70 border-border text-foreground placeholder:text-foreground/30 h-12 rounded-xl focus-visible:ring-signal-blue';
