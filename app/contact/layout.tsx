import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Contact NitroStack — MCP Platform Support & Enterprise Inquiries',
  description:
    'Get in touch with the NitroStack team. Questions about our MCP framework, SDK, CLI, NitroStudio, NitroCloud, or enterprise MCP server deployments — we\'d love to hear from you.',
  keywords: [
    'NitroStack contact',
    'MCP platform support',
    'MCP app enterprise',
    'MCP server support',
    'NitroStack enterprise',
    'contact NitroStack',
  ],
  alternates: {
    canonical: 'https://nitrostack.ai/contact',
  },
  openGraph: {
    title: 'Contact NitroStack — MCP Platform Support & Enterprise',
    description: 'Reach the NitroStack team for MCP framework questions, SDK support, enterprise deployments, and partnership inquiries.',
    url: 'https://nitrostack.ai/contact',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Contact NitroStack' }],
  },
  robots: {
    index: true,
    follow: false,
  },
};

export default function ContactLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
