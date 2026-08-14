import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'MCP Server Templates and Ready-to-Use Connections | NitroStack',
  description:
    'Browse community-sourced MCP server templates, copy connection details, and test tools in NitroStudio. Build a custom TypeScript MCP server with the NitroStack SDK.',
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
    title: 'MCP Server Templates and Ready-to-Use Connections',
    description:
      'Find community-sourced MCP servers, copy their connection details, and test tools visually in NitroStudio.',
    url: 'https://nitrostack.ai/templates',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'NitroStack MCP Server Templates' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MCP Server Templates and Ready-to-Use Connections',
    description: 'Browse community-sourced MCP servers, copy connection details, and test their tools in NitroStudio.',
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
            description: 'A directory of community-sourced Model Context Protocol servers with connection details.',
            url: 'https://nitrostack.ai/templates',
          }),
        }}
      />
    </>
  );
}
