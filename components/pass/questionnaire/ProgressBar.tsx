'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft } from 'lucide-react';
import MiniPassCardIcon from '../MiniPassCardIcon';

interface ProgressBarProps {
  step: number;
  total?: number;
  onBack?: () => void;
}

export default function ProgressBar({ step, total = 4, onBack }: ProgressBarProps) {
  const reduce = useReducedMotion();
  const pct = Math.min(100, (step / total) * 100);

  return (
    <div
      className="px-4 pt-[calc(1.75rem*1.15)] pb-[calc(1.5rem*1.24)] sm:px-5"
      role="progressbar"
      aria-valuenow={step}
      aria-valuemin={1}
      aria-valuemax={total}
    >
      <div className="mb-2.5 flex min-h-7 items-center justify-between gap-3">
        <div className="min-w-[4.5rem]">
          {onBack ? (
            <button
              type="button"
              onClick={onBack}
              className="inline-flex min-h-[40px] items-center gap-1 rounded-lg px-1 font-poppins text-[13px] font-semibold text-white/55 transition-colors hover:text-white"
              aria-label="Go back"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={2.75} aria-hidden />
              Back
            </button>
          ) : null}
        </div>
        <span className="font-poppins text-sm font-semibold tabular-nums text-white/80">
          {step} of {total}
        </span>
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
