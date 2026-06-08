'use client';

import type { ReactNode } from 'react';
import type { LeaderboardRanking } from '@/components/ui/leaderboard-podium';
import type { LeaderboardRankingItem } from '@/components/ui/leaderboard-rankings';
import type { LeaderboardEntry } from './types';
import LeaderboardAvatar from './LeaderboardAvatar';

function entryAvatar(entry: LeaderboardEntry, size: 'md' | 'lg' | 'row' = 'md'): ReactNode {
  return (
    <LeaderboardAvatar
      avatarId={entry.avatarId}
      imageUrl={entry.imageUrl}
      name={entry.fullName}
      isTop3={entry.rank <= 3}
      size={size}
    />
  );
}

export function mapPassPodiumRankings(entries: LeaderboardEntry[]): LeaderboardRanking[] {
  return entries
    .filter((entry) => entry.rank <= 3)
    .sort((a, b) => a.rank - b.rank)
    .map((entry) => ({
      userId: entry.creatorId,
      userName: entry.name,
      rank: entry.rank,
      value: entry.rank,
      avatarUrl: entry.imageUrl,
      byline: entry.ideaLabel,
      avatar: entryAvatar(entry, 'lg'),
    }));
}

export function mapPassRankingItems(entries: LeaderboardEntry[]): LeaderboardRankingItem[] {
  return entries.map((entry) => ({
    userId: entry.creatorId,
    rank: entry.rank,
    userName: entry.name,
    byline: entry.ideaLabel,
    categoryLabel: entry.ideaLabel,
    ideaText: entry.ideaShort,
    value: entry.rank,
    displayed: true,
    avatarUrl: entry.imageUrl,
    avatar: entryAvatar(entry, 'row'),
  }));
}

export function findPassEntryByUserId(
  entries: LeaderboardEntry[],
  userId: string,
): LeaderboardEntry | undefined {
  return entries.find((entry) => entry.creatorId === userId);
}
