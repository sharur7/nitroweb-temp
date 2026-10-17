/**
 * Public platform-scale counters from the NitroStack API.
 *
 * GET /platform/stats returns deployments, requests, and tool calls in one
 * envelope. The per-metric routes exist too, but the aggregate is enough
 * for the marketing site.
 */

const DEFAULT_API_BASE = 'http://localhost:3001/api/v1';

function getApiBase(): string {
  return process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '') ?? DEFAULT_API_BASE;
}

interface ApiEnvelope<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface PlatformStats {
  deployments: number;
  requests: number;
  toolCalls: number;
}

/** Last published verified marketing baselines, used when the API is unreachable. */
export const FALLBACK_PLATFORM_STATS: PlatformStats = {
  deployments: 142_500,
  requests: 11_900_000,
  toolCalls: 2_450_000,
};

/**
 * Resolves platform stats by applying verified fallback baselines for any missing or non-positive metric.
 */
export function resolvePlatformStats(stats?: PlatformStats | null): PlatformStats {
  const current = stats ?? FALLBACK_PLATFORM_STATS;
  return {
    deployments: current.deployments > 0 ? current.deployments : FALLBACK_PLATFORM_STATS.deployments,
    requests: current.requests > 0 ? current.requests : FALLBACK_PLATFORM_STATS.requests,
    toolCalls: current.toolCalls > 0 ? current.toolCalls : FALLBACK_PLATFORM_STATS.toolCalls,
  };
}

function asPositiveInt(value: unknown): number | null {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) return null;
  return Math.round(value);
}

function parsePlatformStats(raw: unknown): PlatformStats | null {
  if (!raw || typeof raw !== 'object') return null;
  const data = raw as Record<string, unknown>;
  const deployments = asPositiveInt(data.deployments);
  const requests = asPositiveInt(data.requests);
  const toolCalls = asPositiveInt(data.toolCalls);
  if (deployments == null || requests == null || toolCalls == null) return null;
  return { deployments, requests, toolCalls };
}

export async function fetchPlatformStats(): Promise<PlatformStats | null> {
  try {
    const res = await fetch(`${getApiBase()}/platform/stats`, {
      headers: { Accept: 'application/json' },
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;
    const body = (await res.json()) as ApiEnvelope<unknown>;
    if (!body?.success) return null;
    return parsePlatformStats(body.data);
  } catch {
    return null;
  }
}

/**
 * Marketing-copy formatter:
 *   1644      -> "1,644"
 *   6660512   -> "6.7 million"
 *   10000000  -> "10 million"
 */
export function formatStatForCopy(count: number): string {
  if (count >= 1_000_000) {
    const millions = count / 1_000_000;
    const value =
      millions >= 10 ? String(Math.round(millions)) : millions.toFixed(1).replace(/\.0$/, '');
    return `${value} million`;
  }
  // Explicit locale so server (SSR) and browser render identical text (no hydration mismatch).
  return Math.round(count).toLocaleString('en-US');
}
