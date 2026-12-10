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
  Megaphone,
  Rocket,
  Sparkles,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { track, identifyWebLead } from '@/lib/posthog';
import {
  PARTNER_LOGO,
  PROGRAM_CONTACT_EMAIL,
  STUDENT_PERKS,
} from '@/lib/university-program';

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Nominate your university',
    description:
      'Tell us about your campus, the AI/CS clubs, and a faculty coordinator we can reach. We do the rest.',
  },
  {
    step: '02',
    title: 'We reach out to the university',
    description:
      'The NitroStack team contacts your faculty/club with the proposal and a date plan. You stay in the loop.',
  },
  {
    step: '03',
    title: 'Workshop + Buildathon on campus',
    description:
      'A 1 or 2-day program: open workshop for everyone, then a buildathon for the students ready to ship.',
  },
  {
    step: '04',
    title: 'You walk out with a live MCP',
    description:
      'Deployed on NitroStack Cloud. Plus internship fast-track, certificate, and lifetime MCP To The Moon access.',
  },
];

export default function StudentsProgramContent() {
  return (
    <main className="relative overflow-hidden bg-background text-foreground">
      <Background />
      <Hero />
      <PerksGrid />
      <HowItWorks />
      <NominationFormSection />
      <ClosingCTA />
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
            Students Program · Free for every campus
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
            <Image
              src={PARTNER_LOGO}
              alt="MCP To The Moon"
              fill
              sizes="80px"
              className="object-contain p-1.5"
            />
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: EASE }}
          className="mt-10 max-w-4xl font-poppins text-4xl font-bold leading-[1.05] tracking-[-0.035em] sm:text-5xl lg:text-6xl"
        >
          Get NitroStack on{' '}
          <span className="bg-gradient-to-r from-[#187CF4] via-[#05A3FD] to-white bg-clip-text text-transparent">
            your campus.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.3, ease: EASE }}
          className="mt-6 max-w-2xl font-poppins text-base text-white/65 sm:text-lg"
        >
          Nominate your university for the NitroStack × MCP To The Moon workshop + buildathon.
          Free frontier model access, internship fast-track, and a deployed MCP you can put on your
          résumé.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.4, ease: EASE }}
          className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
        >
          <a
            href="#nominate"
            onClick={() =>
              track('students_nominate_clicked', {
                source_page: '/students-program',
                source_section: 'hero',
              })
            }
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 font-poppins text-sm font-bold uppercase tracking-wider text-black transition-all hover:bg-[#187CF4] hover:text-white"
          >
            <Megaphone className="h-4 w-4" />
            Nominate your university
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          <Link
            href="/moonpack"
            onClick={() =>
              track('students_moonpack_clicked', {
                source_page: '/students-program',
                source_section: 'hero',
              })
            }
            className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-7 py-4 font-poppins text-sm font-bold uppercase tracking-wider text-white transition-all hover:border-[#05A3FD]/60 hover:bg-white/[0.08]"
          >
            <Rocket className="h-4 w-4 text-[#9BD0FF]" />
            Already in? Claim MoonPack
          </Link>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.55 }}
          className="mt-6 font-poppins text-[11.5px] uppercase tracking-[0.18em] text-white/40"
        >
          No prior AI experience required · Free to participate
        </motion.p>
      </div>
    </section>
  );
}

