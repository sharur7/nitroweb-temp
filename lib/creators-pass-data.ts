import {
  listCreatorBuilds,
  listCreatorIdeas,
  listCreators,
  type CreatorIdea,
} from '@/lib/creators-api';
import {
  categoryLabelFor,
  classifyIdea,
  ideaShortText,
} from '@/lib/idea-categories';
import { displayPassIdeaTitle } from '@/lib/pass-idea-display';
import type { BuildIdea, PassStats } from '@/components/pass/types';
import { PASS_STATS } from '@/components/pass/mock-data';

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
  const category = classifyIdea(idea.idea, idea.domain);
  const title = displayPassIdeaTitle(idea.idea, ideaIconIdForKey(idea.id).length + idea.id.length);
  return {
    id: idea.id,
    title,
    desc: ideaShortText(title, 96),
    icon: ideaIconIdForKey(idea.id),
    domain: idea.domain,
    type: idea.type,
    category,
    categoryLabel: categoryLabelFor(category),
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
