import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Poppins } from 'next/font/google';
import '../pass/pass.css';

const poppins = Poppins({
  subsets: ['latin'],
  variable: '--pass-font-poppins',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
});

export const metadata: Metadata = {
  title: 'MoonPack — Push MCP To The Moon × NitroStack',
  description:
    'MoonPack is the MCP To The Moon community creator program, powered by NitroStack. Claim your MoonPack, ship your first MCP app, and push MCP to the moon.',
  keywords: [
    'MoonPack',
    'MCP To The Moon',
    'NitroStack Creator Pass',
    'MCP builder',
    'creator program',
    'MCP apps',
  ],
  alternates: {
    canonical: 'https://nitrostack.ai/moonpack',
  },
  openGraph: {
    title: 'MoonPack — Push MCP To The Moon × NitroStack',
    description:
      'The MCP To The Moon community creator pack, powered by NitroStack. Claim yours and ship MCP apps.',
    url: 'https://nitrostack.ai/moonpack',
    images: [
      {
        url: 'https://res.cloudinary.com/dbtfmldin/image/upload/v1781850552/mcp-to-the-moon_d8y1uj.png',
        width: 1024,
        height: 1024,
        alt: 'MoonPack — MCP To The Moon × NitroStack',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MoonPack — Push MCP To The Moon × NitroStack',
    description:
      'The MCP To The Moon community creator pack, powered by NitroStack.',
    site: '@nitrostack',
  },
};

export default function MoonpackLayout({ children }: { children: ReactNode }) {
  return (
    <div
      className={`pass-flow overflow-x-clip [-webkit-tap-highlight-color:transparent] ${poppins.variable}`}
    >
      {children}
    </div>
  );
}
