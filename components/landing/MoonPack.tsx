'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { DiscordIcon } from '@/components/ui/icons';
import { track } from '@/lib/posthog';
import { cn } from '@/lib/utils';
import { Container, Eyebrow, Heading, Lead, Section, ghostBtn, primaryBtn, BLUE_WASHES } from './primitives';

const PARTNER_LOGO = '/assets/mcp-to-the-moon_d8y1uj.png';
const PARTNER_DISCORD_URL = 'https://discord.gg/C25DjtV2R';

const STATS = [
  { value: '500+', label: 'Creators in MoonPack' },
  { value: '5M', label: 'Free tokens on signup' },
  { value: 'Studio', label: 'SDK, Studio, and Cloud included' },
  { value: 'Free', label: 'To join, no card needed' },
];

/**
 * Landing-page version of the NitroStack × MCP To The Moon band.
 * The shared MoonshotPartnership component stays as it is on other pages.
 */
export default function MoonPack() {
  const trackCta = (destination: string) => track('partnership_cta_clicked', { source_page: '/', source_section: 'moonshot_partnership', destination });

  return (
    <Section id="moonshot-partnership">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className={`relative overflow-hidden rounded-2xl p-5 sm:p-10 lg:p-14 ${BLUE_WASHES[2]}`}
        >
          {/* glass horizon rising behind the stats */}

          <div className="relative grid grid-cols-1 gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
            <div>
              <div className="flex items-center gap-3">
                <span className="relative h-9 w-9 overflow-hidden rounded-full bg-black">
                  <Image src="/logo.png" alt="NitroStack" fill sizes="36px" className="object-contain p-1.5" />
                </span>
                <span className="text-foreground/30">×</span>
                <span className="relative h-9 w-9 overflow-hidden rounded-full bg-black">
                  <Image src={PARTNER_LOGO} alt="MCP To The Moon" fill sizes="36px" className="object-contain p-0.5" />
                </span>
                <Eyebrow className="ml-1">Community partnership</Eyebrow>
              </div>

              <Heading className="mt-6">
                Let&apos;s push MCP <span className="text-[#1366D6]">to the moon</span>
              </Heading>
              <Lead className="mt-4 max-w-[52ch]">
                NitroStack and the{' '}
                <a href="https://mcptothemoon.com" target="_blank" rel="noopener noreferrer" className="text-foreground underline decoration-[#187CF4]/40 underline-offset-4 hover:text-[#1366D6]">
                  MCP To The Moon
                </a>{' '}
                community are building the next wave of MCP together. Claim the MoonPack to get the NitroStack creator program, free tokens,
                and the full build kit.
              </Lead>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link href="/moonpack" onClick={() => trackCta('moonpack')} className={primaryBtn}>
                  Claim your MoonPack
                </Link>
                <Link href="/mcptothemoon" onClick={() => trackCta('partnership_page')} className={ghostBtn}>
                  Inside the partnership <ArrowUpRight className="h-4 w-4" />
                </Link>
                <a
                  href={PARTNER_DISCORD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackCta('mcptothemoon_discord')}
                  className={cn(ghostBtn, 'hover:bg-[#5865F2]/[0.1] hover:text-[#5865F2] dark:hover:text-[#A5ACFF]')}
                >
                  <DiscordIcon className="h-4 w-4" /> Join the community
                </a>
              </div>

              <p className="mt-6 text-sm text-muted-foreground">
                New: University Program.{' '}
                <Link href="/university" onClick={() => trackCta('university')} className="text-[#1366D6] underline-offset-4 hover:underline dark:text-[#7FB8FF]">
                  Apply
                </Link>{' '}
                or{' '}
                <Link href="/students-program" onClick={() => trackCta('students_program')} className="text-[#1366D6] underline-offset-4 hover:underline dark:text-[#7FB8FF]">
                  nominate a student
                </Link>
                .
              </p>
            </div>

            <dl className="grid grid-cols-2 gap-3">
              {STATS.map((s) => (
                <div key={s.label} className="rounded-lg border border-border bg-card/80 p-5">
                  <dd className="font-poppins text-[1.75rem] font-normal leading-none tracking-[-0.03em] text-foreground">{s.value}</dd>
                  <dt className="mt-2 text-[13px] leading-snug text-muted-foreground">{s.label}</dt>
                </div>
              ))}
            </dl>
          </div>
        </motion.div>
      </Container>
    </Section>
  );
}
