import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import CreatorPageShell from '@/components/creator/CreatorPageShell';
import CreatorCard from '@/components/creator/CreatorCard';
import CreatorPagination from '@/components/creator/CreatorPagination';
import { listCreatorsPaginated } from '@/sanity/lib/creator-queries';

export const revalidate = 60;

type Props = {
  searchParams: Promise<{ page?: string }>;
};

export const metadata: Metadata = {
  title: 'Creators | NitroStack',
  description:
    'Meet NitroStack creators building MCP apps and servers. Browse the Creator Program community.',
  alternates: {
    canonical: 'https://nitrostack.ai/creators',
  },
  openGraph: {
    title: 'Creators | NitroStack',
    description: 'Meet NitroStack creators building MCP apps and servers.',
    url: 'https://nitrostack.ai/creators',
  },
};

function parsePage(value: string | undefined): number {
  const parsed = Number.parseInt(value ?? '1', 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 1;
}

export default async function CreatorsPage({ searchParams }: Props) {
  const { page: pageParam } = await searchParams;
  const requestedPage = parsePage(pageParam);
  const result = await listCreatorsPaginated(requestedPage);

  const page =
    result.totalPages > 0 ? Math.min(requestedPage, result.totalPages) : 1;

  const data = page === requestedPage ? result : await listCreatorsPaginated(page);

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
            <span className="text-foreground/60">Creators</span>
          </nav>

          <div className="max-w-2xl">
            <p className="mb-2 text-sm font-medium uppercase tracking-[0.16em] text-signal-blue">
              Creator Program
            </p>
            <h1 className="font-poppins text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              All creators
            </h1>
            <p className="mt-3 text-base leading-relaxed text-foreground/50">
              Builders in the NitroStack Creator Program — sorted by newest members first.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6">
        <div className="mb-8 flex items-end justify-between gap-4">
          <p className="text-sm text-foreground/45">
            {data.total} creator{data.total === 1 ? '' : 's'} in the program
          </p>
          <div className="flex shrink-0 items-center gap-4 text-sm">
            <Link href="/creator-builds" className="font-medium text-foreground/55 hover:text-signal-blue">
              View builds
            </Link>
            <Link href="/pass" className="font-medium text-signal-blue hover:underline">
              Claim your pass
            </Link>
          </div>
        </div>

        {data.creators.length > 0 ? (
          <>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {data.creators.map((creator) => (
                <CreatorCard key={creator.mongoId} creator={creator} />
              ))}
            </div>

            <CreatorPagination
              basePath="/creators"
              page={data.page}
              totalPages={data.totalPages}
              hasNextPage={data.hasNextPage}
              hasPreviousPage={data.hasPreviousPage}
              total={data.total}
              itemLabel="creator"
            />
          </>
        ) : (
          <div className="rounded-2xl border border-dashed border-border bg-muted/20 px-6 py-16 text-center">
            <p className="font-poppins text-lg font-medium text-foreground/70">No creators yet</p>
            <p className="mx-auto mt-2 max-w-md text-sm text-foreground/45">
              Creators will appear here once they register and sync to Sanity.
            </p>
            <Link
              href="/pass"
              className="mt-6 inline-flex text-sm font-medium text-signal-blue hover:underline"
            >
              Join the Creator Program
            </Link>
          </div>
        )}
      </section>
    </CreatorPageShell>
  );
}
