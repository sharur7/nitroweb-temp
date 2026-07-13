'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { EASE_OUT_EXPO } from '@/components/creator-pass/motion-primitives';
import LeaderboardList from './LeaderboardList';
import StickyPassCTA from './StickyPassCTA';
import PassTopBar from './PassTopBar';
import Vid from './Vid';
import PassPartnershipBanner from './PassPartnershipBanner';
import { usePassBrand } from './PassBrandProvider';
import { InfiniteGridBackground } from '@/components/ui/the-infinite-grid';
import { CREATOR_EXTRA_CREDITS_ENABLED } from './pass-config';
import type { LeaderboardEntry, PassStats } from './types';

interface LeaderboardLandingMobileProps {
  entries: LeaderboardEntry[];
  stats: PassStats;
  referralCode?: string;
  onClaim: () => void;
}

const HERO_STAGGER = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay: 0.06 + i * 0.08, ease: EASE_OUT_EXPO },
  }),
};

export default function LeaderboardLandingMobile({
  entries,
  stats,
  referralCode,
  onClaim,
}: LeaderboardLandingMobileProps) {
  const [profileOpen, setProfileOpen] = useState(false);
  const brand = usePassBrand();

  return (
    <div className="relative min-h-[100svh] w-full overflow-x-hidden bg-[#06070A] pb-40">
      <InfiniteGridBackground />

      <PassTopBar />

      {referralCode && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="relative z-10 mb-2 px-6 text-left text-[11px] text-[#9BD0FF]/85"
        >
          Invited by <span className="text-[#9BD0FF]">{referralCode}</span>
          {CREATOR_EXTRA_CREDITS_ENABLED ? ', earn 5M tokens on signup' : ''}
        </motion.p>
      )}

      <header className="relative z-10 pr-4 pt-8 pl-[calc(1rem*1.21)] sm:pr-5 sm:pt-10 sm:pl-[calc(1.25rem*1.21)]">
        <motion.div initial="hidden" animate="show" className="pass-desktop-footer-inner mx-auto w-full text-left">
          {brand.partner && (
            <motion.div custom={0} variants={HERO_STAGGER} className="mb-4">
              <PassPartnershipBanner />
            </motion.div>
          )}

          <motion.h1
            custom={1}
            variants={HERO_STAGGER}
            className="pass-display text-3xl font-semibold leading-[1.1] tracking-[-0.04em] sm:text-4xl md:text-5xl"
          >
            <span className="pass-hero-gradient">{brand.heroTitle}</span>
            <span className="text-[#05A3FD]">{brand.heroHighlight}</span>
          </motion.h1>

          <motion.div custom={2} variants={HERO_STAGGER} className="mt-10 sm:mt-12">
            <Vid />
          </motion.div>
        </motion.div>
      </header>

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
        className="relative z-10 mt-10 px-4 sm:mt-12 sm:px-5"
      >
        <LeaderboardList
          entries={entries}
          stats={stats}
          onProfileOpenChange={setProfileOpen}
        />
      </motion.div>

      {!profileOpen && <StickyPassCTA onClaim={onClaim} />}
    </div>
  );
}
