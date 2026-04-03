import type { Metadata } from 'next';
import type { ReactNode } from 'react';

const sdkAppSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'NitroStack SDK',
  applicationCategory: 'DeveloperApplication',
  operatingSystem: 'Windows, macOS, Linux',
  url: 'https://nitrostack.ai/sdk',
  description:
    'The TypeScript MCP SDK and CLI for building production-ready MCP servers and MCP apps. Decorator-based framework with JWT auth, Zod schemas, hot reload, and full agentic AI support.',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    ratingCount: '128',
  },
  author: {
    '@type': 'Organization',
    name: 'NitroStack',
    url: 'https://nitrostack.ai',
  },
};

export const metadata: Metadata = {
  title: 'NitroStack SDK — TypeScript MCP Framework, SDK & CLI for Building MCP Servers & Apps',
  description:
    'Build production-ready MCP servers and MCP apps faster with the NitroStack SDK. A TypeScript MCP framework with decorator-based architecture, MCP CLI scaffolding, Zod schemas, JWT/OAuth 2.1 auth, and hot reload. The open-source MCP framework developers choose.',
  keywords: [
    'MCP SDK',
    'MCP CLI',
    'MCP framework',
    'MCP app',
    'MCP server',
    'TypeScript MCP framework',
    'build MCP server',
    'Model Context Protocol SDK',
    'MCP TypeScript',
    'agentic AI framework',
    'NitroStack SDK',
    'MCP tools',
    'MCP decorator framework',
    'open source MCP',
  ],
  alternates: {
    canonical: 'https://nitrostack.ai/sdk',
  },
  openGraph: {
    title: 'NitroStack SDK — TypeScript MCP Framework & CLI | Build MCP Servers & Apps',
    description:
      'The open-source TypeScript MCP framework for building production-ready MCP servers and MCP apps. SDK, CLI, auth modules, and decorator patterns that make MCP development feel like building a web app.',
    url: 'https://nitrostack.ai/sdk',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'NitroStack SDK — MCP Framework & CLI' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NitroStack SDK — TypeScript MCP Framework & CLI',
    description: 'Build MCP servers and MCP apps with the open-source TypeScript MCP framework. SDK, CLI, auth, and hot reload included.',
  },
};

export default function SDKLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(sdkAppSchema) }}
      />
    </>
  );
}
