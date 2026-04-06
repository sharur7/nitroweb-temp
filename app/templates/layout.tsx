import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'MCP Server Templates — Production-Ready MCP App Starters | NitroStack',
  description:
    'Browse production-ready MCP server templates and MCP app starters. Clone any template to quickly scaffold a new MCP server or MCP app on the NitroStack framework. Community-sourced from mcpm.sh.',
  keywords: [
    'MCP templates',
    'MCP server templates',
    'MCP app',
    'MCP starter',
    'MCP examples',
    'Model Context Protocol templates',
    'MCP boilerplate',
    'open source MCP servers',
    'MCP server examples',
    'NitroStack templates',
  ],
  alternates: {
    canonical: 'https://nitrostack.ai/templates',
  },
  openGraph: {
    title: 'MCP Server Templates — Production-Ready MCP App Starters',
    description:
      'Browse and clone production-ready MCP server templates. Jump-start your MCP app with community-sourced starters for every use case.',
    url: 'https://nitrostack.ai/templates',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'NitroStack MCP Server Templates' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MCP Server Templates — Production-Ready MCP App Starters',
    description: 'Browse production-ready MCP server templates and starters. Clone and build your MCP app faster.',
  },
};

export default function TemplatesLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: 'NitroStack MCP Server Templates',
            description: 'A collection of production-ready Model Context Protocol server templates.',
            url: 'https://nitrostack.ai/templates',
          }),
        }}
      />
    </>
  );
}
