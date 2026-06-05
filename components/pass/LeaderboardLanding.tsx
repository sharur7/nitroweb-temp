'use client';

import { motion } from 'framer-motion';
import { EASE_OUT_EXPO } from '@/components/creator-pass/motion-primitives';
import LeaderboardList from './LeaderboardList';
import StickyPassCTA from './StickyPassCTA';
import PassTopBar from './PassTopBar';

import type { LeaderboardEntry, PassStats } from './types';

interface LeaderboardLandingProps {
  entries: LeaderboardEntry[];
  stats: PassStats;
  referralCode?: string;
  onClaim: () => void;
}

export default function LeaderboardLanding({
  entries,
  stats,
  referralCode,
  onClaim,
}: LeaderboardLandingProps) {
  return (
    <div className="relative min-h-[100svh] w-full overflow-x-hidden bg-[#06070A] pb-40">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-[#05A3FD]/12 blur-3xl"
      />

      <PassTopBar />

      {referralCode && (
        <p className="pass-mono relative z-10 mx-auto mb-2 max-w-lg px-5 text-center text-[11px] text-[#9BD0FF]/85 sm:px-8">
          Invited by <span className="text-[#9BD0FF]">{referralCode}</span> — earn 5M tokens on signup
        </p>
      )}

      <header className="pass-page-shell relative z-10 px-5 pb-8 sm:px-8 sm:pb-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08, ease: EASE_OUT_EXPO }}
          className="pass-desktop-hero mx-auto max-w-lg text-center lg:max-w-2xl"
        >
          <h1 className="pass-display text-[clamp(2rem,8vw,2.75rem)] leading-[1.02] text-white">
            Build MCP in{' '}
            <span className="text-[#05A3FD]">mins</span>
          </h1>
          <p className="pass-body mx-auto mt-3 max-w-sm text-[15px] leading-snug text-white/70 sm:text-[16px]">
            Claim your pass. Ship something real. Climb the board.
          </p>
        </motion.div>
      </header>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.12, ease: EASE_OUT_EXPO }}
        className="relative z-10"
      >
        <LeaderboardList entries={entries} stats={stats} />
      </motion.div>

      <StickyPassCTA onClaim={onClaim} />
    </div>
  );
}
