import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { getMarketingAnalyticsEnvironment } from '../analytics-environment';

describe('getMarketingAnalyticsEnvironment', () => {
  const origEnv = process.env;
  const origWindow = globalThis.window;

  beforeEach(() => {
    process.env = { ...origEnv };
    delete (globalThis as { window?: unknown }).window;
  });

  afterEach(() => {
    process.env = origEnv;
    if (origWindow !== undefined) {
      (globalThis as { window?: unknown }).window = origWindow;
    } else {
      delete (globalThis as { window?: unknown }).window;
    }
  });

  it('uses NEXT_PUBLIC_ANALYTICS_ENVIRONMENT when set', () => {
    process.env.NEXT_PUBLIC_ANALYTICS_ENVIRONMENT = 'staging';
    expect(getMarketingAnalyticsEnvironment()).toBe('staging');
  });

  it('defaults server-side to production when NODE_ENV is production', () => {
    delete process.env.NEXT_PUBLIC_ANALYTICS_ENVIRONMENT;
    process.env.NODE_ENV = 'production';
    expect(getMarketingAnalyticsEnvironment()).toBe('production');
  });

  it('uses host-derived staging on *.vercel.app', () => {
    delete process.env.NEXT_PUBLIC_ANALYTICS_ENVIRONMENT;
    process.env.NODE_ENV = 'development';
    vi.stubGlobal('window', {
      location: { hostname: 'foo-bar-123.vercel.app' },
    });
    expect(getMarketingAnalyticsEnvironment()).toBe('staging');
    vi.unstubAllGlobals();
  });
});
