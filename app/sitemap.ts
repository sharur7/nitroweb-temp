import type { MetadataRoute } from 'next';
import {
  listAllCreatorSitemapEntries,
  listAllBuildSitemapEntries,
} from '@/sanity/lib/creator-queries';
import { client } from '@/sanity/lib/client';
import {
  allAuthorsQuery,
  caseStudySlugsQuery,
  eventSlugsQuery,
  postSitemapQuery,
  useCaseSlugsQuery,
} from '@/sanity/queries';
import {
  listAllUniversities,
  listUniversitySubmissions,
} from '@/lib/hackathon-submissions-api';
import { competitors } from '@/app/compare/competitors';
import { authorSlug } from '@/lib/authors';

const BASE_URL = 'https://nitrostack.ai';

// Refresh the generated sitemap every 10 minutes so new blog posts, creators,
// builds, and submissions are discovered by crawlers without a redeploy.
export const revalidate = 600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date().toISOString();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: BASE_URL, lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${BASE_URL}/sdk`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE_URL}/studio`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE_URL}/cloud`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE_URL}/nitrochat`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE_URL}/templates`, lastModified: now, changeFrequency: 'daily', priority: 0.8 },
    { url: `${BASE_URL}/creators`, lastModified: now, changeFrequency: 'daily', priority: 0.8 },
    { url: `${BASE_URL}/creator-builds`, lastModified: now, changeFrequency: 'daily', priority: 0.8 },
    { url: `${BASE_URL}/cloud/early-access`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/contact`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE_URL}/free-pocs`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/free-mcp-poc`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE_URL}/code-mode`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE_URL}/mcp-servers`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE_URL}/mcp-hosting`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE_URL}/compare`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    ...competitors.map((item) => ({
      url: `${BASE_URL}/compare/${item.slug}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    })),
    { url: `${BASE_URL}/blog`, lastModified: now, changeFrequency: 'daily', priority: 0.8 },
    { url: `${BASE_URL}/use-cases`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE_URL}/case-studies`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE_URL}/events`, lastModified: now, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${BASE_URL}/hackathon/quad`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE_URL}/hackathon`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/cloud/pricing`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/terms`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${BASE_URL}/privacy`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${BASE_URL}/dpa`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
  ];

  // Dynamic routes are best-effort: if a data source is unreachable at build /
  // revalidate time we still emit the static sitemap rather than failing.
  const [creators, builds, universities, useCaseSlugs, caseStudySlugs, eventSlugs, posts, authors] =
    await Promise.all([
      listAllCreatorSitemapEntries().catch(() => []),
      listAllBuildSitemapEntries().catch(() => []),
      listAllUniversities().catch(() => []),
      client.fetch(useCaseSlugsQuery).catch(() => []),
      client.fetch(caseStudySlugsQuery).catch(() => []),
      client.fetch(eventSlugsQuery).catch(() => []),
      client
        .fetch<{ slug: string; _updatedAt?: string; publishedAt?: string }[]>(postSitemapQuery)
        .catch(() => []),
      client
        .fetch<{ name?: string; slug?: { current?: string } }[]>(allAuthorsQuery)
        .catch(() => []),
    ]);

  const blogPostRoutes: MetadataRoute.Sitemap = (posts ?? [])
    .filter((post) => post?.slug)
    .map((post) => ({
      url: `${BASE_URL}/blog/${encodeURIComponent(post.slug)}`,
      lastModified: post._updatedAt ?? post.publishedAt ?? now,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    }));

  const authorRoutes: MetadataRoute.Sitemap = (authors ?? [])
    .map((author) => authorSlug(author))
    .filter(Boolean)
    .map((slug) => ({
      url: `${BASE_URL}/blog/author/${encodeURIComponent(slug)}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.5,
    }));

  const useCaseRoutes: MetadataRoute.Sitemap = (useCaseSlugs ?? [])
    .filter((item: { slug?: { current?: string } }) => item?.slug?.current)
    .map((item: { slug: { current: string } }) => ({
      url: `${BASE_URL}/use-cases/${item.slug.current}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.6,
    }));

  const caseStudyRoutes: MetadataRoute.Sitemap = (caseStudySlugs ?? [])
    .filter((item: { slug?: { current?: string } }) => item?.slug?.current)
    .map((item: { slug: { current: string } }) => ({
      url: `${BASE_URL}/case-studies/${item.slug.current}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.6,
    }));

  const eventRoutes: MetadataRoute.Sitemap = (eventSlugs ?? [])
    .filter((item: { slug?: { current?: string } }) => item?.slug?.current)
    .map((item: { slug: { current: string } }) => ({
      url: `${BASE_URL}/events/${item.slug.current}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.6,
    }));

  const creatorRoutes: MetadataRoute.Sitemap = creators.map((c) => ({
    url: `${BASE_URL}/creator/${c.mongoId}`,
    lastModified: c._updatedAt ?? now,
    changeFrequency: 'weekly',
    priority: 0.6,
  }));

  const buildRoutes: MetadataRoute.Sitemap = builds.map((b) => ({
    url: `${BASE_URL}/creator/${b.mongoCreatorId}/builds/${b.mongoId}`,
    lastModified: b._updatedAt ?? now,
    changeFrequency: 'weekly',
    priority: 0.6,
  }));

  const universityRoutes: MetadataRoute.Sitemap = universities.map((u) => ({
    url: `${BASE_URL}/university/${u.id}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.6,
  }));

  // For each university, enumerate its submissions listing + each project.
  const submissionGroups = await Promise.all(
    universities.map(async (u) => {
      const routes: MetadataRoute.Sitemap = [];
      try {
        const { submissions } = await listUniversitySubmissions(u.id);
        if (submissions.length > 0) {
          routes.push({
            url: `${BASE_URL}/university/${u.id}/submissions`,
            lastModified: now,
            changeFrequency: 'weekly',
            priority: 0.7,
          });
          for (const s of submissions) {
            routes.push({
              url: `${BASE_URL}/university/${u.id}/submissions/${s.id}`,
              lastModified: s.submittedAt ?? now,
              changeFrequency: 'weekly',
              priority: 0.6,
            });
          }
        }
      } catch {
        /* skip this university's submissions on error */
      }
      return routes;
    }),
  );
  const submissionRoutes = submissionGroups.flat();

  return [
    ...staticRoutes,
    ...blogPostRoutes,
    ...authorRoutes,
    ...useCaseRoutes,
    ...caseStudyRoutes,
    ...eventRoutes,
    ...creatorRoutes,
    ...buildRoutes,
    ...universityRoutes,
    ...submissionRoutes,
  ];
}