function PerksGrid() {
  return (
    <section className="relative px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto w-full max-w-[1200px]">
        <div className="mb-10 max-w-3xl">
          <p className="font-poppins text-[11px] font-bold uppercase tracking-[0.18em] text-[#9BD0FF]">
            Student Perks
          </p>
          <h2 className="mt-3 font-poppins text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-foreground sm:text-4xl">
            What you get for showing up.
          </h2>
          <p className="mt-3 font-poppins text-sm leading-relaxed text-white/65 sm:text-base">
            Every student in a participating campus gets these — no catch, no paywall.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {STUDENT_PERKS.map((perk, i) => (
            <motion.div
              key={perk.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.06, ease: EASE }}
              className={`relative overflow-hidden rounded-2xl border ${
                perk.featured
                  ? 'border-[#05A3FD]/30 bg-gradient-to-br from-[#05A3FD]/[0.07] to-transparent'
                  : 'border-white/10 bg-white/[0.03]'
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

function HowItWorks() {
  return (
    <section className="relative px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto w-full max-w-[1200px]">
        <div className="mb-10 max-w-3xl">
          <p className="font-poppins text-[11px] font-bold uppercase tracking-[0.18em] text-[#9BD0FF]">
            How it works
          </p>
          <h2 className="mt-3 font-poppins text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-foreground sm:text-4xl">
            Four steps from nomination to a deployed MCP.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {HOW_IT_WORKS.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.06, ease: EASE }}
              className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md"
            >
              <span className="font-poppins text-3xl font-black tracking-tight text-[#05A3FD]/70 sm:text-4xl">
                {step.step}
              </span>
              <h3 className="mt-3 font-poppins text-base font-bold tracking-tight text-foreground">
                {step.title}
              </h3>
              <p className="mt-2 font-poppins text-sm leading-relaxed text-white/65">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function NominationFormSection() {
  return (
    <section id="nominate" className="relative px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto w-full max-w-[900px]">
        <div className="mb-10 text-center">
          <p className="font-poppins text-[11px] font-bold uppercase tracking-[0.18em] text-[#9BD0FF]">
            Nominate
          </p>
          <h2 className="mt-3 font-poppins text-3xl font-bold leading-tight tracking-[-0.025em] text-foreground sm:text-4xl">
            Put your university on the map.
          </h2>
          <p className="mt-3 font-poppins text-sm text-white/65 sm:text-base">
            Drop your campus details and we&apos;ll reach out to your faculty / club lead with the
            full proposal. The more nominations a university gets, the higher it climbs our queue.
          </p>
        </div>

        <NominationForm />

        <p className="mt-6 text-center font-poppins text-xs text-white/45">
          Are you faculty or staff?{' '}
          <Link
            href="/university"
            className="text-[#9BD0FF] underline underline-offset-4 hover:text-white"
          >
            Apply directly here
          </Link>{' '}
          ·{' '}
          <a
            href={`mailto:${PROGRAM_CONTACT_EMAIL}?subject=Student Program Nomination`}
            className="text-[#9BD0FF] underline underline-offset-4 hover:text-white"
          >
            Email us
          </a>
        </p>
      </div>
    </section>
  );
}

function NominationForm() {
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
    track('students_university_nominated', {
      source_page: '/students-program',
      submitted_at: new Date().toISOString(),
      user_email: email,
      year: payload.year ?? '',
      university_name: payload.university ?? '',
      country: payload.country ?? '',
      has_club: Boolean((payload.club ?? '').trim()),
      has_faculty_contact: Boolean((payload.faculty_contact ?? '').trim()),
      message_length_chars: message.length,
    });

    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-[2rem] border border-[#05A3FD]/30 bg-gradient-to-br from-[#05A3FD]/10 via-transparent to-transparent p-10 text-center backdrop-blur-md">
        <CheckCircle2 className="mx-auto h-10 w-10 text-[#05A3FD]" aria-hidden />
        <h3 className="mt-5 font-poppins text-2xl font-bold tracking-tight text-foreground">
          Nomination received.
        </h3>
        <p className="mt-3 font-poppins text-sm text-white/65">
          We&apos;ll contact your faculty / club within a week. Want a head start? Claim your
          MoonPack now and start shipping MCPs today.
        </p>
        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/moonpack"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 font-poppins text-sm font-bold uppercase tracking-wider text-black transition-all hover:bg-[#187CF4] hover:text-white"
          >
            <Rocket className="h-4 w-4" />
            Claim MoonPack now
          </Link>
          <Link
            href="/mcptothemoon"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 font-poppins text-sm font-bold uppercase tracking-wider text-white transition-all hover:border-[#05A3FD]/60 hover:bg-white/[0.08]"
          >
            See the partnership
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
        <Field id="first_name" label="Your First Name *">
          <Input id="first_name" name="first_name" required placeholder="Aanya" className={FIELD_CLASS} />
        </Field>
        <Field id="last_name" label="Your Last Name *">
          <Input id="last_name" name="last_name" required placeholder="Kapoor" className={FIELD_CLASS} />
        </Field>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field id="email" label="Your Email *">
          <Input id="email" name="email" type="email" required placeholder="aanya@university.edu" className={FIELD_CLASS} />
        </Field>
        <Field id="year" label="Year of study *">
          <select id="year" name="year" required className={SELECT_CLASS}>
            <option value="" className="bg-[#0A0A0A]">Select year</option>
            <option value="1" className="bg-[#0A0A0A]">1st year</option>
            <option value="2" className="bg-[#0A0A0A]">2nd year</option>
            <option value="3" className="bg-[#0A0A0A]">3rd year</option>
            <option value="4" className="bg-[#0A0A0A]">4th year</option>
            <option value="masters" className="bg-[#0A0A0A]">Master&apos;s</option>
            <option value="phd" className="bg-[#0A0A0A]">PhD</option>
          </select>
        </Field>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field id="university" label="University / College *">
          <Input id="university" name="university" required placeholder="e.g. BITS Pilani" className={FIELD_CLASS} />
        </Field>
        <Field id="department" label="Department *">
          <Input id="department" name="department" required placeholder="CSE, IT, ECE…" className={FIELD_CLASS} />
        </Field>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field id="country" label="Country / City *">
          <Input id="country" name="country" required placeholder="India · Pilani" className={FIELD_CLASS} />
        </Field>
        <Field id="club" label="Tech / AI club at your campus">
          <Input id="club" name="club" placeholder="e.g. ACM Chapter, AI Club" className={FIELD_CLASS} />
        </Field>
      </div>

      <Field id="faculty_contact" label="Faculty or club coordinator we can reach out to (optional)">
        <Input
          id="faculty_contact"
          name="faculty_contact"
          placeholder="Name + email of a faculty / club lead (huge bonus!)"
          className={FIELD_CLASS}
        />
      </Field>

      <Field id="message" label="Why should NitroStack come to your campus?">
        <Textarea
          id="message"
          name="message"
          placeholder="Tell us what your students are excited about — past hackathons, AI/ML clubs, tech fests, anything that helps us prioritise."
          className={`${FIELD_CLASS} min-h-[120px] resize-none`}
        />
      </Field>

      <Button
        type="submit"
        className="mt-2 h-14 w-full rounded-xl bg-white text-base font-black uppercase tracking-widest text-black transition-all hover:bg-[#187CF4] hover:text-white"
      >
        Nominate my university
      </Button>

      <p className="text-center font-poppins text-xs text-white/45">
        We&apos;ll keep your info private. You&apos;ll get an email update when your campus is in.
      </p>
    </form>
  );
}

function ClosingCTA() {
  return (
    <section className="relative px-4 pb-24 sm:px-6 sm:pb-28">
      <div className="mx-auto w-full max-w-[1100px]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: EASE }}
          className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#0b1226] via-[#070a14] to-[#080c1a] p-8 text-center sm:p-12"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-80"
            style={{
              background:
                'radial-gradient(80% 50% at 50% 0%, rgba(24,124,244,0.2) 0%, transparent 65%)',
            }}
          />
          <div className="relative mx-auto flex max-w-2xl flex-col items-center">
            <GraduationCap className="h-8 w-8 text-[#9BD0FF]" aria-hidden />
            <h3 className="mt-4 font-poppins text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Don&apos;t wait for your university.
            </h3>
            <p className="mt-3 font-poppins text-sm text-white/60 sm:text-base">
              Claim your MoonPack today — start building MCPs with free frontier model credits and
              join the community. The campus program comes to you next.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/moonpack"
                onClick={() =>
                  track('students_moonpack_clicked', {
                    source_page: '/students-program',
                    source_section: 'closing_cta',
                  })
                }
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 font-poppins text-sm font-bold uppercase tracking-wider text-black transition-all hover:bg-[#187CF4] hover:text-white"
              >
                <Rocket className="h-4 w-4" />
                Claim your MoonPack
              </Link>
              <Link
                href="/university"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 font-poppins text-sm font-bold uppercase tracking-wider text-white transition-all hover:border-[#05A3FD]/60 hover:bg-white/[0.08]"
              >
                <Building2 className="h-4 w-4 text-[#9BD0FF]" />
                I&apos;m faculty — apply here
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

const FIELD_CLASS =
  'bg-muted/70 border-border text-foreground placeholder:text-foreground/30 h-12 rounded-xl focus-visible:ring-signal-blue';

const SELECT_CLASS =
  'flex h-12 w-full rounded-xl border border-border bg-muted/70 px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal-blue';

function Field({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid w-full items-center gap-2">
      <Label htmlFor={id} className="text-sm font-bold text-foreground/60">
        {label}
      </Label>
      {children}
    </div>
  );
}
