'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { animate, motion, useInView } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { type NpmDownloadsSummary } from '@/lib/npm-downloads';

interface NpmDownloadsShowcaseProps {
  initial: NpmDownloadsSummary | null;
}

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const defaultFormatter = (n: number): string => Math.round(n).toLocaleString();

/**
 * Animated integer counter — springs from 0 to `value` when scrolled into view.
 * Kept generic so we can drive both the aggregate hero number and per-package
 * counters from the same primitive.
 *
 * NOTE: `formatter` is kept in a ref so a fresh inline lambda from the parent
 * (very common: `formatter={(n) => …}`) doesn't retrigger the effect and
 * restart the tween from 0 on every re-render (which would flicker the number
 * back to "0").
 */
function AnimatedCounter({
  value,
  duration = 2.4,
  className,
  formatter,
}: {
  value: number;
  duration?: number;
  className?: string;
  formatter?: (n: number) => string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const formatterRef = useRef(formatter ?? defaultFormatter);
  formatterRef.current = formatter ?? defaultFormatter;

  const [display, setDisplay] = useState(() =>
    (formatter ?? defaultFormatter)(0),
  );

  useEffect(() => {
    if (!inView) return;
    if (value <= 0) {
      setDisplay(formatterRef.current(0));
      return;
    }
    const controls = animate(0, value, {
      duration,
      ease: EASE,
      onUpdate: (latest) => setDisplay(formatterRef.current(latest)),
    });
    return () => controls.stop();
  }, [inView, value, duration]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}

/**
 * Little sparkline of drifting particles anchored to the aggregate number.
 * Uses seeded positions so it's stable across renders.
 */
function ParticleField() {
  const particles = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => {
        const seed = i / 18;
        return {
          id: i,
          x: -140 + seed * 280 + Math.sin(i * 3.1) * 20,
          y: 40 + Math.cos(i * 2.3) * 60,
          delay: (i % 6) * 0.35,
          size: 2 + (i % 3),
          duration: 4 + (i % 5) * 0.6,
        };
      }),
    [],
  );

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((p) => (
        <motion.span
          key={p.id}
          initial={{ opacity: 0, y: 20, x: p.x }}
          animate={{
            opacity: [0, 1, 0],
            y: [30, -60, -120],
            x: [p.x, p.x + Math.sin(p.id) * 30, p.x + Math.cos(p.id) * 40],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeOut',
          }}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#05A3FD] shadow-[0_0_12px_rgba(5,163,253,0.9)]"
          style={{ width: p.size, height: p.size }}
        />
      ))}
    </div>
  );
}

/**
 * Landing-page section — animated aggregate of npm downloads across the
 * NitroStack open-source packages. Initial data is server-rendered (daily
 * cache) so first paint is correct; the counter still animates on view.
 */
export default function NpmDownloadsShowcase({ initial }: NpmDownloadsShowcaseProps) {
  const hasData = initial && initial.total > 0;
  const total = initial?.total ?? 0;

  if (!hasData) return null;

  return (
    <section
      id="npm-downloads"
      className="relative w-full overflow-hidden bg-background py-20 sm:py-28"
    >
      {/* Ambient orbs */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <motion.div
          className="absolute left-1/2 top-8 h-[520px] w-[520px] -translate-x-1/2 rounded-full opacity-40 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(24,124,244,0.55) 0%, rgba(5,163,253,0.15) 45%, transparent 70%)',
          }}
          animate={{ scale: [1, 1.08, 1], opacity: [0.35, 0.5, 0.35] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute -left-24 top-40 h-[300px] w-[300px] rounded-full opacity-40 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(123,97,255,0.5) 0%, transparent 70%)',
          }}
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute -right-24 bottom-10 h-[300px] w-[300px] rounded-full opacity-40 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(5,163,253,0.5) 0%, transparent 70%)',
          }}
          animate={{ x: [0, -30, 0], y: [0, 20, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        />
        <div
          className="absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)',
            backgroundSize: '32px 32px',
            maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
          }}
        />
      </div>

      <div className="relative mx-auto w-full max-w-[1200px] px-4 sm:px-6">
        {/* Header badge */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: EASE }}
          className="mx-auto flex w-fit items-center gap-2 rounded-full border border-foreground/10 bg-foreground/[0.03] px-3.5 py-1.5 backdrop-blur-md dark:border-white/10 dark:bg-white/[0.04]"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#05A3FD] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#05A3FD]" />
          </span>
          <span className="font-poppins text-[11px] font-semibold uppercase tracking-[0.18em] text-[#187CF4] dark:text-[#9BD0FF]">
            Live · npm registry
          </span>
        </motion.div>

        {/* Massive counter */}
        <div className="relative mx-auto mt-8 flex max-w-3xl flex-col items-center text-center">
          <ParticleField />
          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, delay: 0.05, ease: EASE }}
            className="relative font-poppins text-sm font-medium tracking-tight text-foreground/60 sm:text-base"
          >
            Developers already shipping with the NitroStack stack.
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
            className="relative mt-6"
          >
            <AnimatedCounter
              value={total}
              duration={2.6}
              className="relative bg-gradient-to-b from-white via-[#9BD0FF] to-[#187CF4] bg-clip-text font-poppins text-[64px] font-black leading-none tracking-[-0.04em] text-transparent drop-shadow-[0_0_40px_rgba(5,163,253,0.35)] sm:text-[96px] md:text-[128px] dark:from-white dark:via-[#9BD0FF] dark:to-[#05A3FD]"
            />
            <motion.div
              aria-hidden
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="pointer-events-none absolute inset-x-8 bottom-0 h-px bg-gradient-to-r from-transparent via-[#05A3FD]/70 to-transparent"
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, delay: 0.25, ease: EASE }}
            className="mt-5 max-w-xl font-poppins text-base leading-relaxed text-foreground/60 dark:text-white/60"
          >
            All-time installs of{' '}
            <span className="font-mono text-foreground dark:text-white">@nitrostack/cli</span>,{' '}
            <span className="font-mono text-foreground dark:text-white">/core</span> and{' '}
            <span className="font-mono text-foreground dark:text-white">/widgets</span> from the
            public npm registry.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: 0.35, ease: EASE }}
            className="mt-4 inline-flex items-center gap-2 rounded-full border border-foreground/10 bg-foreground/[0.03] px-3 py-1 font-poppins text-[11px] text-foreground/50 backdrop-blur-md dark:border-white/10 dark:bg-white/[0.04] dark:text-white/50"
          >
            <Sparkles className="h-3 w-3 text-[#9BD0FF]" aria-hidden />
            Refreshed every 24 hours
          </motion.div>
        </div>
      </div>
    </section>
  );
}
