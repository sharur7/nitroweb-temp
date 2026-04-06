import type { Metadata } from 'next';
import type { ReactNode } from 'react';

const pricingSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'NitroCloud Pricing',
  description:
    'NitroCloud pricing plans for deploying MCP servers, MCP apps, and agentic AI agents. Free tier available. Pay only for compute you use with scale-to-zero infrastructure.',
  url: 'https://nitrostack.ai/cloud/pricing',
  breadcrumb: {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://nitrostack.ai' },
      { '@type': 'ListItem', position: 2, name: 'NitroCloud', item: 'https://nitrostack.ai/cloud' },
      { '@type': 'ListItem', position: 3, name: 'Pricing', item: 'https://nitrostack.ai/cloud/pricing' },
    ],
  },
};

export const metadata: Metadata = {
  title: 'NitroCloud Pricing — MCP Server Hosting Plans & Costs',
  description:
    'Simple, usage-based pricing for deploying MCP servers and agentic AI on NitroCloud. Free tier included. Scale-to-zero means you only pay for compute you actually use. No idle server costs.',
  keywords: [
    'NitroCloud pricing',
    'MCP server hosting cost',
    'MCP app hosting',
    'deploy MCP server price',
    'agentic AI hosting plans',
    'MCP cloud pricing',
    'serverless MCP cost',
    'NitroStack pricing',
    'MCP platform plans',
  ],
  alternates: {
    canonical: 'https://nitrostack.ai/cloud/pricing',
  },
  openGraph: {
    title: 'NitroCloud Pricing — MCP Server Hosting Plans',
    description:
      'Usage-based pricing for MCP server hosting. Free tier, scale-to-zero, auto SSL, custom domains. Pay only for what you use.',
    url: 'https://nitrostack.ai/cloud/pricing',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'NitroCloud Pricing Plans' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NitroCloud Pricing — MCP Hosting Plans & Costs',
    description: 'Simple usage-based pricing for MCP server hosting. Free tier + scale-to-zero infrastructure.',
    site: '@nitrostack',
  },
};

export default function CloudPricingLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pricingSchema) }}
      />
    </>
  );
}
