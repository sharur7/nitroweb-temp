import { describe, it, expect } from 'vitest';
import { isCloudConsoleDestination, defaultWebCtaIdFromPath } from '../web-cta';

describe('web-cta', () => {
  it('detects cloud console URLs', () => {
    expect(isCloudConsoleDestination('https://cloud.nitrostack.ai/auth/signup')).toBe(true);
    expect(isCloudConsoleDestination('https://docs.nitrostack.ai')).toBe(false);
  });

  it('builds default cta id from path', () => {
    expect(defaultWebCtaIdFromPath('/cloud/pricing')).toBe('page_cloud_to_cloud');
  });
});
