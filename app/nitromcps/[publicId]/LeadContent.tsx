'use client';

import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Bot,
  CalendarClock,
  CheckCircle2,
  Cloud,
  Coins,
  Download,
  ExternalLink,
  Expand,
  Loader2,
  PlugZap,
  Rocket,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  X,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { track } from '@/lib/posthog';
import { formatStarCount } from '@/lib/github-repo';
import { formatDownloadCount } from '@/lib/npm-downloads';
import type { PublicLead } from './page';

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const CALENDLY_URL = 'https://calendly.com/abhishek-nitrostack/nitrostack-meet';

type LightboxAsset = { type: 'image' | 'video'; src: string; alt: string };

function BrandMark({ className = 'h-7' }: { className?: string }) {
  return (
    <span className="flex items-center gap-2">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo.png" alt="NitroStack" className={`${className} w-auto`} />
      <span className="font-poppins text-sm font-bold tracking-tight text-white">
        NitroStack
      </span>
    </span>
  );
}

const AGENTS = ['ChatGPT', 'Claude', 'Cursor', 'GitHub Copilot', 'Perplexity'];

const PARTNERS = [
  { src: '/assets/startup-partners/cloudflare-ar21.svg', alt: 'Cloudflare' },
  { src: '/assets/startup-partners/gcp-svgrepo-com.svg', alt: 'Google Cloud' },
  { src: '/assets/startup-partners/MongoDB_White.svg', alt: 'MongoDB' },
];

const OFFERS = [
  {
    icon: Coins,
    title: 'Free AI credits',
    description: 'Credits to run and test the integration end to end — on us.',
  },
  {
    icon: Cloud,
    title: 'Free cloud for testing',
    description: 'Your MCP server hosted on NitroStack Cloud while you evaluate.',
  },
  {
    icon: Sparkles,
    title: 'PoC in under 7 days',
    description: 'One high-impact workflow, from blueprint to a working demo in under a week.',
  },
  {
    icon: ShieldCheck,
    title: 'No commitments',
    description: 'No contract, no card. Keep what we build, walk away anytime.',
  },
];

interface Props {
  lead: PublicLead;
  apiBase: string;
  githubStars: number | null;
  npmDownloads: number | null;
}

