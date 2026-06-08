'use client';

import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { LeaderboardCard } from '@/components/ui/leaderboard-card';
import { EASE_OUT_EXPO } from '@/components/creator-pass/motion-primitives';
import type { LeaderboardRankingItem } from '@/components/ui/leaderboard-rankings';
import type { LeaderboardEntry, PassStats } from './types';
import LeaderboardStats from './LeaderboardStats';
import LeaderboardEmptyState from './LeaderboardEmptyState';
import LeaderboardProfileModal from './LeaderboardProfileModal';
import {
  findPassEntryByUserId,
  mapPassPodiumRankings,
  mapPassRankingItems,
} from './map-pass-leaderboard';

interface LeaderboardListProps {
  entries: LeaderboardEntry[];
  stats: PassStats;
  onProfileOpenChange?: (open: boolean) => void;
}

export default function LeaderboardList({
  entries,
  stats,
  onProfileOpenChange,
}: LeaderboardListProps) {
  const [selected, setSelected] = useState<LeaderboardEntry | null>(null);

  const podiumRankings = useMemo(() => mapPassPodiumRankings(entries), [entries]);
  const rankings = useMemo(() => mapPassRankingItems(entries), [entries]);

  useEffect(() => {
    onProfileOpenChange?.(selected !== null);
  }, [selected, onProfileOpenChange]);

  const handleItemClick = (item: LeaderboardRankingItem) => {
    const entry = findPassEntryByUserId(entries, item.userId);
    if (entry) setSelected(entry);
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-30px' }}
        transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
        className="pass-desktop-footer-inner mx-auto w-full"
      >
        <div className="relative overflow-hidden rounded-[28px] border border-white/[0.1] bg-gradient-to-b from-white/[0.08] to-white/[0.02] p-1.5 shadow-[0_28px_90px_-28px_rgba(5,163,253,0.4)] backdrop-blur-xl">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#05A3FD]/70 to-transparent"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -right-20 top-12 h-48 w-48 rounded-full bg-[#05A3FD]/12 blur-3xl"
          />

          <div className="pass-leaderboard-card relative rounded-[24px] bg-[#06070A]/90 px-5 pb-8 pt-10 sm:px-7 sm:pb-10 sm:pt-12">
            <LeaderboardStats stats={stats} />

            <div className="my-8 h-px bg-white/[0.08] sm:my-10" />

            {entries.length === 0 ? (
              <LeaderboardEmptyState />
            ) : (
              <LeaderboardCard
                title="MCP Devs 2026"
                heroTitle
                showDateRange={false}
                podiumRankings={podiumRankings}
                rankings={rankings}
                onItemClick={handleItemClick}
                showPagination={entries.length > 10}
                defaultPageSize={10}
                className="text-white"
              />
            )}
          </div>
        </div>
      </motion.div>

      <LeaderboardProfileModal entry={selected} onClose={() => setSelected(null)} />
    </>
  );
}
