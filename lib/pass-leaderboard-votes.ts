export type LeaderboardVote = 'up' | 'down';

const STORAGE_KEY = 'nitro-pass-leaderboard-votes';

type VoteMap = Record<string, LeaderboardVote>;

function readVotes(): VoteMap {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as VoteMap;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function writeVotes(votes: VoteMap): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(votes));
}

export function voteKeyForEntry(creatorId: string, buildId?: string | null): string {
  return buildId ? `build:${buildId}` : `creator:${creatorId}`;
}

export function getLeaderboardVote(key: string): LeaderboardVote | null {
  return readVotes()[key] ?? null;
}

export function setLeaderboardVote(key: string, vote: LeaderboardVote | null): void {
  const votes = readVotes();
  if (vote === null) {
    delete votes[key];
  } else {
    votes[key] = vote;
  }
  writeVotes(votes);
}
