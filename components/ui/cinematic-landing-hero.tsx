'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from '@/lib/utils';
import { CreatorPassCard } from '@/components/ui/creator-pass-card';
import { CREATOR_TIER } from '@/components/creator-pass/types';
import { useDeviceMotion } from '@/lib/use-device-motion';
import { killCreatorPassScrollTriggers } from '@/lib/gsap-scroll-cleanup';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const INJECTED_STYLES = `
  .gsap-reveal { visibility: hidden; }

  .film-grain {
      position: absolute; inset: 0; pointer-events: none;
      z-index: 50; opacity: 0.05; mix-blend-mode: overlay;
      background: url('data:image/svg+xml;utf8,<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><filter id="noiseFilter"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch"/></filter><rect width="100%" height="100%" filter="url(%23noiseFilter)"/></svg>');
  }

  .bg-grid-nitro {
      background-size: 60px 60px;
      background-image:
          linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px);
      mask-image: radial-gradient(ellipse at center, black 0%, transparent 70%);
      -webkit-mask-image: radial-gradient(ellipse at center, black 0%, transparent 70%);
  }

  .text-3d-matte {
      color: #ffffff;
      text-shadow: 0 8px 24px rgba(5,163,253,0.2), 0 2px 4px rgba(0,0,0,0.35);
  }

  .text-silver-matte {
      background: linear-gradient(180deg, #ffffff 0%, rgba(255,255,255,0.35) 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      transform: translateZ(0);
  }

  .text-card-silver-matte {
      background: linear-gradient(180deg, #FFFFFF 0%, #A1A1AA 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      transform: translateZ(0);
  }

  .premium-depth-card {
      background: linear-gradient(145deg, #0e1f4f 0%, #050913 100%);
      box-shadow:
          0 24px 64px -16px rgba(0, 0, 0, 0.85),
          inset 0 1px 2px rgba(255, 255, 255, 0.15),
          inset 0 -2px 4px rgba(0, 0, 0, 0.75);
      border: 1px solid rgba(255, 255, 255, 0.05);
      position: relative;
      will-change: transform;
  }

  .card-sheen {
      position: absolute; inset: 0; border-radius: inherit; pointer-events: none; z-index: 50;
      background: radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(5,163,253,0.1) 0%, transparent 42%);
      mix-blend-mode: screen;
  }

  .floating-ui-badge {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.09) 0%, rgba(255, 255, 255, 0.02) 100%);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      box-shadow:
          0 0 0 1px rgba(255, 255, 255, 0.10),
          0 16px 40px -12px rgba(0, 0, 0, 0.65),
          inset 0 1px 1px rgba(255,255,255,0.15);
  }

  @media (max-width: 767px) {
    .premium-depth-card {
      box-shadow: 0 20px 48px -16px rgba(0, 0, 0, 0.8);
    }
    .floating-ui-badge {
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
    }
  }
`;

export interface CinematicHeroProps extends React.HTMLAttributes<HTMLDivElement> {
  brandName?: string;
  tagline1?: string;
  tagline2?: string;
  cardHeading?: string;
  cardDescription?: React.ReactNode;
  metricLabel?: string;
  metricValue?: string;
  passName?: string;
  passUniqueId?: string;
  passAvatarId?: number | null;
  passPhotoDataUrl?: string | null;
  onPrimaryCta?: () => void;
  onSecondaryCta?: () => void;
}

/* ─── Mobile: static layout — everything visible immediately, no scroll-gating ─── */

