/**
 * Human-readable explanations and fixes for HTTP errors a NitroStack visitor or
 * developer can hit on nitrostack.ai. Used by the 404 page, the runtime error
 * boundary, /errors/[code], and mirrored in cloudflare/error-pages.mjs for
 * gateway errors (502/503/504) that happen before Next.js can respond.
 */

export const DOCS_URL = 'https://docs.nitrostack.ai';
export const DOCS_TROUBLESHOOTING_URL = `${DOCS_URL}/docs/troubleshooting`;
export const DOCS_DEPLOY_URL = `${DOCS_URL}/docs/deployment/cloud`;
export const DOCS_API_KEYS_URL = `${DOCS_URL}/docs/cloud/api-keys`;
export const DOCS_API_REFERENCE_URL = `${DOCS_URL}/docs/api-reference`;
export const DOCS_SUPPORT_URL = `${DOCS_URL}/docs/support`;
export const DISCORD_URL = 'https://discord.gg/QkYesRzU4r';
export const SUPPORT_EMAIL = 'contact@nitrostack.ai';

export type ErrorEntry = {
  code: number;
  name: string;
  headline: string;
  summary: string;
  /** Ordered steps a visitor or developer can take to resolve the error. */
  resolution: string[];
  /** Most relevant docs page for this error. */
  docsHref: string;
  docsLabel: string;
  /** Whether retrying the request is likely to help. */
  retryable: boolean;
};

