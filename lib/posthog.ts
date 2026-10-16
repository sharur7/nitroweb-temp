import posthog from 'posthog-js';
import { getPersistedAttribution } from './analytics-utils';

const POSTHOG_KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY;
const POSTHOG_HOST = process.env.NEXT_PUBLIC_POSTHOG_HOST;

export function initPostHog() {
  if (typeof window === 'undefined' || !POSTHOG_KEY) return;
  if (posthog.__loaded) return;
  posthog.init(POSTHOG_KEY, {
    api_host: POSTHOG_HOST || 'https://us.i.posthog.com',
    capture_pageview: false,
    autocapture: false,
    disable_session_recording: false,
    persistence: 'cookie_and_local_storage',
    cross_subdomain_cookie: true,
    mask_all_element_attributes: false,
    mask_all_text: false,
    session_recording: {
      maskAllInputs: false,
      maskInputOptions: {
        password: true,
      },
    },
  });
}

export function track(event: string, properties?: Record<string, unknown>) {
  if (typeof window === 'undefined') return;
  if (!posthog.__loaded) return;
  posthog.capture(event, properties);
}

export function trackOutbound(event: string, properties?: Record<string, unknown>) {
  if (typeof window === 'undefined') return;
  if (!posthog.__loaded) return;
  posthog.capture(event, properties, { transport: 'sendBeacon' });
}

export function identifyUser(user: { id: string; email: string; firstName?: string; lastName?: string }) {
  if (typeof window === 'undefined') return;
  initPostHog();
  if (!posthog.__loaded) return;
  const attribution = getPersistedAttribution();
  posthog.identify(user.id, {
    email: user.email,
    name: `${user.firstName || ''} ${user.lastName || ''}`.trim() || undefined,
    signup_source: attribution.utm_source || 'direct',
    utm_campaign: attribution.utm_campaign,
    initial_referrer: attribution.referrer,
  });
}

export function resetUser() {
  if (typeof window === 'undefined') return;
  if (!posthog.__loaded) return;
  posthog.reset();
}

export { posthog };

