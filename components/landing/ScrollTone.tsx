'use client';

import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { cn } from '@/lib/utils';

/**
 * Section that starts on a gray tone and settles into the page color as it
 * scrolls into view (as on baseten.co). The headline fills in word by word.
 */
export function ScrollToneSection({ id, children, className }: { id?: string; children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start start'] });
  const tone = useTransform(scrollYProgress, [0.2, 0.95], [1, 0]);
  return (
    <section ref={ref} id={id} className={cn('relative isolate w-full py-20 sm:py-28', className)}>
      <motion.div
        aria-hidden
        style={{ opacity: reduce ? 0 : tone }}
        className="pointer-events-none absolute inset-0 -z-10 bg-[#E4E6EB] [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_80%,transparent)] dark:bg-muted"
      />
      <ScrollProgressContext.Provider value={scrollYProgress}>{children}</ScrollProgressContext.Provider>
    </section>
  );
}

const ScrollProgressContext = React.createContext<MotionValue<number> | null>(null);

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block whitespace-pre">
      {children}
    </motion.span>
  );
}

/**
 * Headline whose words brighten one after another as it scrolls into view.
 * Inside a ScrollToneSection it follows that section; anywhere else it tracks
 * its own position (from entering the lower part of the screen to mid-screen).
 */
export function ScrollFillText({ text, className }: { text: string; className?: string }) {
  const sectionProgress = React.useContext(ScrollProgressContext);
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress: own } = useScroll({ target: ref, offset: ['start 0.95', 'start 0.45'] });
  const progress = sectionProgress ?? own;
  const words = text.split(' ');
  // Own tracking spans the whole range; a section's progress starts later.
  const [from, span] = sectionProgress ? [0.25, 0.6] : [0, 0.85];
  if (reduce) return <span className={className}>{text}</span>;
  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((w, i) => {
          const start = from + (i / words.length) * span;
          return (
            <Word key={i} progress={progress} range={[start, start + span / words.length + 0.05]}>
              {i < words.length - 1 ? `${w} ` : w}
            </Word>
          );
        })}
      </span>
    </span>
  );
}
