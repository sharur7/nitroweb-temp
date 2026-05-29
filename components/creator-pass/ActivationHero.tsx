'use client';

import React, { useEffect, useRef } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useInView,
} from 'framer-motion';
import { CreatorPassCard } from '@/components/ui/creator-pass-card';
import { CREATOR_TIER } from './types';
import { useDeviceMotion } from '@/lib/use-device-motion';
import { Magnetic, EASE_OUT_EXPO } from './motion-primitives';
import NitroLogo from './NitroLogo';
import ParticleHeroBackground from '@/components/ui/particle-effect-for-hero';
import PerksConstellation from './PerksConstellation';
import CapabilitiesShowcase from './CapabilitiesShowcase';
import { TestimonialCard } from '@/components/ui/testimonial-card';

interface ActivationHeroProps {
  onUnlock: () => void;
  testimonials?: Array<{
    author: { name: string; handle: string; avatar: string };
    text: string;
    href?: string;
  }>;
}

export default function ActivationHero({ onUnlock, testimonials }: ActivationHeroProps) {
  const reduce = useReducedMotion();
  const { passCardWidth, preferLightMotion } = useDeviceMotion();
  const cardWrap = useRef<HTMLDivElement>(null);

  /* Device-tilt for pass card */
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const sTiltX = useSpring(tiltX, { stiffness: 80, damping: 18 });
  const sTiltY = useSpring(tiltY, { stiffness: 80, damping: 18 });

  useEffect(() => {
    if (reduce || preferLightMotion) return;
    const onMotion = (e: DeviceMotionEvent) => {
      const g = e.accelerationIncludingGravity;
      if (!g) return;
      tiltX.set((g.y ?? 0) * 0.4);
      tiltY.set((g.x ?? 0) * -0.4);
    };
    window.addEventListener('devicemotion', onMotion);
    return () => window.removeEventListener('devicemotion', onMotion);
  }, [reduce, preferLightMotion, tiltX, tiltY]);

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduce || preferLightMotion || !cardWrap.current) return;
    const rect = cardWrap.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    tiltX.set(((e.clientY - cy) / rect.height) * -12);
    tiltY.set(((e.clientX - cx) / rect.width) * 12);
  };
  const onMouseLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  const cardSize = Math.min(passCardWidth, 300);

  return (
    <div className="relative w-full overflow-x-hidden bg-black" style={{ minHeight: '100svh' }}>
      {/* ── Animated particle background ── */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <ParticleHeroBackground interactive={!preferLightMotion} />
        {/* Grid overlay */}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
            maskImage:
              'radial-gradient(ellipse 80% 80% at 50% 40%, black 30%, transparent 85%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 80% 80% at 50% 40%, black 30%, transparent 85%)',
          }}
        />
        {/* Scan sweep */}
        {!reduce && !preferLightMotion && (
          <motion.div
            aria-hidden
            className="absolute inset-x-0 h-px"
            style={{
              background:
                'linear-gradient(90deg, transparent, rgba(5,163,253,0.55), transparent)',
            }}
            animate={{ y: ['10vh', '90vh', '10vh'] }}
            transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          />
        )}
      </div>

      <div className="relative z-10 flex w-full flex-col items-center gap-6 px-4 pb-12 pt-8 sm:gap-7 sm:px-5 sm:pb-14 sm:pt-10">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
        >
          <NitroLogo size={28} withText />
        </motion.div>

        {/* Eyebrow badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT_EXPO }}
          className="inline-flex items-center gap-2 rounded-full border border-[#05A3FD]/35 bg-[#05A3FD]/10 px-3.5 py-1.5 backdrop-blur-md"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#05A3FD] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#05A3FD]" />
          </span>
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#05A3FD]">
            NitroStack Creator Access
          </span>
        </motion.div>

        {/* Headline — solid white, no gradient */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: EASE_OUT_EXPO }}
          className="max-w-xl text-center"
        >
          <h1
            className="font-heading text-[clamp(2rem,9vw,3.25rem)] font-bold leading-[1.0] tracking-[-0.03em] text-white"
            style={{ textShadow: '0 0 60px rgba(5,163,253,0.35), 0 2px 4px rgba(0,0,0,0.5)' }}
          >
            Activate Your<br />
            NitroStack Creator Pass
          </h1>
          <p className="mx-auto mt-3 max-w-sm text-[14px] leading-relaxed text-white/55">
            Unlock free AI credits, deployments, premium builder perks, and creator access.
          </p>
        </motion.div>

        {/* Pass card */}
        <motion.div
          ref={cardWrap}
          initial={{ opacity: 0, y: 32, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.25, ease: EASE_OUT_EXPO }}
          onMouseMove={onMouseMove}
          onMouseLeave={onMouseLeave}
          className="relative"
          style={{ perspective: 900 }}
        >
          {/* Ambient halo */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 rounded-[36px] blur-3xl"
            style={{ background: 'rgba(5,163,253,0.30)', transform: 'scale(0.9) translateY(12px)' }}
          />
          {/* Spinning brand-blue holo border */}
          <motion.div
            aria-hidden
            className="pointer-events-none absolute -inset-[1px] rounded-[36px]"
            style={{
              background:
                'conic-gradient(from 0deg, rgba(5,163,253,0.7), rgba(155,208,255,0.5), rgba(24,124,244,0.7), rgba(5,163,253,0.7))',
              padding: 1,
              WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
              WebkitMaskComposite: 'xor',
              maskComposite: 'exclude',
            }}
            animate={reduce ? undefined : { rotate: 360 }}
            transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
          />

          <motion.div
            style={{
              rotateX: reduce ? 0 : sTiltX,
              rotateY: reduce ? 0 : sTiltY,
              transformStyle: 'preserve-3d',
            }}
          >
            <motion.div
              animate={reduce ? undefined : { y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <CreatorPassCard
                tier={CREATOR_TIER}
                name="Future Builder"
                uniqueId="NS-PASS-PREVIEW"
                avatarId={1}
                sizePx={cardSize}
                interactive={false}
              />
            </motion.div>
          </motion.div>

          {/* Floating metrics — brand blue + white only */}
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.7, ease: EASE_OUT_EXPO }}
            className="absolute left-2 top-4 z-30 flex items-center gap-2 rounded-xl border border-white/10 bg-black/70 px-2 py-1.5 backdrop-blur-xl sm:-left-6 sm:px-2.5"
          >
            <div className="flex h-7 w-7 items-center justify-center rounded-full border border-[#05A3FD]/40 bg-[#05A3FD]/20 text-[#05A3FD]">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
              </svg>
            </div>
            <div>
              <p className="font-heading text-[11px] font-bold leading-none text-white">1M tokens</p>
              <p className="text-[9px] text-white/55">per month</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.85, ease: EASE_OUT_EXPO }}
            className="absolute right-2 bottom-8 z-30 flex items-center gap-2 rounded-xl border border-white/10 bg-black/70 px-2 py-1.5 backdrop-blur-xl sm:-right-6 sm:px-2.5"
          >
            <div className="flex h-7 w-7 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M12 2L4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6l-8-4z" />
              </svg>
            </div>
            <div>
              <p className="font-heading text-[11px] font-bold leading-none text-white">Verified</p>
              <p className="text-[9px] text-white/55">Live everywhere</p>
            </div>
          </motion.div>
        </motion.div>

        {/* Primary CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.85, ease: EASE_OUT_EXPO }}
          className="flex w-full max-w-sm flex-col items-center gap-3"
        >
          <Magnetic strength={preferLightMotion ? 0 : 0.22} className="w-full">
            <motion.button
              type="button"
              onClick={onUnlock}
              whileHover={reduce ? undefined : { scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              className="group relative inline-flex min-h-[56px] w-full items-center justify-center gap-3 overflow-hidden rounded-full bg-white font-heading text-[16px] font-semibold text-[#07080C] shadow-[0_20px_60px_-12px_rgba(5,163,253,0.7)] transition-shadow hover:shadow-[0_24px_72px_-12px_rgba(5,163,253,0.9)]"
            >
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-black/10 to-transparent transition-transform duration-700 group-hover:translate-x-full"
              />
              <span className="relative z-10">Unlock My Pass</span>
              <motion.span
                className="relative z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#07080C] text-white"
                animate={reduce ? undefined : { x: [0, 2, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              >
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden>
                  <path
                    d="M2.5 6.5h8m0 0L8 4m2.5 2.5L8 9"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </motion.span>
            </motion.button>
          </Magnetic>

          <p className="flex items-center gap-1.5 text-[11px] text-white/35">
            <svg width="10" height="10" viewBox="0 0 12 12" fill="none" aria-hidden>
              <rect x="3" y="5" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1" />
              <path d="M4 5V3.5a2 2 0 014 0V5" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
            </svg>
            Free forever · No credit card required
          </p>
        </motion.div>

        {/* Scroll-down hint */}
        {!reduce && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, y: [0, 8, 0] }}
            transition={{
              opacity: { duration: 1, delay: 1.2 },
              y: { duration: 2.2, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="mt-4 flex flex-col items-center gap-1.5 text-white/35"
          >
            <span className="font-mono text-[9px] uppercase tracking-[0.3em]">Discover</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </motion.div>
        )}
      </div>

      {/* ─── Section: Perks Constellation ─── */}
      <PerksConstellation />

      {/* ─── Section: What can you do with NitroStack? ─── */}
      <CapabilitiesShowcase />

      {/* ─── Section: Testimonials marquee ─── */}
      <TestimonialsSection testimonials={testimonials} />

      {/* ─── Section: Closing CTA ─── */}
      <ClosingCTA onUnlock={onUnlock} reduce={!!reduce} preferLightMotion={preferLightMotion} />
    </div>
  );
}

