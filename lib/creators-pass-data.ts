import {
  listCreatorBuilds,
  listCreatorIdeas,
  listCreators,
  type CreatorBuild,
  type CreatorIdea,
  type CreatorListItem,
} from '@/lib/creators-api';
import type { BuildIdea, LeaderboardEntry, PassStats } from '@/components/pass/types';
import { PASS_STATS } from '@/components/pass/mock-data';
import {
  resolveLeaderboardAvatar,
} from '@/lib/creator-picture-url';

const REVALIDATE_SECONDS = 60;

const fetchInit = { next: { revalidate: REVALIDATE_SECONDS } };

const IDEA_ICON_IDS = [
  'sales',
  'crm',
  'recruit',
  'notes',
  'support',
  'research',
  'marketing',
  'finance',
  'personal',
  'youtube',
  'docs',
  'deploy',
] as const;

export function ideaIconIdForKey(key: string): string {
  let hash = 0;
  for (let i = 0; i < key.length; i++) hash = (hash + key.charCodeAt(i) * (i + 1)) % IDEA_ICON_IDS.length;
  return IDEA_ICON_IDS[hash];
}

export function mapCreatorIdeaToBuildIdea(idea: CreatorIdea): BuildIdea {
  return {
    id: idea.id,
    title: idea.idea,
    desc: `${idea.domain} · ${idea.type}`,
    icon: ideaIconIdForKey(idea.id),
  };
}

function firstName(full: string): string {
  return full.split(' ')[0] ?? full;
}

function buildingLabelFromCreator(creator: CreatorListItem): string {
  if (creator.customIdea?.idea) return creator.customIdea.idea;
  if (creator.idea?.idea) return creator.idea.idea;
  return 'MCP builder project';
}

function buildingLabelFromBuild(build: CreatorBuild): string {
  if (build.ideaText) return build.ideaText;
  if (build.idea?.idea) return build.idea.idea;
  if (build.creator?.name) return `${firstName(build.creator.name)}'s build`;
  return 'MCP builder project';
}

function entryFromCreator(creator: CreatorListItem, rank: number): LeaderboardEntry {
  const avatar = resolveLeaderboardAvatar(creator);
  return {
    rank,
    name: firstName(creator.name),
    creatorId: avatar.creatorId,
    avatarId: avatar.avatarId,
    imageUrl: avatar.imageUrl,
    building: buildingLabelFromCreator(creator),
  };
}

function entryFromBuild(build: CreatorBuild, rank: number): LeaderboardEntry | null {
  const creator = build.creator;
  const name = creator?.name;
  if (!name || !creator?.id) return null;

  const avatar = resolveLeaderboardAvatar({
    id: creator.id,
    name,
    pictureUrl: creator.pictureUrl,
  });

  return {
    rank,
    name: firstName(name),
    creatorId: avatar.creatorId,
    avatarId: avatar.avatarId,
    imageUrl: avatar.imageUrl,
    building: buildingLabelFromBuild(build),
  };
}

export async function fetchPassIdeas(): Promise<BuildIdea[]> {
  try {
    const result = await listCreatorIdeas({ limit: 100 }, fetchInit);
    return result.data.map(mapCreatorIdeaToBuildIdea);
  } catch {
    return [];
  }
}

export async function fetchPassLeaderboard(): Promise<LeaderboardEntry[]> {
  try {
    const creators = await listCreators(
      { limit: 10, sortBy: 'referralCount', sortOrder: 'desc' },
      fetchInit,
    );

    if (creators.data.length > 0) {
      return creators.data.map((creator, index) => entryFromCreator(creator, index + 1));
    }

    const builds = await listCreatorBuilds(
      { limit: 10, sortBy: 'upvoteCount', sortOrder: 'desc' },
      fetchInit,
    );

    return builds.data
      .map((build, index) => entryFromBuild(build, index + 1))
      .filter((entry): entry is LeaderboardEntry => entry !== null);
  } catch {
    return [];
  }
}

export async function fetchPassStats(): Promise<PassStats> {
  try {
    const [creators, builds, deployed] = await Promise.all([
      listCreators({ limit: 1 }, fetchInit),
      listCreatorBuilds({ limit: 1 }, fetchInit),
      listCreatorBuilds({ limit: 1, deploymentStatus: 'deployed' }, fetchInit),
    ]);

    return {
      builders: creators.meta.total || PASS_STATS.builders,
      apps: builds.meta.total || PASS_STATS.apps,
      deployments: deployed.meta.total || PASS_STATS.deployments,
    };
  } catch {
    return PASS_STATS;
  }
}

export function buildPassReferralUrl(referralCode: string, origin = 'https://nitrostack.ai'): string {
  return `${origin.replace(/\/$/, '')}/pass/${encodeURIComponent(referralCode)}`;
}
