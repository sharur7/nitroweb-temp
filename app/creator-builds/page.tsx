import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import CreatorPageShell from '@/components/creator/CreatorPageShell';
import CreatorBuildCard from '@/components/creator/CreatorBuildCard';
import CreatorPagination from '@/components/creator/CreatorPagination';
import { listCreatorBuildsPaginated } from '@/sanity/lib/creator-queries';

export const revalidate = 60;

type Props = {
  searchParams: Promise<{ page?: string }>;
};

export const metadata: Metadata = {
  title: 'Creator Builds | NitroStack',
  description:
    'Browse MCP apps and servers shipped by NitroStack creators. Discover projects from the Creator Program.',
  alternates: {
    canonical: 'https://nitrostack.ai/creator-builds',
  },
  openGraph: {
    title: 'Creator Builds | NitroStack',
    description: 'Browse MCP apps and servers shipped by NitroStack creators.',
    url: 'https://nitrostack.ai/creator-builds',
  },
};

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

  return (
    <CreatorPageShell>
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
    </CreatorPageShell>
  );
}
