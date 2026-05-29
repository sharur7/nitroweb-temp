'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  AnimatePresence,
  useMotionValue,
  useTransform,
  animate,
} from 'framer-motion';
import { cn } from '@/lib/utils';
import { SplitText, EASE_OUT_EXPO } from './motion-primitives';
import { GridBackdrop } from './EditorialChrome';
import { useDeviceMotion } from '@/lib/use-device-motion';

/* ─────────────────────────────────────────────────────
   Four perks, presented hero-style with bold visuals.
   Brand: #187CF4 signal · #05A3FD sky · #2AB5A5 mint
   ───────────────────────────────────────────────────── */

export default function UnlockBento() {
  return (
    <section
      id="unlock"
      className="relative w-full overflow-hidden px-4 py-16 sm:px-10 sm:py-32"
    >
      <GridBackdrop variant="flat" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col items-center text-center sm:mb-16">
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] font-medium text-white/65 backdrop-blur-md"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#2AB5A5]" />
            What's inside
          </motion.span>
          <h2 className="font-heading text-[clamp(1.75rem,8vw,4rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-white">
            <SplitText
              text="Four perks, one pass."
              as="span"
              by="word"
              trigger="inView"
              stagger={0.06}
            />
          </h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE_OUT_EXPO, delay: 0.4 }}
            className="mt-4 max-w-md text-[15px] leading-relaxed text-white/55"
          >
            Designed for builders. Visualised, not listed.
          </motion.p>
        </div>

        {/* Bento grid — asymmetric, visual-first */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-6">
          <PerkCredits className="sm:col-span-4" />
          <PerkCommunity className="sm:col-span-2" />
          <PerkDeployments className="sm:col-span-3" />
          <PerkEarlyAccess className="sm:col-span-3" />
        </div>
      </div>
    </section>
  );
}

/* ──────────────── Shared shell ──────────────── */

interface ShellProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

function PerkShell({ children, className, delay = 0 }: ShellProps) {
  const reduce = useReducedMotion();
  const { preferLightMotion } = useDeviceMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!ref.current || preferLightMotion) return;
    const rect = ref.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const sheen = useTransform(
    [mouseX, mouseY],
    ([x, y]: number[]) =>
      `radial-gradient(450px circle at ${x}px ${y}px, rgba(5,163,253,0.18), transparent 55%)`,
  );

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      initial={{
        opacity: 0,
        y: preferLightMotion ? 16 : 32,
        filter: preferLightMotion || reduce ? 'none' : 'blur(8px)',
      }}
      animate={
        inView
          ? { opacity: 1, y: 0, filter: 'blur(0px)' }
          : undefined
      }
      transition={{
        duration: preferLightMotion ? 0.55 : 0.9,
        delay: reduce ? 0 : delay,
        ease: EASE_OUT_EXPO,
      }}
      whileHover={preferLightMotion ? undefined : { y: -4 }}
      className={cn(
        'group relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-b from-white/[0.04] to-white/[0.012] backdrop-blur-md',
        'shadow-[0_24px_64px_-32px_rgba(0,0,0,0.6)] transition-all duration-300',
        'hover:border-white/[0.16] hover:shadow-[0_28px_80px_-24px_rgba(5,163,253,0.4)]',
        className,
      )}
    >
      {/* Pointer sheen */}
      {!preferLightMotion && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: sheen }}
        />
      )}
      {/* Top edge brand line */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          background:
            'linear-gradient(90deg, transparent, rgba(5,163,253,0.5), transparent)',
        }}
      />
      <div className="relative h-full">{children}</div>
    </motion.div>
  );
}

function PerkChrome({
  eyebrow,
  title,
  body,
}: {
  eyebrow: string;
  title: string;
  body: string;
}) {
  return (
    <div className="flex flex-col gap-2 p-5 sm:p-8">
      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#05A3FD]">
        {eyebrow}
      </span>
      <h3 className="font-heading text-[clamp(1.25rem,5vw,1.875rem)] font-semibold leading-[1.05] tracking-[-0.02em] text-white">
        {title}
      </h3>
      <p className="max-w-sm text-[13px] leading-relaxed text-white/55 sm:text-[14px]">{body}</p>
    </div>
  );
}

