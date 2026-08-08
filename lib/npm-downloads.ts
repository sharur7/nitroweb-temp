/**
 * Aggregates all-time npm download counts for the NitroStack public packages.
 *
 * The npm downloads API only exposes counts for date ranges (not "lifetime"),
 * with a hard 540-day (18 month) window per request. We therefore:
 *   1. Read each package's creation date from the registry.
 *   2. Walk from creation to today in <=540-day chunks, summing `range` downloads.
 *   3. Aggregate across all packages and return per-package + total.
 *
 * Underlying `fetch()` calls set `next.revalidate = 86400` so Next.js caches the
 * npm responses for 24h at the data-cache layer, keeping this cheap even when
 * called from many places.
 */

export const NITROSTACK_NPM_PACKAGES = [
  '@nitrostack/cli',
  '@nitrostack/core',
  '@nitrostack/widgets',
] as const;

export type NitrostackNpmPackage = (typeof NITROSTACK_NPM_PACKAGES)[number];

export interface NpmDownloadsBreakdown {
  package: NitrostackNpmPackage;
  downloads: number;
  since: string | null;
}

export interface NpmDownloadsSummary {
  total: number;
  updatedAt: string;
  packages: NpmDownloadsBreakdown[];
}

const ONE_DAY_SECONDS = 60 * 60 * 24;
const RANGE_CHUNK_DAYS = 500; // npm max is 540; stay well below to be safe

function formatDate(d: Date): string {
  return d.toISOString().slice(0, 10);
}

function addDays(d: Date, days: number): Date {
  const next = new Date(d.getTime());
  next.setUTCDate(next.getUTCDate() + days);
  return next;
}

async function fetchPackageCreationDate(pkg: string): Promise<string | null> {
  try {
    const res = await fetch(`https://registry.npmjs.org/${pkg}`, {
      headers: { Accept: 'application/json' },
      next: { revalidate: ONE_DAY_SECONDS },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { time?: { created?: string } };
    return data.time?.created ?? null;
  } catch {
    return null;
  }
}

interface NpmRangePoint {
  downloads: number;
  day: string;
}

async function fetchRangeDownloads(
  pkg: string,
  start: string,
  end: string,
): Promise<number> {
  try {
    const url = `https://api.npmjs.org/downloads/range/${start}:${end}/${pkg}`;
    const res = await fetch(url, {
      headers: { Accept: 'application/json' },
      next: { revalidate: ONE_DAY_SECONDS },
    });
    if (!res.ok) return 0;
    const data = (await res.json()) as { downloads?: NpmRangePoint[] };
    if (!Array.isArray(data.downloads)) return 0;
    return data.downloads.reduce((sum, point) => sum + (point.downloads ?? 0), 0);
  } catch {
    return 0;
  }
}

/**
 * Sum downloads across the entire lifetime of a package by walking the
 * `range` endpoint in <=540-day chunks from creation date to today.
 */
async function fetchTotalDownloadsForPackage(
  pkg: string,
): Promise<{ downloads: number; since: string | null }> {
  const createdAt = await fetchPackageCreationDate(pkg);
  const startDate = createdAt ? new Date(createdAt) : addDays(new Date(), -365 * 2);
  const today = new Date();

  const chunks: Array<Promise<number>> = [];
  let cursor = new Date(startDate.getTime());
  cursor.setUTCHours(0, 0, 0, 0);

  while (cursor <= today) {
    const chunkEnd = addDays(cursor, RANGE_CHUNK_DAYS - 1);
    const boundedEnd = chunkEnd > today ? today : chunkEnd;
    chunks.push(fetchRangeDownloads(pkg, formatDate(cursor), formatDate(boundedEnd)));
    cursor = addDays(boundedEnd, 1);
  }

  const results = await Promise.all(chunks);
  const downloads = results.reduce((sum, n) => sum + n, 0);

  return {
    downloads,
    since: createdAt ? createdAt.slice(0, 10) : null,
  };
}

export async function fetchNitrostackNpmDownloads(): Promise<NpmDownloadsSummary> {
  const packages = await Promise.all(
    NITROSTACK_NPM_PACKAGES.map(async (pkg) => {
      const { downloads, since } = await fetchTotalDownloadsForPackage(pkg);
      return { package: pkg, downloads, since } satisfies NpmDownloadsBreakdown;
    }),
  );

  const total = packages.reduce((sum, p) => sum + p.downloads, 0);

  return {
    total,
    updatedAt: new Date().toISOString(),
    packages,
  };
}

/**
 * Human formatter for large download counts:
 *   - < 1,000  -> "873"
 *   - < 1M     -> "12.4k"
 *   - >= 1M    -> "1.2M"
 */
export function formatDownloadCount(count: number): string {
  if (count >= 1_000_000) {
    const millions = count / 1_000_000;
    return `${millions >= 10 ? Math.round(millions) : millions.toFixed(1).replace(/\.0$/, '')}M`;
  }
  if (count >= 1_000) {
    const thousands = count / 1_000;
    return `${thousands >= 10 ? Math.round(thousands) : thousands.toFixed(1).replace(/\.0$/, '')}k`;
  }
  return count.toLocaleString();
}
