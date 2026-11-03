import React from 'react';
import type { Metadata } from 'next';
import PageShell from '@/components/PageShell';
import Hero from '@/components/Hero';
import LogoChain from '@/components/LogoChain';
import Products from '@/components/Products';
import Testimonials from '@/components/Testimonials';
import Community from '@/components/Community';
import MoonshotPartnership from '@/components/MoonshotPartnership';
import StartupPartners from '@/components/StartupPartners';
import NpmDownloadsShowcase from '@/components/NpmDownloadsShowcase';
import { FeaturedCaseStudies, FeaturedUseCases } from '@/components/FeaturedStories';
// import { LandingHighlights } from '@/components/LandingHighlights';
import { LandingFaq } from '@/components/LandingFaq';
import FinalCTA from '@/components/FinalCTA';
import { SIGNUP_CTA_LABEL, SIGNUP_CTA_URL } from '@/lib/signup-cta';
import { client } from '@/sanity/lib/client';
import {
  testimonialsByPageQuery,
  clientLogosQuery,
  useCasesPreviewQuery,
  caseStudiesPreviewQuery,
  // landingPageHighlightsQuery,
} from '@/sanity/queries';
import { transformTestimonials, transformLogos } from '@/sanity/lib/transforms';
import { fetchNitrostackNpmDownloads } from '@/lib/npm-downloads';
import { fetchPlatformStats } from '@/lib/platform-stats';
import type { StoryPreview } from '@/lib/sanity-stories';
// import type { LandingHighlight } from '@/lib/highlights';

export const revalidate = 60;

export const metadata: Metadata = {
  title:
    'NitroStack — Full-Stack MCP Platform | Build MCP Servers, MCP Apps & Agentic AI',
  description:
    'NitroStack is the complete MCP (Model Context Protocol) platform. Build and ship MCP servers, MCP apps, and agentic AI agents using our open-source SDK, MCP CLI, NitroStudio desktop app, and NitroCloud managed hosting.',
  keywords: [
    'MCP',
    'MCP app',
    'MCP server',
    'MCP framework',
    'MCP SDK',
    'MCP CLI',
    'MCP agents',
    'agentic AI',
    'Model Context Protocol',
    'OpenAI app',
    'build MCP server',
    'MCP platform',
    'NitroStack',
  ],
  alternates: {
    canonical: 'https://nitrostack.ai',
  },
  openGraph: {
    title: 'NitroStack — Full-Stack MCP Platform | Build MCP Servers, MCP Apps & Agentic AI',
    description:
      'The complete Model Context Protocol platform. Build MCP servers and MCP apps with our TypeScript SDK & CLI, test in NitroStudio, and deploy agentic AI to NitroCloud.',
    url: 'https://nitrostack.ai',
    images: [
      { url: '/og-image.png', width: 1200, height: 630, alt: 'NitroStack — Full-Stack MCP Platform' },
    ],
  },
};

export default async function Home() {
  const [
    sanityTestimonials,
    sanityLogos,
    npmDownloads,
    platformStats,
    useCases,
    caseStudies,
    // highlights,
  ] = await Promise.all([
    client.fetch(testimonialsByPageQuery, { page: 'home' }).catch(() => []),
    client.fetch(clientLogosQuery).catch(() => []),
    fetchNitrostackNpmDownloads().catch(() => null),
    fetchPlatformStats().catch(() => null),
    client.fetch<StoryPreview[]>(useCasesPreviewQuery).catch(() => []),
    client.fetch<StoryPreview[]>(caseStudiesPreviewQuery).catch(() => []),
    // client.fetch<LandingHighlight[]>(landingPageHighlightsQuery).catch(() => []),
  ]);

  const testimonials = transformTestimonials(sanityTestimonials);
  const logos = transformLogos(sanityLogos);

  return (
    <PageShell>
      <main>
        <Hero />
        <LogoChain logos={logos} />
        {/* Highlights — keep for later
        <LandingHighlights items={highlights ?? []} />
        */}
        <NpmDownloadsShowcase initial={npmDownloads} platformStats={platformStats} />
        <Products />
        <FeaturedCaseStudies items={caseStudies ?? []} />
        <FeaturedUseCases items={useCases ?? []} />
        <Testimonials testimonials={testimonials} />
        <StartupPartners />
        <MoonshotPartnership />
        <Community />
        <LandingFaq platformStats={platformStats} />
        <FinalCTA
          primary={{
            text: SIGNUP_CTA_LABEL,
            href: SIGNUP_CTA_URL,
            className: 'h-auto min-h-[50px] py-3 whitespace-normal text-center leading-snug bg-foreground text-background hover:text-white dark:bg-white dark:text-black dark:hover:text-white',
          }}
        />
      </main>
    </PageShell>
  );
}
