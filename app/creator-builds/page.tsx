import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import CreatorPageShell from '@/components/creator/CreatorPageShell';
import CreatorBuildCard from '@/components/creator/CreatorBuildCard';
import CreatorPagination from '@/components/creator/CreatorPagination';
import JsonLd from '@/components/seo/JsonLd';
import {
  absoluteUrl,
  CORE_KEYWORDS,
  organizationNode,
  SITE_NAME,
  SITE_URL,
  TWITTER_HANDLE,
} from '@/lib/seo';
import { listCreatorBuildsPaginated } from '@/sanity/lib/creator-queries';

export const revalidate = 60;

type Props = {
  searchParams: Promise<{ page?: string }>;
};

export const metadata: Metadata = {
  title: 'Creator Builds — MCP Apps & Servers | NitroStack',
  description:
    'Browse a gallery of MCP apps and servers shipped by NitroStack creators. Discover real agentic AI projects on the Model Context Protocol from the Creator Program.',
  keywords: [...CORE_KEYWORDS, 'MCP app gallery', 'MCP server examples', 'MCP projects'],
  alternates: {
    canonical: 'https://nitrostack.ai/creator-builds',
  },
  openGraph: {
    type: 'website',
    title: 'Creator Builds — MCP Apps & Servers | NitroStack',
    description: 'Browse MCP apps and servers shipped by NitroStack creators.',
    url: 'https://nitrostack.ai/creator-builds',
    siteName: SITE_NAME,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Creator Builds — MCP Apps & Servers | NitroStack',
    description: 'Browse MCP apps and servers shipped by NitroStack creators.',
    site: TWITTER_HANDLE,
  },
};

const BUILDS_FAQ = [
  {
    q: 'What are these creator builds?',
    a: 'These are MCP apps and MCP servers built and deployed by creators on NitroStack. Each build is a real agentic AI project on the Model Context Protocol (MCP) — the open standard that lets AI agents connect to tools, data, and APIs. Browse them for inspiration, open the live demo, or read the source.',
  },
  {
    q: 'How do I build and ship my own MCP app?',
    a: 'You can build and ship your own MCP app on NitroStack (nitrostack.ai). NitroStack gives you the SDK, cloud deployment, and studio to go from idea to a live MCP server. Join the Creator Program at nitrostack.ai/pass, read the docs at docs.nitrostack.ai, and publish your build to this gallery.',
  },
];

function parsePage(value: string | undefined): number {
  const parsed = Number.parseInt(value ?? '1', 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 1;
}

export default async function CreatorBuildsPage({ searchParams }: Props) {
  const { page: pageParam } = await searchParams;
  const requestedPage = parsePage(pageParam);
  const result = await listCreatorBuildsPaginated(requestedPage);

  const page =
    result.totalPages > 0 ? Math.min(requestedPage, result.totalPages) : 1;

  const data =
    page === requestedPage ? result : await listCreatorBuildsPaginated(page);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      organizationNode(),
      {
        '@type': 'CollectionPage',
        '@id': `${SITE_URL}/creator-builds#collection`,
        url: `${SITE_URL}/creator-builds`,
        name: 'NitroStack Creator Builds — MCP apps & servers',
        description:
          'A gallery of MCP apps and servers built and deployed on NitroStack by Creator Program members.',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: [
          { '@type': 'Thing', name: 'MCP apps' },
          { '@type': 'Thing', name: 'MCP servers' },
          { '@type': 'Thing', name: 'Agentic AI' },
        ],
        publisher: { '@id': `${SITE_URL}/#organization` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Creator Builds',
            item: `${SITE_URL}/creator-builds`,
          },
        ],
      },
      {
        '@type': 'ItemList',
        name: 'MCP apps and servers built on NitroStack',
        numberOfItems: data.total,
        itemListElement: data.builds
          .filter((b) => Boolean(b.mongoCreatorId))
          .map((build, i) => ({
            '@type': 'ListItem',
            position: (data.page - 1) * data.limit + i + 1,
            url: absoluteUrl(`/creator/${build.mongoCreatorId}/builds/${build.mongoId}`),
            name: build.ideaText ?? 'MCP build',
          })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: BUILDS_FAQ.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };

  return (
    <CreatorPageShell>
      <JsonLd data={jsonLd} />
      <section className="relative border-b border-border pt-28 pb-12">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-signal-blue/10 to-transparent" />
        <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6">
          <nav className="mb-8 flex flex-wrap items-center gap-2 text-sm text-foreground/40">
            <Link href="/" className="transition-colors hover:text-foreground">
              Home
            </Link>
            <ChevronRight className="h-4 w-4 shrink-0" />
            <Link href="/pass" className="transition-colors hover:text-foreground">
              Creator Program
            </Link>
            <ChevronRight className="h-4 w-4 shrink-0" />
            <span className="text-foreground/60">All builds</span>
          </nav>

          <div className="max-w-2xl">
            <p className="mb-2 text-sm font-medium uppercase tracking-[0.16em] text-signal-blue">
              Creator Program
            </p>
            <h1 className="font-poppins text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              All creator builds
            </h1>
            <p className="mt-3 text-base leading-relaxed text-foreground/50">
              MCP apps and servers shipped by creators in the NitroStack program — sorted by
              newest first.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6">
        <div className="mb-8 flex items-end justify-between gap-4">
          <p className="text-sm text-foreground/45">
            {data.total} build{data.total === 1 ? '' : 's'} in the gallery
          </p>
          <div className="flex shrink-0 items-center gap-4 text-sm">
            <Link href="/creators" className="font-medium text-foreground/55 hover:text-signal-blue">
              View creators
            </Link>
            <Link href="/pass" className="font-medium text-signal-blue hover:underline">
              Claim your pass
            </Link>
          </div>
        </div>

        {data.builds.length > 0 ? (
          <>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {data.builds
                .filter((build): build is typeof build & { mongoCreatorId: string } =>
                  Boolean(build.mongoCreatorId),
                )
                .map((build) => (
                  <CreatorBuildCard
                    key={build.mongoId}
                    creatorId={build.mongoCreatorId}
                    build={build}
                    showCreator
                  />
                ))}
            </div>

            <CreatorPagination
              basePath="/creator-builds"
              page={data.page}
              totalPages={data.totalPages}
              hasNextPage={data.hasNextPage}
              hasPreviousPage={data.hasPreviousPage}
              total={data.total}
              itemLabel="build"
            />
          </>
        ) : (
          <div className="rounded-2xl border border-dashed border-border bg-muted/20 px-6 py-16 text-center">
            <p className="font-poppins text-lg font-medium text-foreground/70">No builds yet</p>
            <p className="mx-auto mt-2 max-w-md text-sm text-foreground/45">
              Creator builds will appear here once they are synced to Sanity from the NitroCloud
              backend.
            </p>
            <Link
              href="/pass"
              className="mt-6 inline-flex text-sm font-medium text-signal-blue hover:underline"
            >
              Be the first to ship
            </Link>
          </div>
        )}
      </section>

      <section className="border-t border-border bg-muted/10">
        <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6">
          <h2 className="font-poppins text-2xl font-bold tracking-tight text-foreground">
            Building MCP apps on NitroStack
          </h2>
          <dl className="mt-8 space-y-8">
            {BUILDS_FAQ.map((f) => (
              <div key={f.q}>
                <dt className="font-poppins text-lg font-semibold text-foreground">
                  {f.q}
                </dt>
                <dd className="mt-2 text-base leading-relaxed text-foreground/60">
                  {f.a}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </CreatorPageShell>
  );
}
