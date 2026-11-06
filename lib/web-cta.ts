const CLOUD_CONSOLE_HOST = 'cloud.nitrostack.ai';

export function isCloudConsoleDestination(url: string): boolean {
  try {
    const u = new URL(url, 'https://nitrostack.ai');
    return u.hostname === CLOUD_CONSOLE_HOST;
  } catch {
    return false;
  }
}

/**
 * Stable id for funnel breakdown (snake_case). Prefer explicit ids at call sites when ambiguous.
 */
export function defaultWebCtaIdFromPath(pathname: string): string {
  const p = pathname || '/';
  const seg = p.replace(/^\//, '').split('/')[0] || 'home';
  return `page_${seg.replace(/[^a-z0-9]+/gi, '_').toLowerCase()}_to_cloud`;
}
