'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { animate } from 'motion/react';
import { EASE_OUT_EXPO } from '@/components/creator-pass/motion-primitives';
import type { PassStats } from './types';

const FIXED_STATS = {
  builders: 143,
  apps: 207,
} as const;

interface LeaderboardStatsProps {
  stats: PassStats;
}

function AnimatedStatNumber({ value, delay = 0 }: { value: number; delay?: number }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const controls = animate(0, value, {
      duration: 2.5,
      delay,
      ease: EASE_OUT_EXPO,
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [value, delay]);

  return <>{display.toLocaleString()}</>;
}

export default function LeaderboardStats({ stats }: LeaderboardStatsProps) {
  const items = [
    { value: FIXED_STATS.builders, label: 'Builders' },
    { value: FIXED_STATS.apps, label: 'Apps live' },
    { value: stats.deployments, label: 'Deploys' },
  ];

  return (
    <div
      className="grid grid-cols-3 gap-5 sm:gap-10"
      role="group"
      aria-label="Community activity"
    >
      {items.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.07, ease: EASE_OUT_EXPO }}
          className="text-center"
        >
          <p className="pass-display text-[clamp(2rem,8.5vw,3rem)] font-extrabold tabular-nums leading-none text-white">
            <AnimatedStatNumber value={stat.value} delay={0.35 + i * 0.18} />
          </p>
          <p className="pass-body mt-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-white/50 sm:mt-3.5 sm:text-[13px]">
            {stat.label}
          </p>
        </motion.div>
      ))}
    </div>
  );
}
