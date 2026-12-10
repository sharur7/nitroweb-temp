/**
 * Marketing site analytics environment (super property `environment`).
 * Prefer NEXT_PUBLIC_ANALYTICS_ENVIRONMENT when set (e.g. CI preview).
 */
export function getMarketingAnalyticsEnvironment(): 'production' | 'staging' | 'development' {
  const fromEnv =
    typeof process !== 'undefined' ? process.env.NEXT_PUBLIC_ANALYTICS_ENVIRONMENT?.toLowerCase() : undefined;
  if (fromEnv === 'production' || fromEnv === 'staging' || fromEnv === 'development') {
    return fromEnv;
  }

  if (typeof window === 'undefined') {
    return process.env.NODE_ENV === 'production' ? 'production' : 'development';
  }

  const host = window.location.hostname;
  if (host === 'localhost' || host === '127.0.0.1') {
    return 'development';
  }
  if (host.endsWith('.vercel.app')) {
    return 'staging';
  }
  return 'production';
}
