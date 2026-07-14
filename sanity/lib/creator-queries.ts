import { groq } from 'next-sanity';
import { client } from '@/sanity/lib/client';
import type {
  PaginatedCreatorBuilds,
  PaginatedCreators,
  SanityCreatorBuildDetail,
  SanityCreatorProfile,
} from '@/sanity/lib/creator-types';

export const CREATOR_BUILDS_PAGE_SIZE = 12;
export const CREATORS_PAGE_SIZE = 12;

const BUILD_LIST_PROJECTION = `{
  _id,
  _type,
  mongoId,
  mongoCreatorId,
  mongoIdeaId,
  ideaText,
  domain,
  ideaType,
  descriptionMd,
  deploymentStatus,
  deployedLink,
  repositoryLink,
  socialLink,
  upvoteCount,
  images,
  creatorName,
  creatorPictureUrl
}`;

export const CREATOR_BUILDS_LIST_QUERY = groq`{
  "builds": *[_type == "creatorBuild"]
    | order(_createdAt desc)
    [$start...$end]
    ${BUILD_LIST_PROJECTION},
  "total": count(*[_type == "creatorBuild"])
}`;

export const CREATORS_LIST_QUERY = groq`{
  "creators": *[_type == "creator"]
    | order(_createdAt desc)
    [$start...$end]{
      _id,
      _type,
      mongoId,
      name,
      pictureUrl,
      referralId,
      referralCount,
      creditsGranted,
      "buildCount": count(*[_type == "creatorBuild" && mongoCreatorId == ^.mongoId])
    },
  "total": count(*[_type == "creator"])
}`;

export const CREATOR_PROFILE_QUERY = groq`*[_type == "creator" && mongoId == $creatorId][0]{
  _id,
  _type,
  mongoId,
  name,
  email,
  pictureUrl,
  referralId,
  referralCount,
  creditsGranted,
  "builds": *[_type == "creatorBuild" && mongoCreatorId == ^.mongoId]
    | order(_createdAt desc){
      _id,
      _type,
      mongoId,
      mongoCreatorId,
      mongoIdeaId,
      ideaText,
      domain,
      ideaType,
      descriptionMd,
      deploymentStatus,
      deployedLink,
      repositoryLink,
      socialLink,
      upvoteCount,
      images,
      creatorName,
      creatorPictureUrl
    }
}`;

export const CREATOR_BUILD_DETAIL_QUERY = groq`*[_type == "creatorBuild" && mongoId == $buildId && mongoCreatorId == $creatorId][0]{
  _id,
  _type,
  mongoId,
  mongoCreatorId,
  mongoIdeaId,
  creatorName,
  creatorEmail,
  creatorPictureUrl,
  ideaText,
  domain,
  ideaType,
  descriptionMd,
  deploymentStatus,
  deployedLink,
  repositoryLink,
  socialLink,
  upvoteCount,
  images,
  "creator": *[_type == "creator" && mongoId == ^.mongoCreatorId][0]{
    mongoId,
    name,
    pictureUrl,
    referralId
  },
  "idea": *[_type == "creatorIdea" && mongoId == ^.mongoIdeaId][0]{
    _id,
    _type,
    mongoId,
    idea,
    domain,
    type,
    descriptionMd,
    usedCount
  }
}`;

const fetchOptions = { next: { revalidate: 60 } } as const;

const CREATOR_SITEMAP_QUERY = groq`*[_type == "creator" && defined(mongoId)]{ mongoId, _updatedAt }`;
const BUILD_SITEMAP_QUERY = groq`*[_type == "creatorBuild" && defined(mongoId) && defined(mongoCreatorId)]{ mongoId, mongoCreatorId, _updatedAt }`;

export interface CreatorSitemapEntry {
  mongoId: string;
  _updatedAt?: string;
}
export interface BuildSitemapEntry {
  mongoId: string;
  mongoCreatorId: string;
  _updatedAt?: string;
}

/** Minimal creator refs for the sitemap (all creators, no pagination). */
export async function listAllCreatorSitemapEntries(): Promise<CreatorSitemapEntry[]> {
  try {
    const rows = await client.fetch<CreatorSitemapEntry[]>(
      CREATOR_SITEMAP_QUERY,
      {},
      fetchOptions,
    );
    return rows ?? [];
  } catch {
    return [];
  }
}

/** Minimal build refs for the sitemap (all builds, no pagination). */
export async function listAllBuildSitemapEntries(): Promise<BuildSitemapEntry[]> {
  try {
    const rows = await client.fetch<BuildSitemapEntry[]>(
      BUILD_SITEMAP_QUERY,
      {},
      fetchOptions,
    );
    return (rows ?? []).filter((r) => r.mongoCreatorId);
  } catch {
    return [];
  }
}

export async function getCreatorProfile(
  creatorId: string,
): Promise<SanityCreatorProfile | null> {
  return client.fetch<SanityCreatorProfile | null>(
    CREATOR_PROFILE_QUERY,
    { creatorId },
    fetchOptions,
  );
}

export async function getCreatorBuildDetail(
  creatorId: string,
  buildId: string,
): Promise<SanityCreatorBuildDetail | null> {
  return client.fetch<SanityCreatorBuildDetail | null>(
    CREATOR_BUILD_DETAIL_QUERY,
    { creatorId, buildId },
    fetchOptions,
  );
}

export async function listCreatorBuildsPaginated(
  page = 1,
  limit = CREATOR_BUILDS_PAGE_SIZE,
): Promise<PaginatedCreatorBuilds> {
  const safePage = Number.isFinite(page) && page > 0 ? Math.floor(page) : 1;
  const safeLimit = Number.isFinite(limit) && limit > 0 ? Math.min(Math.floor(limit), 48) : CREATOR_BUILDS_PAGE_SIZE;
  const start = (safePage - 1) * safeLimit;
  const end = start + safeLimit;

  const result = await client.fetch<{ builds: PaginatedCreatorBuilds['builds']; total: number }>(
    CREATOR_BUILDS_LIST_QUERY,
    { start, end },
    fetchOptions,
  );

  const total = result.total ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / safeLimit));

  return {
    builds: result.builds ?? [],
    total,
    page: safePage,
    limit: safeLimit,
    totalPages,
    hasNextPage: safePage < totalPages,
    hasPreviousPage: safePage > 1,
  };
}

export async function listCreatorsPaginated(
  page = 1,
  limit = CREATORS_PAGE_SIZE,
): Promise<PaginatedCreators> {
  const safePage = Number.isFinite(page) && page > 0 ? Math.floor(page) : 1;
  const safeLimit =
    Number.isFinite(limit) && limit > 0 ? Math.min(Math.floor(limit), 48) : CREATORS_PAGE_SIZE;
  const start = (safePage - 1) * safeLimit;
  const end = start + safeLimit;

  const result = await client.fetch<{ creators: PaginatedCreators['creators']; total: number }>(
    CREATORS_LIST_QUERY,
    { start, end },
    fetchOptions,
  );

  const total = result.total ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / safeLimit));

  return {
    creators: result.creators ?? [],
    total,
    page: safePage,
    limit: safeLimit,
    totalPages,
    hasNextPage: safePage < totalPages,
    hasPreviousPage: safePage > 1,
  };
}
