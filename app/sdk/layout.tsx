import type { Metadata } from 'next';
import type { ReactNode } from 'react';

const sdkAppSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'NitroStack SDK',
  applicationCategory: 'DeveloperApplication',
  operatingSystem: 'Windows, macOS, Linux',
  programmingLanguage: ['TypeScript', 'Python', 'JavaScript'],
  url: 'https://nitrostack.ai/sdk',
  description:
    'The polyglot Model Context Protocol (MCP) framework and CLI for TypeScript and Python. Featuring Code Mode QuickJS WebAssembly sandboxing, MCP 2026-07-28 stateless architecture, background tasks, and zero-session edge scalability.',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    ratingCount: '142',
  },
  author: {
    '@type': 'Organization',
    name: 'NitroStack',
    url: 'https://nitrostack.ai',
  },
};

export const metadata: Metadata = {
  title: 'NitroStack SDK: Polyglot TypeScript & Python Framework for Stateless MCP & Code Mode',
  description:
    'Build production-ready MCP servers in TypeScript or Python. Features Code Mode sandboxed QuickJS execution (up to 98% token savings), MCP 2026-07-28 stateless architecture, SEP-2663 background tasks, edge caching, and enterprise OAuth 2.1 auth.',
  keywords: [
    'MCP SDK',
    'Python MCP SDK',
    'TypeScript MCP framework',
    'Code Mode MCP',
    'Stateless MCP',
    'MCP 2026-07-28',
    'QuickJS WASM sandbox',
    'Model Context Protocol Python',
    'Model Context Protocol TypeScript',
    'MCP CLI',
    'MCP tasks',
    'SEP-2663',
    'nitrostack',
    'nitrostack-py',
    'agentic AI framework',
    'open source MCP',
  ],
  alternates: {
    canonical: 'https://nitrostack.ai/sdk',
  },
  openGraph: {
    title: 'NitroStack SDK: Polyglot TypeScript & Python Framework for Stateless MCP & Code Mode',
    description:
      'The open-source polyglot MCP framework for TypeScript and Python. Featuring Code Mode QuickJS WASM sandboxing (up to 98% token reduction), Stateless MCP architecture, and enterprise security.',
    url: 'https://nitrostack.ai/sdk',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'NitroStack SDK - Polyglot MCP Framework & CLI' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NitroStack SDK: Polyglot TypeScript & Python Framework for Stateless MCP & Code Mode',
    description:
      'Build production MCP servers with TypeScript or Python. Featuring Code Mode QuickJS WASM execution, Stateless MCP 2026-07-28, and background tasks.',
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
