'use client';

import React, { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { DotLoader } from '@/components/ui/dot-loader';
import NitroLogo from './NitroLogo';
import { EASE_OUT_EXPO } from './motion-primitives';
import { useDeviceMotion } from '@/lib/use-device-motion';

interface GeneratingPassProps {
  name: string;
  uniqueId: string;
  onComplete: () => void;
  durationMs?: number;
}

const GAME_FRAMES = [
  [14, 7, 0, 8, 6, 13, 20],
  [14, 7, 13, 20, 16, 27, 21],
  [14, 20, 27, 21, 34, 24, 28],
  [27, 21, 34, 28, 41, 32, 35],
  [34, 28, 41, 35, 48, 40, 42],
  [34, 28, 41, 35, 48, 42, 46],
  [34, 28, 41, 35, 48, 42, 38],
  [34, 28, 41, 35, 48, 30, 21],
  [34, 28, 41, 48, 21, 22, 14],
  [34, 28, 41, 21, 14, 16, 27],
  [34, 28, 21, 14, 10, 20, 27],
  [28, 21, 14, 4, 13, 20, 27],
  [28, 21, 14, 12, 6, 13, 20],
  [28, 21, 14, 6, 13, 20, 11],
  [28, 21, 14, 6, 13, 20, 10],
  [14, 6, 13, 20, 9, 7, 21],
];

export default function GeneratingPass({
  name,
  onComplete,
  durationMs = 3400,
}: GeneratingPassProps) {
  const reduce = useReducedMotion();
  const { preferLightMotion } = useDeviceMotion();
  const effectiveDuration = preferLightMotion ? Math.min(durationMs, 2800) : durationMs;

  useEffect(() => {
    const done = setTimeout(onComplete, effectiveDuration);
    return () => clearTimeout(done);
  }, [effectiveDuration, onComplete]);

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-black px-5"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(70% 60% at 50% 40%, rgba(5,163,253,0.18) 0%, rgba(0,0,0,0) 70%)',
        }}
      />

      {!reduce && !preferLightMotion && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 h-px"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(5,163,253,0.7), transparent)',
            boxShadow: '0 0 16px rgba(5,163,253,0.6)',
          }}
          animate={{ y: ['12vh', '88vh', '12vh'] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        />
      )}

      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
        className="mb-10"
      >
        <NitroLogo size={28} withText />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.08, ease: EASE_OUT_EXPO }}
        className="flex w-full max-w-sm flex-col items-center gap-5 rounded-2xl border border-[#05A3FD]/20 bg-[#05A3FD]/[0.06] px-6 py-6 backdrop-blur-md sm:max-w-md sm:px-8 sm:py-7"
      >
        <DotLoader
          frames={GAME_FRAMES}
          duration={110}
          className="gap-0.5 sm:gap-1"
          dotClassName="size-1.5 bg-white/12 transition-all duration-75 sm:size-2 [&.active]:bg-[#05A3FD] [&.active]:shadow-[0_0_8px_rgba(5,163,253,0.85)]"
        />

        <div className="text-center">
          <p className="font-heading text-[clamp(1.125rem,4vw,1.375rem)] font-semibold text-white">
            Generating
          </p>
          <p className="mt-1.5 text-[13px] text-white/50 sm:text-[14px]">
            Minting pass for <span className="text-white/80">{name}</span>
          </p>
        </div>
      </motion.div>
    </motion.section>
  );
}
