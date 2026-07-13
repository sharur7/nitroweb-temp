'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { EASE_OUT_EXPO } from '@/components/creator-pass/motion-primitives';
import LeaderboardList from './LeaderboardList';
import PassTopBar from './PassTopBar';
import Vid from './Vid';
import GameButton from './GameButton';
import PassPartnershipBanner from './PassPartnershipBanner';
import { usePassBrand } from './PassBrandProvider';
import { InfiniteGridBackground } from '@/components/ui/the-infinite-grid';
import { CREATOR_EXTRA_CREDITS_ENABLED } from './pass-config';
import type { LeaderboardEntry, PassStats } from './types';

interface LeaderboardLandingDesktopProps {
  entries: LeaderboardEntry[];
  stats: PassStats;
  referralCode?: string;
  onClaim: () => void;
}

const HERO_STAGGER = {
  hidden: { opacity: 0, y: 20 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay: 0.04 + i * 0.07, ease: EASE_OUT_EXPO },
  }),
};

export default function LeaderboardLandingDesktop({
  entries,
  stats,
  referralCode,
  onClaim,
}: LeaderboardLandingDesktopProps) {
  const [profileOpen, setProfileOpen] = useState(false);
  const brand = usePassBrand();

  return (
    <div className="relative min-h-[100svh] w-full overflow-x-hidden bg-[#06070A]">
      <InfiniteGridBackground />

      <PassTopBar />

      <div className="pass-page-shell relative z-10 pb-16 pt-6">
        {referralCode && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-6 text-left text-[12px] text-[#9BD0FF]/85"
          >
            Invited by <span className="text-[#9BD0FF]">{referralCode}</span>
            {CREATOR_EXTRA_CREDITS_ENABLED ? ', earn 5M tokens on signup' : ''}
          </motion.p>
        )}

        <div className="pass-desktop-two-col items-stretch gap-10">
          <motion.header
            initial="hidden"
            animate="show"
            className="pass-desktop-hero flex flex-col justify-center text-left"
          >
            {brand.partner && (
              <motion.div custom={0} variants={HERO_STAGGER} className="mb-5">
                <PassPartnershipBanner />
              </motion.div>
            )}

            <motion.h1
              custom={1}
              variants={HERO_STAGGER}
              className="pass-display text-[clamp(2.5rem,3.2vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.04em]"
            >
              <span className="pass-hero-gradient">{brand.heroTitle}</span>
              <span className="text-[#05A3FD]">{brand.heroHighlight}</span>
            </motion.h1>

            <motion.p
              custom={2}
              variants={HERO_STAGGER}
              className="pass-body mt-5 max-w-[42ch] text-[1.05rem] leading-relaxed text-white/58"
            >
              {brand.heroSubtitle}
            </motion.p>

            <motion.div custom={3} variants={HERO_STAGGER} className="mt-8 w-full max-w-[520px]">
              <Vid />
            </motion.div>

            {!profileOpen && (
              <motion.div custom={4} variants={HERO_STAGGER} className="mt-8 w-full max-w-[520px]">
                <GameButton type="button" variant="primary" shine onClick={onClaim}>
                  {brand.ctaLabel}
                </GameButton>
              </motion.div>
            )}
          </motion.header>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
            className="min-w-0"
          >
            <LeaderboardList
              entries={entries}
              stats={stats}
              onProfileOpenChange={setProfileOpen}
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
