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
        ],
      },
    ],
    sitemap: 'https://nitrostack.ai/sitemap.xml',
    host: 'https://nitrostack.ai',
  };
}
