import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Poppins } from 'next/font/google';
import './pass.css';

const poppins = Poppins({
  subsets: ['latin'],
  variable: '--pass-font-poppins',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
});

export const metadata: Metadata = {
  title: 'NitroStack Creator Pass — MCP Builder League',
  description:
    'Join the MCP builder league. Claim your Creator Pass, ship your first MCP app, and climb the leaderboard.',
  keywords: [
    'NitroStack Creator Pass',
    'MCP builder',
    'creator program',
    'leaderboard',
    'MCP apps',
  ],
  alternates: {
    canonical: 'https://nitrostack.ai/pass',
  },
  openGraph: {
    title: 'NitroStack Creator Pass — MCP Builder League',
    description: 'Claim your pass. Ship MCP apps. Climb the board.',
    url: 'https://nitrostack.ai/pass',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'NitroStack Creator Pass' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NitroStack Creator Pass',
    description: 'Claim your pass. Ship MCP apps. Climb the board.',
    site: '@nitrostack',
  },
};

export default function PassLayout({ children }: { children: ReactNode }) {
  return (
    <div
      className={`pass-flow overflow-x-clip [-webkit-tap-highlight-color:transparent] ${poppins.variable}`}
    >
      {children}
    </div>
  );
}
