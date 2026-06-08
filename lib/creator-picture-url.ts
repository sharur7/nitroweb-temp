import { AVATARS } from '@/components/creator-pass/avatars';

/** Stable character id for a creator when no photo is available. */
export function avatarIdForCreator(creatorId: string, name: string): number {
  const key = creatorId || name;
  const count = AVATARS.length;
  let hash = 0;
  for (let i = 0; i < key.length; i++) {
    hash = (hash + key.charCodeAt(i) * (i + 1)) % count;
  }
  return (hash % count) + 1;
}

export function resolveLeaderboardAvatar(creator: {
  id: string;
  name: string;
  pictureUrl?: string | null;
}): {
  creatorId: string;
  avatarId: number;
  imageUrl: string | null;
} {
  const pictureUrl = creator.pictureUrl?.trim();
  return {
    creatorId: creator.id,
    avatarId: avatarIdForCreator(creator.id, creator.name),
    imageUrl: pictureUrl || null,
  };
}
