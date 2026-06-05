'use client';

import type { PassStats } from './types';
import { PASS_STATS } from './mock-data';
import { AnimatedStat } from './AnimatedStat';

interface LeaderboardStatsProps {
  stats?: PassStats;
}

/** Stats block embedded inside the leaderboard card */
export default function LeaderboardStats({ stats = PASS_STATS }: LeaderboardStatsProps) {
  return (
    <div
      className="grid grid-cols-3 gap-3 sm:gap-4"
      role="group"
      aria-label="Community activity"
    >
      <AnimatedStat
        value={stats.builders}
        label="Builders"
        variant="card"
        accent="from-[#05A3FD] to-[#9BD0FF]"
      />
      <AnimatedStat
        value={stats.apps}
        label="Apps live"
        variant="card"
        accent="from-[#187CF4] to-[#05A3FD]"
      />
      <AnimatedStat
        value={stats.deployments}
        label="Deploys"
        variant="card"
        accent="from-[#9BD0FF] to-[#05A3FD]"
      />
    </div>
  );
}
