import type { Metadata } from 'next';
import PageShell from '@/components/PageShell';
import ErrorView, { DestinationGrid } from '@/components/errors/ErrorView';
import NotFoundHelp from '@/components/errors/NotFoundHelp';
import { ERROR_CATALOG } from '@/lib/error-catalog';

export const metadata: Metadata = {
  title: 'Page Not Found',
  description: 'The requested page could not be found. Explore NitroStack documentation, use cases, or templates.',
  robots: { index: false, follow: true },
};

const POPULAR = [
  { title: 'Documentation', description: 'Quickstarts, SDK reference, and guides.', href: 'https://docs.nitrostack.ai', external: true },
  { title: 'Templates', description: 'Ready-to-use MCP servers you can connect in minutes.', href: '/templates' },
  { title: 'Use cases', description: 'MCP servers teams run in production.', href: '/use-cases' },
  { title: 'Pricing', description: 'Plans for individuals, teams, and enterprises.', href: '/cloud/pricing' },
];

export default function NotFound() {
  return (
    <PageShell>
      <ErrorView entry={ERROR_CATALOG[404]} suggestion={<NotFoundHelp />}>
        <DestinationGrid title="Popular destinations" items={POPULAR} />
      </ErrorView>
    </PageShell>
  );
}
