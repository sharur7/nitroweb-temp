import type { Metadata } from 'next';
import { client } from '@/sanity/lib/client';
import { caseStudiesQuery } from '@/sanity/queries';
import PageShell from '@/components/PageShell';
import { StoryListing, StoryPageHeader } from '@/components/StoryListing';
import { LANDING_KEYFRAMES } from '@/components/landing/keyframes';
import { Container } from '@/components/landing/primitives';
import { CASE_STUDIES_COLLECTION, type StoryPreview } from '@/lib/sanity-stories';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'NitroStack Case Studies — Named Teams Using NitroStack in Production',
  description: CASE_STUDIES_COLLECTION.listDescription,
  keywords: [
    'NitroStack case studies',
    'MCP customer stories',
    'NitroCloud customers',
    'teams using NitroStack',
    'MCP in production',
    'enterprise MCP platform',
  ],
  alternates: {
    canonical: 'https://nitrostack.ai/case-studies',
  },
  openGraph: {
    title: 'NitroStack Case Studies — Named Teams in Production',
    description: CASE_STUDIES_COLLECTION.listDescription,
    type: 'website',
    url: 'https://nitrostack.ai/case-studies',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'NitroStack case studies' }],
  },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: CASE_STUDIES_COLLECTION.listTitle,
  description: CASE_STUDIES_COLLECTION.listDescription,
  url: 'https://nitrostack.ai/case-studies',
  publisher: {
    '@type': 'Organization',
    name: 'NitroStack',
    url: 'https://nitrostack.ai',
  },
};

export default async function CaseStudiesPage() {
  const items = ((await client.fetch(caseStudiesQuery).catch(() => [])) ?? []) as StoryPreview[];

  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <style>{LANDING_KEYFRAMES}</style>
      <main className="relative isolate overflow-x-clip pb-20 pt-28 font-poppins sm:pb-28 sm:pt-36">
        <Container>
          <StoryPageHeader collection={CASE_STUDIES_COLLECTION} items={items} />
          <div className="mt-14 sm:mt-16">
            <StoryListing collection={CASE_STUDIES_COLLECTION} items={items} />
          </div>
        </Container>
      </main>
    </PageShell>
  );
}