/* ─────────────────────────────────────────────
   Testimonials section wrapper — brand-themed
   ───────────────────────────────────────────── */

interface TestimonialsSectionProps {
  testimonials?: Array<{
    author: { name: string; handle: string; avatar: string };
    text: string;
    href?: string;
  }>;
}

const FALLBACK_TESTIMONIALS: Array<{ author: { name: string; handle: string; avatar: string }; text: string; href?: string }> = [
  {
    author: {
      name: 'Emma Thompson',
      handle: '@emmaai',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face',
    },
    text: "NitroStack SDK's decorator API and Zod schemas meant zero runtime type errors from day one. Our team shipped a production MCP server in under a week — security review included.",
  },
  {
    author: {
      name: 'David Park',
      handle: '@davidtech',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    },
    text: "From git push to a live MCP server with custom domain in under 90 seconds. NitroCloud's scale-to-zero cut our infrastructure costs by 60% in the first quarter.",
  },
  {
    author: {
      name: 'Sofia Rodriguez',
      handle: '@sofiaml',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face',
    },
    text: "NitroStudio's Ops Canvas showed us a tool call adding 400ms per request. Found it in 30 seconds. The visual debugging alone justified switching our entire workflow.",
  },
  {
    author: {
      name: 'James Liu',
      handle: '@jamesliu_dev',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    },
    text: 'Shipped a branded AI chatbot to enterprise customers in 4 days. Full SSE streaming, security headers, rate limiting — compliance approved on first review.',
  },
  {
    author: {
      name: 'Priya Sharma',
      handle: '@priyasharma',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop&crop=face',
    },
    text: 'NitroStack replaced what would have been 6 months of internal platform work — SDK, IDE, hosting, chat client — with a single, integrated ecosystem.',
  },
];

