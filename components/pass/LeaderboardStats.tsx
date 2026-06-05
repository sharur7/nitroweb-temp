'use client';

import { PASS_STATS } from './mock-data';
import { AnimatedStat } from './AnimatedStat';

/** Stats block embedded inside the leaderboard card */
export default function LeaderboardStats() {
  return (
    <div
      className="grid grid-cols-3 gap-3 sm:gap-4"
      role="group"
      aria-label="Community activity"
    >
      <AnimatedStat
        value={PASS_STATS.builders}
        label="Builders"
        variant="card"
        accent="from-[#05A3FD] to-[#9BD0FF]"
      />
      <AnimatedStat
        value={PASS_STATS.apps}
        label="Apps live"
        variant="card"
        accent="from-[#187CF4] to-[#05A3FD]"
      />
      <AnimatedStat
        value={PASS_STATS.deployments}
        label="Deploys"
        variant="card"
        accent="from-[#9BD0FF] to-[#05A3FD]"
      />
    </div>
  );
}
