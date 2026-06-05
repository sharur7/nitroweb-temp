'use client';

import { motion, useReducedMotion } from 'framer-motion';

/** Shiny mini creator-pass icon for progress bar thumb */
export default function MiniPassCardIcon({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={`relative h-5 w-7 shrink-0 overflow-hidden rounded-[5px] border border-white/25 shadow-[0_0_12px_rgba(5,163,253,0.65)] ${className}`}
      style={{
        background: 'linear-gradient(145deg, #0d1230 0%, #187CF4 55%, #05A3FD 100%)',
      }}
      animate={reduce ? undefined : { scale: [1, 1.06, 1] }}
      transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
    >
      {!reduce && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-transparent"
          animate={{ opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 1.8, repeat: Infinity }}
        />
      )}
      <div className="absolute left-1 top-1 h-1 w-2 rounded-[2px] bg-white/90" aria-hidden />
      <div className="absolute bottom-1 left-1 right-1 h-0.5 rounded-full bg-[#05A3FD]/80" aria-hidden />
    </motion.div>
  );
}
