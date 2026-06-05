'use client';

import { motion, useReducedMotion } from 'framer-motion';
import type { LeaderboardEntry, PassStats } from './types';
import { EASE_OUT_EXPO } from '@/components/creator-pass/motion-primitives';
import LeaderboardStats from './LeaderboardStats';
import LeaderboardEmptyState from './LeaderboardEmptyState';
import LeaderboardAvatar from './LeaderboardAvatar';

function RankBadge({ rank }: { rank: number }) {
  if (rank === 1) {
    return (
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#9BD0FF] via-[#05A3FD] to-[#187CF4] pass-display text-[14px] font-bold text-[#07080C] shadow-[0_0_24px_rgba(5,163,253,0.55)]">
        1
      </span>
    );
  }
  if (rank === 2) {
    return (
      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/10 pass-display text-[13px] font-bold text-white backdrop-blur-sm">
        2
      </span>
    );
  }
  if (rank === 3) {
    return (
      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#05A3FD]/35 bg-[#05A3FD]/12 pass-display text-[13px] font-bold text-[#9BD0FF]">
        3
      </span>
    );
  }
  return (
    <span className="flex h-10 w-10 items-center justify-center pass-mono text-[12px] font-semibold tabular-nums text-white/40">
      {rank}
    </span>
  );
}

interface LeaderboardListProps {
  entries: LeaderboardEntry[];
  stats: PassStats;
}

export default function LeaderboardList({ entries, stats }: LeaderboardListProps) {
  const reduce = useReducedMotion();

  return (
    <div className="pass-page-shell mx-4 px-1 sm:mx-6 sm:px-2">
      <div className="relative overflow-hidden rounded-[32px] border border-white/[0.1] bg-gradient-to-b from-white/[0.08] to-white/[0.02] p-1.5 shadow-[0_28px_90px_-28px_rgba(5,163,253,0.4)] backdrop-blur-xl">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#05A3FD]/70 to-transparent"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-20 top-12 h-48 w-48 rounded-full bg-[#05A3FD]/12 blur-3xl"
        />

        <div className="pass-leaderboard-card relative rounded-[28px] bg-[#06070A]/85 px-4 py-6 sm:px-6 sm:py-8">
          <LeaderboardStats stats={stats} />

          {entries.length === 0 ? (
            <div className="mt-6 sm:mt-8">
              <LeaderboardEmptyState />
            </div>
          ) : (
            <>
              <div className="my-6 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent sm:my-8" />

              <div
                className="mb-4 grid grid-cols-[3rem_1fr_1.15fr] items-end gap-3 px-1 sm:grid-cols-[3.25rem_0.9fr_1.1fr] sm:gap-4"
                aria-hidden
              >
                <span className="pass-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-white/35">
                  Rank
                </span>
                <span className="pass-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-white/35">
                  Creator
                </span>
                <span className="text-right pass-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-white/35">
                  Building
                </span>
              </div>

              <ul className="space-y-3 sm:space-y-3.5" role="list">
                {entries.map((entry, i) => {
                  const isTop3 = entry.rank <= 3;
                  return (
                    <motion.li
                      key={`${entry.rank}-${entry.name}-${entry.building}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, delay: i * 0.04, ease: EASE_OUT_EXPO }}
                      whileTap={reduce ? undefined : { scale: 0.99 }}
                      className={`grid grid-cols-[3rem_1fr_1.15fr] items-center gap-3 rounded-2xl border px-3 py-4 sm:grid-cols-[3.25rem_0.9fr_1.1fr] sm:gap-4 sm:px-4 sm:py-4.5 ${
                        isTop3
                          ? 'border-[#05A3FD]/22 bg-gradient-to-r from-[#05A3FD]/[0.14] via-white/[0.04] to-transparent'
                          : 'border-white/[0.07] bg-white/[0.025]'
                      }`}
                    >
                      <RankBadge rank={entry.rank} />

                      <div className="flex min-w-0 items-center gap-3">
                        <LeaderboardAvatar
                          avatarId={entry.avatarId}
                          imageUrl={entry.imageUrl}
                          name={entry.name}
                          isTop3={isTop3}
                        />
                        <p className="truncate pass-display text-[16px] font-semibold text-white sm:text-[17px]">
                          {entry.name}
                        </p>
                      </div>

                      <p
                        className={`text-right text-[12px] leading-snug sm:text-[13px] sm:leading-relaxed ${
                          isTop3 ? 'text-[#9BD0FF]/90' : 'text-white/55'
                        }`}
                      >
                        {entry.building}
                      </p>
                    </motion.li>
                  );
                })}
              </ul>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
