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

    const handleOutboundClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest('a');
      if (!target || !target.href) return;
      if (target.href.includes('cloud.nitrostack.ai')) {
        const attribution = getPersistedAttribution();
        if (Object.keys(attribution).length > 0) {
          try {
            const url = new URL(target.href);
            const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'ref'];
            for (const key of keys) {
              const val = attribution[key];
              if (val && !url.searchParams.has(key)) {
                url.searchParams.set(key, val);
              }
            }
            target.href = url.toString();
          } catch {
            // ignore malformed URLs
          }
        }
      }
    };

    document.addEventListener('click', handleOutboundClick, { capture: true });
    return () => document.removeEventListener('click', handleOutboundClick, { capture: true });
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
