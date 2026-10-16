'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { initPostHog, track } from '@/lib/posthog';
import { getPathGroup, getUtmParams, getReferrerInfo, getPersistedAttribution } from '@/lib/analytics-utils';

export function PostHogProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const lastPathRef = useRef<string | null>(null);

  useEffect(() => {
    initPostHog();
  }, []);

  useEffect(() => {
    if (pathname && pathname !== lastPathRef.current) {
      lastPathRef.current = pathname;
      if (pathname.startsWith('/referral')) return;
      const { referrer, is_external_referrer } = getReferrerInfo();
      const attribution = getPersistedAttribution();
      track('activation_page_viewed', {
        path: pathname,
        path_group: getPathGroup(pathname),
        referrer,
        is_external_referrer,
        initial_referrer: attribution.referrer || undefined,
        ...getUtmParams(),
      });
    }
  }, [pathname]);

  return <>{children}</>;
}
