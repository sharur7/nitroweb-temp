'use client';

import React, { useState, type FormEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  GraduationCap,
  Sparkles,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { track, identifyWebLead } from '@/lib/posthog';
import {
  BUILDATHON_PHASES,
  PARTNER_LOGO,
  PROGRAM_CONTACT_EMAIL,
  PROGRAM_FORMATS,
  PROGRAM_REQUIREMENTS,
  PROGRAM_STATS,
  STUDENT_PERKS,
  WORKSHOP_SESSIONS,
} from '@/lib/university-program';

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function UniversityProgramContent() {
  return (
    <main className="relative overflow-hidden bg-background text-foreground">
      <Background />
      <Hero />
      <ProgramStats />
      <FormatSection />
      <WorkshopSection />
      <BuildathonSection />
      <PerksSection />
      <RequirementsSection />
      <ApplicationFormSection />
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
        className="absolute left-1/2 top-[40%] h-[600px] w-[80vw] -translate-x-1/2 rounded-[100%] opacity-25 blur-3xl"
        style={{
          background:
            'radial-gradient(circle at center, rgba(5,163,253,0.35) 0%, rgba(123,97,255,0.12) 40%, transparent 70%)',
        }}
      />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative px-4 pt-28 pb-12 sm:px-6 sm:pt-32 sm:pb-16 lg:pt-40 lg:pb-20">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 backdrop-blur-md"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#9BD0FF]" aria-hidden />
          <span className="font-poppins text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9BD0FF]">
            University Program · 2026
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
          <span aria-hidden className="font-poppins text-3xl font-black text-white/40 sm:text-4xl">
            ×
          </span>
          <div className="relative h-16 w-16 overflow-hidden rounded-2xl bg-black ring-1 ring-white/15 sm:h-20 sm:w-20">
            <Image src={PARTNER_LOGO} alt="MCP To The Moon" fill sizes="80px" className="object-contain p-1.5" />
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: EASE }}
          className="mt-10 max-w-4xl font-poppins text-4xl font-bold leading-[1.05] tracking-[-0.035em] sm:text-5xl lg:text-6xl"
        >
          Build the future of{' '}
          <span className="bg-gradient-to-r from-[#187CF4] via-[#05A3FD] to-white bg-clip-text text-transparent">
            agentic AI
          </span>{' '}
          — on campus.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.3, ease: EASE }}
          className="mt-6 max-w-2xl font-poppins text-base text-white/65 sm:text-lg"
        >
          A workshop and buildathon program bringing real-world MCP development to your students —
          powered by NitroStack.ai and the{' '}
          <a
            href="https://mcptothemoon.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-white underline decoration-[#05A3FD]/40 underline-offset-4 hover:text-[#9BD0FF]"
          >
            MCP To The Moon
          </a>{' '}
          community.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.4, ease: EASE }}
          className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
        >
          <a
            href="#apply"
            onClick={() =>
              track('university_apply_clicked', { source_page: '/university', source_section: 'hero' })
            }
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 font-poppins text-sm font-bold uppercase tracking-wider text-black transition-all hover:bg-[#187CF4] hover:text-white"
          >
            <Building2 className="h-4 w-4" />
            Apply for your campus
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          <Link
            href="/students-program"
            onClick={() =>
              track('university_students_link_clicked', {
                source_page: '/university',
                source_section: 'hero',
              })
            }
            className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-7 py-4 font-poppins text-sm font-bold uppercase tracking-wider text-white transition-all hover:border-[#05A3FD]/60 hover:bg-white/[0.08]"
          >
            <GraduationCap className="h-4 w-4 text-[#9BD0FF]" />
            Are you a student?
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.5, ease: EASE }}
          className="mt-10 flex flex-wrap items-center justify-center gap-2"
        >
          {['MCP Workshop', 'Live Buildathon', 'Free Frontier Model Access', 'Internship Fast-Track', 'Exclusive Community'].map((pill) => (
            <span
              key={pill}
              className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-poppins text-[11.5px] font-semibold text-white/75"
            >
              {pill}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function ProgramStats() {
  return (
    <section className="relative px-4 pb-12 sm:px-6 sm:pb-16">
      <div className="mx-auto w-full max-w-[1200px]">
        <div className="mb-8 max-w-3xl">
          <p className="font-poppins text-[11px] font-bold uppercase tracking-[0.18em] text-[#9BD0FF]">
            Executive Summary
          </p>
          <h2 className="mt-3 font-poppins text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-foreground sm:text-4xl">
            MCP is the protocol every AI agent needs. Your students should learn it first.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
          {PROGRAM_STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.06, ease: EASE }}
              className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md"
            >
              <div className="font-poppins text-4xl font-bold leading-none tracking-[-0.02em] text-white sm:text-5xl">
                {stat.big}
              </div>
              <p className="mt-3 font-poppins text-sm leading-snug text-white/65">
                {stat.label}
              </p>
              <p className="mt-2 font-poppins text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9BD0FF]">
                {stat.sub}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FormatSection() {
  return (
    <section className="relative px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto w-full max-w-[1200px]">
        <SectionHeader
          eyebrow="The Program"
          title="A two-part engagement designed for maximum campus impact."
          subtitle="An open Workshop & Demo for the broadest possible audience, followed by a Buildathon for students ready to ship real MCPs."
        />

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
          {PROGRAM_FORMATS.map((format, i) => (
            <motion.div
              key={format.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: EASE }}
              className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-7 backdrop-blur-md"
            >
              <h3 className="font-poppins text-xl font-bold tracking-tight text-foreground">
                {format.name}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {format.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 font-poppins text-sm text-white/65">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#05A3FD]" aria-hidden />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WorkshopSection() {
  return (
    <section className="relative px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto w-full max-w-[1200px]">
        <SectionHeader
          eyebrow="Part 1 · Workshop"
          title="Workshop & Live Demo — zero to MCP in 2 hours."
          subtitle="Interactive session open to all students — no prior AI experience required."
        />

        <ol className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
          {WORKSHOP_SESSIONS.map((s, i) => (
            <motion.li
              key={s.index}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.07, ease: EASE }}
              className={`relative rounded-2xl border ${
                s.accent ? 'border-[#05A3FD]/40 bg-[#05A3FD]/[0.06]' : 'border-white/10 bg-white/[0.03]'
              } p-6 backdrop-blur-md`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-full font-poppins text-sm font-bold ${
                    s.accent ? 'bg-[#05A3FD] text-white' : 'bg-white/10 text-white'
                  }`}
                >
                  {s.index}
                </span>
                <span className="font-poppins text-[11px] font-bold uppercase tracking-[0.14em] text-[#9BD0FF]">
                  {s.duration}
                </span>
              </div>
              <h3 className="mt-4 font-poppins text-base font-bold leading-tight text-foreground sm:text-lg">
                {s.title}
              </h3>
              <ul className="mt-3 space-y-2">
                {s.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 font-poppins text-[13.5px] text-white/65">
                    <span aria-hidden className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#05A3FD]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function BuildathonSection() {
  return (
    <section className="relative px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto w-full max-w-[1200px]">
        <SectionHeader
          eyebrow="Part 2 · Buildathon"
          title="Ship a real MCP, win prizes, get noticed."
          subtitle="Teams of 2–4 design, build, and deploy a real MCP — then present it to a panel of NitroStack engineers."
        />

        <ol className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
          {BUILDATHON_PHASES.map((p, i) => (
            <motion.li
              key={p.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.07, ease: EASE }}
              className={`relative rounded-2xl border ${
                p.accent ? 'border-[#05A3FD]/40 bg-[#05A3FD]/[0.06]' : 'border-white/10 bg-white/[0.03]'
              } p-6 backdrop-blur-md`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-full font-poppins text-sm font-bold ${
                    p.accent ? 'bg-[#05A3FD] text-white' : 'bg-white/10 text-white'
                  }`}
                >
                  {p.label}
                </span>
                <span className="font-poppins text-[11px] font-bold uppercase tracking-[0.14em] text-[#9BD0FF]">
                  {p.duration}
                </span>
              </div>
              <h3 className="mt-4 font-poppins text-base font-bold leading-tight text-foreground sm:text-lg">
                {p.title}
              </h3>
              <ul className="mt-3 space-y-2">
                {p.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 font-poppins text-[13.5px] text-white/65">
                    <span aria-hidden className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#05A3FD]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function PerksSection() {
  return (
    <section className="relative px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto w-full max-w-[1200px]">
        <SectionHeader
          eyebrow="Student Perks"
          title="What every participating student gets."
          subtitle="A bundle of free perks that gives students a real head start in the agentic AI economy."
        />

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {STUDENT_PERKS.map((perk, i) => (
            <motion.div
              key={perk.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.06, ease: EASE }}
              className={`relative overflow-hidden rounded-2xl border ${
                perk.featured ? 'border-[#05A3FD]/30 bg-gradient-to-br from-[#05A3FD]/[0.07] to-transparent' : 'border-white/10 bg-white/[0.03]'
              } p-6 backdrop-blur-md`}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-black/40">
                <perk.icon className="h-5 w-5 text-[#9BD0FF]" aria-hidden />
              </div>
              <h3 className="mt-5 font-poppins text-base font-bold tracking-tight text-foreground">
                {perk.title}
              </h3>
              <p className="mt-2 font-poppins text-sm leading-relaxed text-white/65">
                {perk.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function RequirementsSection() {
  const ownerStyles = {
    University:
      'border-[#05A3FD]/40 bg-[#05A3FD]/10 text-[#9BD0FF]',
    Students: 'border-white/15 bg-white/[0.06] text-white/80',
    Joint: 'border-[#7B61FF]/40 bg-[#7B61FF]/10 text-[#C7BFFF]',
  } as const;

  return (
    <section className="relative px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto w-full max-w-[1200px]">
        <SectionHeader
          eyebrow="Requirements"
          title="What we need from the university."
          subtitle="We keep requirements minimal so this program is easy to host. NitroStack covers content, mentors, prizes, and student accounts."
        />

        <div className="mt-6 flex flex-wrap items-center gap-2.5">
          <span className="font-poppins text-[11px] font-bold uppercase tracking-[0.14em] text-white/40">
            Owned by
          </span>
          {(['University', 'Students', 'Joint'] as const).map((owner) => (
            <span
              key={owner}
              className={`inline-flex rounded-full border px-2.5 py-1 font-poppins text-[10px] font-bold uppercase tracking-[0.14em] ${ownerStyles[owner]}`}
            >
              {owner}
            </span>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {PROGRAM_REQUIREMENTS.map((r, i) => (
            <motion.div
              key={r.requirement}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: (i % 3) * 0.06, ease: EASE }}
              className="group relative flex h-full flex-col gap-3 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md transition-colors hover:border-[#05A3FD]/30"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-poppins text-[15px] font-bold leading-tight text-foreground">
                  {r.requirement}
                </h3>
                <span
                  className={`shrink-0 rounded-full border px-2.5 py-1 font-poppins text-[10px] font-bold uppercase tracking-[0.14em] ${ownerStyles[r.owner]}`}
                >
                  {r.owner}
                </span>
              </div>
              <p className="font-poppins text-[13.5px] leading-relaxed text-white/65">
                {r.details}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-[#05A3FD]/25 bg-[#05A3FD]/[0.06] p-5 backdrop-blur-md sm:p-6">
          <p className="font-poppins text-sm leading-relaxed text-white/85 sm:text-base">
            <strong className="font-bold text-white">Our commitment:</strong> NitroStack covers all
            program content, mentors, prizes, student account provisioning, and follow-up community
            access. We bring the expertise and the platform — you bring the students.
          </p>
        </div>
      </div>
    </section>
  );
}

function ApplicationFormSection() {
  return (
    <section id="apply" className="relative px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto w-full max-w-[900px]">
        <div className="mb-10 text-center">
          <p className="font-poppins text-[11px] font-bold uppercase tracking-[0.18em] text-[#9BD0FF]">
            Apply
          </p>
          <h2 className="mt-3 font-poppins text-3xl font-bold leading-tight tracking-[-0.025em] text-foreground sm:text-4xl">
            Host the program at your university.
          </h2>
          <p className="mt-3 font-poppins text-sm text-white/65 sm:text-base">
            Tell us about your campus. We&apos;ll get back within 3 business days with next steps.
          </p>
        </div>

        <UniversityApplicationForm />

        <p className="mt-6 text-center font-poppins text-xs text-white/45">
          Prefer email? Write to{' '}
          <a
            href={`mailto:${PROGRAM_CONTACT_EMAIL}?subject=University Program Application`}
            className="text-[#9BD0FF] underline underline-offset-4 hover:text-white"
          >
            {PROGRAM_CONTACT_EMAIL}
          </a>
        </p>
      </div>
    </section>
  );
}

function UniversityApplicationForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const payload: Record<string, string> = {};
    formData.forEach((value, key) => {
      if (typeof value === 'string') payload[key] = value;
    });

    const email = (payload.email ?? '').trim().toLowerCase();
    if (email) {
      identifyWebLead(email, {
        first_name: payload.first_name?.trim(),
        last_name: payload.last_name?.trim(),
        name: [payload.first_name, payload.last_name].filter(Boolean).join(' ').trim() || undefined,
      });
    }
    const message = payload.message ?? '';
    track('university_application_submitted', {
      source_page: '/university',
      submitted_at: new Date().toISOString(),
      user_email: email,
      role: payload.role ?? '',
      university_name: payload.university ?? '',
      country: payload.country ?? '',
      expected_students: payload.expected_students ?? '',
      format_preference: payload.format ?? '',
      date_window: payload.date_window ?? '',
      message_length_chars: message.length,
      has_phone: Boolean((payload.phone ?? '').trim()),
      has_department: Boolean((payload.department ?? '').trim()),
    });

    const subject = encodeURIComponent(
      `University Program Application — ${payload.university || 'Unknown university'}`,
    );
    const body = encodeURIComponent(
      [
        'New university program application via /university',
        '',
        `Coordinator: ${payload.first_name ?? ''} ${payload.last_name ?? ''}`.trim(),
        `Role: ${payload.role ?? ''}`,
        `Email: ${payload.email ?? ''}`,
        `Phone: ${payload.phone ?? ''}`,
        '',
        `University: ${payload.university ?? ''}`,
        `Department: ${payload.department ?? ''}`,
        `Country: ${payload.country ?? ''}`,
        `Format preference: ${payload.format ?? ''}`,
        `Expected students: ${payload.expected_students ?? ''}`,
        `Tentative date window: ${payload.date_window ?? ''}`,
        '',
        'Message:',
        payload.message ?? '',
      ].join('\n'),
    );

    if (typeof window !== 'undefined') {
      const mailto = `mailto:${PROGRAM_CONTACT_EMAIL}?subject=${subject}&body=${body}`;
      window.open(mailto, '_blank');
    }

    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-[2rem] border border-[#05A3FD]/30 bg-gradient-to-br from-[#05A3FD]/10 via-transparent to-transparent p-10 text-center backdrop-blur-md">
        <CheckCircle2 className="mx-auto h-10 w-10 text-[#05A3FD]" aria-hidden />
        <h3 className="mt-5 font-poppins text-2xl font-bold tracking-tight text-foreground">
          Application received.
        </h3>
        <p className="mt-3 font-poppins text-sm text-white/65">
          The NitroStack team will be in touch within 3 business days. Meanwhile, share the program
          page with your students or peek at the MoonPack to see what they&apos;ll be claiming.
        </p>
        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/students-program"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 font-poppins text-sm font-bold uppercase tracking-wider text-white transition-all hover:border-[#05A3FD]/60 hover:bg-white/[0.08]"
          >
            Send your students here
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <Link
            href="/moonpack"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 font-poppins text-sm font-bold uppercase tracking-wider text-black transition-all hover:bg-[#187CF4] hover:text-white"
          >
            See the MoonPack
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-5 rounded-[2rem] border border-white/10 bg-[#0A0A0A]/70 p-8 backdrop-blur-md md:p-10"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field id="first_name" label="First Name *" required>
          <Input id="first_name" name="first_name" required placeholder="Priya" className={FIELD_CLASS} />
        </Field>
        <Field id="last_name" label="Last Name *" required>
          <Input id="last_name" name="last_name" required placeholder="Sharma" className={FIELD_CLASS} />
        </Field>
      </div>

      <Field id="email" label="Work / University Email *" required>
        <Input id="email" name="email" type="email" required placeholder="priya@university.edu" className={FIELD_CLASS} />
      </Field>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field id="phone" label="Phone (optional)">
          <Input id="phone" name="phone" type="tel" placeholder="+91 99999 99999" className={FIELD_CLASS} />
        </Field>
        <Field id="role" label="Your Role *" required>
          <select id="role" name="role" required className={SELECT_CLASS}>
            <option value="" className="bg-[#0A0A0A]">Select your role</option>
            <option value="dean" className="bg-[#0A0A0A]">Dean / HoD</option>
            <option value="professor" className="bg-[#0A0A0A]">Professor / Faculty</option>
            <option value="placement" className="bg-[#0A0A0A]">Placement / T&P Cell</option>
            <option value="student-coordinator" className="bg-[#0A0A0A]">Student Coordinator</option>
            <option value="club-lead" className="bg-[#0A0A0A]">Tech / AI Club Lead</option>
            <option value="other" className="bg-[#0A0A0A]">Other</option>
          </select>
        </Field>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field id="university" label="University / College *" required>
          <Input id="university" name="university" required placeholder="e.g. IIT Bombay" className={FIELD_CLASS} />
        </Field>
        <Field id="department" label="Department (optional)">
          <Input id="department" name="department" placeholder="CSE, IT, ECE…" className={FIELD_CLASS} />
        </Field>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field id="country" label="Country / City *" required>
          <Input id="country" name="country" required placeholder="India · Mumbai" className={FIELD_CLASS} />
        </Field>
        <Field id="expected_students" label="Expected student attendance *" required>
          <select id="expected_students" name="expected_students" required className={SELECT_CLASS}>
            <option value="" className="bg-[#0A0A0A]">Choose a range</option>
            <option value="<100" className="bg-[#0A0A0A]">Less than 100</option>
            <option value="100-300" className="bg-[#0A0A0A]">100 – 300</option>
            <option value="300-700" className="bg-[#0A0A0A]">300 – 700</option>
            <option value="700+" className="bg-[#0A0A0A]">700+</option>
          </select>
        </Field>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field id="format" label="Format preference *" required>
          <select id="format" name="format" required className={SELECT_CLASS}>
            <option value="" className="bg-[#0A0A0A]">Pick a format</option>
            <option value="1-day" className="bg-[#0A0A0A]">1-Day (workshop + buildathon)</option>
            <option value="2-day" className="bg-[#0A0A0A]">2-Day (deep workshop + full buildathon)</option>
            <option value="flexible" className="bg-[#0A0A0A]">Flexible — let&apos;s discuss</option>
          </select>
        </Field>
        <Field id="date_window" label="Tentative date window">
          <Input id="date_window" name="date_window" placeholder="e.g. March–April 2026" className={FIELD_CLASS} />
        </Field>
      </div>

      <Field id="message" label="Anything else we should know? *" required>
        <Textarea
          id="message"
          name="message"
          required
          placeholder="Tell us about your campus, existing tech fests, AI clubs, or specific outcomes you want."
          className={`${FIELD_CLASS} min-h-[120px] resize-none`}
        />
      </Field>

      <Button
        type="submit"
        className="mt-2 h-14 w-full rounded-xl bg-white text-base font-black uppercase tracking-widest text-black transition-all hover:bg-[#187CF4] hover:text-white"
      >
        Apply to host the program
      </Button>

      <p className="text-center font-poppins text-xs text-white/45">
        By submitting, you agree to be contacted by the NitroStack team about this program.
      </p>
    </form>
  );
}

const FIELD_CLASS =
  'bg-muted/70 border-border text-foreground placeholder:text-foreground/30 h-12 rounded-xl focus-visible:ring-signal-blue';

const SELECT_CLASS =
  'flex h-12 w-full rounded-xl border border-border bg-muted/70 px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal-blue';

function Field({
  id,
  label,
  required,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="grid w-full items-center gap-2">
      <Label htmlFor={id} className="text-sm font-bold text-foreground/60">
        {label}
        {required ? <span className="sr-only"> required</span> : null}
      </Label>
      {children}
    </div>
  );
}

function SectionHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="max-w-3xl">
      <p className="font-poppins text-[11px] font-bold uppercase tracking-[0.18em] text-[#9BD0FF]">
        {eyebrow}
      </p>
      <h2 className="mt-3 font-poppins text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-foreground sm:text-4xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-3 font-poppins text-sm leading-relaxed text-white/65 sm:text-base">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
