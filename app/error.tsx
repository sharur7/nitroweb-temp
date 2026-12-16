'use client';

import { useEffect } from 'react';
import PageShell from '@/components/PageShell';
import ErrorView from '@/components/errors/ErrorView';
import { ERROR_CATALOG } from '@/lib/error-catalog';

/**
 * Route-level error boundary. Shown when a page throws while rendering,
 * with resolution steps, a retry, docs, and an error id for support.
 */
export default function RouteError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <PageShell>
      <ErrorView entry={ERROR_CATALOG[500]} errorId={error.digest} onRetry={reset} />
    </PageShell>
  );
}
