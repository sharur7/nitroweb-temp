import { Suspense } from 'react';
import PassClient from '@/components/pass/PassClient';
import type { PassBrandKey } from '@/components/pass/brand';
import { getPassLeaderboardEntries } from '@/components/pass/leaderboard-data';
import { fetchPassIdeas, fetchPassStats } from '@/lib/creators-pass-data';

export const revalidate = 60;

function PassPageFallback() {
  return (
    <div className="flex min-h-[100svh] items-center justify-center bg-[#06070A]">
      <div className="h-8 w-8 animate-pulse rounded-full bg-[#05A3FD]/30" aria-hidden />
      <span className="sr-only">Loading</span>
    </div>
  );
}

interface PassPageLoaderProps {
  referralId?: string;
  brand?: PassBrandKey;
}

export default async function PassPageLoader({
  referralId,
  brand = 'nitrostack',
}: PassPageLoaderProps) {
  const leaderboard = getPassLeaderboardEntries();
  const [ideas, stats] = await Promise.all([fetchPassIdeas(), fetchPassStats()]);

  return (
    <Suspense fallback={<PassPageFallback />}>
      <PassClient
        leaderboard={leaderboard}
        ideas={ideas}
        stats={stats}
        initialReferralCode={referralId}
        brand={brand}
      />
    </Suspense>
  );
}
