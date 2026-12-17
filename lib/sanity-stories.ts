export type StoryKind = 'useCase' | 'clientCaseStudy';

export interface StoryTag {
  _id?: string;
  title: string;
  slug?: { current: string };
}

export interface StoryCategory {
  _id?: string;
  title: string;
  slug: { current: string };
}

export interface StoryAuthor {
  name: string;
  image?: unknown;
  slug?: { current: string };
  bio?: unknown;
}

export interface StoryPreview {
  _id: string;
  title: string;
  slug: { current: string };
  excerpt?: string;
  publishedAt?: string;
  mainImage?: {
    asset?: unknown;
    alt?: string;
  };
  mainVideoLink?: string;
  author?: StoryAuthor;
  categories?: StoryCategory[];
  tags?: StoryTag[];
}

export interface StoryArticle extends StoryPreview {
  body?: unknown;
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
    keywords?: string[];
    ogImage?: unknown;
  };
  _updatedAt?: string;
}

export interface StoryCollection {
  kind: StoryKind;
  singular: string;
  plural: string;
  basePath: string;
  sectionId: string;
  eyebrow: string;
  headline: string;
  description: string;
  listTitle: string;
  listDescription: string;
  viewMoreLabel: string;
  imageAspect: 'square' | 'wide';
}

export const USE_CASES_COLLECTION: StoryCollection = {
  kind: 'useCase',
  singular: 'Use case',
  plural: 'Use cases',
  basePath: '/use-cases',
  sectionId: 'production-use-cases',
  eyebrow: 'MCP use cases in production',
  headline: 'What are real NitroCloud use cases?',
  description:
    'Hundreds of MCP projects deploy on NitroCloud every day. The use cases below are production MCP servers teams chose to share — custom tools for operations, finance, simulation, and security, built with the NitroStack SDK and hosted on NitroCloud.',
  listTitle: 'NitroCloud use cases from production MCP projects',
  listDescription:
    'Hundreds of MCP projects deploy on NitroCloud every day. These are the ones teams decided to publish — real MCP servers and agentic workflows built with the NitroStack SDK, not prebuilt connector listings.',
  viewMoreLabel: 'View all use cases',
  imageAspect: 'wide',
};

export const CASE_STUDIES_COLLECTION: StoryCollection = {
  kind: 'clientCaseStudy',
  singular: 'Case study',
  plural: 'Case studies',
  basePath: '/case-studies',
  sectionId: 'case-studies',
  eyebrow: 'Customer stories',
  headline: 'Customer stories from production teams',
  description:
    'Thousands of teams run custom MCP servers on NitroStack in production. NitroStack is the full-stack MCP platform (SDK, NitroStudio, and NitroCloud) for building your own tools, not only connecting prebuilt ones. A smaller set of those teams have published their story. These are the organizations in production.',
  listTitle: 'Customer stories from teams using NitroStack in production',
  listDescription:
    'Thousands of teams use NitroStack in production. The organizations below published how they built custom MCP applications with the NitroStack SDK, NitroStudio, and NitroCloud: customer stories from teams that chose to go on the record.',
  viewMoreLabel: 'View all customer stories',
  imageAspect: 'wide',
};

/**
 * Some slugs in the CMS were saved with a leading space or a path prefix
 * (" /use-cases/foo", "/use-cases/foo"). Strip those so links are clean.
 */
export function cleanStorySlug(slug: string): string {
  let clean = slug.trim();
  while (/^(?:\/?(?:use-cases|case-studies)\b|\s+|\/+)/i.test(clean)) {
    clean = clean.replace(/^(?:\/?(?:use-cases|case-studies)\b|\s+|\/+)/i, '').trim();
  }
  return clean;
}

export function storyHref(collection: StoryCollection, slug?: string): string {
  if (!slug) return collection.basePath;
  return `${collection.basePath}/${cleanStorySlug(slug)}`;
}

/**
 * Find the slug exactly as stored in the CMS for a clean URL slug, so the
 * detail query matches even when the stored slug has a stray prefix.
 */
export function rawStorySlug(slugs: Array<{ slug?: { current?: string } }> | null | undefined, clean: string): string | null {
  const hit = (slugs ?? []).find((item) => item?.slug?.current && cleanStorySlug(item.slug.current) === clean);
  return hit?.slug?.current ?? null;
}
