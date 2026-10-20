const PATH_GROUPS: Record<string, string> = {
  '/': 'landing',
  '/sdk': 'sdk',
  '/studio': 'studio',
  '/cloud': 'cloud',
  '/nitrochat': 'nitrochat',
  '/templates': 'templates',
  '/blog': 'blog',
  '/contact': 'contact',
};

export function getPathGroup(pathname: string): string {
  if (pathname.startsWith('/cloud')) return 'cloud';
  if (pathname.startsWith('/templates')) return 'templates';
  if (pathname.startsWith('/blog')) return 'blog';
  return PATH_GROUPS[pathname] ?? 'other';
}

export interface PersistedAttribution {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  ref?: string;
  referrer?: string;
  [key: string]: string | undefined;
}

const ATTRIBUTION_STORAGE_KEY = 'nitro_attribution';
const ATTRIBUTION_COOKIE_KEY = 'nitro_attribution';

export function getPersistedAttribution(): PersistedAttribution {
  if (typeof window === 'undefined') return {};

  let stored: PersistedAttribution = {};

  // 1. Try reading from sessionStorage
  try {
    const raw = sessionStorage.getItem(ATTRIBUTION_STORAGE_KEY);
    if (raw) {
      stored = JSON.parse(raw);
    }
  } catch {
    // Ignore storage read errors
  }

  // 2. If not found in sessionStorage, check cross-subdomain cookie (.nitrostack.ai)
  if (!stored.utm_source && !stored.ref) {
    try {
      const match = document.cookie.match(new RegExp(`(?:^|;\\s*)${ATTRIBUTION_COOKIE_KEY}=([^;]*)`));
      if (match && match[1]) {
        const decoded = JSON.parse(decodeURIComponent(match[1]));
        if (typeof decoded === 'object' && decoded !== null) {
          stored = { ...stored, ...decoded };
        }
      }
    } catch {
      // Ignore cookie parse errors
    }
  }

  // 3. Inspect URL query parameters
  const currentParams: PersistedAttribution = {};
  try {
    const searchParams = new URLSearchParams(window.location.search);
    for (const key of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'ref']) {
      const val = searchParams.get(key);
      if (val) {
        currentParams[key] = val;
      }
    }
  } catch {
    // Ignore URL parse errors
  }

  // 4. Inspect document.referrer (if external)
  let initialReferrer = stored.referrer;
  if (!initialReferrer && document.referrer) {
    const isExternal = !document.referrer.includes(window.location.hostname);
    if (isExternal) {
      initialReferrer = document.referrer;
    }
  }

  // 5. Merge: Current URL params take precedence if present; otherwise fallback to stored first-touch
  const merged: PersistedAttribution = {
    ...stored,
    ...currentParams,
  };
  if (initialReferrer) {
    merged.referrer = initialReferrer;
  }

  // Normalize ref to utm_source if not explicitly set (e.g. ?ref=producthunt)
  if (merged.ref && !merged.utm_source) {
    merged.utm_source = merged.ref;
  }
  if (merged.ref?.toLowerCase() === 'producthunt' || merged.utm_source?.toLowerCase() === 'producthunt') {
    if (!merged.utm_medium) merged.utm_medium = 'community';
    if (!merged.utm_campaign) merged.utm_campaign = 'launch';
  }

  // 6. Persist if we have attribution data
  if (Object.keys(merged).length > 0) {
    try {
      sessionStorage.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(merged));
    } catch {
      // Ignore storage write errors
    }

    try {
      const hostname = window.location.hostname;
      const isNitrostackDomain = hostname.endsWith('nitrostack.ai');
      const domainClause = isNitrostackDomain ? '; domain=.nitrostack.ai' : '';
      document.cookie = `${ATTRIBUTION_COOKIE_KEY}=${encodeURIComponent(JSON.stringify(merged))}; path=/; max-age=2592000; SameSite=Lax${domainClause}`;
    } catch {
      // Ignore cookie write errors
    }
  }

  return merged;
}

export function getUtmParams(): Record<string, string> {
  const attribution = getPersistedAttribution();
  const utm: Record<string, string> = {};
  for (const key of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'ref']) {
    const val = attribution[key];
    if (val) utm[key] = val;
  }
  return utm;
}

export function getReferrerInfo(): { referrer: string; is_external_referrer: boolean } {
  if (typeof window === 'undefined') return { referrer: '', is_external_referrer: false };
  const referrer = document.referrer;
  const isExternal = referrer !== '' && !referrer.includes(window.location.hostname);
  return { referrer, is_external_referrer: isExternal };
}