/* ──────────────── 1. Credits — 1M token meter ──────────────── */

function PerkCredits({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const reduce = useReducedMotion();
  const { preferLightMotion } = useDeviceMotion();

  const count = useMotionValue(0);
  const display = useTransform(count, (v) => Math.round(v).toLocaleString());

  useEffect(() => {
    if (!inView) return;
    const ctrl = animate(count, 1_000_000, {
      duration: reduce ? 0 : preferLightMotion ? 1.4 : 2.4,
      ease: [0.22, 1, 0.36, 1],
    });
    return ctrl.stop;
  }, [inView, count, reduce, preferLightMotion]);

  const bars = [22, 38, 30, 52, 42, 60, 75, 64, 58, 78, 88, 100];

  return (
    <PerkShell className={className} delay={0}>
      <PerkChrome
        eyebrow="01 / Credits"
        title="1M tokens, monthly."
        body="Run agents, deploy MCPs, and chat with frontier models — on the house."
      />
      <div ref={ref} className="px-6 pb-8 sm:px-8">
        <div className="rounded-2xl border border-white/8 bg-black/40 p-5">
          <div className="flex items-end justify-between gap-4">
            <div>
              <motion.div className="font-heading text-[clamp(1.75rem,10vw,3.5rem)] font-bold leading-none tracking-[-0.04em] text-white">
                {display}
              </motion.div>
              <div className="mt-1 text-[12px] font-medium text-white/45">
                tokens left this month
              </div>
            </div>
            <span className="rounded-full border border-[#2AB5A5]/35 bg-[#2AB5A5]/12 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#2AB5A5]">
              fresh
            </span>
          </div>

          {/* Visual usage bars */}
          <div className="mt-5 flex h-16 items-end gap-1.5">
            {bars.map((h, i) => (
              <motion.span
                key={i}
                initial={{ scaleY: 0 }}
                animate={inView ? { scaleY: h / 100 } : { scaleY: 0 }}
                transition={{
                  delay: 0.2 + i * 0.05,
                  duration: 0.7,
                  ease: EASE_OUT_EXPO,
                }}
                style={{ transformOrigin: 'bottom' }}
                className={cn(
                  'flex-1 rounded-[3px]',
                  i === bars.length - 1
                    ? 'bg-[#05A3FD] shadow-[0_0_14px_rgba(5,163,253,0.6)]'
                    : i > bars.length - 4
                      ? 'bg-[#05A3FD]/60'
                      : 'bg-white/12',
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </PerkShell>
  );
}

/* ──────────────── 2. Community — animated avatar orbit ──────────────── */

const COMMUNITY_FEED = [
  'ada.dev joined',
  'taro.eth shipped v2',
  'mia.codes asked a Q',
  'jay.build is live',
];

function PerkCommunity({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  const { preferLightMotion } = useDeviceMotion();
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setIdx((i) => (i + 1) % COMMUNITY_FEED.length), 2400);
    return () => clearInterval(id);
  }, [reduce]);

  /** Fixed angles + CSS transforms — avoids Math.sin/cos hydration drift */
  const avatars = [
    { gradient: 'linear-gradient(135deg,#05A3FD,#187CF4)', initial: 'A', deg: 0 },
    { gradient: 'linear-gradient(135deg,#187CF4,#2AB5A5)', initial: 'T', deg: 72 },
    { gradient: 'linear-gradient(135deg,#2AB5A5,#05A3FD)', initial: 'M', deg: 144 },
    { gradient: 'linear-gradient(135deg,#F59E0B,#187CF4)', initial: 'J', deg: 216 },
    { gradient: 'linear-gradient(135deg,#5C5CFF,#05A3FD)', initial: 'K', deg: 288 },
  ] as const;

  return (
    <PerkShell className={className} delay={0.08}>
      <PerkChrome
        eyebrow="02 / Community"
        title="483 builders."
        body="Live feed of the people shipping next to you."
      />
      <div className="relative flex h-[160px] items-center justify-center px-4 pb-6 sm:h-[180px] sm:px-8 sm:pb-8">
        <div className="relative h-[120px] w-[120px] sm:h-[140px] sm:w-[140px]">
          {/* Ring */}
          <div
            aria-hidden
            className="absolute inset-0 rounded-full border border-white/10"
            style={{ boxShadow: '0 0 32px rgba(5,163,253,0.18) inset' }}
          />
          <motion.div
            aria-hidden
            className="absolute inset-0 rounded-full"
            style={{
              background:
                'conic-gradient(from 0deg, transparent 0deg, rgba(5,163,253,0.7) 70deg, transparent 140deg)',
              mask: 'radial-gradient(circle, transparent 60%, #000 62%)',
              WebkitMask: 'radial-gradient(circle, transparent 60%, #000 62%)',
            }}
            animate={reduce || preferLightMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          />

          <div className="absolute inset-0 flex items-center justify-center">
            <div className="rounded-full bg-black/60 px-3 py-1.5 text-center backdrop-blur-md">
              <span className="font-heading text-lg font-bold text-white sm:text-xl">+483</span>
            </div>
          </div>

          {avatars.map((a) => (
            <div
              key={a.initial}
              className="absolute left-1/2 top-1/2 h-0 w-0 [--orbit:52px] sm:[--orbit:64px]"
              style={{ transform: `rotate(${a.deg}deg) translateY(calc(-1 * var(--orbit)))` }}
            >
              <div
                className="absolute flex h-7 w-7 items-center justify-center rounded-full border-2 border-black text-[10px] font-bold text-white shadow-lg sm:h-8 sm:w-8 sm:text-[11px]"
                style={{
                  backgroundImage: a.gradient,
                  left: 0,
                  top: 0,
                  transform: `translate(-50%, -50%) rotate(${-a.deg}deg)`,
                }}
              >
                {a.initial}
              </div>
            </div>
          ))}
        </div>

        {/* Live ticker pinned at bottom */}
        <div className="absolute bottom-3 left-6 right-6 sm:left-8 sm:right-8">
          <div className="relative flex h-7 items-center overflow-hidden rounded-md border border-white/8 bg-black/50 px-3">
            <AnimatePresence mode="wait">
              <motion.span
                key={idx}
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -10, opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="text-[11px] font-medium text-white/70"
              >
                <span className="mr-1.5 text-[#2AB5A5]">●</span>
                {COMMUNITY_FEED[idx]}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </PerkShell>
  );
}

/* ──────────────── 3. Deployments — pulsing world dot map ──────────────── */

const REGIONS = [
  { name: 'SFO', x: 14, y: 38 },
  { name: 'IAD', x: 26, y: 40 },
  { name: 'LHR', x: 47, y: 30 },
  { name: 'FRA', x: 51, y: 32 },
  { name: 'BOM', x: 65, y: 49 },
  { name: 'SIN', x: 74, y: 57 },
  { name: 'NRT', x: 84, y: 38 },
];

function PerkDeployments({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <PerkShell className={className} delay={0.16}>
      <PerkChrome
        eyebrow="03 / Deployments"
        title="7 regions. Free."
        body="Push to NitroStack Cloud and your MCP runs on the edge — no card required."
      />
      <div className="px-6 pb-8 sm:px-8">
        <div className="relative h-[180px] overflow-hidden rounded-2xl border border-white/8 bg-black/40">
          {/* Dotted world mask */}
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                'radial-gradient(circle,rgba(255,255,255,0.22) 1px,transparent 1.2px)',
              backgroundSize: '10px 10px',
              maskImage:
                'radial-gradient(ellipse 80% 70% at 50% 50%,#000 30%,transparent 90%)',
              WebkitMaskImage:
                'radial-gradient(ellipse 80% 70% at 50% 50%,#000 30%,transparent 90%)',
            }}
          />

          {/* Connector arcs */}
          <svg
            className="absolute inset-0 h-full w-full opacity-50"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden
          >
            {REGIONS.slice(0, -1).map((r, i) => {
              const next = REGIONS[i + 1];
              const mx = (r.x + next.x) / 2;
              const my = Math.min(r.y, next.y) - 8;
              return (
                <motion.path
                  key={r.name}
                  d={`M ${r.x} ${r.y} Q ${mx} ${my} ${next.x} ${next.y}`}
                  stroke="rgba(5,163,253,0.7)"
                  strokeWidth="0.3"
                  fill="none"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.15, duration: 1.4, ease: 'easeOut' }}
                />
              );
            })}
          </svg>

          {/* Region nodes */}
          {REGIONS.map((r, i) => (
            <motion.span
              key={r.name}
              className="absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#05A3FD]"
              style={{
                left: `${r.x}%`,
                top: `${r.y}%`,
                boxShadow: '0 0 14px #05A3FD',
              }}
              animate={
                reduce
                  ? undefined
                  : { scale: [1, 1.6, 1], opacity: [0.7, 1, 0.7] }
              }
              transition={{
                duration: 2.4,
                repeat: Infinity,
                delay: i * 0.3,
                ease: 'easeInOut',
              }}
            />
          ))}

          <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full border border-white/10 bg-black/60 px-2.5 py-1 backdrop-blur-md">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#2AB5A5]" />
            <span className="text-[11px] font-medium text-white/75">
              7 regions · 42ms avg
            </span>
          </div>
        </div>
      </div>
    </PerkShell>
  );
}

/* ──────────────── 4. Early Access — animated roadmap ──────────────── */

const ROADMAP = [
  { name: 'MCP Studio Live Mode', status: 'beta' },
  { name: 'Agent Workflow Designer', status: 'next' },
  { name: 'Voice MCP SDK', status: 'next' },
  { name: 'Pass-gated tools market', status: 'soon' },
];

const STATUS_COLOR: Record<
  string,
  { bg: string; text: string; dot: string; ring: string }
> = {
  beta: {
    bg: 'rgba(5,163,253,0.14)',
    text: '#05A3FD',
    dot: '#05A3FD',
    ring: 'rgba(5,163,253,0.45)',
  },
  next: {
    bg: 'rgba(245,158,11,0.12)',
    text: '#F59E0B',
    dot: '#F59E0B',
    ring: 'rgba(245,158,11,0.4)',
  },
  soon: {
    bg: 'rgba(255,255,255,0.04)',
    text: 'rgba(255,255,255,0.55)',
    dot: 'rgba(255,255,255,0.4)',
    ring: 'rgba(255,255,255,0.15)',
  },
};

function PerkEarlyAccess({ className }: { className?: string }) {
  return (
    <PerkShell className={className} delay={0.24}>
      <PerkChrome
        eyebrow="04 / Early access"
        title="First in line."
        body="New SDKs, agent surfaces, and runtimes ship to your pass first."
      />
      <div className="px-6 pb-8 sm:px-8">
        <ul className="flex flex-col divide-y divide-white/[0.05] overflow-hidden rounded-2xl border border-white/8 bg-black/30">
          {ROADMAP.map((item, i) => {
            const s = STATUS_COLOR[item.status];
            return (
              <motion.li
                key={item.name}
                initial={{ opacity: 0, x: 22 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: 0.2 + i * 0.08,
                  duration: 0.6,
                  ease: EASE_OUT_EXPO,
                }}
                className="flex items-center justify-between gap-3 px-4 py-3"
              >
                <div className="flex items-center gap-3 truncate">
                  <span
                    className="flex h-7 w-7 items-center justify-center rounded-lg text-[10px] font-bold"
                    style={{
                      background: s.bg,
                      color: s.text,
                      boxShadow: `inset 0 0 0 1px ${s.ring}`,
                    }}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="truncate text-[14px] text-white/85">{item.name}</span>
                </div>
                <span
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em]"
                  style={{
                    background: s.bg,
                    color: s.text,
                    boxShadow: `inset 0 0 0 1px ${s.ring}`,
                  }}
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ background: s.dot, boxShadow: `0 0 6px ${s.dot}` }}
                  />
                  {item.status}
                </span>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </PerkShell>
  );
}
