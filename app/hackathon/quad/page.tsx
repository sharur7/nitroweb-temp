import type { Metadata } from 'next';
import QuadBuildathon from './QuadBuildathon';
import { quadEvent } from './event';
import './quad.css';

const title = `${quadEvent.title} | Buildathon`;
const description = 'New to AI? Start with a product you know, learn the basics, and build one small idea with NitroStack. A solo student buildathon, 24–26 November 2026.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: 'https://nitrostack.ai/hackathon/quad' },
  openGraph: {
    title, description, url: 'https://nitrostack.ai/hackathon/quad', type: 'website',
    images: [{ url: '/hackathon/quad/opengraph-image', width: 1200, height: 630, alt: 'Quad × NitroStack Buildathon, 24–26 November 2026' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/hackathon/quad/opengraph-image'] },
};

export default function QuadBuildathonPage() {
  return <QuadBuildathon />;
}
