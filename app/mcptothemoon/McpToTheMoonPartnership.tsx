'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, Rocket, Sparkles, Mic2, ShieldCheck, Zap, GraduationCap, Building2 } from 'lucide-react';
import { DiscordIcon } from '@/components/ui/icons';
import { track } from '@/lib/posthog';
import { SpeakerClipMarquee } from '@/app/mcptothemoonspeakers/SpeakerClipMarquee';

const PARTNER_LOGO =
  'https://res.cloudinary.com/dbtfmldin/image/upload/v1781850552/mcp-to-the-moon_d8y1uj.png';
const PARTNER_URL = 'https://mcptothemoon.com';
const PARTNER_DISCORD_URL = 'https://discord.gg/C25DjtV2R';

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const PILLARS = [
  {
    icon: Rocket,
    title: 'MoonPack creator program',
    description:
      'Every MCP To The Moon member can now claim a MoonPack — the NitroStack creator pass with starter tokens, leaderboard placement, and ready-to-ship MCP idea slots.',
  },
  {
    icon: ShieldCheck,
    title: 'Production-grade tooling',
    description:
      'The full NitroStack stack: open-source SDK, MCP CLI, NitroStudio for inspecting servers, and NitroCloud for managed hosting. No vendor lock-in, no ceiling.',
  },
  {
    icon: Zap,
    title: 'Joint go-to-market',
    description:
      'Co-marketed launches, shared spotlight on the leaderboard, summit shoutouts, and direct intros to the NitroStack team for the most ambitious MoonPack builders.',
  },
];

const TIMELINE = [
  {
    when: 'Now',
    title: 'MoonPack opens for the community',
    description:
      'Every existing MCP To The Moon member can claim their MoonPack and the NitroStack creator kit on day one.',
  },
  {
    when: 'Next',
    title: 'Co-built showcase sessions',
    description:
      'Speakers from the Summit walk through their MCP server live, deployed on NitroCloud, debugged in NitroStudio.',
  },
  {
    when: 'Soon',
    title: 'Moonshot grant for top builders',
    description:
      'A shortlist of MoonPack creators receive direct support — credits, dev review hours, and joint launch placement.',
  },
];

