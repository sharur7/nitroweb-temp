import type { MetadataRoute } from 'next';
import {
  listAllCreatorSitemapEntries,
  listAllBuildSitemapEntries,
} from '@/sanity/lib/creator-queries';
import {
  listAllUniversities,
  listUniversitySubmissions,
} from '@/lib/hackathon-submissions-api';

const BASE_URL = 'https://nitrostack.ai';

// Refresh the generated sitemap hourly so new creators, builds, and submissions
// are discovered by crawlers without a redeploy.
export const revalidate = 3600;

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
    { url: `${BASE_URL}/blog`, lastModified: now, changeFrequency: 'daily', priority: 0.8 },
    { url: `${BASE_URL}/hackathon`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/cloud/pricing`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
  ];

  // Dynamic routes are best-effort: if a data source is unreachable at build /
  // revalidate time we still emit the static sitemap rather than failing.
  const [creators, builds, universities] = await Promise.all([
    listAllCreatorSitemapEntries().catch(() => []),
    listAllBuildSitemapEntries().catch(() => []),
    listAllUniversities().catch(() => []),
  ]);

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
    ...creatorRoutes,
    ...buildRoutes,
    ...universityRoutes,
    ...submissionRoutes,
  ];
}
