#!/usr/bin/env node
/**
 * Minimal local stub that records POST bodies to /capture, /batch, or /i/v0/e.
 * Use with NEXT_PUBLIC_POSTHOG_HOST=http://127.0.0.1:<port> (no secrets).
 *
 * Usage: node scripts/stub-posthog-capture.mjs [port]
 */

import http from 'node:http';

const port = Number(process.argv[2] || 9876);

const server = http.createServer((req, res) => {
  const chunks = [];
  req.on('data', (c) => chunks.push(c));
  req.on('end', () => {
    const body = Buffer.concat(chunks).toString('utf8');
    console.log(`[stub-posthog] ${req.method} ${req.url}`);
    if (body) {
      try {
        const j = JSON.parse(body);
        console.log(JSON.stringify(j, null, 2));
      } catch {
        console.log(body);
      }
    }
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok' }));
  });
});

server.listen(port, '127.0.0.1', () => {
  console.log(`Stub PostHog ingest listening on http://127.0.0.1:${port}`);
});
