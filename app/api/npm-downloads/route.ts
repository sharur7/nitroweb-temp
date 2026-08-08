import { fetchNitrostackNpmDownloads } from '@/lib/npm-downloads';

// Next.js requires `revalidate` to be a numeric literal (or `false`/`0`)
// so the value can be extracted at build time via static analysis.
// Referencing a computed identifier here fails with:
//   "Unknown identifier \"ONE_DAY_SECONDS\" at \"revalidate\"."
// so we inline the seconds-in-a-day value.
export const revalidate = 86400;

export async function GET() {
  const summary = await fetchNitrostackNpmDownloads();
  return Response.json(summary, {
    headers: {
      'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=172800',
    },
  });
}
