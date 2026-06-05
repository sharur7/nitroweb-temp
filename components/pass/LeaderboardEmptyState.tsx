'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { EASE_OUT_EXPO } from '@/components/creator-pass/motion-primitives';

const GHOST_CREATORS = [
  { name: 'Your name here', building: 'Your MCP build' },
  { name: 'Next creator', building: 'Waiting to ship' },
  { name: 'Third spot', building: 'Open rank' },
];

export default function LeaderboardEmptyState() {
  const reduce = useReducedMotion();

  return (
    <div className="relative overflow-hidden rounded-[24px] border border-dashed border-[#05A3FD]/25 bg-gradient-to-b from-[#05A3FD]/[0.08] to-transparent px-5 py-8 sm:px-8 sm:py-10">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#05A3FD]/15 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-20 -left-10 h-40 w-40 rounded-full bg-[#187CF4]/12 blur-3xl"
      />

      <div className="relative text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#05A3FD]/30 bg-[#05A3FD]/10 shadow-[0_0_40px_rgba(5,163,253,0.25)]"
        >
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden>
            <path
              d="M8 22V12l8-5 8 5v10l-8 5-8-5z"
              stroke="#9BD0FF"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path d="M16 17v10M8 12l8 5 8-5" stroke="#05A3FD" strokeWidth="1.5" strokeLinejoin="round" />
          </svg>
        </motion.div>

        <h3 className="pass-display text-[clamp(1.25rem,4vw,1.6rem)] text-white">
          The board is wide open
        </h3>
        <p className="pass-body mx-auto mt-2 max-w-md text-[14px] leading-relaxed text-white/55 sm:text-[15px]">
          No creators on the leaderboard yet. Claim your pass, ship your first MCP build, and
          take the #1 spot before everyone else catches on.
        </p>
      </div>

      <ul className="relative mt-8 space-y-2.5" aria-hidden>
        {GHOST_CREATORS.map((ghost, i) => (
          <motion.li
            key={ghost.name}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.12 + i * 0.06, ease: EASE_OUT_EXPO }}
            className="grid grid-cols-[3rem_1fr_1.15fr] items-center gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.02] px-3 py-3.5 sm:grid-cols-[3.25rem_0.9fr_1.1fr] sm:gap-4 sm:px-4"
          >
            <span className="pass-mono flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-[12px] text-white/25">
              {i + 1}
            </span>
            <div className="flex items-center gap-3">
              <span className="h-11 w-11 shrink-0 rounded-xl bg-gradient-to-br from-white/10 to-white/[0.02] ring-1 ring-white/10 sm:h-12 sm:w-12" />
              <span className="pass-display text-[15px] text-white/25">{ghost.name}</span>
            </div>
            <span className="text-right text-[12px] text-white/20 sm:text-[13px]">{ghost.building}</span>
          </motion.li>
        ))}
      </ul>

      {!reduce && (
        <motion.p
          animate={{ opacity: [0.45, 0.85, 0.45] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="pass-mono relative mt-6 text-center text-[10px] text-[#9BD0FF]/70"
        >
          First creator sets the pace
        </motion.p>
      )}
    </div>
  );
}
