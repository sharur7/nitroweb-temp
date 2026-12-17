'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import GetDemoModal from '@/components/GetDemoModal';
import { track, trackWebCtaClicked } from '@/lib/posthog';
import { SIGNUP_CTA_URL } from '@/lib/signup-cta';
import { cn } from '@/lib/utils';
import { SKY } from './GlassOrb';
import { Container, Heading, ghostBtn, primaryBtn } from './primitives';

const HIGHLIGHTS = [
  {
    key: 'build',
    label: 'Build',
    title: 'Typed tools from your own APIs',
    body: 'Declare tools with Zod schemas. The SDK handles auth, validation, caching, and rate limits.',
  },
  {
    key: 'test',
    label: 'Test',
    title: 'Every tool call, visible',
    body: 'Run tools from forms in NitroStudio and trace each call, step by step, on Ops Canvas.',
  },
  {
    key: 'deploy',
    label: 'Deploy',
    title: 'Production in one push',
    body: 'Connect GitHub and push. Sub-2s boots, scale to zero, and instant rollback on NitroCloud.',
  },
  {
    key: 'govern',
    label: 'Govern',
    title: 'Ready for your security review',
    body: 'OAuth 2.1, RBAC, audit logs, tenant isolation, and a 99.9% uptime SLA on Enterprise.',
  },
];
const STEP_S = 6;

/** The headline's last two words cycle through these. */
const ENDINGS = ['run on', 'deploy on', 'build on', 'scale on'];

function RotatingEnding() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % ENDINGS.length), 2600);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="relative inline-grid align-baseline">
      {/* reserve the widest ending so the line never reflows */}
      <span aria-hidden className="invisible col-start-1 row-start-1 whitespace-nowrap">deploy on</span>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={ENDINGS[i]}
          initial={{ opacity: 0, y: '0.35em' }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: '-0.35em' }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="col-start-1 row-start-1 whitespace-nowrap bg-gradient-to-r from-[#1366D6] to-[#05A3FD] bg-clip-text text-transparent dark:from-[#6FB2FF] dark:to-[#05A3FD]"
        >
          {ENDINGS[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
} // each scene in /assets/landing/product-tour.mp4 lasts 6 seconds

/** Product tour video. Its four 6-second scenes match the step tabs above it. */
const HeroVideo = React.forwardRef<HTMLVideoElement, { onTime: (t: number) => void }>(function HeroVideo({ onTime }, ref) {
  return (
    <div className="relative overflow-hidden rounded-xl border border-white/40 bg-[var(--l-code)] dark:border-white/10">
      <video
        ref={ref}
        poster="/assets/landing/product-tour-poster.jpg"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        onTimeUpdate={(e) => onTime(e.currentTarget.currentTime)}
        aria-label="NitroStack product tour: build, test, deploy, and govern an MCP server"
        className="block aspect-video h-auto w-full"
      >
        <source src="/assets/landing/product-tour.mp4" type="video/mp4" />
      </video>
    </div>
  );
});

export default function LandingHero() {
  const [demoOpen, setDemoOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [time, setTime] = useState(0);
  const active = Math.min(HIGHLIGHTS.length - 1, Math.floor(time / STEP_S));
  const progress = (time - active * STEP_S) / STEP_S;
  const current = HIGHLIGHTS[active];

  const onSignup = () => {
    track('core_product_cta_clicked', { source_page: '/', source_section: 'hero', cta_label: 'Start for free', destination: 'signup' });
    try {
      const url = new URL(SIGNUP_CTA_URL);
      trackWebCtaClicked({ cta_id: 'home_hero_signup', destination: `${url.origin}${url.pathname}`, source_page: '/', source_section: 'hero', cta_label: 'Start for free' });
    } catch {
      /* ignore */
    }
  };

  const jump = (i: number) => {
    const v = videoRef.current;
    if (v) {
      v.currentTime = i * STEP_S + 0.05;
      void v.play();
    }
    setTime(i * STEP_S);
    track('landing_hero_highlight_clicked', { source_page: '/', highlight: HIGHLIGHTS[i].key });
  };

  return (
    <section className="relative w-full pb-16 pt-28 sm:pb-20 sm:pt-36">
      <Container>
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[640px]">
            <a
              href="https://www.producthunt.com/products/nitrostack?embed=true&utm_source=badge-top-post-badge&utm_medium=badge&utm_campaign=badge-nitrostack"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track('product_hunt_badge_clicked', { source_page: '/', source_section: 'hero' })}
              className="mb-8 inline-block"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                alt="NitroStack - Build, test, and deploy MCP servers in one place | Product Hunt"
                width={200}
                height={43}
                src="https://api.producthunt.com/widgets/embed-image/v1/top-post-badge.svg?post_id=1273961&theme=light&period=daily&t=1792301273013"
                className="h-[36px] w-auto"
              />
            </a>
            <Heading as="h1" size="xl" className="text-[2.3rem]! sm:text-[3rem]! md:text-[3.4rem]!">
              <span className="sr-only">Production MCP your company can run on</span>
              <span aria-hidden>
                Production MCP your company can <RotatingEnding />
              </span>
            </Heading>
            <p className="mt-4 max-w-[520px] text-lg leading-snug text-muted-foreground sm:text-xl">
              Turn internal APIs into secure MCP servers for your agents, teams, and customers.
            </p>
          </div>
          <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row">
            <a href={SIGNUP_CTA_URL} onClick={onSignup} className={primaryBtn}>
              Start for free
            </a>
            <button
              type="button"
              onClick={() => {
                track('get_demo_clicked', { source_page: '/', source_section: 'hero' });
                setDemoOpen(true);
              }}
              className={ghostBtn}
            >
              Contact sales
            </button>
          </div>
        </motion.div>

        {/* Product tour on a sky panel; the step tabs follow the video. */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className={cn('relative mt-10 overflow-hidden rounded-2xl px-3 pb-8 pt-5 sm:mt-12 sm:px-10 sm:pb-14 sm:pt-8 lg:px-20', SKY)}
        >
          <div className="mx-auto flex w-fit max-w-full items-center gap-1 overflow-x-auto rounded-full bg-white/80 p-1 backdrop-blur dark:bg-black/30">
            {HIGHLIGHTS.map((h, i) => (
              <button
                key={h.key}
                type="button"
                onClick={() => jump(i)}
                className={cn(
                  'relative shrink-0 overflow-hidden rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.06em] transition-colors sm:px-5',
                  i === active ? 'bg-white text-foreground dark:bg-white/15' : 'text-foreground/60 hover:text-foreground'
                )}
              >
                {h.label}
                {i === active ? (
                  <span className="absolute bottom-0 left-0 h-0.5 rounded-full bg-[#187CF4]" style={{ width: `${Math.max(0, Math.min(1, progress)) * 100}%` }} />
                ) : null}
              </button>
            ))}
          </div>
          <div className="mx-auto mt-6 max-w-[880px]">
            <HeroVideo ref={videoRef} onTime={setTime} />
          </div>
          <AnimatePresence mode="wait">
            <motion.p
              key={current.key}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="mx-auto mt-5 max-w-[640px] text-center text-sm text-[oklch(0.25_0.03_260)] dark:text-white/85"
            >
              <span className="font-medium">{current.title}.</span> {current.body}
            </motion.p>
          </AnimatePresence>
        </motion.div>
      </Container>

      <GetDemoModal open={demoOpen} onOpenChange={setDemoOpen} sourcePage="/" sourceSection="hero" />
    </section>
  );
}
