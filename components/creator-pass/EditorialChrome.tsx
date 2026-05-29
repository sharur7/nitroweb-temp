'use client';

import React, { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import { cn } from '@/lib/utils';

/* ------------------------------------------------------------------
   GridBackdrop
   Pure black field + blueprint grid + single brand-blue accent.
   Replaces the generic "bluish glow blob" AuroraBackdrop.
------------------------------------------------------------------ */
interface GridBackdropProps {
  className?: string;
  variant?: 'hero' | 'flat' | 'reveal';
}

export function GridBackdrop({ className, variant = 'hero' }: GridBackdropProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const gridY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -140]);

  return (
    <div
      ref={ref}
      aria-hidden
      className={cn(
        'pointer-events-none absolute inset-0 -z-30 overflow-hidden',
        'bg-[#050608]',
        className,
      )}
    >
      {/* Deep vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(110%_80%_at_50%_0%,#0b1623_0%,#050608_55%,#000_100%)]" />

      {/* Blueprint grid */}
      <motion.div style={{ y: gridY }} className="absolute inset-x-0 -inset-y-[15%]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.07) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.07) 1px,transparent 1px)',
            backgroundSize: '80px 80px',
            maskImage:
              'radial-gradient(ellipse 75% 65% at 50% 25%,#000 20%,transparent 85%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 75% 65% at 50% 25%,#000 20%,transparent 85%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.03) 1px,transparent 1px)',
            backgroundSize: '20px 20px',
            opacity: 0.5,
            maskImage:
              'radial-gradient(ellipse 50% 45% at 50% 22%,#000 15%,transparent 80%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 50% 45% at 50% 22%,#000 15%,transparent 80%)',
          }}
        />
      </motion.div>

      {/* Single narrow brand accent — NOT a blob, just a tight top edge glow */}
      {variant !== 'flat' && (
        <div
          className="absolute left-1/2 top-0 h-[45vh] w-[60vw] max-w-3xl -translate-x-1/2"
          style={{
            background:
              'radial-gradient(40% 50% at 50% 0%,rgba(5,163,253,0.14),transparent 80%)',
          }}
        />
      )}

      {/* Film grain */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
    </div>
  );
}

/* ------------------------------------------------------------------
   FrameLines — thin vertical column guides
------------------------------------------------------------------ */
export function FrameLines({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        'pointer-events-none absolute inset-y-0 left-0 right-0 z-0 mx-auto max-w-7xl',
        className,
      )}
    >
      <div className="absolute inset-y-0 left-4 w-px bg-white/[0.055] sm:left-8" />
      <div className="absolute inset-y-0 right-4 w-px bg-white/[0.055] sm:right-8" />
    </div>
  );
}

/* ------------------------------------------------------------------
   SectionLabel — editorial marker
------------------------------------------------------------------ */
interface SectionLabelProps {
  number: string;
  label: string;
  caption?: string;
  className?: string;
}
export function SectionLabel({ number, label, caption, className }: SectionLabelProps) {
  return (
    <div
      className={cn(
        'flex items-baseline gap-3 border-l-2 border-white/10 pl-4',
        'text-[10px] font-medium uppercase tracking-[0.24em] text-white/50',
        className,
      )}
    >
      <span className="text-white/75">{number}</span>
      <span>{label}</span>
      {caption && (
        <>
          <span className="h-px w-6 bg-white/15" />
          <span className="normal-case tracking-normal text-white/35">{caption}</span>
        </>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------
   ScrollProgress — fixed top hairline
------------------------------------------------------------------ */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <motion.div
      aria-hidden
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="fixed left-0 right-0 top-0 z-50 h-[2px] bg-gradient-to-r from-[#187CF4] via-[#05A3FD] to-[#187CF4]"
    />
  );
}

/* ------------------------------------------------------------------
   TickerStrip — thin marquee
------------------------------------------------------------------ */
export function TickerStrip({ items, className }: { items: string[]; className?: string }) {
  return (
    <div
      className={cn(
        'relative w-full overflow-hidden border-y border-white/[0.07] bg-black/35 py-3',
        className,
      )}
    >
      <div
        className="flex gap-14 whitespace-nowrap"
        style={{ animation: 'ticker 40s linear infinite' }}
      >
        {[...items, ...items, ...items].map((item, i) => (
          <span
            key={i}
            className="flex shrink-0 items-center gap-3 text-[10px] font-medium uppercase tracking-[0.24em] text-white/45"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#05A3FD]" />
            {item}
          </span>
        ))}
      </div>
      <style>{`@keyframes ticker{to{transform:translateX(-33.333%)}}`}</style>
    </div>
  );
}
