import posthog from 'posthog-js';
import { getPersistedAttribution } from './analytics-utils';
import { getMarketingAnalyticsEnvironment } from './analytics-environment';
import { leadDistinctIdFromEmail } from './analytics-lead-id';

const POSTHOG_KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY;
const POSTHOG_HOST = process.env.NEXT_PUBLIC_POSTHOG_HOST;

export const MARKETING_PRODUCT = 'web' as const;
export const MARKETING_SURFACE = 'marketing' as const;

let superPropsRegistered = false;

/** Opt-out: DO_NOT_TRACK, repo flag, CI, and test runs never capture. */
export function isTelemetryDisabled(): boolean {
  if (process.env.NODE_ENV === 'test') return true;
  if (process.env.CI === 'true' || process.env.CI === '1') return true;
  if (process.env.DO_NOT_TRACK === '1') return true;
  if (process.env.NEXT_PUBLIC_TELEMETRY_DISABLED === '1') return true;
  return false;
}

function registerMarketingSuperProperties() {
  if (typeof window === 'undefined' || !posthog.__loaded) return;
  if (superPropsRegistered) return;
  const appVersion = process.env.NEXT_PUBLIC_APP_VERSION ?? process.env.npm_package_version ?? '0.0.0';
  posthog.register({
    product: MARKETING_PRODUCT,
    surface: MARKETING_SURFACE,
    environment: getMarketingAnalyticsEnvironment(),
    app_version: appVersion,
  });
  superPropsRegistered = true;
}

export function initPostHog() {
  if (typeof window === 'undefined' || !POSTHOG_KEY) return;
  if (posthog.__loaded) return;

  posthog.init(POSTHOG_KEY, {
    api_host: POSTHOG_HOST || 'https://us.i.posthog.com',
    capture_pageview: false,
    autocapture: false,
    disable_session_recording: false,
    persistence: 'localStorage+cookie',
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

  registerMarketingSuperProperties();

  if (isTelemetryDisabled()) {
    posthog.opt_out_capturing();
  }
}

export function track(event: string, properties?: Record<string, unknown>) {
  if (typeof window === 'undefined') return;
  if (isTelemetryDisabled()) return;
  if (!posthog.__loaded) return;
  registerMarketingSuperProperties();
  posthog.capture(event, properties);
}

export function trackOutbound(event: string, properties?: Record<string, unknown>) {
  if (typeof window === 'undefined') return;
  if (isTelemetryDisabled()) return;
  if (!posthog.__loaded) return;
  registerMarketingSuperProperties();
  posthog.capture(event, properties, { transport: 'sendBeacon' });
}

export type WebCtaClickProps = {
  cta_id: string;
  destination: string;
  source_page?: string;
  source_section?: string;
  cta_label?: string;
};

/** Cloud console / signup handoff; funnels with marketing super properties (#27). */
export function trackWebCtaClicked(props: WebCtaClickProps) {
  track('web_cta_clicked', props);
}

type IdentifyPersonExtra = {
  first_name?: string;
  last_name?: string;
  name?: string;
  signup_source?: string;
  utm_campaign?: string;
  initial_referrer?: string;
};

/** NitroCloud user id + email (stable id path). */
export function identifyWithUserEmail(userId: string, email: string, personProperties?: IdentifyPersonExtra) {
  if (typeof window === 'undefined') return;
  if (isTelemetryDisabled()) return;
  initPostHog();
  if (!posthog.__loaded) return;
  registerMarketingSuperProperties();
  const normalizedEmail = email.trim().toLowerCase();
  posthog.identify(userId, {
    email: normalizedEmail,
    ...personProperties,
  });
}

/** Marketing lead: deterministic distinct_id from email until Cloud user id exists. */
export function identifyWebLead(email: string, personProperties?: IdentifyPersonExtra) {
  if (typeof window === 'undefined') return;
  if (isTelemetryDisabled()) return;
  initPostHog();
  if (!posthog.__loaded) return;
  registerMarketingSuperProperties();
  const normalizedEmail = email.trim().toLowerCase();
  const id = leadDistinctIdFromEmail(normalizedEmail);
  posthog.identify(id, {
    email: normalizedEmail,
    ...personProperties,
  });
}

export function identifyUser(user: { id: string; email: string; firstName?: string; lastName?: string }) {
  const attribution = getPersistedAttribution();
  const name = `${user.firstName || ''} ${user.lastName || ''}`.trim() || undefined;
  identifyWithUserEmail(user.id, user.email, {
    first_name: user.firstName,
    last_name: user.lastName,
    name,
    signup_source: attribution.utm_source || 'direct',
    utm_campaign: attribution.utm_campaign,
    initial_referrer: attribution.referrer,
  });
}

export function resetUser() {
  if (typeof window === 'undefined') return;
  if (!posthog.__loaded) return;
  posthog.reset();
  superPropsRegistered = false;
}

export { posthog };
