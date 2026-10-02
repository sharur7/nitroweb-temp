import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/api/',
          '/cloud/auth/', // Keep auth routes private for safety
          // Token-gated hackathon flows: thin/private, keep out of the index.
          // Public showcase pages (/university/*/submissions and
          // /university/*/certificate) remain crawlable.
          '/referral/',
          '/university/*/team/',
          '/university/*/judge/',
          '/university/*/volunteer/',
        ],
      },
    ],
    sitemap: 'https://nitrostack.ai/sitemap.xml',
    host: 'https://nitrostack.ai',
  };
}
