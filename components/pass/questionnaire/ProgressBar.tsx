'use client';

import { motion, useReducedMotion } from 'framer-motion';
import MiniPassCardIcon from '../MiniPassCardIcon';

export default function ProgressBar({ step, total = 4 }: { step: number; total?: number }) {
  const reduce = useReducedMotion();
  const pct = Math.min(100, (step / total) * 100);

  return (
    <div
      className="px-4 pt-6 sm:px-5"
      role="progressbar"
      aria-valuenow={step}
      aria-valuemin={1}
      aria-valuemax={total}
    >
      <div className="mb-2.5 flex items-center justify-between">
        <span className="pass-mono text-white/45">
          Step {step} of {total}
        </span>
        <span className="pass-mono tabular-nums text-white/35">{Math.round(pct)}%</span>
      </div>
      <div className="relative h-2 overflow-visible rounded-full bg-white/[0.08]">
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[#187CF4] via-[#05A3FD] to-[#9BD0FF]"
          initial={false}
          animate={{ width: `${pct}%` }}
          transition={reduce ? { duration: 0 } : { duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          style={{ boxShadow: '0 0 14px rgba(5,163,253,0.55)' }}
        />
        <motion.div
          className="absolute top-1/2 z-10 -translate-y-1/2"
          initial={false}
          animate={{ left: `calc(${pct}% - 14px)` }}
          transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 280, damping: 26 }}
        >
          <MiniPassCardIcon />
        </motion.div>
      </div>
    </div>
  );
}
