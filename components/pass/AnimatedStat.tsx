'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

export function AnimatedStat({
  value,
  label,
  suffix = '',
  variant = 'inline',
  accent = 'from-[#05A3FD] to-[#9BD0FF]',
}: {
  value: number;
  label: string;
  suffix?: string;
  variant?: 'inline' | 'card';
  accent?: string;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-20px' });
  const [display, setDisplay] = useState(reduce ? value : 0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setDisplay(value);
      return;
    }
    const duration = 1400;
    const start = performance.now();
    let frame: number;
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(eased * value));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value, reduce]);

  if (variant === 'card') {
    return (
      <div
        ref={ref}
        className="relative overflow-hidden rounded-2xl border border-white/[0.1] bg-gradient-to-br from-white/[0.06] to-white/[0.02] px-3 py-4 sm:px-4 sm:py-5"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#05A3FD]/50 to-transparent"
        />
        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.5 }}
          className={`bg-gradient-to-br ${accent} bg-clip-text pass-display text-[clamp(1.75rem,7vw,2.25rem)] font-bold tabular-nums leading-none text-transparent`}
          style={{ textShadow: '0 0 40px rgba(5,163,253,0.25)' }}
        >
          {display.toLocaleString()}
          {suffix}
        </motion.p>
        <p className="mt-2 pass-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-white/55 sm:text-[10px]">
          {label}
        </p>
      </div>
    );
  }

  return (
    <div ref={ref} className="flex flex-1 flex-col items-center gap-1 px-2 py-3 sm:px-4">
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={inView ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.5 }}
        className="pass-display text-[clamp(1.25rem,5vw,1.75rem)] font-bold tabular-nums leading-none text-white"
      >
        {display.toLocaleString()}
        {suffix}
      </motion.p>
      <p className="text-center pass-mono text-[9px] font-medium uppercase tracking-[0.14em] text-white/45 sm:text-[10px]">
        {label}
      </p>
    </div>
  );
}
