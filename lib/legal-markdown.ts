import type { LegalDocKey } from '@/lib/legal';
import dpa from '@/content/legal/dpa.md';
import privacy from '@/content/legal/privacy-policy.md';
import terms from '@/content/legal/terms-of-service.md';

// Bundled at build time (see next.config.ts) so no runtime filesystem access is needed (Workers).
const MARKDOWN: Record<LegalDocKey, string> = { dpa, privacy, terms };

export function readLegalMarkdown(key: LegalDocKey): string {
  return MARKDOWN[key];
}
