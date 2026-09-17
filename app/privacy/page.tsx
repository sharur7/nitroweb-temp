import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';
import { LEGAL_DOCS } from '@/lib/legal';
import { readLegalMarkdown } from '@/lib/legal-markdown';

const doc = LEGAL_DOCS.privacy;

export const metadata: Metadata = {
  title: `${doc.title} — NitroStack`,
  description: doc.description,
  alternates: { canonical: `https://nitrostack.ai${doc.href}` },
  openGraph: {
    title: `${doc.title} — NitroStack`,
    description: doc.description,
    url: `https://nitrostack.ai${doc.href}`,
  },
  robots: { index: true, follow: true },
};

export default function PrivacyPolicyPage() {
  return <LegalPage docKey="privacy" markdown={readLegalMarkdown('privacy')} />;
}
