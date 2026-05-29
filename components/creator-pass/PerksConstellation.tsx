'use client';

import React, { useRef } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useInView,
  type Variants,
} from 'framer-motion';
import { EASE_OUT_EXPO } from './motion-primitives';

/* ── Perk content ── */
type Perk = {
  id: string;
  badge: string;
  title: string;
  desc: string;
  stat: string;
  statSub: string;
  /** Each perk has a fully custom illustration */
  illo: (props: { reduce: boolean }) => React.ReactNode;
  /** 12-col grid span (desktop) — asymmetric bento layout */
  span: string;
};

/* ──────────────────────────────────────────────
   Custom illustrations
   ────────────────────────────────────────────── */

function IlloCredits({ reduce }: { reduce: boolean }) {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* token pulses */}
      <motion.div
        className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#05A3FD]/40"
        animate={reduce ? undefined : { scale: [1, 1.6, 1], opacity: [0.6, 0, 0.6] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeOut' }}
      />
      <motion.div
        className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#05A3FD]/40"
        animate={reduce ? undefined : { scale: [1, 1.6, 1], opacity: [0.6, 0, 0.6] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeOut', delay: 1 }}
      />
      <motion.div
        className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#05A3FD]/40"
        animate={reduce ? undefined : { scale: [1, 1.6, 1], opacity: [0.6, 0, 0.6] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeOut', delay: 2 }}
      />
      {/* central token */}
      <motion.div
        className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-br from-[#05A3FD] to-[#187CF4] shadow-[0_0_30px_rgba(5,163,253,0.7)]"
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="white" aria-hidden>
          <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
        </svg>
      </motion.div>
    </div>
  );
}

function IlloDeploy({ reduce }: { reduce: boolean }) {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Earth-like dotted globe */}
      <svg
        viewBox="0 0 200 200"
        className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 opacity-60"
        aria-hidden
      >
        <defs>
          <radialGradient id="globe-g" cx="50%" cy="50%">
            <stop offset="0%" stopColor="#05A3FD" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#05A3FD" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="100" cy="100" r="80" fill="url(#globe-g)" />
        {/* longitudinal arcs */}
        {[0, 30, 60, 90, 120, 150].map((rot) => (
          <ellipse
            key={rot}
            cx="100"
            cy="100"
            rx="80"
            ry="30"
            stroke="rgba(5,163,253,0.35)"
            strokeWidth="0.6"
            fill="none"
            transform={`rotate(${rot} 100 100)`}
          />
        ))}
        <circle cx="100" cy="100" r="80" stroke="rgba(5,163,253,0.5)" strokeWidth="0.8" fill="none" />
      </svg>
      {/* deployment pins */}
      {[
        { x: '28%', y: '40%', d: 0 },
        { x: '70%', y: '32%', d: 0.6 },
        { x: '60%', y: '70%', d: 1.2 },
        { x: '38%', y: '66%', d: 1.8 },
      ].map((p, i) => (
        <motion.div
          key={i}
          className="absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#05A3FD] shadow-[0_0_8px_rgba(5,163,253,0.9)]"
          style={{ left: p.x, top: p.y }}
          animate={reduce ? undefined : { scale: [0.6, 1.4, 0.6], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut', delay: p.d }}
        />
      ))}
    </div>
  );
}

function IlloCommunity({ reduce }: { reduce: boolean }) {
  const initials = ['JD', 'KM', 'AR', 'SL', 'PC', 'NV', 'TS', 'BH'];
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* orbiting avatars around a central pulse */}
      <motion.div
        className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2"
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
      >
        {initials.map((i, idx) => {
          const angle = (idx / initials.length) * 360;
          return (
            <div
              key={i}
              className="absolute left-1/2 top-1/2 h-0 w-0"
              style={{ transform: `rotate(${angle}deg) translateY(-60px)` }}
            >
              <motion.div
                className="flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/80 font-mono text-[10px] font-bold text-white shadow-lg backdrop-blur"
                style={{ transform: `translate(-50%, -50%) rotate(${-angle}deg)` }}
                animate={reduce ? undefined : { scale: [1, 1.1, 1] }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: idx * 0.2,
                }}
              >
                {i}
              </motion.div>
            </div>
          );
        })}
      </motion.div>
      {/* central glow */}
      <motion.div
        className="absolute left-1/2 top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#05A3FD]/30 blur-xl"
        animate={reduce ? undefined : { scale: [1, 1.4, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#05A3FD]/50 bg-black">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#05A3FD" strokeWidth="2" aria-hidden>
          <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
          <circle cx="9" cy="7" r="4" />
        </svg>
      </div>
    </div>
  );
}

function IlloEarly({ reduce }: { reduce: boolean }) {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* horizontal speed lines */}
      {[10, 30, 50, 70, 90].map((y, i) => (
        <motion.div
          key={y}
          className="absolute h-px"
          style={{
            top: `${y}%`,
            background: 'linear-gradient(90deg, transparent, rgba(5,163,253,0.9), transparent)',
            width: '70%',
            left: '-20%',
          }}
          animate={reduce ? undefined : { x: ['0%', '180%'] }}
          transition={{
            duration: 1.6 + (i % 2) * 0.4,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.18,
          }}
        />
      ))}
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        animate={reduce ? undefined : { y: [-3, 3, -3] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <svg width="44" height="44" viewBox="0 0 24 24" fill="#05A3FD" aria-hidden>
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      </motion.div>
    </div>
  );
}

function IlloInfra({ reduce }: { reduce: boolean }) {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* server rack columns with activity bars */}
      <div className="absolute inset-x-6 bottom-4 top-6 grid grid-cols-7 gap-1.5">
        {Array.from({ length: 7 }).map((_, col) => (
          <div key={col} className="flex flex-col-reverse gap-1">
            {Array.from({ length: 8 }).map((_, row) => {
              const lit = (col + row) % 3 === 0;
              return (
                <motion.div
                  key={row}
                  className={`h-1 rounded-full ${lit ? 'bg-[#05A3FD]' : 'bg-white/8'}`}
                  animate={
                    reduce
                      ? undefined
                      : lit
                        ? { opacity: [0.4, 1, 0.4] }
                        : undefined
                  }
                  transition={{
                    duration: 1.6 + ((col + row) % 5) * 0.2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: ((col * 7 + row) % 10) * 0.12,
                  }}
                />
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

function IlloCreator({ reduce }: { reduce: boolean }) {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <svg
        viewBox="0 0 200 100"
        className="absolute inset-x-0 bottom-6 h-20 w-full opacity-90"
        aria-hidden
      >
        <defs>
          <linearGradient id="spotlight-g" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#05A3FD" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#05A3FD" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[40, 100, 160].map((x, i) => (
          <g key={x}>
            <motion.path
              d={`M${x} 10 L${x - 25} 100 L${x + 25} 100 Z`}
              fill="url(#spotlight-g)"
              initial={{ opacity: 0 }}
              animate={reduce ? { opacity: 0.7 } : { opacity: [0.2, 0.85, 0.2] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }}
            />
            <circle cx={x} cy="10" r="4" fill="#05A3FD" />
          </g>
        ))}
      </svg>
      <motion.div
        className="absolute bottom-6 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.8)]"
        animate={reduce ? undefined : { scale: [1, 1.2, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  );
}

const PERKS: Perk[] = [
  {
    id: 'credits',
    badge: '1M / month',
    title: 'Free AI Credits',
    desc: 'A million tokens land in your wallet the second you activate.',
    stat: '1,000,000',
    statSub: 'tokens · refreshed monthly',
    illo: IlloCredits,
    // mobile: half row (col-span-1); sm: full row; lg: 5 of 12
    span: 'sm:col-span-2 lg:col-span-5',
  },
  {
    id: 'deploy',
    badge: 'Unlimited',
    title: 'Free Deployments',
    desc: 'Ship MCP servers and AI apps with zero infra setup.',
    stat: '∞',
    statSub: 'deploys · all regions',
    illo: IlloDeploy,
    span: 'sm:col-span-2 lg:col-span-7',
  },
  {
    id: 'community',
    badge: 'Builders',
    title: 'Builder Community',
    desc: 'Real engineers shipping in real time — your inner circle.',
    stat: '483+',
    statSub: 'active members',
    illo: IlloCommunity,
    span: 'sm:col-span-2 lg:col-span-7',
  },
  {
    id: 'early',
    badge: 'Early Access',
    title: 'First in line',
    desc: 'Get every new feature before the rest of the internet does.',
    stat: '24h',
    statSub: 'ahead of public',
    illo: IlloEarly,
    span: 'sm:col-span-2 lg:col-span-5',
  },
  {
    id: 'infra',
    badge: 'Premium',
    title: 'Premium Infrastructure',
    desc: 'Enterprise-grade compute, networking, and observability — gifted.',
    stat: '99.99%',
    statSub: 'uptime SLO',
    illo: IlloInfra,
    span: 'sm:col-span-2 lg:col-span-6',
  },
  {
    id: 'creator',
    badge: 'Spotlight',
    title: 'Creator Opportunities',
    desc: 'Get featured. Get partnered. Get paid to build.',
    stat: 'Spotlight',
    statSub: 'partnerships & launches',
    illo: IlloCreator,
    span: 'sm:col-span-2 lg:col-span-6',
  },
];

const CARD_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 32, filter: 'blur(8px)' },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.7, ease: EASE_OUT_EXPO },
  },
};

/* ── Single perk card with mouse spotlight ── */
function PerkCard({ perk, index }: { perk: Perk; index: number }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  const mx = useMotionValue(-200);
  const my = useMotionValue(-200);
  const spotlight = useMotionTemplate`radial-gradient(280px circle at ${mx}px ${my}px, rgba(5,163,253,0.22), transparent 65%)`;

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  };
  const handleLeave = () => {
    mx.set(-200);
    my.set(-200);
  };

  const Illo = perk.illo;

  return (
    <motion.div
      ref={ref}
      variants={CARD_VARIANTS}
      initial="hidden"
      animate={inView ? 'show' : 'hidden'}
      transition={{ delay: index * 0.05 }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      whileHover={reduce ? undefined : { y: -3 }}
      className={`group relative col-span-12 overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-br from-white/[0.04] to-white/[0.01] backdrop-blur-xl sm:rounded-3xl ${perk.span}`}
      style={{ minHeight: 240 }}
    >
      {/* mouse spotlight */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: spotlight }}
      />

      {/* animated illustration */}
      <Illo reduce={!!reduce} />

      {/* gradient bottom fade for legibility */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/90 via-black/40 to-transparent"
      />

      {/* content */}
      <div className="relative z-10 flex h-full flex-col justify-between p-4 sm:p-6 lg:p-7" style={{ minHeight: 240 }}>
        <div className="flex items-center justify-between">
          <span className="rounded-full border border-[#05A3FD]/30 bg-[#05A3FD]/10 px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-[#9BD0FF] sm:px-2.5 sm:py-1 sm:text-[10px]">
            {perk.badge}
          </span>
          <motion.div
            className="h-1.5 w-1.5 rounded-full bg-[#05A3FD] shadow-[0_0_8px_rgba(5,163,253,0.8)] sm:h-2 sm:w-2"
            animate={reduce ? undefined : { opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>

        <div className="mt-auto">
          <p className="font-heading text-[clamp(1.25rem,5vw,1.875rem)] font-bold leading-none tracking-tight text-white">
            {perk.stat}
          </p>
          <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.16em] text-white/40 sm:text-[10px]">
            {perk.statSub}
          </p>
          <div className="mt-3 border-t border-white/[0.07] pt-3 sm:mt-4 sm:pt-4">
            <p className="font-heading text-[14px] font-semibold leading-tight text-white sm:text-[16px]">
              {perk.title}
            </p>
            <p className="mt-1 text-[12px] leading-relaxed text-white/50 sm:mt-1.5 sm:text-[13px]">{perk.desc}</p>
          </div>
        </div>
      </div>

      {/* hover border accent */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(5,163,253,0.85), transparent)' }}
      />
    </motion.div>
  );
}

/* ── Section component ── */
export default function PerksConstellation() {
  const reduce = useReducedMotion();
  const headRef = useRef<HTMLDivElement>(null);
  const headInView = useInView(headRef, { once: true, margin: '-80px' });

  return (
    <section className="relative w-full px-4 py-16 sm:px-5 sm:py-24">
      {/* ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-28 h-56 w-56 -translate-x-1/2 rounded-full bg-[#05A3FD]/12 blur-3xl sm:h-72 sm:w-72"
      />

      <div className="mx-auto max-w-6xl">
        {/* Eyebrow + headline */}
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 24 }}
          animate={headInView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
          className="mx-auto mb-8 max-w-xl text-center sm:mb-12 lg:max-w-2xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-white/50">
            <motion.span
              className="h-1.5 w-1.5 rounded-full bg-[#05A3FD]"
              animate={reduce ? undefined : { opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 1.8, repeat: Infinity }}
            />
            Your perks
          </span>
          <h2 className="mt-4 font-heading text-[clamp(1.6rem,5.5vw,2.875rem)] font-bold leading-[1.05] tracking-[-0.025em] text-white">
            Every perk,{' '}
            <span className="relative inline-block">
              unlocked
              <motion.span
                aria-hidden
                className="absolute -bottom-1 left-0 h-[3px] w-full origin-left rounded-full bg-gradient-to-r from-[#05A3FD] to-[#9BD0FF]"
                initial={{ scaleX: 0 }}
                animate={headInView ? { scaleX: 1 } : undefined}
                transition={{ duration: 0.9, delay: 0.35, ease: EASE_OUT_EXPO }}
              />
            </span>{' '}
            the moment you activate.
          </h2>
          <p className="mx-auto mt-3 max-w-sm text-[13px] leading-relaxed text-white/50 sm:max-w-md sm:text-[14px]">
            No paywall. No drip-feed. Activate and every benefit lights up at once.
          </p>
        </motion.div>

        {/* Bento grid — 2-col on sm, 12-col asymmetric on lg */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-12">
          {PERKS.map((perk, i) => (
            <PerkCard key={perk.id} perk={perk} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
