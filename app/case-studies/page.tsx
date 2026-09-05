import type { Metadata } from 'next';
import { client } from '@/sanity/lib/client';
import { caseStudiesQuery } from '@/sanity/queries';
import PageShell from '@/components/PageShell';
import { StoryListing } from '@/components/StoryListing';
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
      <main className="pb-20 pt-32">
        <div className="container mx-auto mb-16 px-4 text-center">
          <span className="mb-6 inline-block rounded-full border border-border bg-muted/70 px-4 py-1.5 font-poppins text-sm font-medium text-foreground/70">
            {CASE_STUDIES_COLLECTION.eyebrow}
          </span>
          <h1 className="text-hero-gradient mx-auto mb-6 max-w-4xl font-poppins text-4xl font-bold leading-[1.1] tracking-[-0.04em] md:text-6xl">
            {CASE_STUDIES_COLLECTION.listTitle}
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-foreground/50">
            {CASE_STUDIES_COLLECTION.listDescription}
          </p>
        </div>
        <div className="container mx-auto max-w-7xl px-4">
          <StoryListing collection={CASE_STUDIES_COLLECTION} items={items} />
        </div>
      </main>
    </PageShell>
  );
}
