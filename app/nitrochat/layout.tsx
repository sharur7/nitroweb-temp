import type { Metadata } from 'next';
import type { ReactNode } from 'react';

const nitroChatAppSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'NitroChat',
  applicationCategory: 'WebApplication',
  url: 'https://nitrostack.ai/nitrochat',
  description:
    'NitroChat is the white-label, production-ready chat client for MCP servers. Skip building a frontend — deploy a fully branded AI chat app that connects to your MCP server via SSE.',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    ratingCount: '56',
  },
  author: {
    '@type': 'Organization',
    name: 'NitroStack',
    url: 'https://nitrostack.ai',
  },
};

export const metadata: Metadata = {
  title: 'NitroChat — White-Label MCP Chat Client | OpenAI-Compatible Frontend for MCP Servers',
  description:
    'NitroChat is the production-ready, white-label chat client for your MCP server. Connect via SSE, brand it as your own, and ship a polished OpenAI-compatible AI chat app to your users in minutes — no frontend engineering required.',
  keywords: [
    'MCP chat client',
    'white label chat',
    'MCP app',
    'white label MCP frontend',
    'OpenAI app',
    'OpenAI-compatible chat',
    'MCP server frontend',
    'AI chat client',
    'MCP chat app',
    'NitroChat',
    'SSE chat',
    'MCP streaming',
    'deploy MCP app',
  ],
  alternates: {
    canonical: 'https://nitrostack.ai/nitrochat',
  },
  openGraph: {
    title: 'NitroChat — White-Label MCP Chat Client for Your MCP Server',
    description:
      'Skip building a chat UI. NitroChat is the white-label, OpenAI-compatible chat frontend that connects to your MCP server via SSE. Brand it, deploy it, ship it.',
    url: 'https://nitrostack.ai/nitrochat',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'NitroChat — White-Label MCP Chat Client' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NitroChat — White-Label MCP Chat Client',
    description: 'Production-ready, white-label chat frontend for your MCP server. OpenAI-compatible, SSE streaming, deploy in minutes.',
  },
};

export default function NitroChatLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(nitroChatAppSchema) }}
      />
    </>
  );
}