function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const data = testimonials && testimonials.length > 0 ? testimonials : FALLBACK_TESTIMONIALS;
  const tripled = [...data, ...data, ...data];

  return (
    <section className="relative w-full overflow-hidden py-14 sm:py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-20 h-56 w-56 -translate-x-1/2 rounded-full bg-[#05A3FD]/12 blur-3xl sm:h-72 sm:w-72"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-5">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
          className="mx-auto mb-8 max-w-xl text-center sm:mb-12 lg:max-w-2xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-white/55">
            <motion.span
              className="h-1.5 w-1.5 rounded-full bg-[#05A3FD]"
              animate={reduce ? undefined : { opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 1.8, repeat: Infinity }}
            />
            From the community
          </span>
          <h2 className="mt-5 font-heading text-[clamp(1.75rem,6vw,2.75rem)] font-bold leading-[1.05] tracking-[-0.02em] text-white">
            Real builders.{' '}
            <span className="relative inline-block">
              Real wins.
              <motion.span
                aria-hidden
                className="absolute -bottom-1 left-0 h-[3px] w-full origin-left rounded-full bg-gradient-to-r from-[#05A3FD] to-[#9BD0FF]"
                initial={{ scaleX: 0 }}
                animate={inView ? { scaleX: 1 } : undefined}
                transition={{ duration: 0.9, delay: 0.4, ease: EASE_OUT_EXPO }}
              />
            </span>
          </h2>
          <p className="mx-auto mt-3 max-w-md text-[14px] leading-relaxed text-white/55">
            You&apos;re joining a community that ships.
          </p>
        </motion.div>
      </div>

      {/* Dark-themed marquee */}
      <div className="group relative w-full overflow-hidden">
        <div
          className="flex w-max gap-6"
          style={{
            animationName: reduce ? undefined : 'creator-pass-testimonials',
            animationDuration: '90s',
            animationTimingFunction: 'linear',
            animationIterationCount: 'infinite',
          }}
          onPointerEnter={(e) => {
            if (!reduce) (e.currentTarget as HTMLDivElement).style.animationPlayState = 'paused';
          }}
          onPointerLeave={(e) => {
            if (!reduce) (e.currentTarget as HTMLDivElement).style.animationPlayState = 'running';
          }}
        >
          {tripled.map((t, i) => (
            <TestimonialCard
              key={`${t.author.handle}-${i}`}
              author={t.author}
              text={t.text}
              href={t.href}
              className="!min-w-[260px] !max-w-[260px] !border-white/10 !bg-white/[0.03] !text-white backdrop-blur-md hover:!bg-white/[0.07] sm:!min-w-[300px] sm:!max-w-[300px] [&_h3]:!text-white [&_p]:!text-white/70 [&_p:nth-child(2)]:!text-white/40"
            />
          ))}
        </div>

        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#06070A] to-transparent sm:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#06070A] to-transparent sm:w-32" />

        <style jsx>{`
          @keyframes creator-pass-testimonials {
            from {
              transform: translateX(0);
            }
            to {
              transform: translateX(-33.3333%);
            }
          }
        `}</style>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   Closing CTA — emotional, cinematic
   ───────────────────────────────────────────── */

function ClosingCTA({
  onUnlock,
  reduce,
  preferLightMotion,
}: {
  onUnlock: () => void;
  reduce: boolean;
  preferLightMotion: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="relative w-full overflow-hidden px-4 py-16 sm:px-5 sm:py-28">
      {/* Soft radial glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#05A3FD]/15 blur-3xl"
      />

      {/* Animated concentric rings */}
      {!reduce && !preferLightMotion && (
        <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#05A3FD]/25"
              animate={{ scale: [1, 2.4, 1], opacity: [0.5, 0, 0.5] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: 'easeOut',
                delay: i * 1.6,
              }}
            />
          ))}
        </div>
      )}

      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
        className="relative mx-auto flex max-w-2xl flex-col items-center text-center"
      >
        <span className="rounded-full border border-[#05A3FD]/30 bg-[#05A3FD]/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9BD0FF]">
          Your move
        </span>
        <h2
          className="mt-5 font-heading text-[clamp(2rem,8vw,3.5rem)] font-bold leading-[1] tracking-[-0.03em] text-white"
          style={{ textShadow: '0 0 80px rgba(5,163,253,0.5)' }}
        >
          The pass is{' '}
          <span className="relative inline-block">
            waiting.
            <motion.span
              aria-hidden
              className="absolute -bottom-1 left-0 h-[3px] w-full origin-left rounded-full bg-gradient-to-r from-[#05A3FD] to-[#9BD0FF]"
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : undefined}
              transition={{ duration: 0.9, delay: 0.4, ease: EASE_OUT_EXPO }}
            />
          </span>
        </h2>
        <p className="mt-4 max-w-md text-[14px] leading-relaxed text-white/55 sm:text-[15px]">
          Activate in 30 seconds. Keep it forever. Watch what you build with it.
        </p>

        <Magnetic strength={preferLightMotion ? 0 : 0.22} className="mt-9 w-full max-w-xs">
          <motion.button
            type="button"
            onClick={onUnlock}
            whileHover={reduce ? undefined : { scale: 1.03, y: -3 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 420, damping: 24 }}
            className="group relative inline-flex min-h-[60px] w-full items-center justify-center gap-3 overflow-hidden rounded-full bg-white font-heading text-[17px] font-semibold text-[#07080C] shadow-[0_24px_72px_-12px_rgba(5,163,253,0.7)] hover:shadow-[0_30px_90px_-12px_rgba(5,163,253,0.95)]"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-black/10 to-transparent transition-transform duration-700 group-hover:translate-x-full"
            />
            <span className="relative z-10">Activate My Pass</span>
            <motion.span
              className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#07080C] text-white"
              animate={reduce ? undefined : { x: [0, 3, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <svg width="14" height="14" viewBox="0 0 13 13" fill="none" aria-hidden>
                <path
                  d="M2.5 6.5h8m0 0L8 4m2.5 2.5L8 9"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.span>
          </motion.button>
        </Magnetic>

        <p className="mt-5 text-[12px] text-white/35">
          Free forever · 1M tokens monthly · Lifetime access
        </p>
      </motion.div>
    </section>
  );
}
