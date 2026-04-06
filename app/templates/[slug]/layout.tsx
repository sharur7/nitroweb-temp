import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'MCP Server Template — Connect & Deploy | NitroStack',
  description:
    'Explore and connect to this production-ready MCP server template from the NitroStack template gallery. Copy the connection URL, open in NitroStudio, or deploy to NitroCloud instantly.',
  keywords: [
    'MCP server template',
    'MCP app template',
    'Model Context Protocol template',
    'MCP server connection',
    'deploy MCP server',
    'NitroStack template',
    'open source MCP',
  ],
  alternates: {
    canonical: 'https://nitrostack.ai/templates',
  },
  openGraph: {
    title: 'MCP Server Template | NitroStack',
    description:
      'Connect to this production-ready MCP server template. Open in NitroStudio or deploy on NitroCloud in seconds.',
    url: 'https://nitrostack.ai/templates',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'NitroStack MCP Template' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MCP Server Template | NitroStack',
    description: 'Connect to this production-ready MCP server. Open in NitroStudio or deploy to NitroCloud.',
    site: '@nitrostack',
  },
};

export default function TemplateSlugLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
