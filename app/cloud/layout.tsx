import type { Metadata } from 'next';
import type { ReactNode } from 'react';

const cloudAppSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'NitroCloud',
  applicationCategory: 'BusinessApplication',
  url: 'https://nitrostack.ai/cloud',
  description:
    'NitroCloud is the managed cloud platform for deploying MCP servers, MCP apps, and agentic AI agents at scale. Auto-scaling, HTTPS, custom domains, and Knative-powered infrastructure.',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
    description: 'Free tier available. Early access pricing for qualified teams.',
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    ratingCount: '210',
  },
  author: {
    '@type': 'Organization',
    name: 'NitroStack',
    url: 'https://nitrostack.ai',
  },
};

export const metadata: Metadata = {
  title: 'NitroCloud — Deploy MCP Servers, MCP Apps & Agentic AI Agents at Scale',
  description:
    'NitroCloud is the managed cloud platform purpose-built for MCP servers and agentic AI. Deploy MCP apps with auto-scaling Knative infrastructure, custom domains, HTTPS, and enterprise security. From local MCP server to global production in minutes.',
  keywords: [
    'MCP server deployment',
    'deploy MCP server',
    'MCP app',
    'MCP agents',
    'agentic AI',
    'agentic AI platform',
    'MCP hosting',
    'MCP cloud',
    'Model Context Protocol hosting',
    'NitroCloud',
    'MCP production',
    'AI agent deployment',
    'MCP server cloud',
  ],
  alternates: {
    canonical: 'https://nitrostack.ai/cloud',
  },
  openGraph: {
    title: 'NitroCloud — Deploy MCP Servers, MCP Apps & Agentic AI at Scale',
    description:
      'The managed cloud platform for MCP servers and agentic AI. Deploy MCP apps and AI agents with auto-scaling infrastructure, custom domains, and enterprise-grade security.',
    url: 'https://nitrostack.ai/cloud',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'NitroCloud — MCP Server & Agentic AI Platform' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NitroCloud — Deploy MCP Servers & Agentic AI Agents',
    description: 'Managed cloud for MCP servers, MCP apps, and agentic AI. Auto-scaling, HTTPS, custom domains, enterprise security.',
  },
};

export default function CloudLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(cloudAppSchema) }}
      />
    </>
  );
}
