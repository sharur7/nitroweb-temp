'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Building2, GraduationCap, Mic2, Rocket, ShieldCheck, Sparkles, Zap } from 'lucide-react';
import { DiscordIcon } from '@/components/ui/icons';
import { LANDING_KEYFRAMES } from '@/components/landing/keyframes';
import { SKY } from '@/components/landing/GlassOrb';
import { BLUE_WASHES, CardTitle, Container, Eyebrow, Heading, IconChip, Lead, Section, ghostBtn, glowCard, plainCard, primaryBtn } from '@/components/landing/primitives';
import { track } from '@/lib/posthog';
import { cn } from '@/lib/utils';
import { SpeakerClipMarquee } from '@/app/mcptothemoonspeakers/SpeakerClipMarquee';

const PARTNER_LOGO = '/assets/mcp-to-the-moon_d8y1uj.png';
const PARTNER_URL = 'https://mcptothemoon.com';
const PARTNER_DISCORD_URL = 'https://discord.gg/C25DjtV2R';

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const discordBtn =
  'inline-flex h-11 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#5865F2] px-6 font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-white transition-[background-color,transform] duration-200 hover:-translate-y-px hover:bg-[#4752C4] active:scale-[0.98]';

const PILLARS = [
  {
    icon: Rocket,
    title: 'MoonPack creator program',
    description:
      'Every MCP To The Moon member can now claim a MoonPack: the NitroStack creator pass with starter tokens, leaderboard placement, and ready-to-ship MCP idea slots.',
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
  { when: 'Now', title: 'MoonPack opens for the community', description: 'Every existing MCP To The Moon member can claim their MoonPack and the NitroStack creator kit on day one.' },
  { when: 'Next', title: 'Co-built showcase sessions', description: 'Speakers from the Summit walk through their MCP server live, deployed on NitroCloud, debugged in NitroStudio.' },
  { when: 'Soon', title: 'Moonshot grant for top builders', description: 'A shortlist of MoonPack creators receive direct support: credits, dev review hours, and joint launch placement.' },
];

const CAMPUS = [
  { big: 'Workshop', sub: 'Open to every student' },
  { big: 'Buildathon', sub: 'Ship a real MCP' },
  { big: 'Free', sub: 'Frontier model credits' },
  { big: 'Hire', sub: 'Internship fast-track' },
];

const cta = (section: string, destination: string) => () => track('partnership_cta_clicked', { source_page: '/mcptothemoon', source_section: section, destination });

export default function McpToTheMoonPartnership() {
  return (
    <main className="relative isolate overflow-x-clip font-poppins text-foreground">
      <style>{LANDING_KEYFRAMES}</style>

      {/* Hero */}
      <section className="relative w-full pb-16 pt-28 sm:pb-20 sm:pt-36">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }}>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#187CF4]/10 px-3.5 py-1 text-xs font-medium text-[#1366D6] dark:text-[#9BD0FF]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden />
                Partnership
              </span>
              <Heading as="h1" size="xl" className="mt-6 text-[2.2rem]! sm:text-[2.9rem]! md:text-[3.2rem]!">
                NitroStack &amp; MCP To The Moon are pushing MCP{' '}
                <span className="text-[#1366D6] dark:text-[#7FB8FF]">all the way up</span>
              </Heading>
              <Lead className="mt-5 max-w-[54ch]">
                The{' '}
                <a href={PARTNER_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-foreground underline decoration-[#187CF4]/40 underline-offset-4 hover:text-[#1366D6]">
                  MCP To The Moon
                </a>{' '}
                community brings the builders, summits, and momentum. NitroStack brings the production MCP platform: SDK, Studio, and Cloud. Together we&apos;re
                launching MoonPack, a creator program for the people shipping the next generation of MCP apps.
              </Lead>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link href="/moonpack" onClick={cta('hero', 'moonpack')} className={primaryBtn}>
                  Claim your MoonPack <ArrowRight className="h-4 w-4" />
                </Link>
                <a href={PARTNER_DISCORD_URL} target="_blank" rel="noopener noreferrer" onClick={cta('hero', 'mcptothemoon_discord')} className={discordBtn}>
                  <DiscordIcon className="h-4 w-4" />
                  Join the community
                </a>
                <a href={PARTNER_URL} target="_blank" rel="noopener noreferrer" onClick={cta('hero', 'mcptothemoon_site')} className={ghostBtn}>
                  Visit MCP To The Moon <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>

            {/* Partner lockup */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
              className={cn('relative flex aspect-[5/4] items-center justify-center overflow-hidden rounded-2xl p-6 sm:aspect-[5/3.6]', SKY)}
            >
              <div className="relative flex items-center gap-4 sm:gap-6">
                <span className="relative flex h-20 w-20 items-center justify-center rounded-3xl bg-white shadow-[0_20px_40px_-20px_rgba(19,102,214,0.6)] sm:h-24 sm:w-24 dark:bg-[oklch(0.22_0.02_260)]">
                  <Image src="/logo.png" alt="NitroStack" fill sizes="96px" className="object-contain p-4" />
                </span>
                <span aria-hidden className="text-3xl font-light text-white/90">
                  ×
                </span>
                <span className="relative flex h-20 w-20 items-center justify-center overflow-hidden rounded-3xl bg-black shadow-[0_20px_40px_-20px_rgba(19,102,214,0.6)] sm:h-24 sm:w-24">
                  <Image src={PARTNER_LOGO} alt="MCP To The Moon" fill sizes="96px" className="object-contain p-2" />
                </span>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Pillars */}
      <Section id="partnership">
        <Container>
          <div className="max-w-2xl">
            <Eyebrow>What the partnership brings</Eyebrow>
            <Heading className="mt-3">A creator program with a production platform behind it</Heading>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-3">
            {PILLARS.map((p, i) => (
              <motion.article
                key={p.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: EASE }}
                className={cn(i === 0 ? glowCard : plainCard, 'rounded-2xl p-6 sm:p-7')}
              >
                <IconChip icon={p.icon} className="rounded-full" />
                <CardTitle className="mt-6">{p.title}</CardTitle>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
              </motion.article>
            ))}
          </div>
        </Container>
      </Section>

      {/* Speakers */}
      <Section id="speakers">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#187CF4]/10 px-3.5 py-1 text-xs font-medium text-[#1366D6] dark:text-[#9BD0FF]">
              <Mic2 className="h-3.5 w-3.5" aria-hidden />
              The community speaks
            </span>
            <Heading className="mt-4">Summit speakers calling builders to the moon</Heading>
            <Lead className="mx-auto mt-4 max-w-xl">Industry leaders from the MCP To The Moon summit, on camera, inviting you in. Tap any clip to play.</Lead>
          </div>
        </Container>
        <div className="mt-8">
          <SpeakerClipMarquee title="" subtitle="" tag="MCP Summit" maxWidth="1320px" />
        </div>
      </Section>

      {/* Roadmap */}
      <Section id="roadmap">
        <Container>
          <div className="max-w-2xl">
            <Eyebrow>Roadmap</Eyebrow>
            <Heading className="mt-3">What&apos;s shipping with this partnership</Heading>
            <Lead className="mt-4 max-w-xl">A live roadmap of what NitroStack and the MCP To The Moon community are unlocking together.</Lead>
          </div>
          <ol className="relative mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
            {TIMELINE.map((item, i) => (
              <motion.li
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: EASE }}
                className={cn(plainCard, 'rounded-2xl p-6')}
              >
                <span
                  className={cn(
                    'inline-flex items-center rounded-full px-3 py-0.5 text-xs font-medium',
                    i === 0 ? 'bg-[#187CF4] text-white' : 'bg-[#187CF4]/10 text-[#1366D6] dark:text-[#9BD0FF]'
                  )}
                >
                  {item.when}
                </span>
                <CardTitle className="mt-5">{item.title}</CardTitle>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
              </motion.li>
            ))}
          </ol>
        </Container>
      </Section>

      {/* University */}
      <Section id="university">
        <Container>
          <div className={cn('grid grid-cols-1 gap-10 rounded-2xl p-7 sm:p-10 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:p-14', BLUE_WASHES[1])}>
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3.5 py-1 text-xs font-medium text-[#1366D6] dark:bg-white/10 dark:text-[#9BD0FF]">
                <GraduationCap className="h-3.5 w-3.5" aria-hidden />
                University program
              </span>
              <Heading size="md" className="mt-5">
                Bring this partnership to your campus
              </Heading>
              <Lead className="mt-4">
                We&apos;re bringing the NitroStack × MCP To The Moon workshop and buildathon to universities everywhere. Faculty can apply directly; students can
                nominate their campus.
              </Lead>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/university" onClick={cta('university_program', 'university')} className={primaryBtn}>
                  <Building2 className="h-4 w-4" />
                  Apply as a university
                </Link>
                <Link href="/students-program" onClick={cta('university_program', 'students_program')} className={ghostBtn}>
                  Nominate your university <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
            <ul className="grid grid-cols-2 gap-3">
              {CAMPUS.map((item) => (
                <li key={item.big} className="rounded-2xl bg-white/85 p-5 dark:bg-white/[0.06]">
                  <p className="text-lg font-medium leading-tight text-foreground">{item.big}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{item.sub}</p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      {/* Final CTA */}
      <section className="relative w-full py-16 sm:py-24">
        <Container>
          <div className={`relative overflow-hidden rounded-2xl px-4 py-14 text-center sm:px-6 sm:py-20 ${BLUE_WASHES[0]}`}>
            <div className="relative mx-auto max-w-2xl rounded-2xl bg-background/95 px-6 py-10 sm:px-12 sm:py-12">
              <Heading className="mx-auto max-w-xl">Ready to push MCP to the moon?</Heading>
              <Lead className="mx-auto mt-4 max-w-md">Claim your MoonPack to join the program, or jump straight into the NitroStack creator pass.</Lead>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
                <Link href="/moonpack" onClick={cta('final_cta', 'moonpack')} className={primaryBtn}>
                  Claim your MoonPack
                </Link>
                <a href={PARTNER_DISCORD_URL} target="_blank" rel="noopener noreferrer" onClick={cta('final_cta', 'mcptothemoon_discord')} className={discordBtn}>
                  <DiscordIcon className="h-4 w-4" />
                  Join the community
                </a>
                <Link href="/pass" onClick={cta('final_cta', 'pass')} className={ghostBtn}>
                  Creator pass <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
