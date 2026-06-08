'use client';

import { motion } from 'framer-motion';
import { EASE_OUT_EXPO } from '@/components/creator-pass/motion-primitives';

interface OptionSelectFlashProps {
  active: boolean;
}

/** Brief ring + bloom when an option is confirmed before advancing */
export default function OptionSelectFlash({ active }: OptionSelectFlashProps) {
  if (!active) return null;

  return (
    <>
      <motion.span
        aria-hidden
        className="pointer-events-none absolute inset-0 z-20 rounded-[inherit]"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{
          opacity: [0, 0.85, 0.35],
          scale: [0.96, 1.03, 1.01],
        }}
        transition={{ duration: 0.52, ease: EASE_OUT_EXPO }}
        style={{
          boxShadow:
            '0 0 0 2px rgba(5,163,253,0.75), 0 0 28px rgba(5,163,253,0.35), inset 0 0 24px rgba(5,163,253,0.08)',
        }}
      />
      <motion.span
        aria-hidden
        className="pointer-events-none absolute inset-x-6 bottom-0 z-20 h-px bg-gradient-to-r from-transparent via-white to-transparent"
        initial={{ opacity: 0, scaleX: 0.4 }}
        animate={{ opacity: [0, 1, 0], scaleX: [0.4, 1, 0.9] }}
        transition={{ duration: 0.52, ease: EASE_OUT_EXPO }}
      />
    </>
  );
}
