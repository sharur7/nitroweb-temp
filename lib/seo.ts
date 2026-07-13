/**
 * Centralized SEO/AEO helpers so every page emits consistent absolute URLs,
 * canonical entity references, and structured data. Google's JSON-LD does not
 * inherit `metadataBase`, so we build absolute URLs from a single origin here.
 */

export const SITE_URL = 'https://nitrostack.ai';
export const SITE_NAME = 'NitroStack';
export const TWITTER_HANDLE = '@nitrostack';

/** Target keywords the brand wants to rank / be cited on. */
export const CORE_KEYWORDS = [
  'MCP',
  'MCP apps',
  'MCP servers',
  'agentic AI',
  'NitroStack',
  'Model Context Protocol',
  'AI agents',
  'build MCP apps',
];

/**
 * Stable entity references used in `sameAs` for the knowledge graph. Kept in
 * sync with the canonical Organization node in `app/layout.tsx`.
 */
export const ORG_SAME_AS = [
  'https://x.com/nitrostack',
  'https://www.linkedin.com/company/nitrostack',
  'https://github.com/nitrocloudofficial/nitrostack',
  'https://www.reddit.com/r/mcptothemoon/',
  'https://docs.nitrostack.ai',
];

/** Build an absolute nitrostack.ai URL from a path. */
export function absoluteUrl(path = ''): string {
  if (!path) return SITE_URL;
  if (path.startsWith('http')) return path;
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

/**
 * Canonical `Organization` node reused across `@graph` structured data. Uses
 * the same `@id` as `app/layout.tsx` so all references merge into one entity.
 */
export function organizationNode() {
  return {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    sameAs: ORG_SAME_AS,
  };
}

/**
 * Turn free text into a compact, AEO-friendly meta description (answer-first,
 * single line, trimmed to ~160 chars).
 */
export function toMetaDescription(input?: string | null, fallback = ''): string {
  const raw = (input ?? '').replace(/[#*`_>[\]()]/g, ' ').replace(/\s+/g, ' ').trim();
  const text = raw || fallback;
  return text.length > 160 ? `${text.slice(0, 157).trimEnd()}…` : text;
}
