import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface CreatorPaginationProps {
  basePath: string;
  page: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  total: number;
  itemLabel?: string;
}

export default function CreatorPagination({
  basePath,
  page,
  totalPages,
  hasNextPage,
  hasPreviousPage,
  total,
  itemLabel = 'item',
}: CreatorPaginationProps) {
  if (totalPages <= 1) return null;

  const pageHref = (nextPage: number) =>
    nextPage <= 1 ? basePath : `${basePath}?page=${nextPage}`;

  const windowStart = Math.max(1, page - 2);
  const windowEnd = Math.min(totalPages, page + 2);
  const pages: number[] = [];
  for (let i = windowStart; i <= windowEnd; i += 1) pages.push(i);

  const plural = total === 1 ? itemLabel : `${itemLabel}s`;

  return (
    <nav
      className="mt-10 flex flex-col items-center gap-4 border-t border-border pt-8"
      aria-label="Pagination"
    >
      <p className="text-sm text-foreground/45">
        Page {page} of {totalPages} · {total} {plural}
      </p>

      <div className="flex flex-wrap items-center justify-center gap-2">
        {hasPreviousPage ? (
          <Link
            href={pageHref(page - 1)}
            className="inline-flex items-center gap-1 rounded-lg border border-border bg-muted/40 px-3 py-2 text-sm font-medium text-foreground/75 transition-colors hover:border-signal-blue hover:text-signal-blue"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden />
            Previous
          </Link>
        ) : (
          <span className="inline-flex items-center gap-1 rounded-lg border border-border/50 px-3 py-2 text-sm text-foreground/30">
            <ChevronLeft className="h-4 w-4" aria-hidden />
            Previous
          </span>
        )}

        {windowStart > 1 && (
          <>
            <Link
              href={pageHref(1)}
              className="inline-flex h-9 min-w-9 items-center justify-center rounded-lg border border-border px-2 text-sm text-foreground/70 hover:border-signal-blue hover:text-signal-blue"
            >
              1
            </Link>
            {windowStart > 2 && <span className="px-1 text-foreground/30">…</span>}
          </>
        )}

        {pages.map((pageNum) => (
          <Link
            key={pageNum}
            href={pageHref(pageNum)}
            aria-current={pageNum === page ? 'page' : undefined}
            className={`inline-flex h-9 min-w-9 items-center justify-center rounded-lg border px-2 text-sm font-medium transition-colors ${
              pageNum === page
                ? 'border-signal-blue bg-signal-blue/10 text-signal-blue'
                : 'border-border text-foreground/70 hover:border-signal-blue hover:text-signal-blue'
            }`}
          >
            {pageNum}
          </Link>
        ))}

        {windowEnd < totalPages && (
          <>
            {windowEnd < totalPages - 1 && <span className="px-1 text-foreground/30">…</span>}
            <Link
              href={pageHref(totalPages)}
              className="inline-flex h-9 min-w-9 items-center justify-center rounded-lg border border-border px-2 text-sm text-foreground/70 hover:border-signal-blue hover:text-signal-blue"
            >
              {totalPages}
            </Link>
          </>
        )}

        {hasNextPage ? (
          <Link
            href={pageHref(page + 1)}
            className="inline-flex items-center gap-1 rounded-lg border border-border bg-muted/40 px-3 py-2 text-sm font-medium text-foreground/75 transition-colors hover:border-signal-blue hover:text-signal-blue"
          >
            Next
            <ChevronRight className="h-4 w-4" aria-hidden />
          </Link>
        ) : (
          <span className="inline-flex items-center gap-1 rounded-lg border border-border/50 px-3 py-2 text-sm text-foreground/30">
            Next
            <ChevronRight className="h-4 w-4" aria-hidden />
          </span>
        )}
      </div>
    </nav>
  );
}
