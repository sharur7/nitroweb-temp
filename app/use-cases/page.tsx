import type { Metadata } from 'next';
import { client } from '@/sanity/lib/client';
import { useCasesQuery } from '@/sanity/queries';
import PageShell from '@/components/PageShell';
import { StoryListing } from '@/components/StoryListing';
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
      <main className="pb-20 pt-32">
        <div className="container mx-auto mb-16 px-4 text-center">
          <span className="mb-6 inline-block rounded-full border border-border bg-muted/70 px-4 py-1.5 font-poppins text-sm font-medium text-foreground/70">
            {USE_CASES_COLLECTION.eyebrow}
          </span>
          <h1 className="text-hero-gradient mx-auto mb-6 max-w-4xl font-poppins text-4xl font-bold leading-[1.1] tracking-[-0.04em] md:text-6xl">
            {USE_CASES_COLLECTION.listTitle}
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-foreground/50">
            {USE_CASES_COLLECTION.listDescription}
          </p>
        </div>
        <div className="container mx-auto max-w-7xl px-4">
          <StoryListing collection={USE_CASES_COLLECTION} items={items} />
        </div>
      </main>
    </PageShell>
  );
}
