'use client';

import React, { useRef, useEffect, useState } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useInView,
  useReducedMotion,
  useScroll,
  type Variants,
} from 'framer-motion';
import { cn } from '@/lib/utils';

/* ------------------------------------------------------------------ */
/* Shared easing & spring tokens                                       */
/* ------------------------------------------------------------------ */

export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;
export const EASE_OUT_QUART = [0.25, 1, 0.5, 1] as const;
export const EASE_IN_OUT_CIRC = [0.85, 0, 0.15, 1] as const;

export const SPRING_SOFT = { type: 'spring' as const, stiffness: 120, damping: 18, mass: 0.6 };
export const SPRING_SNAPPY = { type: 'spring' as const, stiffness: 320, damping: 22, mass: 0.5 };
export const SPRING_BOUNCY = { type: 'spring' as const, stiffness: 240, damping: 12, mass: 0.7 };
export const SPRING_MAGNETIC = { type: 'spring' as const, stiffness: 220, damping: 18, mass: 0.4 };

/* ------------------------------------------------------------------ */
/* SplitText - per-word stagger with blur-to-sharp reveal              */
/* ------------------------------------------------------------------ */

interface SplitTextProps {
  text: string;
  className?: string;
  wordClassName?: string;
  delay?: number;
  stagger?: number;
  trigger?: 'mount' | 'inView';
  by?: 'word' | 'char';
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div';
}

export function SplitText({
  text,
  className,
  wordClassName,
  delay = 0,
  stagger = 0.06,
  trigger = 'mount',
  by = 'word',
  as = 'span',
}: SplitTextProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once: true, margin: '-10% 0px -10% 0px' });

  const tokens = by === 'word' ? text.split(' ') : text.split('');
  const shouldAnimate = trigger === 'inView' ? inView : true;

  const container: Variants = {
    hidden: { opacity: reduce ? 1 : 0 },
    show: {
      opacity: 1,
      transition: {
        delayChildren: delay,
        staggerChildren: reduce ? 0 : stagger,
      },
    },
  };

  const item: Variants = {
    hidden: {
      opacity: 0,
      y: '0.6em',
      filter: 'blur(12px)',
    },
    show: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 0.9, ease: EASE_OUT_EXPO },
    },
  };

  const MotionTag = motion[as as keyof typeof motion] as typeof motion.span;

  return (
    <MotionTag
      ref={ref as React.RefObject<HTMLSpanElement>}
      variants={container}
      initial="hidden"
      animate={shouldAnimate ? 'show' : 'hidden'}
      className={cn('inline-block', className)}
      aria-label={text}
    >
      {tokens.map((token, i) => (
        <span
          key={`${token}-${i}`}
          className={cn('inline-block overflow-hidden align-baseline pb-[0.14em]', by === 'word' ? 'mr-[0.25em]' : '')}
          aria-hidden
        >
          <motion.span variants={item} className={cn('inline-block', wordClassName)}>
            {token === ' ' ? '\u00A0' : token}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}

/* ------------------------------------------------------------------ */
/* MagneticButton - cursor-tracking gravitational pull                 */
/* ------------------------------------------------------------------ */

interface MagneticProps {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}

export function Magnetic({ children, strength = 0.35, className }: MagneticProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, SPRING_MAGNETIC);
  const sy = useSpring(y, SPRING_MAGNETIC);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    x.set((e.clientX - cx) * strength);
    y.set((e.clientY - cy) * strength);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      style={{ x: sx, y: sy }}
      className={cn('inline-block', className)}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Counter - tick-up animation when in view                            */
/* ------------------------------------------------------------------ */

interface CounterProps {
  value: number;
  durationMs?: number;
  className?: string;
  format?: (n: number) => string;
}

export function Counter({
  value,
  durationMs = 1400,
  className,
  format = (n) => Math.round(n).toString(),
}: CounterProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, margin: '-20%' });
  const [display, setDisplay] = useState(reduce ? value : 0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setDisplay(value);
      return;
    }
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(eased * value);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, durationMs, reduce]);

  return (
    <span ref={ref} className={cn('tabular-nums', className)}>
      {format(display)}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* useParallax - bind translateY to scroll progress                    */
/* ------------------------------------------------------------------ */

export function useParallax(distance: number = 80) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-distance, distance]);
  return { ref, y };
}

/* ------------------------------------------------------------------ */
/* useScrollProgress - global page scroll 0-1                          */
/* ------------------------------------------------------------------ */

export function useScrollProgress() {
  const { scrollY } = useScroll();
  return scrollY;
}
