'use client';

import { PASS_STATS } from './mock-data';
import { AnimatedStat } from './AnimatedStat';

export default function StatsStrip() {
  return (
    <div className="mx-4 sm:mx-5" role="region" aria-label="Community stats">
      <div className="relative overflow-hidden rounded-[24px] border border-white/[0.1] bg-gradient-to-br from-white/[0.08] via-white/[0.03] to-transparent p-[1px] shadow-[0_16px_48px_-16px_rgba(5,163,253,0.3)]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
        />
        <div className="flex overflow-hidden rounded-[23px] bg-[#06070A]/90 backdrop-blur-md">
          <AnimatedStat value={PASS_STATS.builders} label="Builders Joined" />
          <div className="w-px shrink-0 bg-gradient-to-b from-transparent via-white/15 to-transparent" aria-hidden />
          <AnimatedStat value={PASS_STATS.apps} label="Apps Created" />
          <div className="w-px shrink-0 bg-gradient-to-b from-transparent via-white/15 to-transparent" aria-hidden />
          <AnimatedStat value={PASS_STATS.deployments} label="Deployments Shipped" />
        </div>
      </div>
    </div>
  );
}
