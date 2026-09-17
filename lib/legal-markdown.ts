import { readFileSync } from 'fs';
import { join } from 'path';
import { LEGAL_DOCS, type LegalDocKey } from '@/lib/legal';

export function readLegalMarkdown(key: LegalDocKey): string {
  const file = join(process.cwd(), 'content/legal', `${LEGAL_DOCS[key].slug}.md`);
  return readFileSync(file, 'utf8');
}
