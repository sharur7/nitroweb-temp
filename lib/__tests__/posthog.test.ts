import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

const { posthogMock } = vi.hoisted(() => {
  const capture = vi.fn();
  const register = vi.fn();
  const identify = vi.fn();
  const optOut = vi.fn();
  const reset = vi.fn();
  const posthogMock = {
    _loaded: false,
    get __loaded() {
      return this._loaded;
    },
    set __loaded(v: boolean) {
      this._loaded = v;
    },
    init: vi.fn(() => {
      posthogMock._loaded = true;
    }),
    register,
    capture,
    identify,
    opt_out_capturing: optOut,
    reset,
  };
  return { posthogMock };
});

vi.mock('posthog-js', () => ({
  default: posthogMock,
}));

describe('lib/posthog', () => {
  beforeEach(() => {
    vi.resetModules();
    posthogMock._loaded = false;
    posthogMock.init.mockClear();
    posthogMock.capture.mockClear();
    posthogMock.register.mockClear();
    posthogMock.identify.mockClear();
    posthogMock.opt_out_capturing.mockClear();
    process.env.NEXT_PUBLIC_POSTHOG_KEY = 'test-key';
    process.env.NEXT_PUBLIC_APP_VERSION = '9.9.9-test';
    process.env.NODE_ENV = 'development';
    delete process.env.DO_NOT_TRACK;
    delete process.env.NEXT_PUBLIC_TELEMETRY_DISABLED;
    process.env.CI = '';
    vi.stubGlobal('window', { location: { hostname: 'localhost' } });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('does not capture when DO_NOT_TRACK=1', async () => {
    process.env.DO_NOT_TRACK = '1';
    const { initPostHog, track } = await import('../posthog');
    initPostHog();
    track('activation_page_viewed', { path: '/' });
    expect(posthogMock.capture).not.toHaveBeenCalled();
  });

  it('registers super properties and captures hackathon submitted with user_email', async () => {
    const { initPostHog, track } = await import('../posthog');
    initPostHog();
    expect(posthogMock.register).toHaveBeenCalledWith(
      expect.objectContaining({
        product: 'web',
        surface: 'marketing',
        environment: 'development',
        app_version: '9.9.9-test',
      }),
    );
    track('hackathon_registration_submitted', {
      university_id: 'u1',
      user_email: 'lead@example.com',
    });
    expect(posthogMock.capture).toHaveBeenCalledWith(
      'hackathon_registration_submitted',
      expect.objectContaining({
        university_id: 'u1',
        user_email: 'lead@example.com',
      }),
    );
  });

  it('identifyWithUserEmail sets person email', async () => {
    const { initPostHog, identifyWithUserEmail } = await import('../posthog');
    initPostHog();
    identifyWithUserEmail('user-xyz', 'Person@Example.com', { name: 'A B' });
    expect(posthogMock.identify).toHaveBeenCalledWith(
      'user-xyz',
      expect.objectContaining({
        email: 'person@example.com',
        name: 'A B',
      }),
    );
  });
});