export const ERROR_CATALOG: Record<number, ErrorEntry> = {
  400: {
    code: 400,
    name: 'Bad Request',
    headline: 'That request could not be understood',
    summary: 'The server received a request that was malformed or missing required fields.',
    resolution: [
      'Check the URL for typos or stray characters.',
      'If you are calling an API, compare your request body and query parameters with the schema in the docs.',
      'Remove any browser extensions that modify requests and try again.',
    ],
    docsHref: DOCS_API_REFERENCE_URL,
    docsLabel: 'API reference',
    retryable: false,
  },
  401: {
    code: 401,
    name: 'Unauthorized',
    headline: 'You need to sign in first',
    summary: 'This resource needs a valid session, API key, or token, and none was sent (or it expired).',
    resolution: [
      'Sign in to NitroCloud again, then retry.',
      'If you are calling an MCP server, check that your JWT, OAuth token, or API key is set and has not expired.',
      'Make sure the Authorization header is being forwarded by any proxy in between.',
    ],
    docsHref: DOCS_API_KEYS_URL,
    docsLabel: 'API keys & auth docs',
    retryable: false,
  },
  403: {
    code: 403,
    name: 'Forbidden',
    headline: 'You do not have access to this',
    summary: 'You are signed in, but your account or token does not have permission for this resource.',
    resolution: [
      'Ask a workspace admin to grant your role access.',
      'Check that the API key or token has the scopes this endpoint needs.',
      'If you think this is a mistake, contact support with the URL and time of the request.',
    ],
    docsHref: DOCS_API_KEYS_URL,
    docsLabel: 'API keys & access docs',
    retryable: false,
  },
  404: {
    code: 404,
    name: 'Not Found',
    headline: "Oops, you're on the wrong page",
    summary: 'This page does not exist. The link may be broken, the page may have moved, or the URL may have a typo.',
    resolution: [
      'Check the URL for typos, then try the closest match shown above.',
      'Looking for documentation? It lives at docs.nitrostack.ai, not on this site.',
      'Signing in or deploying? NitroCloud is at cloud.nitrostack.ai.',
      'Followed a link from our site? Use "Report this broken link" so we can fix it.',
    ],
    docsHref: DOCS_URL,
    docsLabel: 'Search the docs',
    retryable: false,
  },
  405: {
    code: 405,
    name: 'Method Not Allowed',
    headline: 'That method is not supported here',
    summary: 'The endpoint exists but does not accept this HTTP method (for example GET instead of POST).',
    resolution: [
      'Check the HTTP method for this endpoint in the docs.',
      'For MCP over HTTP, send JSON-RPC messages with POST to the server endpoint.',
    ],
    docsHref: DOCS_API_REFERENCE_URL,
    docsLabel: 'API reference',
    retryable: false,
  },
  408: {
    code: 408,
    name: 'Request Timeout',
    headline: 'The request took too long',
    summary: 'The server stopped waiting for the request to finish.',
    resolution: [
      'Check your connection and try again.',
      'If a tool call takes a long time, stream progress or move the work to a background job.',
    ],
    docsHref: DOCS_TROUBLESHOOTING_URL,
    docsLabel: 'Troubleshooting guide',
    retryable: true,
  },
  429: {
    code: 429,
    name: 'Too Many Requests',
    headline: 'Slow down a little',
    summary: 'Too many requests were sent in a short time and the rate limit was reached.',
    resolution: [
      'Wait a moment, then retry. Respect the Retry-After header if one is present.',
      'Add exponential backoff to clients that call your MCP server in a loop.',
      'Need higher limits? Pro and Enterprise plans include custom rate limits.',
    ],
    docsHref: DOCS_TROUBLESHOOTING_URL,
    docsLabel: 'Troubleshooting guide',
    retryable: true,
  },
  500: {
    code: 500,
    name: 'Internal Server Error',
    headline: 'Something went wrong on our side',
    summary: 'An unexpected error happened while rendering this page. It has been logged.',
    resolution: [
      'Try again. Most of these errors are temporary.',
      'Refresh the page or clear your cache if it keeps happening.',
      'If it persists, send us the error ID below on Discord or by email so we can trace it.',
    ],
    docsHref: DOCS_TROUBLESHOOTING_URL,
    docsLabel: 'Troubleshooting guide',
    retryable: true,
  },
  502: {
    code: 502,
    name: 'Bad Gateway',
    headline: 'We could not reach the server behind this page',
    summary: 'Our edge received an invalid response from the upstream server, usually while it is starting or redeploying.',
    resolution: [
      'Wait 10 to 30 seconds and refresh. A new deployment or a cold start usually clears this.',
      'If you are hitting your own MCP server on NitroCloud, check its deployment logs for a crash on boot or a wrong PORT.',
      'Make sure your server listens on the port NitroCloud expects and responds to health checks.',
      'Still failing after a few minutes? Tell us on Discord with the URL and time.',
    ],
    docsHref: DOCS_DEPLOY_URL,
    docsLabel: 'Deploying to NitroCloud',
    retryable: true,
  },
  503: {
    code: 503,
    name: 'Service Unavailable',
    headline: 'This service is temporarily unavailable',
    summary: 'The server is overloaded, scaling up, or down for maintenance.',
    resolution: [
      'Retry in a few seconds. Scale-to-zero services can take a moment to wake.',
      'If this is your NitroCloud deployment, check instance limits and recent deploys.',
      'Set a minimum instance count to avoid cold starts on production traffic.',
    ],
    docsHref: DOCS_DEPLOY_URL,
    docsLabel: 'Deploying to NitroCloud',
    retryable: true,
  },
  504: {
    code: 504,
    name: 'Gateway Timeout',
    headline: 'The upstream server took too long to answer',
    summary: 'Our edge waited for the server, but it did not respond in time.',
    resolution: [
      'Retry the request.',
      'If a tool call is slow, stream partial results or move long work to a background job.',
      'Check your deployment logs for slow downstream APIs or database queries.',
    ],
    docsHref: DOCS_TROUBLESHOOTING_URL,
    docsLabel: 'Troubleshooting guide',
    retryable: true,
  },
};

export const SUPPORTED_ERROR_CODES = Object.keys(ERROR_CATALOG).map(Number);

export function getErrorEntry(code: number): ErrorEntry {
  return ERROR_CATALOG[code] ?? ERROR_CATALOG[500];
}
