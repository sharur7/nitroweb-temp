'use client';

import React, { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import NitroLogo from './NitroLogo';
import { EASE_OUT_EXPO, Counter } from './motion-primitives';
import { useDeviceMotion } from '@/lib/use-device-motion';

/* ──────────────── Premium-infra node grid (relocated, scaled up) ──────────────── */

function InfraNodeGrid({ count = 64 }: { count?: number }) {
  const reduce = useReducedMotion();
  const { preferLightMotion } = useDeviceMotion();
  const nodeCount = preferLightMotion ? Math.min(count, 36) : count;
  return (
    <div
      className="grid w-full gap-1.5"
      style={{
        gridTemplateColumns: `repeat(${Math.sqrt(nodeCount)}, minmax(0, 1fr))`,
      }}
    >
      {Array.from({ length: nodeCount }).map((_, i) => (
        <motion.span
          key={i}
          className="aspect-square rounded-[3px] bg-[#05A3FD]/15"
          animate={
            reduce
              ? undefined
              : {
                  backgroundColor: [
                    'rgba(5,163,253,0.15)',
                    'rgba(5,163,253,0.75)',
                    'rgba(5,163,253,0.15)',
                  ],
                  boxShadow: [
                    '0 0 0px rgba(5,163,253,0)',
                    '0 0 8px rgba(5,163,253,0.55)',
                    '0 0 0px rgba(5,163,253,0)',
                  ],
                }
          }
          transition={{
            duration: 2.4 + (i % 5) * 0.18,
            repeat: Infinity,
            delay: (i % 8) * 0.12,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

export default function AboutNitro() {
  const reduce = useReducedMotion();
  const { preferLightMotion } = useDeviceMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="relative w-full px-4 py-14 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-4xl">
        <motion.div
          ref={ref}
          initial={{
            opacity: 0,
            y: preferLightMotion ? 16 : 24,
            scale: 0.98,
            filter: reduce || preferLightMotion ? 'none' : 'blur(10px)',
          }}
          animate={inView ? { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' } : {}}
          transition={{ duration: 1, ease: EASE_OUT_EXPO }}
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.025] p-6 backdrop-blur-md sm:p-10"
        >
          {/* Brand-blue top glow */}
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-px rounded-3xl"
            style={{
              background:
                'radial-gradient(120% 60% at 50% 0%, rgba(24,124,244,0.22), transparent 70%)',
            }}
          />

          <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left: minimal copy */}
            <div className="flex flex-col gap-5 lg:col-span-5">
              <div className="flex items-center gap-2.5">
                <NitroLogo size={22} />
                <span className="font-heading text-[15px] font-semibold text-white/75">
                  NitroStack
                </span>
              </div>
              <h3 className="font-heading text-3xl font-semibold leading-[1.05] tracking-[-0.02em] text-white sm:text-4xl">
                Premium infra.
                <br />
                <span className="text-white/45">Zero ops.</span>
              </h3>
              <div className="grid grid-cols-2 gap-3">
                <Stat value={42} suffix="ms" label="latency" color="#05A3FD" />
                <Stat value={99.99} suffix="%" label="uptime" color="#2AB5A5" decimals={2} />
              </div>
            </div>

            {/* Right: pulsing node grid (the reused premium-infra animation, blown up) */}
            <div className="relative lg:col-span-7">
              <div className="relative overflow-hidden rounded-2xl border border-white/8 bg-black/40 p-5 sm:p-7">
                <InfraNodeGrid count={64} />

                {/* Floating metric badge */}
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.9 }}
                  animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
                  transition={{ delay: 0.6, duration: 0.7, ease: EASE_OUT_EXPO }}
                  className="absolute right-4 top-4 flex items-center gap-2 rounded-full border border-[#05A3FD]/35 bg-black/65 px-3 py-1.5 backdrop-blur-md"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2AB5A5] opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#2AB5A5]" />
                  </span>
                  <span className="text-[11px] font-semibold text-white/85">All nodes live</span>
                </motion.div>

                {/* Soft bottom-edge gradient */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-16"
                  style={{
                    background: 'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.55) 100%)',
                  }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Stat({
  value,
  suffix,
  label,
  color,
  decimals = 0,
}: {
  value: number;
  suffix?: string;
  label: string;
  color: string;
  decimals?: number;
}) {
  return (
    <div className="flex flex-col rounded-xl border border-white/8 bg-white/[0.02] px-4 py-3">
      <div className="flex items-baseline gap-1">
        <span className="font-heading text-2xl font-semibold tracking-[-0.02em]" style={{ color }}>
          {decimals > 0 ? value.toFixed(decimals) : <Counter value={value} />}
        </span>
        {suffix ? (
          <span className="text-[12px] font-medium" style={{ color: `${color}99` }}>
            {suffix}
          </span>
        ) : null}
      </div>
      <span className="mt-0.5 text-[12px] text-white/45">{label}</span>
    </div>
  );
}
