import type { Metadata } from 'next';
import type { ReactNode } from 'react';

const studioAppSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'NitroStudio',
  applicationCategory: 'DeveloperApplication',
  operatingSystem: 'Windows, macOS, Linux',
  url: 'https://nitrostack.ai/studio',
  description:
    'NitroStudio is the desktop MCP app for visually testing, debugging, and interacting with MCP servers. Inspect tools, resources, and prompts from any MCP server in a native interface.',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.8',
    ratingCount: '85',
  },
  author: {
    '@type': 'Organization',
    name: 'NitroStack',
    url: 'https://nitrostack.ai',
  },
};

export const metadata: Metadata = {
  title: 'NitroStudio — Desktop MCP App for Testing & Debugging MCP Servers',
  description:
    'NitroStudio is the native desktop MCP app that lets you visually test, debug, and interact with any MCP server. Inspect tools, resources, and prompts. The fastest way to go from MCP server to working MCP app.',
  keywords: [
    'MCP app',
    'MCP server',
    'MCP testing',
    'MCP debugger',
    'MCP desktop app',
    'Model Context Protocol app',
    'NitroStudio',
    'MCP tools inspector',
    'agentic AI',
    'MCP development',
    'MCP server testing',
  ],
  alternates: {
    canonical: 'https://nitrostack.ai/studio',
  },
  openGraph: {
    title: 'NitroStudio — Desktop MCP App for Testing & Debugging MCP Servers',
    description:
      'Visually test and debug any MCP server with NitroStudio. Inspect tools, run prompts, browse resources — the desktop MCP app built for MCP developers.',
    url: 'https://nitrostack.ai/studio',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'NitroStudio — MCP Testing App' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NitroStudio — Desktop MCP App for Testing MCP Servers',
    description: 'Visually test and debug MCP servers. The native desktop MCP app for developers.',
  },
};

export default function StudioLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(studioAppSchema) }}
      />
    </>
  );
}
