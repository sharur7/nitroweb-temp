import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Activate Your NitroStack Creator Pass',
  description:
    'Unlock free AI credits, free deployments, creator perks, and builder community access. Activate your NitroStack Creator Pass — a collectible digital identity for builders.',
  keywords: [
    'NitroStack Creator Pass',
    'developer pass',
    'creator program',
    'MCP builders',
    'free AI credits',
    'free deployments',
    'developer community',
    'NitroStack perks',
    'builder access',
  ],
  alternates: {
    canonical: 'https://nitrostack.ai/creator-pass',
  },
  openGraph: {
    title: 'Activate Your NitroStack Creator Pass',
    description:
      'A premium collectible pass for builders. Unlock free credits, deployments, and creator perks.',
    url: 'https://nitrostack.ai/creator-pass',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'NitroStack Creator Pass',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Activate Your NitroStack Creator Pass',
    description:
      'A premium collectible pass for builders. Unlock credits, deployments, and creator perks.',
    site: '@nitrostack',
  },
};

export default function CreatorPassLayout({ children }: { children: ReactNode }) {
  return (
    <div className="overflow-x-clip bg-black [-webkit-tap-highlight-color:transparent]">
      {children}
    </div>
  );
}
