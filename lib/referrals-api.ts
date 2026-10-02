const DEFAULT_API_BASE = 'http://localhost:3001/api/v1';

export interface ReferralDestination {
  slug: string;
  destinationUrl: string;
}

export interface ReferralBreakdown {
  key: string;
  count: number;
}

export interface ReferralDayCount {
  date: string;
  count: number;
}

export interface ReferralVisitRow {
  id: string;
  visitedAt: string;
  referrer: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  utmContent: string;
  utmTerm: string;
  browser: string;
  os: string;
  device: string;
  language: string;
  timezone: string;
  screen: string;
  country: string;
}

export interface ReferralAnalytics {
  slug: string;
  destinationUrl: string;
  active: boolean;
  totalVisits: number;
  uniqueVisitors: number;
  byDay: ReferralDayCount[];
  byReferrer: ReferralBreakdown[];
  byCountry: ReferralBreakdown[];
  byTimezone: ReferralBreakdown[];
  byDevice: ReferralBreakdown[];
  byBrowser: ReferralBreakdown[];
  byUtmSource: ReferralBreakdown[];
  visits: {
    items: ReferralVisitRow[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

interface ApiEnvelope<T> {
  success: boolean;
  data: T;
}

export function getReferralsApiBase(): string {
  return process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '') ?? DEFAULT_API_BASE;
}

export async function fetchReferralDestination(slug: string): Promise<ReferralDestination | null> {
  const res = await fetch(
    `${getReferralsApiBase()}/public/referrals/${encodeURIComponent(slug)}`,
    { cache: 'no-store' },
  );
  if (!res.ok) return null;
  const body = (await res.json()) as ApiEnvelope<ReferralDestination>;
  if (!body?.data?.destinationUrl) return null;
  return body.data;
}

export async function fetchReferralAnalytics(
  slug: string,
  page: number,
  uniqueOnly = false,
): Promise<ReferralAnalytics | null> {
  const params = new URLSearchParams({ page: String(page) });
  if (uniqueOnly) params.set('uniqueOnly', '1');
  const res = await fetch(
    `${getReferralsApiBase()}/public/referrals/${encodeURIComponent(slug)}/analytics?${params}`,
    { cache: 'no-store' },
  );
  if (!res.ok) return null;
  const body = (await res.json()) as ApiEnvelope<ReferralAnalytics>;
  return body?.data ?? null;
}

export interface ReferralVisitPayload {
  referrer?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmContent?: string;
  utmTerm?: string;
  language?: string;
  timezone?: string;
  screen?: string;
}

export function recordReferralVisit(slug: string, payload: ReferralVisitPayload): void {
  void fetch(`${getReferralsApiBase()}/public/referrals/${encodeURIComponent(slug)}/visit`, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
    keepalive: true,
  });
}
