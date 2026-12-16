import React from 'react';
import type { Metadata } from 'next';
import PageShell from '@/components/PageShell';
import { FeaturedCaseStudies, FeaturedUseCases } from '@/components/FeaturedStories';
// import { LandingHighlights } from '@/components/LandingHighlights';
import TestimonialCarousel from '@/components/landing/TestimonialCarousel';
import StartupPartners from '@/components/StartupPartners';
import { LandingFaq } from '@/components/LandingFaq';
import LandingHero from '@/components/landing/LandingHero';
import LogoRow from '@/components/landing/LogoRow';
import WhyNitroStack from '@/components/landing/WhyNitroStack';
import BuiltForTeams from '@/components/landing/BuiltForTeams';
import Platform from '@/components/landing/Platform';
import ScaleStats from '@/components/landing/ScaleStats';
import EnterpriseReady from '@/components/landing/EnterpriseReady';
import NextSteps from '@/components/landing/NextSteps';
import FinalCta from '@/components/landing/FinalCta';
import MoonPack from '@/components/landing/MoonPack';
import JoinCommunity from '@/components/landing/JoinCommunity';
import LandingBackdrop from '@/components/landing/LandingBackdrop';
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
    'NitroStack — The Production MCP Platform for Teams & Enterprises',
  description:
    'NitroStack is the production platform for Model Context Protocol. Engineering teams turn internal APIs into secure, observable MCP servers and MCP apps with an open-source SDK, NitroStudio, and NitroCloud hosting with enterprise auth, RBAC, audit logs, and SLAs.',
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
    'enterprise MCP',
    'production MCP',
    'NitroStack',
  ],
  alternates: {
    canonical: 'https://nitrostack.ai',
  },
  openGraph: {
    title: 'NitroStack — The Production MCP Platform for Teams & Enterprises',
    description:
      'Turn internal APIs into secure, observable MCP servers. Build with the open-source SDK, test in NitroStudio, and run on NitroCloud with enterprise auth, RBAC, audit logs, and SLAs.',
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
    <PageShell navVariant="enterprise" footerVariant="landing">
      {/* Landing page. Content order follows the enterprise positioning brief. */}
      <main className="relative isolate overflow-x-hidden">
        <LandingBackdrop />
        {/* page frame: hairlines along the content edges */}
        <div aria-hidden className="pointer-events-none absolute inset-y-0 left-1/2 w-full max-w-[1140px] -translate-x-1/2 border-x border-border" />
        {/* 1. Positioning */}
        <LandingHero />
        <LogoRow logos={logos} />
        {/* Highlights — keep for later
        <LandingHighlights items={highlights ?? []} />
        */}
        {/* 2. Why NitroStack */}
        <WhyNitroStack />
        {/* 3. Who it's for */}
        <BuiltForTeams />
        {/* 4. The platform: Build → Test → Deploy → Ship */}
        <Platform />
        {/* 5. Proof */}
        <ScaleStats npm={npmDownloads} platformStats={platformStats} />
        <FeaturedCaseStudies items={caseStudies ?? []} />
        <FeaturedUseCases items={useCases ?? []} />
        <TestimonialCarousel testimonials={testimonials} />
        {/* 6. Enterprise */}
        <EnterpriseReady />
        <StartupPartners />
        {/* 7. Community + next steps */}
        <MoonPack />
        <NextSteps />
        <JoinCommunity />
        <LandingFaq platformStats={platformStats} />
        <FinalCta />
      </main>
    </PageShell>
  );
}
