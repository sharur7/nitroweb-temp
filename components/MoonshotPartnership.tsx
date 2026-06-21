'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, GraduationCap, Rocket, Sparkles } from 'lucide-react';
import { DiscordIcon } from '@/components/ui/icons';
import { track } from '@/lib/posthog';

const PARTNER_LOGO =
  'https://res.cloudinary.com/dbtfmldin/image/upload/v1781850552/mcp-to-the-moon_d8y1uj.png';
const PARTNER_DISCORD_URL = 'https://discord.gg/C25DjtV2R';

interface MoonshotPartnershipProps {
  /**
   * "section" — full landing-page band (default).
   * "compact" — slim variant for embedding inside other layouts.
   */
  variant?: 'section' | 'compact';
}

/**
 * Landing-page band announcing the NitroStack × MCP To The Moon partnership
 * and the MoonPack community offering. Links out to the full partnership
 * page and the MoonPack claim flow.
 */
export default function MoonshotPartnership({ variant = 'section' }: MoonshotPartnershipProps) {
  const isSection = variant === 'section';

  return (
    <section
      id="moonshot-partnership"
      className={
        isSection
          ? 'relative w-full overflow-hidden bg-background py-16 sm:py-20'
          : 'relative w-full overflow-hidden py-10'
      }
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            'radial-gradient(60% 50% at 50% 0%, rgba(24,124,244,0.18) 0%, transparent 70%)',
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 left-1/2 h-[420px] w-[80vw] -translate-x-1/2 rounded-[100%] opacity-30 blur-3xl"
        style={{
          background:
            'radial-gradient(circle at center, rgba(5,163,253,0.45) 0%, rgba(123,97,255,0.15) 40%, transparent 70%)',
        }}
      />

      <div className="relative mx-auto w-full max-w-[1200px] px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#0b1226] via-[#070a14] to-[#080c1a] p-6 sm:rounded-[2.5rem] sm:p-10 lg:p-14"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full opacity-50 blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(24,124,244,0.55) 0%, transparent 70%)',
            }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full opacity-50 blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(5,163,253,0.45) 0%, transparent 70%)',
            }}
          />

          <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.1fr,1fr]">
            <div className="flex flex-col gap-6">
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5 text-[#9BD0FF]" aria-hidden />
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9BD0FF]">
                  Exclusive partnership
                </span>
              </div>

              <div className="flex items-center gap-5">
                <div className="flex items-center gap-3">
                  <div className="relative h-12 w-12 overflow-hidden rounded-full bg-black ring-1 ring-white/15 sm:h-14 sm:w-14">
                    <Image
                      src="/logo.png"
                      alt="NitroStack"
                      fill
                      sizes="56px"
                      className="object-contain p-2"
                    />
                  </div>
                  <span className="hidden font-poppins text-sm font-semibold text-white/80 sm:inline">
                    NitroStack
                  </span>
                </div>
                <span aria-hidden className="text-2xl font-bold text-white/30">
                  ×
                </span>
                <div className="flex items-center gap-3">
                  <div className="relative h-12 w-12 overflow-hidden rounded-full bg-black ring-1 ring-white/15 sm:h-14 sm:w-14">
                    <Image
                      src={PARTNER_LOGO}
                      alt="MCP To The Moon"
                      fill
                      sizes="56px"
                      className="object-contain p-1"
                    />
                  </div>
                  <span className="hidden font-poppins text-sm font-semibold text-white/80 sm:inline">
                    MCP To The Moon
                  </span>
                </div>
              </div>

              <h2 className="font-poppins text-3xl font-bold leading-[1.05] tracking-[-0.03em] text-foreground sm:text-4xl lg:text-5xl">
                Let&apos;s push MCP{' '}
                <span className="bg-gradient-to-r from-[#187CF4] via-[#05A3FD] to-white bg-clip-text text-transparent">
                  to the moon.
                </span>
              </h2>

              <p className="max-w-[52ch] font-poppins text-base leading-relaxed text-white/65 sm:text-[17px]">
                NitroStack is teaming up with the{' '}
                <a
                  href="https://mcptothemoon.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-white underline decoration-[#05A3FD]/40 underline-offset-4 hover:text-[#9BD0FF]"
                >
                  MCP To The Moon
                </a>{' '}
                community to drop the <strong className="font-semibold text-white">MoonPack</strong>{' '}
                — the NitroStack creator program, reskinned for the crew shipping the next wave of
                MCP. Same builder rewards, same studio, same cloud — wrapped in moon-shaped energy.
              </p>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
                <Link
                  href="/mcptothemoon"
                  onClick={() =>
                    track('partnership_cta_clicked', {
                      source_page: '/',
                      source_section: 'moonshot_partnership',
                      destination: 'partnership_page',
                    })
                  }
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 font-poppins text-sm font-bold uppercase tracking-wider text-black transition-all hover:bg-[#187CF4] hover:text-white"
                >
                  Inside the partnership
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/moonpack"
                  onClick={() =>
                    track('partnership_cta_clicked', {
                      source_page: '/',
                      source_section: 'moonshot_partnership',
                      destination: 'moonpack',
                    })
                  }
                  className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 font-poppins text-sm font-bold uppercase tracking-wider text-white transition-all hover:border-[#05A3FD]/60 hover:bg-white/[0.08]"
                >
                  <Rocket className="h-4 w-4 text-[#9BD0FF]" />
                  Claim your MoonPack
                </Link>
                <a
                  href={PARTNER_DISCORD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    track('partnership_cta_clicked', {
                      source_page: '/',
                      source_section: 'moonshot_partnership',
                      destination: 'mcptothemoon_discord',
                    })
                  }
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#5865F2] px-6 py-3.5 font-poppins text-sm font-bold uppercase tracking-wider text-white transition-all hover:bg-[#4752C4]"
                >
                  <DiscordIcon className="h-4 w-4" />
                  Join community
                </a>
              </div>

              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#05A3FD]/25 bg-[#05A3FD]/[0.07] px-3 py-1.5 font-poppins text-[12px] font-semibold text-[#9BD0FF]">
                <GraduationCap className="h-3.5 w-3.5" aria-hidden />
                <span>New · University Program —</span>
                <Link
                  href="/university"
                  onClick={() =>
                    track('partnership_cta_clicked', {
                      source_page: '/',
                      source_section: 'moonshot_partnership',
                      destination: 'university',
                    })
                  }
                  className="underline underline-offset-4 hover:text-white"
                >
                  apply
                </Link>
                <span aria-hidden>·</span>
                <Link
                  href="/students-program"
                  onClick={() =>
                    track('partnership_cta_clicked', {
                      source_page: '/',
                      source_section: 'moonshot_partnership',
                      destination: 'students_program',
                    })
                  }
                  className="underline underline-offset-4 hover:text-white"
                >
                  nominate
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="relative grid grid-cols-2 gap-3 sm:gap-4">
                {[
                  {
                    label: 'Moonshot creators',
                    value: '500+',
                    sub: 'Already in MoonPack',
                  },
                  {
                    label: 'Free tokens',
                    value: '5M',
                    sub: 'On signup',
                  },
                  {
                    label: 'Build kit',
                    value: 'NitroStudio',
                    sub: 'Studio + Cloud + SDK',
                  },
                  {
                    label: 'Powered by',
                    value: 'NitroStack',
                    sub: 'Production MCP platform',
                  },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-md sm:p-5"
                  >
                    <p className="font-poppins text-[10px] font-semibold uppercase tracking-[0.16em] text-white/45">
                      {stat.label}
                    </p>
                    <p className="mt-2 font-poppins text-xl font-bold leading-tight text-white sm:text-2xl">
                      {stat.value}
                    </p>
                    <p className="mt-1 font-poppins text-[11px] text-white/55 sm:text-[12px]">
                      {stat.sub}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
