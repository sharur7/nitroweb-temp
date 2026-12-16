import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PageShell from '@/components/PageShell';
import ErrorView from '@/components/errors/ErrorView';
import { ERROR_CATALOG, SUPPORTED_ERROR_CODES } from '@/lib/error-catalog';

/**
 * /errors/<code> — readable explanation + fix for an HTTP error code.
 * Linked from gateway error pages (cloudflare/error-pages.mjs) and handy for support replies.
 */

export function generateStaticParams() {
  return SUPPORTED_ERROR_CODES.map((code) => ({ code: String(code) }));
}

export const dynamicParams = false;

type Params = { params: Promise<{ code: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { code } = await params;
  const entry = ERROR_CATALOG[Number(code)];
  if (!entry) return { title: 'Error' };
  return {
    title: `${entry.code} ${entry.name} — how to fix it`,
    description: entry.summary,
    robots: { index: false, follow: true },
  };
}

export default async function ErrorCodePage({ params }: Params) {
  const { code } = await params;
  const entry = ERROR_CATALOG[Number(code)];
  if (!entry) notFound();
  return (
    <PageShell>
      <ErrorView entry={entry} />
    </PageShell>
  );
}
