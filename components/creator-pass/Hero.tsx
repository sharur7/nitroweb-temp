'use client';

import React, { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import HoloPass from './HoloPass';
import { CREATOR_TIER } from './types';
import { Magnetic, SplitText, EASE_OUT_EXPO, Counter } from './motion-primitives';
import { GridBackdrop } from './EditorialChrome';
import { UnlockAccessButton } from './UnlockAccessButton';

interface HeroProps {
  onActivate: () => void;
}

const STATS = [
  { n: 500, display: '500', label: 'AI credits' },
  { n: 6, display: '6', label: 'Perks' },
  { n: 0, display: '$0', label: 'Cost' },
];

export default function Hero({ onActivate }: HeroProps) {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const copyY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -80]);
  const cardY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -24]);
  const sectionOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);

  return (
    <section
      ref={sectionRef}
      className="relative isolate min-h-[100svh] w-full overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      <GridBackdrop variant="hero" />

      <motion.div
        style={{ opacity: sectionOpacity }}
        className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 gap-12 px-5 sm:px-10 lg:grid-cols-12 lg:gap-10 lg:pt-6"
      >
        <motion.div
          style={{ y: copyY }}
          className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-left"
        >
          <h1 className="mt-2 overflow-visible pb-2 font-heading font-semibold text-white">
            <span
              className="block"
              style={{
                fontSize: 'clamp(40px,7.5vw,96px)',
                lineHeight: 1.08,
                letterSpacing: '-0.035em',
              }}
            >
              <SplitText text="Activate." as="span" by="word" stagger={0.04} delay={0.15} className="block" />
              <SplitText text="Build." as="span" by="word" stagger={0.04} delay={0.28} className="block opacity-50" />
              <SplitText text="Belong." as="span" by="word" stagger={0.04} delay={0.4} className="block pb-1" />
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.75, ease: EASE_OUT_EXPO }}
            className="mt-6 max-w-[40ch] text-[15px] leading-relaxed text-white/60"
          >
            Your NitroStack Creator Pass unlocks credits, deployments, and builder
            community access. One pass, six perks, no cost.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95, duration: 0.6, ease: EASE_OUT_EXPO }}
            className="mt-9 flex w-full justify-center lg:justify-start"
          >
            <Magnetic strength={0.28}>
              <UnlockAccessButton onClick={onActivate} wide />
            </Magnetic>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.6, ease: EASE_OUT_EXPO }}
            className="mt-10 grid w-full max-w-md grid-cols-3 gap-3 lg:max-w-lg"
          >
            {STATS.map((s) => (
              <div
                key={s.label}
                className="rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-4 text-center lg:text-left"
              >
                <span className="font-heading text-[26px] font-bold leading-none text-white sm:text-[28px]">
                  {s.n > 0 ? <Counter value={s.n} /> : s.display}
                </span>
                <span className="mt-1 block text-[13px] text-white/45">{s.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: cardY }}
          className="flex flex-col items-center lg:col-span-5 lg:items-end"
        >
          <motion.div
            layoutId="creator-pass-card"
            initial={{ opacity: 0, scale: 0.92, rotateY: -12 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1, ease: EASE_OUT_EXPO, delay: 0.35 }}
            style={{ transformStyle: 'preserve-3d' }}
            className="w-full max-w-[320px] sm:max-w-[340px]"
          >
            <HoloPass
              tier={CREATOR_TIER}
              name="Future Builder"
              uniqueId="NS-PASS-PREVIEW"
              avatarId={1}
              floating
              sizePx={340}
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
