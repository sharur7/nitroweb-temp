import { fetchGitHubRepoStars } from '@/lib/github-repo';

export const revalidate = 300;

export async function GET() {
  const stars = await fetchGitHubRepoStars();
  return Response.json(
    { stars },
    {
      headers: {
        'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
      },
    },
  );
}
