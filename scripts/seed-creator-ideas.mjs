/**
 * Seed creator_ideas from launcher-mcp-ideas.json via POST /creators/ideas
 *
 * Usage:
 *   node scripts/seed-creator-ideas.mjs
 *   API_URL=https://api.dev.nitrostack.ai/api/v1 node scripts/seed-creator-ideas.mjs
 */

import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const IDEAS_FILE = join(ROOT, 'launcher-mcp-ideas.json');
const API_BASE = (process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001/api/v1').replace(/\/$/, '');
const CREATORS_BASE = `${API_BASE}/creators`;

function toDomain(platform) {
  return (
    platform
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 48) || 'general'
  );
}

function inferType(text, platform) {
  const haystack = `${text} ${platform}`.toLowerCase();
  if (
    haystack.includes('mcp server') ||
    haystack.includes(' server') ||
    haystack.includes('api gateway') ||
    haystack.includes('webhook')
  ) {
    return 'server';
  }
  return 'app';
}

async function postIdea(payload) {
  const res = await fetch(`${CREATORS_BASE}/ideas`, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  const body = await res.json().catch(() => null);
  if (!res.ok) {
    const message = body?.message ?? `HTTP ${res.status}`;
    throw new Error(message);
  }
  return body?.data ?? body;
}

async function main() {
  const raw = JSON.parse(readFileSync(IDEAS_FILE, 'utf8'));
  const ideas = raw.ideas ?? [];

  if (!ideas.length) {
    console.error('No ideas found in launcher-mcp-ideas.json');
    process.exit(1);
  }

  console.log(`Seeding ${ideas.length} ideas → ${CREATORS_BASE}/ideas`);

  let created = 0;
  let skipped = 0;
  let failed = 0;

  for (const entry of ideas) {
    const idea = entry.text?.trim();
    const platform = entry.platform?.trim() ?? 'general';
    if (!idea) {
      skipped += 1;
      continue;
    }

    const payload = {
      idea,
      domain: toDomain(platform),
      type: inferType(idea, platform),
    };

    try {
      const result = await postIdea(payload);
      created += 1;
      console.log(`✓ [${created}] ${result?.id ?? 'ok'} — ${idea.slice(0, 72)}${idea.length > 72 ? '…' : ''}`);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      if (/duplicate|already exists|conflict|409/i.test(message)) {
        skipped += 1;
        console.log(`· skip (exists) — ${idea.slice(0, 72)}${idea.length > 72 ? '…' : ''}`);
      } else {
        failed += 1;
        console.error(`✗ ${idea.slice(0, 72)} — ${message}`);
      }
    }
  }

  console.log(`\nDone. created=${created} skipped=${skipped} failed=${failed}`);

  if (failed > 0) process.exit(1);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
