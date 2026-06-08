'use client';

import PassViewportGate from './layouts/PassViewportGate';
import LeaderboardLandingDesktop from './LeaderboardLandingDesktop';
import LeaderboardLandingMobile from './LeaderboardLandingMobile';
import type { LeaderboardEntry, PassStats } from './types';

interface LeaderboardLandingProps {
  entries: LeaderboardEntry[];
  stats: PassStats;
  referralCode?: string;
  onClaim: () => void;
}

export default function LeaderboardLanding(props: LeaderboardLandingProps) {
  return (
    <PassViewportGate
      mobile={<LeaderboardLandingMobile {...props} />}
      desktop={<LeaderboardLandingDesktop {...props} />}
    />
  );
}
