'use client';

import { ERROR_CATALOG, DISCORD_URL } from '@/lib/error-catalog';

/**
 * Last-resort error boundary for failures in the root layout itself.
 * Keeps to plain HTML + inline styles because the app shell, fonts, and CSS may not be available.
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const entry = ERROR_CATALOG[500];
  const btn: React.CSSProperties = {
    display: 'inline-block',
    padding: '10px 20px',
    borderRadius: 999,
    fontWeight: 600,
    fontSize: 14,
    textDecoration: 'none',
    border: '1px solid #2a2d35',
    color: '#fff',
    background: 'transparent',
    cursor: 'pointer',
  };
  return (
    <html lang="en">
      <body style={{ margin: 0, background: '#0a0b0f', color: '#e8e8ea', fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif' }}>
        <main style={{ maxWidth: 640, margin: '0 auto', padding: '96px 24px' }}>
          <p style={{ color: '#187CF4', fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', fontSize: 13 }}>
            {entry.code} · {entry.name}
          </p>
          <h1 style={{ fontSize: 36, margin: '12px 0' }}>{entry.headline}</h1>
          <p style={{ color: '#a1a1aa', lineHeight: 1.6 }}>{entry.summary}</p>
          <h2 style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: 2, color: '#71717a', marginTop: 32 }}>How to fix it</h2>
          <ol style={{ lineHeight: 1.7, paddingLeft: 20 }}>
            {entry.resolution.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
          {error.digest ? (
            <p style={{ fontFamily: 'monospace', fontSize: 12, color: '#a1a1aa' }}>Error ID: {error.digest}</p>
          ) : null}
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 24 }}>
            <button type="button" onClick={reset} style={{ ...btn, background: '#187CF4', borderColor: '#187CF4' }}>
              Try again
            </button>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- full reload is intended when the root layout failed */}
            <a href="/" style={btn}>Back to Home</a>
            <a href={entry.docsHref} target="_blank" rel="noopener noreferrer" style={btn}>{entry.docsLabel}</a>
            <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" style={btn}>Ask on Discord</a>
          </div>
        </main>
      </body>
    </html>
  );
}
