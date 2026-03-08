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

export function getUtmParams(): Record<string, string> {
  if (typeof window === 'undefined') return {};
  const params = new URLSearchParams(window.location.search);
  const utm: Record<string, string> = {};
  for (const key of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term']) {
    const val = params.get(key);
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