export default function LeadContent({
  lead,
  apiBase,
  githubStars,
  npmDownloads,
}: Props) {
  const [requesting, setRequesting] = useState(false);
  const [requested, setRequested] = useState(
    lead.stage === 'meeting_requested_web',
  );
  const [error, setError] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<LightboxAsset | null>(null);
  const [heroVideoReady, setHeroVideoReady] = useState(false);

  const openLightbox = useCallback((asset: LightboxAsset) => {
    setLightbox(asset);
    track('lead_page_artifact_expand', { asset: asset.type });
  }, []);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [lightbox]);

  const company = lead.companyName;
  const greeting = lead.contactFirstName ? `Hi ${lead.contactFirstName},` : 'Hello,';

  const specUrl = lead.mcpSpecImageUrl
    ? `/mcpspec/${lead.publicId}?asset=spec`
    : null;
  const archUrl = lead.architectureUrl
    ? `/mcpspec/${lead.publicId}?asset=architecture`
    : null;
  const videoUrl = lead.mcpVideoUrl
    ? `/mcpspec/${lead.publicId}?asset=video`
    : null;
  const hasArtifacts = Boolean(specUrl || archUrl || videoUrl);

  const STATS = [
    githubStars != null && githubStars > 0
      ? { icon: Star, value: formatStarCount(githubStars), label: 'GitHub stars' }
      : null,
    npmDownloads != null && npmDownloads > 0
      ? { icon: Download, value: formatDownloadCount(npmDownloads), label: 'npm installs' }
      : null,
  ].filter(Boolean) as { icon: typeof Star; value: string; label: string }[];

  const BENEFITS = [
    {
      icon: Bot,
      title: `A new front door for ${company}`,
      description: `Hundreds of millions of people now work inside ChatGPT, Claude, and Cursor. As an MCP server, ${company} becomes a tool they call without ever leaving those apps.`,
    },
    {
      icon: PlugZap,
      title: 'Zero engineering lift',
      description: `We design and host the MCP layer on top of your existing API. No rebuild, no new SDK for your team to maintain. You review it, we ship it.`,
    },
    {
      icon: TrendingUp,
      title: 'Deeper, stickier usage',
      description: `Agents chain multi-step workflows against ${company} — turning one-off calls into automated, high-frequency usage embedded in your customers' stack.`,
    },
    {
      icon: ShieldCheck,
      title: 'Production-grade by design',
      description: `Auth, rate limits, observability, and scaling handled on NitroStack Cloud — backed by Cloudflare and Google Cloud.`,
    },
  ];

  const handleSchedule = async (): Promise<void> => {
    setError(null);
    setRequesting(true);
    try {
      track('meeting_requested_web', { publicId: lead.publicId });
      const res = await fetch(
        `${apiBase}/public/leads/${lead.publicId}/request-meeting`,
        { method: 'POST' },
      );
      if (!res.ok) throw new Error('Request failed');
      setRequested(true);
    } catch {
      setError('Something went wrong. Please use the Calendly link below.');
      setRequested(true);
    } finally {
      setRequesting(false);
    }
  };

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#05070d] text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[720px] bg-[radial-gradient(60%_60%_at_50%_-10%,rgba(24,124,244,0.22),transparent_70%)]"
      />

      {/* Sticky top bar */}
      <header className="sticky top-0 z-40 border-b border-white/5 bg-[#05070d]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 w-full max-w-[1200px] items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <BrandMark className="h-7" />
            <span className="hidden h-4 w-px bg-white/15 sm:block" />
            <span className="hidden font-poppins text-xs font-medium text-white/50 sm:block">
              Prepared for {company}
            </span>
          </div>
          <a href="#schedule" onClick={() => track('lead_page_cta_click', { where: 'topbar' })}>
            <Button className="h-9 gap-1.5 rounded-full bg-white px-4 font-poppins text-xs font-semibold text-black hover:bg-zinc-200">
              Book a call
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative px-4 pt-16 sm:px-6 sm:pt-24">
        <div className="mx-auto grid w-full max-w-[1200px] items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="inline-flex items-center gap-2 rounded-full border border-[#187CF4]/30 bg-[#187CF4]/10 px-3 py-1"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#05A3FD] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#05A3FD]" />
              </span>
              <span className="font-poppins text-[11px] font-bold uppercase tracking-[0.14em] text-[#9BD0FF]">
                Architected for you · PoC in under 7 days
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: EASE }}
              className="mt-5 font-poppins text-4xl font-bold leading-[1.04] tracking-[-0.03em] sm:text-6xl"
            >
              Make {company}{' '}
              <span className="bg-gradient-to-r from-[#9BD0FF] via-[#05A3FD] to-[#187CF4] bg-clip-text text-transparent">
                usable by AI agents.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: EASE }}
              className="mt-5 max-w-xl font-poppins text-base leading-relaxed text-white/70 sm:text-lg"
            >
              {greeting} we didn&apos;t send a pitch — we architected one. Here&apos;s a
              concrete MCP integration blueprint for one of {company}&apos;s core
              workflows, and we can ship a working proof-of-concept in under 7 days —
              so agents like ChatGPT and Claude can drive your product directly.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18, ease: EASE }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a href="#schedule" onClick={() => track('lead_page_cta_click', { where: 'hero' })}>
                <Button className="h-12 gap-2 rounded-full bg-white px-6 font-poppins text-sm font-semibold text-black hover:bg-zinc-200">
                  Book a 30-min call
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </a>
              {hasArtifacts && (
                <a href="#built">
                  <Button
                    variant="outline"
                    className="h-12 gap-2 rounded-full border-white/15 bg-transparent px-6 font-poppins text-sm font-semibold text-white hover:bg-white/5"
                  >
                    See the blueprint
                  </Button>
                </a>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.28, ease: EASE }}
              className="mt-8"
            >
              <p className="font-poppins text-[11px] font-semibold uppercase tracking-[0.16em] text-white/35">
                Ready for the agents your customers already use
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {AGENTS.map((a) => (
                  <span
                    key={a}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-poppins text-xs text-white/70"
                  >
                    {a}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Hero visual: live spec preview */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
            className="relative"
          >
            <div className="absolute -inset-4 -z-10 rounded-[28px] bg-gradient-to-br from-[#187CF4]/20 to-transparent blur-2xl" />
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] shadow-2xl backdrop-blur-md">
              <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="ml-2 font-poppins text-[11px] text-white/40">
                  {company.toLowerCase().replace(/\s+/g, '')}.mcp
                </span>
              </div>
              {videoUrl ? (
                <button
                  type="button"
                  onClick={() =>
                    openLightbox({
                      type: 'video',
                      src: videoUrl,
                      alt: `${company} demo`,
                    })
                  }
                  className="group relative block w-full cursor-pointer"
                >
                  <video
                    src={videoUrl}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                    onCanPlay={() => setHeroVideoReady(true)}
                    onLoadedData={() => setHeroVideoReady(true)}
                    className="block aspect-video w-full bg-[#070b12] object-cover"
                  />
                  <AnimatePresence>
                    {!heroVideoReady && <VideoLoader company={company} />}
                  </AnimatePresence>
                  {heroVideoReady && <ExpandHint label="Play with sound" />}
                </button>
              ) : specUrl ? (
                <button
                  type="button"
                  onClick={() =>
                    openLightbox({
                      type: 'image',
                      src: specUrl,
                      alt: `${company} MCP spec`,
                    })
                  }
                  className="group relative block w-full cursor-pointer"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={specUrl}
                    alt={`${company} MCP spec`}
                    className="block max-h-[420px] w-full object-cover object-top"
                  />
                  <ExpandHint label="Click to expand" />
                </button>
              ) : (
                <div className="flex aspect-[4/3] flex-col items-center justify-center gap-3 p-8 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-black/40">
                    <Rocket className="h-6 w-6 text-[#9BD0FF]" aria-hidden />
                  </div>
                  <p className="font-poppins text-sm text-white/60">
                    Your integration blueprint is being finalised. Book a call and
                    we&apos;ll walk you through it live.
                  </p>
                </div>
              )}
            </div>
            <div className="absolute -bottom-4 -left-4 hidden items-center gap-2 rounded-xl border border-white/10 bg-[#0a0e17] px-4 py-2.5 shadow-xl sm:flex">
              <CheckCircle2 className="h-4 w-4 text-[#2AB5A5]" />
              <span className="font-poppins text-xs font-medium text-white/80">
                Designed specifically for {company}
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="relative px-4 py-20 sm:px-6 sm:py-28">
        <div className="mx-auto w-full max-w-[1200px]">
          <div className="max-w-3xl">
            <p className="font-poppins text-[11px] font-bold uppercase tracking-[0.18em] text-[#9BD0FF]">
              Why this matters for {company}
            </p>
            <h2 className="mt-3 font-poppins text-3xl font-bold leading-[1.1] tracking-[-0.025em] sm:text-4xl">
              Being agent-ready is the next distribution channel.
            </h2>
            <p className="mt-4 font-poppins text-base leading-relaxed text-white/60">
              The teams winning right now are the ones whose products agents can
              actually use. Here&apos;s what an MCP layer unlocks for {company}.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-5">
            {BENEFITS.map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: (i % 2) * 0.06, ease: EASE }}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md transition-colors hover:border-[#187CF4]/40 sm:p-7"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-[#187CF4]/20 to-transparent">
                  <b.icon className="h-5 w-5 text-[#9BD0FF]" aria-hidden />
                </div>
                <h3 className="mt-5 font-poppins text-lg font-bold tracking-tight">
                  {b.title}
                </h3>
                <p className="mt-2 font-poppins text-sm leading-relaxed text-white/65">
                  {b.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What we built (walkthrough) */}
      {hasArtifacts && (
        <section id="built" className="relative px-4 py-4 sm:px-6">
          <div className="mx-auto w-full max-w-[1200px] space-y-6">
            <div className="max-w-3xl">
              <p className="font-poppins text-[11px] font-bold uppercase tracking-[0.18em] text-[#9BD0FF]">
                What we&apos;ve designed for you
              </p>
              <h2 className="mt-3 font-poppins text-3xl font-bold leading-[1.1] tracking-[-0.025em] sm:text-4xl">
                A concrete blueprint, not a slide deck.
              </h2>
            </div>

            {specUrl && (
              <ArtifactBlock
                index={1}
                eyebrow="MCP tool spec"
                title="The tools we'd expose"
                caption={`Every action an agent could take inside ${company}, mapped to your real API.`}
              >
                <PreviewMedia
                  asset={{ type: 'image', src: specUrl, alt: `${company} MCP spec` }}
                  onExpand={openLightbox}
                  company={company}
                />
              </ArtifactBlock>
            )}

            {archUrl && (
              <ArtifactBlock
                index={2}
                eyebrow="Architecture"
                title="How it fits together"
                caption="A secure, hosted MCP layer that sits in front of your product. Nothing new to run on your side."
              >
                <PreviewMedia
                  asset={{
                    type: 'image',
                    src: archUrl,
                    alt: `${company} architecture`,
                  }}
                  onExpand={openLightbox}
                  company={company}
                />
              </ArtifactBlock>
            )}

            {videoUrl && (
              <ArtifactBlock
                index={specUrl && archUrl ? 3 : specUrl || archUrl ? 2 : 1}
                eyebrow="Concept demo"
                title="See how an agent would drive it"
                caption={`A walkthrough of how an AI agent would complete a ${company} workflow, hands-free.`}
              >
                <PreviewMedia
                  asset={{ type: 'video', src: videoUrl, alt: `${company} demo` }}
                  onExpand={openLightbox}
                  company={company}
                />
              </ArtifactBlock>
            )}
          </div>
        </section>
      )}

      {/* Proof strip */}
      <section className="relative px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto w-full max-w-[1200px]">
          <div className="rounded-3xl border border-white/10 bg-white/[0.02] px-6 py-10 backdrop-blur-md sm:px-10">
            <p className="text-center font-poppins text-[11px] font-semibold uppercase tracking-[0.18em] text-white/40">
              Open-source and battle-tested
            </p>

            {/* Credibility metrics */}
            {STATS.length > 0 && (
              <>
                <div
                  className={`mx-auto mt-8 grid max-w-md grid-cols-1 gap-6 ${
                    STATS.length === 1 ? 'sm:grid-cols-1' : 'sm:grid-cols-2'
                  }`}
                >
                  {STATS.map((s) => (
                    <div
                      key={s.label}
                      className="flex flex-col items-center gap-1.5 text-center"
                    >
                      <s.icon className="h-5 w-5 text-[#9BD0FF]" aria-hidden />
                      <span className="font-poppins text-3xl font-black tracking-tight text-white sm:text-4xl">
                        {s.value}
                      </span>
                      <span className="font-poppins text-xs font-medium uppercase tracking-[0.12em] text-white/45">
                        {s.label}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mx-auto mt-8 h-px max-w-md bg-white/10" />
              </>
            )}

            <p className="mt-8 text-center font-poppins text-[11px] font-semibold uppercase tracking-[0.18em] text-white/40">
              Runs on infrastructure you already trust
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
              {PARTNERS.map((p) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={p.alt}
                  src={p.src}
                  alt={p.alt}
                  className="h-7 w-auto opacity-70 transition-opacity hover:opacity-100 sm:h-8"
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Offer */}
      <section className="relative px-4 py-4 sm:px-6">
        <div className="mx-auto w-full max-w-[1200px]">
          <div className="mb-8 max-w-3xl">
            <p className="font-poppins text-[11px] font-bold uppercase tracking-[0.18em] text-[#9BD0FF]">
              The offer
            </p>
            <h2 className="mt-3 font-poppins text-3xl font-bold leading-[1.1] tracking-[-0.025em] sm:text-4xl">
              Everything you need to try it — free.
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {OFFERS.map((offer, i) => (
              <motion.div
                key={offer.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: (i % 4) * 0.05, ease: EASE }}
                className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-black/40">
                  <offer.icon className="h-5 w-5 text-[#9BD0FF]" aria-hidden />
                </div>
                <h3 className="mt-5 font-poppins text-base font-bold tracking-tight">
                  {offer.title}
                </h3>
                <p className="mt-2 font-poppins text-sm leading-relaxed text-white/65">
                  {offer.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section id="schedule" className="relative px-4 py-20 sm:px-6 sm:py-28">
        <div className="mx-auto w-full max-w-[1200px]">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-8 backdrop-blur-md sm:p-14">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gradient-to-br from-[#187CF4] to-[#05A3FD] opacity-25 blur-3xl"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-32 -left-16 h-72 w-72 rounded-full bg-gradient-to-br from-[#7B61FF] to-[#187CF4] opacity-15 blur-3xl"
            />
            <div className="relative max-w-2xl">
              <p className="font-poppins text-[11px] font-bold uppercase tracking-[0.18em] text-[#9BD0FF]">
                Ready when you are
              </p>
              <h2 className="mt-3 font-poppins text-3xl font-bold leading-[1.08] tracking-[-0.025em] sm:text-[40px]">
                Let&apos;s take {company} live with agents.
              </h2>
              <p className="mt-4 font-poppins text-base leading-relaxed text-white/70 sm:text-lg">
                Book 30 minutes. We&apos;ll walk through the blueprint, tailor it to
                your workflow, and map the fastest path to a proof-of-concept in
                under 7 days — no commitment required.
              </p>

              {!requested ? (
                <div className="mt-8">
                  <Button
                    onClick={handleSchedule}
                    disabled={requesting}
                    className="h-12 gap-2 rounded-full bg-white px-7 font-poppins text-sm font-semibold text-black hover:bg-zinc-200"
                  >
                    {requesting ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <CalendarClock className="h-4 w-4" />
                    )}
                    Schedule my call
                  </Button>
                  <p className="mt-3 font-poppins text-xs text-white/40">
                    Takes 15 seconds · We&apos;ll follow up with a time that works.
                  </p>
                </div>
              ) : (
                <div className="mt-8 space-y-3">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#2AB5A5]/25 bg-[#2AB5A5]/10 px-4 py-2 font-poppins text-sm text-[#2AB5A5]">
                    <CheckCircle2 className="h-4 w-4" />
                    You&apos;re all set — pick a time below.
                  </div>
                  <div>
                    <a
                      href={CALENDLY_URL}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => track('lead_page_calendly_open', { publicId: lead.publicId })}
                    >
                      <Button className="h-12 gap-2 rounded-full bg-[#187CF4] px-6 font-poppins text-sm font-semibold text-white hover:bg-[#1069d6]">
                        Open Calendly
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </a>
                  </div>
                  {error && (
                    <p className="font-poppins text-xs text-white/50">{error}</p>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-center gap-2 opacity-60 sm:flex-row sm:gap-3">
            <BrandMark className="h-5" />
            <span className="hidden h-4 w-px bg-white/15 sm:block" />
            <span className="font-poppins text-[11px] uppercase tracking-[0.18em] text-white/40">
              Make your APIs usable by AI agents
            </span>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-8"
            onClick={() => setLightbox(null)}
          >
            <button
              type="button"
              aria-label="Close"
              onClick={() => setLightbox(null)}
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.25, ease: EASE }}
              className="max-h-[88vh] w-full max-w-5xl overflow-auto rounded-2xl border border-white/10 bg-[#0a0e17]"
              onClick={(e) => e.stopPropagation()}
            >
              {lightbox.type === 'video' ? (
                <video
                  src={lightbox.src}
                  controls
                  autoPlay
                  playsInline
                  className="h-auto w-full"
                />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={lightbox.src} alt={lightbox.alt} className="h-auto w-full" />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

/**
 * Engaging loader shown over a video frame while it buffers (can be 5-10s).
 * Animated orbiting agent nodes + rotating status lines keep attention so the
 * viewer stays long enough to watch the demo play.
 */
function VideoLoader({ company }: { company: string }) {
  const messages = [
    `Connecting ${company}'s API…`,
    'Exposing actions as agent tools…',
    'Spinning up the live demo…',
    'Handing the keys to the agent…',
  ];
  const orbit = ['ChatGPT', 'Claude', 'Cursor'];
  const [i, setI] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const t = setInterval(
      () => setI((prev) => (prev + 1) % messages.length),
      1500,
    );
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [messages.length]);

  // Render only after mount: the orbit chips feed full-precision floats through
  // framer-motion's transform, which SSR and the client round differently and
  // triggers a hydration mismatch. Mounting client-side sidesteps it entirely.
  if (!mounted) return null;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: EASE }}
      className="absolute inset-0 flex flex-col items-center justify-center gap-6 overflow-hidden bg-[#070b12] p-6 text-center"
    >
      {/* ambient grid */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.18) 1px, transparent 0)',
          backgroundSize: '26px 26px',
          maskImage:
            'radial-gradient(ellipse at center, black 20%, transparent 75%)',
        }}
      />

      {/* Orbiting nodes around a pulsing core */}
      <div className="relative flex h-32 w-32 items-center justify-center">
        {[0, 1, 2].map((r) => (
          <motion.span
            key={r}
            aria-hidden
            className="absolute rounded-full border border-[#187CF4]/30"
            style={{ width: 48 + r * 34, height: 48 + r * 34 }}
            animate={{ opacity: [0.15, 0.5, 0.15], scale: [0.96, 1.04, 0.96] }}
            transition={{
              duration: 2.4,
              delay: r * 0.3,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}

        {/* rotating ring carrying the agent chips */}
        <motion.div
          className="absolute h-[116px] w-[116px]"
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        >
          {orbit.map((label, idx) => {
            const angle = (idx / orbit.length) * Math.PI * 2;
            const radius = 58;
            const x = Math.round(Math.cos(angle) * radius);
            const y = Math.round(Math.sin(angle) * radius);
            return (
              <motion.span
                key={label}
                className="absolute left-1/2 top-1/2 whitespace-nowrap rounded-full border border-white/15 bg-[#0a0e17] px-2 py-0.5 font-poppins text-[9px] font-semibold text-white/80"
                style={{ x: x - 20, y: y - 8 }}
                animate={{ rotate: -360 }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              >
                {label}
              </motion.span>
            );
          })}
        </motion.div>

        {/* pulsing core */}
        <motion.div
          className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-[#187CF4]/40 bg-gradient-to-br from-[#187CF4]/30 to-transparent"
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="" className="h-6 w-6" />
        </motion.div>
      </div>

      {/* rotating status line */}
      <div className="relative h-5">
        <AnimatePresence mode="wait">
          <motion.p
            key={i}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="font-poppins text-sm font-medium text-white/80"
          >
            {messages[i]}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* indeterminate progress bar */}
      <div className="relative h-1 w-48 overflow-hidden rounded-full bg-white/10">
        <motion.span
          className="absolute inset-y-0 w-1/3 rounded-full bg-gradient-to-r from-transparent via-[#05A3FD] to-transparent"
          animate={{ x: ['-120%', '360%'] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
    </motion.div>
  );
}

/** Hover affordance overlaid on a clickable preview. */
function ExpandHint({ label }: { label: string }) {
  return (
    <span className="pointer-events-none absolute inset-0 flex items-end justify-end p-3">
      <span className="flex items-center gap-1.5 rounded-full border border-white/15 bg-black/60 px-3 py-1.5 font-poppins text-[11px] font-medium text-white/90 opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100">
        <Expand className="h-3.5 w-3.5" />
        {label}
      </span>
    </span>
  );
}

/** Constrained, clickable artifact preview that opens the lightbox. */
function PreviewMedia({
  asset,
  onExpand,
  company,
}: {
  asset: LightboxAsset;
  onExpand: (asset: LightboxAsset) => void;
  company: string;
}) {
  const [videoReady, setVideoReady] = useState(false);
  return (
    <button
      type="button"
      onClick={() => onExpand(asset)}
      className="group relative block w-full cursor-pointer overflow-hidden rounded-xl border border-white/10"
    >
      {asset.type === 'video' ? (
        <>
          <video
            src={asset.src}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            onCanPlay={() => setVideoReady(true)}
            onLoadedData={() => setVideoReady(true)}
            className="block aspect-video max-h-[440px] w-full bg-[#070b12] object-cover"
          />
          <AnimatePresence>
            {!videoReady && <VideoLoader company={company} />}
          </AnimatePresence>
        </>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={asset.src}
          alt={asset.alt}
          className="block max-h-[440px] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
        />
      )}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/70 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
      />
      <ExpandHint label={asset.type === 'video' ? 'Play with sound' : 'Click to expand'} />
    </button>
  );
}

function ArtifactBlock({
  index,
  eyebrow,
  title,
  caption,
  children,
}: {
  index: number;
  eyebrow: string;
  title: string;
  caption: string;
  children: ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, ease: EASE }}
      className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-md sm:p-7"
    >
      <div className="mb-4 flex items-start gap-4">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#187CF4]/30 bg-[#187CF4]/10 font-poppins text-sm font-bold text-[#9BD0FF]">
          {index}
        </div>
        <div>
          <p className="font-poppins text-[11px] font-bold uppercase tracking-[0.18em] text-[#9BD0FF]">
            {eyebrow}
          </p>
          <h3 className="mt-1 font-poppins text-lg font-bold tracking-tight sm:text-xl">
            {title}
          </h3>
          <p className="mt-1.5 max-w-2xl font-poppins text-sm leading-relaxed text-white/60">
            {caption}
          </p>
        </div>
      </div>
      {children}
    </motion.div>
  );
}
