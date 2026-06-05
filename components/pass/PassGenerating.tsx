'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { DotLoader } from '@/components/ui/dot-loader';
import { EASE_OUT_EXPO } from '@/components/creator-pass/motion-primitives';
import { useDeviceMotion } from '@/lib/use-device-motion';
import PassTopBar from './PassTopBar';

const STEPS = [
  'Building profile...',
  'Reserving creator pass...',
  'Preparing starter kit...',
  'Ranking creator...',
];

const GAME_FRAMES = [
  [14, 7, 0, 8, 6, 13, 20],
  [14, 7, 13, 20, 16, 27, 21],
  [27, 21, 34, 28, 41, 32, 35],
  [34, 28, 41, 35, 48, 40, 42],
  [34, 28, 41, 21, 14, 10, 20],
  [28, 21, 14, 6, 13, 20, 11],
  [14, 6, 13, 20, 9, 7, 21],
];

interface PassGeneratingProps {
  name: string;
  onComplete: () => void;
  durationMs?: number;
}

export default function PassGenerating({
  name,
  onComplete,
  durationMs = 3200,
}: PassGeneratingProps) {
  const reduce = useReducedMotion();
  const { preferLightMotion } = useDeviceMotion();
  const [stepIndex, setStepIndex] = useState(0);
  const effectiveDuration = preferLightMotion ? Math.min(durationMs, 2600) : durationMs;
  const stepMs = effectiveDuration / STEPS.length;

  useEffect(() => {
    const timers = STEPS.map((_, i) =>
      setTimeout(() => setStepIndex(i), i * stepMs),
    );
    const done = setTimeout(onComplete, effectiveDuration);
    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(done);
    };
  }, [effectiveDuration, onComplete, stepMs]);

  return (
    <div className="flex min-h-[100svh] flex-col">
      <PassTopBar />
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="pass-grid-bg relative flex flex-1 flex-col items-center justify-center px-5 pb-12"
        aria-live="polite"
        aria-busy="true"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          className="pass-panel flex w-full max-w-sm flex-col items-center gap-5 px-6 py-7 sm:max-w-md"
        >
          <DotLoader
            frames={GAME_FRAMES}
            duration={110}
            className="gap-0.5 sm:gap-1"
            dotClassName="size-1.5 bg-white/12 transition-all duration-75 sm:size-2 [&.active]:bg-[#05A3FD] [&.active]:shadow-[0_0_8px_rgba(5,163,253,0.85)]"
          />

          <div className="min-h-[3rem] w-full text-center">
            <AnimatePresence mode="wait">
              <motion.p
                key={stepIndex}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="pass-display text-[clamp(1rem,4vw,1.2rem)] text-white"
              >
                {STEPS[stepIndex]}
              </motion.p>
            </AnimatePresence>
            <p className="pass-body mt-2 text-[13px] text-white/45">
              Minting pass for <span className="text-white/80">{name}</span>
            </p>
          </div>

          {!reduce && !preferLightMotion && (
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/8">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[#187CF4] to-[#05A3FD]"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: effectiveDuration / 1000, ease: 'easeInOut' }}
              />
            </div>
          )}
        </motion.div>
      </motion.section>
    </div>
  );
}
