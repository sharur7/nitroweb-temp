import type { Metadata } from 'next';
import PageShell from '@/components/PageShell';
import FreePocThanksContent from './FreePocThanksContent';

export const metadata: Metadata = {
  title: 'You are in — Check your email',
  description: 'Your free MCP POC request is in. Check your email for the Slack invite.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function FreePocThanksPage() {
  return (
    <PageShell>
      <FreePocThanksContent />
    </PageShell>
  );
}
