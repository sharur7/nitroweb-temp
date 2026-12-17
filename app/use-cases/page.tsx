import type { Metadata } from 'next';
import { client } from '@/sanity/lib/client';
import { useCasesQuery } from '@/sanity/queries';
import PageShell from '@/components/PageShell';
import { StoryListing, StoryPageHeader } from '@/components/StoryListing';
import { LANDING_KEYFRAMES } from '@/components/landing/keyframes';
import { Container } from '@/components/landing/primitives';
import { USE_CASES_COLLECTION, type StoryPreview } from '@/lib/sanity-stories';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'NitroCloud Use Cases — Real MCP Projects Deployed in Production',
  description: USE_CASES_COLLECTION.listDescription,
  keywords: [
    'NitroCloud use cases',
    'MCP use cases',
    'MCP server examples',
    'agentic AI projects',
    'NitroStack production projects',
    'deploy MCP server',
  ],
  alternates: {
    canonical: 'https://nitrostack.ai/use-cases',
  },
  openGraph: {
    title: 'NitroCloud Use Cases — Real MCP Projects in Production',
    description: USE_CASES_COLLECTION.listDescription,
    type: 'website',
    url: 'https://nitrostack.ai/use-cases',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'NitroStack use cases' }],
  },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: USE_CASES_COLLECTION.listTitle,
  description: USE_CASES_COLLECTION.listDescription,
  url: 'https://nitrostack.ai/use-cases',
  publisher: {
    '@type': 'Organization',
    name: 'NitroStack',
    url: 'https://nitrostack.ai',
  },
};

export default async function UseCasesPage() {
  const items = ((await client.fetch(useCasesQuery).catch(() => [])) ?? []) as StoryPreview[];

  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <style>{LANDING_KEYFRAMES}</style>
      <main className="relative isolate overflow-x-clip pb-20 pt-28 font-poppins sm:pb-28 sm:pt-36">
        <Container>
          <StoryPageHeader collection={USE_CASES_COLLECTION} items={items} />
          <div className="mt-14 sm:mt-16">
            <StoryListing collection={USE_CASES_COLLECTION} items={items} />
          </div>
        </Container>
      </main>
    </PageShell>
  );
}
