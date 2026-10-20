'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, GraduationCap, Handshake, Rocket } from 'lucide-react';
import { DiscordIcon } from '@/components/ui/icons';
import { track } from '@/lib/posthog';

const PARTNER_LOGO = '/assets/mcp-to-the-moon_d8y1uj.png';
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

  const trackCta = (destination: string) =>
    track('partnership_cta_clicked', {
      source_page: '/',
      source_section: 'moonshot_partnership',
      destination,
    });

  const stats = [
    { label: 'Moonshot creators', value: '500+', sub: 'Already in MoonPack' },
    { label: 'Free tokens', value: '5M', sub: 'On signup' },
    { label: 'Build kit', value: 'NitroStudio', sub: 'Studio + Cloud + SDK' },
    { label: 'Powered by', value: 'NitroStack', sub: 'Production MCP platform' },
  ];

  return (
    <section
      id="moonshot-partnership"
      className={
        isSection
          ? 'relative w-full bg-background py-16 sm:py-24 border-t border-border/40'
          : 'relative w-full py-10'
      }
    >
      <div className="relative mx-auto w-full max-w-[1200px] px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-2xl border border-foreground/10 bg-foreground/[0.02] bg-[radial-gradient(55%_70%_at_0%_0%,rgba(24,124,244,0.10),transparent)] p-5 sm:p-10 lg:p-12 dark:border-white/10 dark:bg-white/[0.02]"
        >
          <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-center lg:gap-14">
            <div className="flex min-w-0 flex-col">
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-foreground/10 bg-foreground/[0.03] px-3.5 py-1.5 dark:border-white/10 dark:bg-white/[0.04]">
                <Handshake className="h-3.5 w-3.5 text-[#187CF4] dark:text-[#9BD0FF]" aria-hidden />
                <span className="font-poppins text-[11px] font-semibold uppercase tracking-[0.16em] text-[#187CF4] dark:text-[#9BD0FF]">
                  Exclusive partnership
                </span>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3">
                <div className="flex items-center gap-3">
                  <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-black ring-1 ring-foreground/10 dark:ring-white/15">
                    <Image
                      src="/logo.png"
                      alt="NitroStack"
                      fill
                      sizes="44px"
                      className="object-contain p-2"
                    />
                  </div>
                  <span className="hidden font-poppins text-sm font-semibold text-foreground/80 sm:inline">
                    NitroStack
                  </span>
                </div>
                <span aria-hidden className="font-poppins text-lg font-medium text-foreground/30">
                  ×
                </span>
                <div className="flex items-center gap-3">
                  <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-black ring-1 ring-foreground/10 dark:ring-white/15">
                    <Image
                      src={PARTNER_LOGO}
                      alt="MCP To The Moon"
                      fill
                      sizes="44px"
                      className="object-contain p-1"
                    />
                  </div>
                  <span className="hidden font-poppins text-sm font-semibold text-foreground/80 sm:inline">
                    MCP To The Moon
                  </span>
                </div>
              </div>

              <h2 className="mt-6 font-poppins text-3xl font-bold leading-tight tracking-[-0.03em] text-foreground sm:text-4xl">
                Let&apos;s push MCP{' '}
                <span className="text-[#187CF4] dark:text-sky-blue">to the moon.</span>
              </h2>

              <p className="mt-4 max-w-[54ch] font-poppins text-sm leading-relaxed text-foreground/60 sm:text-base dark:text-white/60">
                NitroStack is teaming up with the{' '}
                <a
                  href="https://mcptothemoon.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-foreground underline decoration-[#05A3FD]/50 underline-offset-4 hover:text-[#187CF4] dark:hover:text-[#9BD0FF]"
                >
                  MCP To The Moon
                </a>{' '}
                community to drop the <strong className="font-semibold text-foreground">MoonPack</strong>{' '}
                — the NitroStack creator program, reskinned for the crew shipping the next wave of
                MCP. Same builder rewards, same studio, same cloud — wrapped in moon-shaped energy.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <Link
                  href="/mcptothemoon"
                  onClick={() => trackCta('partnership_page')}
                  className="group inline-flex h-11 items-center justify-center gap-2 rounded-full bg-foreground px-6 font-poppins text-sm font-semibold text-background transition-colors hover:bg-[#187CF4] hover:text-white dark:bg-white dark:text-black dark:hover:bg-[#187CF4] dark:hover:text-white"
                >
                  Inside the partnership
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/moonpack"
                  onClick={() => trackCta('moonpack')}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-border bg-transparent px-6 font-poppins text-sm font-semibold text-foreground transition-colors hover:border-[#187CF4] hover:bg-[#187CF4] hover:text-white"
                >
                  <Rocket className="h-4 w-4" aria-hidden />
                  Claim your MoonPack
                </Link>
                <a
                  href={PARTNER_DISCORD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackCta('mcptothemoon_discord')}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-border bg-transparent px-6 font-poppins text-sm font-semibold text-foreground transition-colors hover:border-[#5865F2] hover:bg-[#5865F2] hover:text-white"
                >
                  <DiscordIcon className="h-4 w-4" />
                  Join community
                </a>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 font-poppins text-xs font-medium text-foreground/60 dark:text-white/60">
                <GraduationCap className="h-4 w-4 text-[#187CF4] dark:text-[#9BD0FF]" aria-hidden />
                <span>New · University Program —</span>
                <Link
                  href="/university"
                  onClick={() => trackCta('university')}
                  className="inline-flex min-h-8 items-center font-semibold text-[#187CF4] underline underline-offset-4 hover:text-foreground dark:text-[#9BD0FF]"
                >
                  apply
                </Link>
                <span aria-hidden>·</span>
                <Link
                  href="/students-program"
                  onClick={() => trackCta('students_program')}
                  className="inline-flex min-h-8 items-center font-semibold text-[#187CF4] underline underline-offset-4 hover:text-foreground dark:text-[#9BD0FF]"
                >
                  nominate
                </Link>
              </div>
            </div>

            <dl className="grid min-w-0 grid-cols-1 overflow-hidden rounded-xl border border-foreground/10 bg-background/40 sm:grid-cols-2 dark:border-white/10">
              {stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className={[
                    'p-5 sm:p-6',
                    i < stats.length - 1 ? 'border-b border-foreground/10 dark:border-white/10' : '',
                    i >= 2 ? 'sm:border-b-0' : '',
                    i % 2 === 0 ? 'sm:border-r sm:border-foreground/10 sm:dark:border-white/10' : '',
                  ].join(' ')}
                >
                  <dt className="font-poppins text-[11px] font-semibold uppercase tracking-[0.16em] text-foreground/50 dark:text-white/50">
                    {stat.label}
                  </dt>
                  <dd className="mt-2 font-poppins text-2xl lg:text-xl xl:text-2xl font-bold leading-tight tracking-[-0.02em] text-foreground">
                    {stat.value}
                  </dd>
                  <dd className="mt-1 font-poppins text-xs text-foreground/60 dark:text-white/60">
                    {stat.sub}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
