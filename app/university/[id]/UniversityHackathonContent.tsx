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
  Flame,
  Gift,
  Briefcase,
  Star,
  Zap,
  Clock,
  AlertTriangle,
  Mail,
  Phone,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Timeline } from '@/components/ui/timeline';
import { track } from '@/lib/posthog';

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

function parseUniversityDates(dateStr: string) {
  const rangeMatch = dateStr.match(/^([A-Za-z]+)\s+(\d+)-(\d+),\s+(\d{4})$/);
  if (rangeMatch) {
    const [_, month, day1, day2, year] = rangeMatch;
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

// Per-university prize pool overrides. Add an entry keyed by the Mongo id
// to display a different prize amount for that specific university page.
// `full` is used in body copy, `short` in badges and stat blocks.
const PRIZE_POOL_OVERRIDES: Record<string, { full: string; short: string }> = {
  '6a4a2243c305f1c3b0341da2': { full: '₹7,00,000', short: '₹7L' },
};

const DEFAULT_PRIZE_POOL = { full: '₹10,00,000', short: '₹10L' } as const;

function formatPrizeAmount(amount: number): string {
  if (!amount) return '';
  return `$${amount.toLocaleString('en-US')}`;
}

function formatPrizeLine(prize: PrizeItem): string {
  const parts = [
    prize.label || `${prize.rank}${prize.rank === 1 ? 'st' : prize.rank === 2 ? 'nd' : prize.rank === 3 ? 'rd' : 'th'}`,
    prize.amount ? formatPrizeAmount(prize.amount) : '',
    prize.gift || '',
  ].filter(Boolean);
  return parts.join(' — ');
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
  const computedPrizeTotal = (university.winnerMode === 'tracks'
    ? (university.tracks || []).flatMap((t) => t.rankPrizes || [])
    : university.rankPrizes || []
  ).reduce((sum, p) => sum + (p.amount || 0), 0);
  const prizePool = isCommunity
    ? {
        full: computedPrizeTotal ? `$${computedPrizeTotal.toLocaleString('en-US')}` : 'Prizes',
        short: computedPrizeTotal ? `$${computedPrizeTotal.toLocaleString('en-US')}` : 'Prizes',
      }
    : (PRIZE_POOL_OVERRIDES[university.id] ?? DEFAULT_PRIZE_POOL);
  const registrationClosed = university.registrationClosed === true;

  const timelineData = [
    {
      title: "Day 1 — Kickoff & Build",
      content: (
        <div className="space-y-4">
          <p className="text-foreground text-sm md:text-base font-bold font-poppins">{day1}</p>
          <div className="grid gap-3">
            {(isCommunity
              ? [
                  { title: "Hackathon Starts", desc: "The clock starts ticking. Form teams, brainstorm, and start coding." },
                ]
              : [
                  { title: "Keynote Speech", desc: "Opening remarks by the university leads and NitroStack team." },
                  { title: "MCP Introduction", desc: "A deep dive into Model Context Protocol architecture and why it matters." },
                  { title: "NitroStack Walkthrough", desc: "Zero-to-deploy walkthrough showing you how to scaffold your first MCP server." },
                  { title: "Hackathon Starts", desc: "The clock starts ticking. Form teams, brainstorm, and start coding." },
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
              { title: "Judging Starts", desc: "NitroStack engineers and faculty review live deployments and repository architecture." },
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
      teamName: teamName.trim(),
      teamLeaderEmail: leaderEmail.trim(),
      teamLeaderName: leaderName.trim(),
      participants: Array.from(uniqueParticipants),
    };

    try {
      track('university_hackathon_registration_attempt', {
        universityId: university.id,
        universityName: university.name,
        teamName: payload.teamName,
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
      track('university_hackathon_registration_success', {
        universityId: university.id,
        universityName: university.name,
        teamId: data.data.id,
      });
    } catch (err: any) {
      setErrorMsg(err.message || 'An unexpected error occurred. Please try again.');
      track('university_hackathon_registration_failed', {
        universityId: university.id,
        universityName: university.name,
        error: err.message,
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

      {/* Urgency Banner */}
      {!registrationClosed && (
        <div className="relative z-10 border-b border-[#FF4444]/30 bg-[#FF4444]/[0.08] py-3 px-4 text-center backdrop-blur-md">
          <p className="font-poppins text-xs font-bold uppercase tracking-[0.18em] text-[#FF9999] sm:text-sm">
            <AlertTriangle className="inline h-3.5 w-3.5 mr-1.5 mb-0.5" />
            Registrations closing soon — only a limited number of teams will be accepted.{' '}
            <button onClick={scrollToRegister} className="underline text-white hover:text-[#FF9999] transition-colors">
              Secure your spot now →
            </button>
          </p>
        </div>
      )}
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
              <Image src="/logo.png" alt="NitroStack" fill sizes="80px" className="object-contain p-3" />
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
            Announcing NitroStack Hackathon at{' '}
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
            A 48-hour build sprint to ship real MCP applications. The AI economy is being built right now — by people who start today. Will you be one of them?
          </motion.p>

          {/* Prize highlight pill */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35, ease: EASE }}
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-yellow-400/30 bg-yellow-400/[0.08] px-5 py-2 backdrop-blur-md"
          >
            <Trophy className="h-4 w-4 text-yellow-400" />
            <span className="font-poppins text-sm font-bold text-yellow-300">
              {prizePool.full} in cash, credits & goodies
            </span>
          </motion.div>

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
                  Register Your Team
                  <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                </Button>
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.55, ease: EASE }}
                className="mt-5 font-poppins text-xs text-white/40"
              >
                <Clock className="inline h-3 w-3 mr-1 mb-0.5" />
                Teams that don&apos;t register in time will lose their slot to a waitlisted team.
              </motion.p>
            </>
          )}
        </div>
      </section>

      {/* Fear / Urgency Section */}
      <section className="relative px-4 py-10 sm:px-6">
        <div className="mx-auto w-full max-w-[1200px]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, ease: EASE }}
            className="relative overflow-hidden rounded-2xl border border-[#FF4444]/20 bg-gradient-to-br from-[#FF4444]/[0.06] to-transparent p-6 sm:p-8 backdrop-blur-md"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FF4444]/10 border border-[#FF4444]/20">
                <Flame className="h-6 w-6 text-[#FF6666]" />
              </div>
              <div>
                <p className="font-poppins text-[11px] font-bold uppercase tracking-[0.18em] text-[#FF8888] mb-1">
                  The AI gold rush is happening right now
                </p>
                <p className="font-poppins text-sm text-white/75 leading-relaxed sm:text-base">
                  Every month you wait, 10,000 more engineers are learning to build agentic AI. The gap between those who act today and those who don't is widening faster than any previous tech shift. MCP is how AI agents talk to the world — and right now, barely anyone at your campus knows how to build it.{' '}
                  <span className="font-bold text-white">That changes at this hackathon.</span>
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Prize Pool Section */}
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
                <p className="font-poppins text-5xl font-black text-white tracking-tight sm:text-6xl">{prizePool.short}</p>
                <p className="mt-1 font-poppins text-sm text-white/50">
                  {isCommunity ? 'in cash and gifts' : 'in cash, credits & rewards'}
                </p>
              </div>
              <div className="h-px w-full bg-white/10 sm:h-20 sm:w-px" />
              <div className="grid grid-cols-2 gap-4 sm:gap-5 flex-1">
                {(isCommunity
                  ? [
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

      {isCommunity && (university.rankPrizes?.length || university.tracks?.some((t) => t.rankPrizes?.length)) && (
        <section className="relative px-4 py-6 sm:px-6">
          <div className="mx-auto w-full max-w-[1200px] space-y-4">
            {university.winnerMode === 'tracks'
              ? (university.tracks || []).map((track) => (
                  <div key={track.id} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                    <p className="font-poppins text-sm font-bold text-white">{track.name}</p>
                    <ul className="mt-2 space-y-1 text-sm text-white/70">
                      {(track.rankPrizes || []).map((prize) => (
                        <li key={prize.rank}>{formatPrizeLine(prize)}</li>
                      ))}
                    </ul>
                  </div>
                ))
              : (
                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                    <p className="font-poppins text-sm font-bold text-white">Overall winners</p>
                    <ul className="mt-2 space-y-1 text-sm text-white/70">
                      {(university.rankPrizes || []).map((prize) => (
                        <li key={prize.rank}>{formatPrizeLine(prize)}</li>
                      ))}
                    </ul>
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
                Your best interview is a project you already shipped.
              </h2>
              <p className="mt-4 font-poppins text-sm text-white/65 sm:text-base leading-relaxed">
                The NitroStack engineering team will be judging live. Top performers don't just win cash — they skip the resume pile entirely and go straight to a technical conversation with the team.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  { title: 'Direct internship interviews', desc: 'Top teams get a direct conversation with NitroStack engineers — no resume screening.' },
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
              What every participant walks away with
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
                  {
                    icon: Trophy,
                    title: 'Win published prizes',
                    desc: 'Prizes are listed above — cash, gifts, or both — awarded to the top submissions.',
                  },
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
                desc: 'Not a toy project. A deployable MCP integration that runs on production infrastructure and can go on your portfolio.',
              },
              {
                icon: Cpu,
                title: 'Frontier AI credits',
                desc: 'Free access to state-of-the-art language models. Worth ₹50,000+ — yours to keep and use after the event.',
              },
              {
                icon: Gift,
                title: 'Exclusive goodies & swag',
                desc: 'NitroStack merch, stickers, hoodies for top teams, and surprise drops throughout the event.',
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

      {!registrationClosed && (
        <section className="relative px-4 py-8 sm:px-6">
          <div className="mx-auto w-full max-w-[1200px]">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, ease: EASE }}
              className="rounded-2xl border border-[#FF4444]/20 bg-gradient-to-r from-[#FF4444]/[0.05] to-transparent p-6 sm:p-7 backdrop-blur-md"
            >
              <p className="font-poppins text-sm font-bold text-white sm:text-base">
                ⚠️ Still deciding? Here&apos;s the reality:
              </p>
              <p className="mt-2 font-poppins text-sm text-white/65 leading-relaxed">
                The engineers who land jobs at top AI companies in 2026 won&apos;t be the ones who took the most courses. They&apos;ll be the ones who built things in high-pressure environments, shipped real products, and have stories to tell in interviews. This hackathon is that story. Every team that doesn&apos;t register today gives that spot to someone who will.
              </p>
            </motion.div>
          </div>
        </section>
      )}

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
                ? 'Team registration for this hackathon is no longer open.'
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
                  Team registration for the {university.name} hackathon has closed.
                  If your team already registered, check your inbox for onboarding
                  instructions.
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
                  You're in. Don't waste it.
                </h3>
                <p className="mt-3 font-poppins text-sm text-white/65 max-w-md mx-auto">
                  Team <strong className="text-white">{successData.teamName}</strong> is registered. Check your inbox — confirmation emails have been sent to all participants. Show up ready to build.
                </p>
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

                <div className="space-y-2">
                  <Label htmlFor="teamName" className="text-sm font-bold text-white/60">
                    {isIndividual ? 'Display name *' : 'Team Name *'}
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
                  {isSubmitting ? 'Registering Team...' : '🚀 Register My Team'}
                </Button>

                <p className="text-center font-poppins text-xs text-white/35">
                  Spots are extremely limited. Once full, registrations close permanently — no exceptions.
                </p>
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