function MobileCinematicHero({
  brandName = 'NitroStack',
  tagline1 = 'One pass.',
  tagline2 = 'Every surface.',
  cardHeading = 'Your developer identity.',
  metricLabel = 'Tokens / month',
  metricValue = '1M',
  passName = 'Future Builder',
  passUniqueId = 'NS-PASS-PREVIEW',
  passAvatarId = 1,
  passPhotoDataUrl = null,
  onPrimaryCta,
  passCardWidth,
  className,
}: CinematicHeroProps & { passCardWidth: number }) {
  const reduce = useReducedMotion();
  const { preferLightMotion } = useDeviceMotion();

  return (
    <section
      className={cn(
        'relative flex min-h-[100svh] w-full flex-col items-center justify-start overflow-hidden bg-black pb-10 pt-24',
        className,
      )}
    >
      <style dangerouslySetInnerHTML={{ __html: INJECTED_STYLES }} />
      <div className="film-grain" aria-hidden />
      <div className="bg-grid-nitro pointer-events-none absolute inset-0 opacity-40" aria-hidden />

      {/* Ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[50vh] w-[90vw] -translate-x-1/2"
        style={{
          background:
            'radial-gradient(60% 70% at 50% 0%, rgba(5,163,253,0.22) 0%, transparent 75%)',
        }}
      />

      <div className="relative z-10 flex w-full flex-col items-center gap-8 px-4">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 backdrop-blur-md"
        >
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#2AB5A5]" />
          <span className="text-[11px] font-medium text-white/70">Enrollment open · Free</span>
        </motion.div>

        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <h1 className="text-3d-matte font-heading text-[clamp(2.5rem,11vw,4rem)] font-semibold leading-[0.95] tracking-tight">
            {tagline1}
          </h1>
          <h1 className="text-silver-matte mt-1 font-heading text-[clamp(2.5rem,11vw,4rem)] font-bold leading-[0.95] tracking-tighter">
            {tagline2}
          </h1>
          <p className="mt-4 text-[14px] text-white/50">
            {cardHeading}
          </p>
        </motion.div>

        {/* Pass card */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[min(100%,320px)]"
        >
          {/* Metric badge — top left */}
          <div className="floating-ui-badge absolute -left-2 top-4 z-30 flex items-center gap-2 rounded-xl p-2">
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#05A3FD]/40 bg-[#05A3FD]/20">
              <svg className="h-3 w-3 text-[#05A3FD]" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
              </svg>
            </div>
            <div className="min-w-0">
              <p className="font-heading text-[11px] font-bold leading-none text-white">{metricValue}</p>
              <p className="truncate text-[8px] text-[#05A3FD]/85">{metricLabel}</p>
            </div>
          </div>

          {/* Verified badge — bottom right */}
          <div className="floating-ui-badge absolute -right-2 bottom-8 z-30 flex items-center gap-2 rounded-xl p-2">
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#2AB5A5]/40 bg-[#2AB5A5]/20">
              <svg className="h-3 w-3 text-[#2AB5A5]" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
                <path d="M12 2L4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6l-8-4z" />
              </svg>
            </div>
            <div className="min-w-0">
              <p className="font-heading text-[11px] font-bold leading-none text-white">Verified</p>
              <p className="truncate text-[8px] text-[#2AB5A5]/85">Live everywhere</p>
            </div>
          </div>

          <CreatorPassCard
            tier={CREATOR_TIER}
            name={passName}
            uniqueId={passUniqueId}
            avatarId={passAvatarId}
            photoDataUrl={passPhotoDataUrl}
            sizePx={passCardWidth}
            interactive={!preferLightMotion}
          />
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="flex w-full max-w-[280px] flex-col items-center gap-3"
        >
          {onPrimaryCta ? (
            <button
              type="button"
              onClick={onPrimaryCta}
              className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-full bg-white px-6 text-[15px] font-semibold text-[#0A0B10] shadow-[0_12px_36px_-8px_rgba(5,163,253,0.55)] active:scale-[0.97]"
            >
              Activate pass
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black text-white">
                <svg width="11" height="11" viewBox="0 0 13 13" fill="none" aria-hidden>
                  <path d="M2.5 6.5h8m0 0L8 4m2.5 2.5L8 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </button>
          ) : null}
          <p className="text-center text-[11px] text-white/35">Free · No credit card required</p>
        </motion.div>

        {/* Metrics row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex items-center gap-6"
        >
          {[
            { value: '1M', label: 'tokens / mo' },
            { value: '∞', label: 'deployments' },
            { value: '483+', label: 'builders' },
          ].map((m) => (
            <div key={m.label} className="flex flex-col items-center gap-0.5">
              <span className="font-heading text-lg font-bold text-white">{m.value}</span>
              <span className="text-[10px] text-white/40">{m.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Desktop: GSAP cinematic (optimized) ─── */

function DesktopCinematicHero({
  brandName = 'NitroStack',
  tagline1 = 'One pass.',
  tagline2 = 'Every surface.',
  cardHeading = 'Your developer identity.',
  cardDescription,
  metricLabel = 'Tokens / month',
  metricValue = '1M',
  passName = 'Future Builder',
  passUniqueId = 'NS-PASS-PREVIEW',
  passAvatarId = 1,
  passPhotoDataUrl = null,
  onPrimaryCta,
  passCardWidth,
  className,
}: CinematicHeroProps & { passCardWidth: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mainCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = mainCardRef.current;
    if (!card) return;
    let raf = 0;

    const setFromPoint = (clientX: number, clientY: number) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', `${clientX - rect.left}px`);
      card.style.setProperty('--mouse-y', `${clientY - rect.top}px`);
    };

    const onMove = (e: MouseEvent) => {
      if (window.scrollY > window.innerHeight * 1.5) return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setFromPoint(e.clientX, e.clientY));
    };

    const onTouch = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setFromPoint(t.clientX, t.clientY));
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('touchmove', onTouch, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('touchmove', onTouch);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set('.text-track', { autoAlpha: 0, y: 40, scale: 0.94 });
      gsap.set('.text-days', { autoAlpha: 1, clipPath: 'inset(0 100% 0 0)' });
      gsap.set('.main-card', { y: window.innerHeight + 120, autoAlpha: 1 });
      gsap.set(
        ['.card-left-text', '.card-right-text', '.real-pass-wrapper', '.floating-badge'],
        { autoAlpha: 0 },
      );

      gsap.timeline({ delay: 0.2 })
        .to('.text-track', { duration: 1.2, autoAlpha: 1, y: 0, scale: 1, ease: 'expo.out' })
        .to('.text-days', { duration: 1, clipPath: 'inset(0 0% 0 0)', ease: 'power4.inOut' }, '-=0.7');

      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=1400',
          pin: true,
          pinReparent: false,
          scrub: 0.5,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      scrollTl
        .to(['.hero-text-wrapper', '.bg-grid-nitro'], { scale: 1.08, opacity: 0.15, duration: 1.2 }, 0)
        .to('.main-card', { y: 0, ease: 'power3.inOut', duration: 1.2 }, 0)
        .to('.main-card', { width: '100%', height: '100%', borderRadius: '0px', duration: 1 }, '-=0.4')
        .fromTo(
          '.real-pass-wrapper',
          { y: 120, autoAlpha: 0, scale: 0.82 },
          { y: 0, autoAlpha: 1, scale: 1, ease: 'expo.out', duration: 1.4 },
          '-=0.5',
        )
        .fromTo(
          '.floating-badge',
          { y: 40, autoAlpha: 0, scale: 0.9 },
          { y: 0, autoAlpha: 1, scale: 1, stagger: 0.1, ease: 'back.out(1.3)', duration: 0.8 },
          '-=1',
        )
        .fromTo('.card-left-text', { x: -30, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.9 }, '-=0.9')
        .fromTo('.card-right-text', { x: 30, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.9 }, '<')
        .to({}, { duration: 0.8 });
    }, containerRef);

    const onRefresh = () => ScrollTrigger.refresh();
    window.addEventListener('resize', onRefresh, { passive: true });
    return () => {
      window.removeEventListener('resize', onRefresh);
      const triggerEl = containerRef.current;
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === triggerEl) st.kill(true);
      });
      ctx.revert();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={cn(
        'relative flex h-[100svh] min-h-[100dvh] w-full max-w-[100vw] items-center justify-center overflow-hidden bg-black font-sans text-white antialiased',
        className,
      )}
      style={{ touchAction: 'pan-y' }}
    >
      <style dangerouslySetInnerHTML={{ __html: INJECTED_STYLES }} />
      <div className="film-grain" aria-hidden />
      <div className="bg-grid-nitro pointer-events-none absolute inset-0 z-0 opacity-60" aria-hidden />

      <div className="hero-text-wrapper absolute z-10 flex w-full flex-col items-center justify-center px-4 text-center">
        <h1 className="text-track gsap-reveal text-3d-matte mb-2 font-heading text-5xl font-semibold tracking-tight md:text-7xl lg:text-[6rem]">
          {tagline1}
        </h1>
        <h1 className="text-days gsap-reveal text-silver-matte font-heading text-5xl font-bold tracking-tighter md:text-7xl lg:text-[6rem]">
          {tagline2}
        </h1>
        <p className="text-track mt-6 text-sm text-white/55">Scroll to reveal your pass</p>
      </div>

      <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
        <div
          ref={mainCardRef}
          className="main-card premium-depth-card gsap-reveal pointer-events-auto relative flex h-[90vh] w-[94vw] max-w-[1400px] items-center justify-center overflow-hidden rounded-[28px] md:h-[85vh] md:w-[90vw] md:rounded-[36px]"
        >
          <div className="card-sheen" aria-hidden />

          <div className="relative z-10 mx-auto flex h-full w-full max-w-7xl flex-col items-center justify-evenly gap-4 px-4 py-6 lg:grid lg:grid-cols-12 lg:gap-8 lg:px-12 lg:py-0">
            <div className="card-right-text gsap-reveal z-20 order-1 flex w-full justify-center lg:order-3 lg:col-span-4 lg:justify-end">
              <h2 className="text-card-silver-matte font-heading text-[clamp(2.5rem,8vw,6.5rem)] font-black uppercase tracking-tighter">
                {brandName}
              </h2>
            </div>

            <div className="real-pass-wrapper relative z-10 order-2 flex w-full items-center justify-center lg:col-span-4">
              <div className="relative w-full max-w-[340px]">
                <CreatorPassCard
                  tier={CREATOR_TIER}
                  name={passName}
                  uniqueId={passUniqueId}
                  avatarId={passAvatarId}
                  photoDataUrl={passPhotoDataUrl}
                  sizePx={passCardWidth}
                  interactive
                />
                <div className="floating-badge floating-ui-badge absolute left-0 top-4 z-30 flex items-center gap-2 rounded-2xl p-3 lg:-left-14 lg:top-8">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#05A3FD]/40 bg-[#05A3FD]/25">
                    <svg className="h-4 w-4 text-[#05A3FD]" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
                      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-heading text-xs font-bold text-white lg:text-sm">{metricValue}</p>
                    <p className="text-[10px] text-[#05A3FD]/80">{metricLabel}</p>
                  </div>
                </div>
                <div className="floating-badge floating-ui-badge absolute bottom-8 right-0 z-30 flex items-center gap-2 rounded-2xl p-3 lg:-right-14 lg:bottom-12">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#2AB5A5]/45 bg-[#2AB5A5]/25">
                    <svg className="h-4 w-4 text-[#2AB5A5]" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
                      <path d="M12 2L4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6l-8-4z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-heading text-xs font-bold text-white lg:text-sm">Pass verified</p>
                    <p className="text-[10px] text-[#2AB5A5]/85">Live on every surface</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="card-left-text gsap-reveal z-20 order-3 flex w-full flex-col justify-center px-2 text-center lg:order-1 lg:col-span-4 lg:px-0 lg:text-left">
              <h3 className="font-heading text-2xl font-bold tracking-tight text-white lg:text-4xl">
                {cardHeading}
              </h3>
              <p className="mx-auto mt-2 hidden max-w-sm text-sm text-blue-100/70 lg:mx-0 lg:block">
                {cardDescription}
              </p>
              {onPrimaryCta ? (
                <div className="mt-6 hidden lg:flex">
                  <button
                    type="button"
                    onClick={onPrimaryCta}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-[#0A0B10] shadow-[0_16px_40px_-10px_rgba(5,163,253,0.55)] transition-transform hover:scale-[1.02] active:scale-[0.98]"
                  >
                    Activate pass
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

type HeroVariant = 'mobile' | 'desktop';

const MOBILE_MQ = '(max-width: 767px)';

function pickHeroVariant(): HeroVariant {
  if (typeof window === 'undefined') return 'desktop';
  return window.matchMedia(MOBILE_MQ).matches ? 'mobile' : 'desktop';
}

/**
 * Locks mobile vs desktop hero implementation. Breakpoint changes kill GSAP
 * first, briefly unmount, then swap — avoids removeChild errors when toggling
 * devtools device mode while the desktop pin is active.
 */
export function CinematicHero(props: CinematicHeroProps) {
  const { ready, passCardWidth } = useDeviceMotion();
  const [variant, setVariant] = useState<HeroVariant | null>(null);
  const [swapping, setSwapping] = useState(false);
  const variantRef = useRef<HeroVariant | null>(null);

  useEffect(() => {
    return () => killCreatorPassScrollTriggers();
  }, []);

  useEffect(() => {
    if (!ready) return;

    const mq = window.matchMedia(MOBILE_MQ);

    if (variantRef.current === null) {
      const initial = pickHeroVariant();
      variantRef.current = initial;
      setVariant(initial);
    }

    const onBreakpointChange = () => {
      const next = mq.matches ? 'mobile' : 'desktop';
      if (next === variantRef.current) return;

      killCreatorPassScrollTriggers();
      setSwapping(true);

      requestAnimationFrame(() => {
        variantRef.current = next;
        setVariant(next);
        setSwapping(false);
      });
    };

    mq.addEventListener('change', onBreakpointChange);
    return () => mq.removeEventListener('change', onBreakpointChange);
  }, [ready]);

  if (!ready || variant === null || swapping) {
    return (
      <div
        className="flex h-[100svh] min-h-[100dvh] w-full items-center justify-center bg-black"
        aria-hidden={!ready}
        aria-busy={swapping}
      />
    );
  }

  if (variant === 'mobile') {
    return (
      <MobileCinematicHero key="mobile-hero" {...props} passCardWidth={passCardWidth} />
    );
  }

  return (
    <DesktopCinematicHero key="desktop-hero" {...props} passCardWidth={passCardWidth} />
  );
}
