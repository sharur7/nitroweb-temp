'use client';

import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { EASE_OUT_EXPO } from '@/components/creator-pass/motion-primitives';

interface PassModalShellProps {
  children: ReactNode;
  onClose: () => void;
  ariaLabelledBy: string;
  maxWidthClass?: string;
}

export default function PassModalShell({
  children,
  onClose,
  ariaLabelledBy,
  maxWidthClass = 'max-w-md',
}: PassModalShellProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-end justify-center p-4 pb-8 sm:items-center sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby={ariaLabelledBy}
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/78 backdrop-blur-md" />

      <motion.div
        initial={{ y: 72, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 48, opacity: 0 }}
        transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full ${maxWidthClass} rounded-[32px] border border-white/[0.14] bg-white/[0.06] p-2.5 shadow-[0_40px_120px_-30px_rgba(5,163,253,0.4)] backdrop-blur-2xl sm:p-3`}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[32px] bg-gradient-to-br from-white/[0.1] via-transparent to-[#05A3FD]/[0.05]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent"
        />
        {children}
      </motion.div>
    </motion.div>
  );
}