export default function McpToTheMoonPartnership() {
  return (
    <main className="relative overflow-hidden bg-background text-foreground">
      <BackgroundRays />

      <section className="relative px-4 pt-28 pb-16 sm:px-6 sm:pt-32 sm:pb-20 lg:pt-40 lg:pb-24">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#9BD0FF]" aria-hidden />
            <span className="font-poppins text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9BD0FF]">
              Exclusive partnership announcement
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
            <motion.span
              aria-hidden
              animate={{ rotate: [0, 8, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="font-poppins text-3xl font-black text-white/40 sm:text-4xl"
            >
              ×
            </motion.span>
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
            NitroStack &amp; MCP To The Moon are pushing MCP{' '}
            <span className="bg-gradient-to-r from-[#187CF4] via-[#05A3FD] to-white bg-clip-text text-transparent">
              all the way up.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3, ease: EASE }}
            className="mt-6 max-w-2xl font-poppins text-base text-white/65 sm:text-lg"
          >
            The{' '}
            <a
              href={PARTNER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white underline decoration-[#05A3FD]/40 underline-offset-4 hover:text-[#9BD0FF]"
            >
              MCP To The Moon
            </a>{' '}
            community brings the builders, summits, and momentum. NitroStack brings the
            production-grade MCP platform — SDK, Studio, Cloud. Together we&apos;re launching the
            MoonPack: a creator program built for the people shipping the next generation of MCP
            apps.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.4, ease: EASE }}
            className="mt-10 flex flex-col flex-wrap items-stretch justify-center gap-3 sm:flex-row sm:items-center"
          >
            <Link
              href="/moonpack"
              onClick={() =>
                track('partnership_cta_clicked', {
                  source_page: '/mcptothemoon',
                  source_section: 'hero',
                  destination: 'moonpack',
                })
              }
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 font-poppins text-sm font-bold uppercase tracking-wider text-black transition-all hover:bg-[#187CF4] hover:text-white"
            >
              <Rocket className="h-4 w-4" />
              Claim your MoonPack
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <a
              href={PARTNER_DISCORD_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                track('partnership_cta_clicked', {
                  source_page: '/mcptothemoon',
                  source_section: 'hero',
                  destination: 'mcptothemoon_discord',
                })
              }
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#5865F2] px-7 py-4 font-poppins text-sm font-bold uppercase tracking-wider text-white transition-all hover:bg-[#4752C4]"
            >
              <DiscordIcon className="h-4 w-4" />
              Join community
            </a>
            <a
              href={PARTNER_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                track('partnership_cta_clicked', {
                  source_page: '/mcptothemoon',
                  source_section: 'hero',
                  destination: 'mcptothemoon_site',
                })
              }
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-7 py-4 font-poppins text-sm font-bold uppercase tracking-wider text-white transition-all hover:border-[#05A3FD]/60 hover:bg-white/[0.08]"
            >
              Visit MCP To The Moon
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </motion.div>
        </div>
      </section>

      <section className="relative px-4 pb-16 sm:px-6 sm:pb-20">
        <div className="mx-auto w-full max-w-[1200px]">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-5">
            {PILLARS.map((pillar, idx) => (
              <motion.article
                key={pillar.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE }}
                className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-6 backdrop-blur-md sm:p-7"
              >
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full opacity-30 blur-3xl"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(24,124,244,0.5) 0%, transparent 70%)',
                  }}
                />
                <div className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-black/40">
                  <pillar.icon className="h-5 w-5 text-[#9BD0FF]" aria-hidden />
                </div>
                <h3 className="relative mt-5 font-poppins text-xl font-bold tracking-tight text-foreground">
                  {pillar.title}
                </h3>
                <p className="relative mt-3 font-poppins text-sm leading-relaxed text-white/65">
                  {pillar.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative px-0 pb-2">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-3 px-4 pb-6 text-center sm:px-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5">
            <Mic2 className="h-3.5 w-3.5 text-[#9BD0FF]" aria-hidden />
            <span className="font-poppins text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9BD0FF]">
              The community speaks
            </span>
          </div>
          <h2 className="max-w-2xl font-poppins text-3xl font-bold leading-tight tracking-[-0.025em] text-foreground sm:text-4xl">
            Summit speakers calling builders to the moon.
          </h2>
          <p className="max-w-xl font-poppins text-sm text-white/55 sm:text-base">
            Industry leaders from the MCP To The Moon summit — on camera — inviting you in. Tap any
            clip to play.
          </p>
        </div>

        <SpeakerClipMarquee
          title=""
          subtitle=""
          tag="MCP Summit"
          maxWidth="1200px"
        />
      </section>

      <section className="relative px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto w-full max-w-[1100px]">
          <div className="mb-10 flex flex-col items-center text-center">
            <h2 className="font-poppins text-3xl font-bold tracking-[-0.025em] text-foreground sm:text-4xl">
              What&apos;s shipping with this partnership
            </h2>
            <p className="mt-3 max-w-xl font-poppins text-sm text-white/55 sm:text-base">
              A live roadmap of what NitroStack and the MCP To The Moon community are unlocking
              together.
            </p>
          </div>

          <ol className="relative grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
            {TIMELINE.map((item, idx) => (
              <motion.li
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE }}
                className="relative rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-md sm:p-6"
              >
                <span className="inline-flex items-center rounded-full border border-[#05A3FD]/30 bg-[#05A3FD]/10 px-2.5 py-1 font-poppins text-[10px] font-bold uppercase tracking-[0.16em] text-[#9BD0FF]">
                  {item.when}
                </span>
                <h3 className="mt-4 font-poppins text-lg font-bold leading-tight text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 font-poppins text-sm leading-relaxed text-white/60">
                  {item.description}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      <section className="relative px-4 pb-12 sm:px-6 sm:pb-16">
        <div className="mx-auto w-full max-w-[1100px]">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: EASE }}
            className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#0b1226] via-[#070a14] to-[#080c1a] p-8 sm:p-12"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-70"
              style={{
                background:
                  'radial-gradient(80% 60% at 100% 0%, rgba(24,124,244,0.22) 0%, transparent 65%)',
              }}
            />
            <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-[1.2fr,1fr] lg:items-center">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5">
                  <GraduationCap className="h-3.5 w-3.5 text-[#9BD0FF]" aria-hidden />
                  <span className="font-poppins text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9BD0FF]">
                    University Program
                  </span>
                </div>
                <h3 className="mt-4 font-poppins text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  Bring this partnership to your campus.
                </h3>
                <p className="mt-3 font-poppins text-sm leading-relaxed text-white/65 sm:text-base">
                  We&apos;re bringing the NitroStack × MCP To The Moon workshop and buildathon to
                  universities everywhere. Faculty can apply directly; students can nominate their
                  campus.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Link
                    href="/university"
                    onClick={() =>
                      track('partnership_cta_clicked', {
                        source_page: '/mcptothemoon',
                        source_section: 'university_program',
                        destination: 'university',
                      })
                    }
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 font-poppins text-sm font-bold uppercase tracking-wider text-black transition-all hover:bg-[#187CF4] hover:text-white"
                  >
                    <Building2 className="h-4 w-4" />
                    Apply as a university
                  </Link>
                  <Link
                    href="/students-program"
                    onClick={() =>
                      track('partnership_cta_clicked', {
                        source_page: '/mcptothemoon',
                        source_section: 'university_program',
                        destination: 'students_program',
                      })
                    }
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 font-poppins text-sm font-bold uppercase tracking-wider text-white transition-all hover:border-[#05A3FD]/60 hover:bg-white/[0.08]"
                  >
                    Nominate your university
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { big: 'Workshop', sub: 'Open to every student' },
                  { big: 'Buildathon', sub: 'Ship a real MCP' },
                  { big: 'Free', sub: 'Frontier model credits' },
                  { big: 'Hire', sub: 'Internship fast-track' },
                ].map((item) => (
                  <div
                    key={item.big}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-md"
                  >
                    <p className="font-poppins text-lg font-bold leading-tight text-white">
                      {item.big}
                    </p>
                    <p className="mt-1 font-poppins text-[12px] text-white/55">{item.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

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
              <h3 className="font-poppins text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Ready to push MCP to the moon?
              </h3>
              <p className="mt-3 font-poppins text-sm text-white/60 sm:text-base">
                Claim your MoonPack to join the program, or jump straight into the NitroStack
                creator pass.
              </p>
              <div className="mt-7 flex flex-col flex-wrap items-stretch justify-center gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/moonpack"
                  onClick={() =>
                    track('partnership_cta_clicked', {
                      source_page: '/mcptothemoon',
                      source_section: 'final_cta',
                      destination: 'moonpack',
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 font-poppins text-sm font-bold uppercase tracking-wider text-black transition-all hover:bg-[#187CF4] hover:text-white"
                >
                  <Rocket className="h-4 w-4" />
                  Claim your MoonPack
                </Link>
                <a
                  href={PARTNER_DISCORD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    track('partnership_cta_clicked', {
                      source_page: '/mcptothemoon',
                      source_section: 'final_cta',
                      destination: 'mcptothemoon_discord',
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#5865F2] px-6 py-3.5 font-poppins text-sm font-bold uppercase tracking-wider text-white transition-all hover:bg-[#4752C4]"
                >
                  <DiscordIcon className="h-4 w-4" />
                  Join community
                </a>
                <Link
                  href="/pass"
                  onClick={() =>
                    track('partnership_cta_clicked', {
                      source_page: '/mcptothemoon',
                      source_section: 'final_cta',
                      destination: 'pass',
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 font-poppins text-sm font-bold uppercase tracking-wider text-white transition-all hover:border-[#05A3FD]/60 hover:bg-white/[0.08]"
                >
                  NitroStack creator pass
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}

function BackgroundRays() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className="absolute left-1/2 top-0 h-[60vh] w-[120vw] -translate-x-1/2"
        style={{
          background:
            'radial-gradient(50% 50% at 50% 0%, rgba(24,124,244,0.25) 0%, rgba(24,124,244,0.08) 30%, transparent 70%)',
        }}
      />
      <div
        className="absolute left-1/2 top-[40%] h-[600px] w-[80vw] -translate-x-1/2 rounded-[100%] opacity-30 blur-3xl"
        style={{
          background:
            'radial-gradient(circle at center, rgba(5,163,253,0.35) 0%, rgba(123,97,255,0.12) 40%, transparent 70%)',
        }}
      />
    </div>
  );
}
