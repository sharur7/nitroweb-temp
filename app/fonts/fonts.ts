import localFont from 'next/font/local';

/**
 * Self-hosted fonts (latin subset, woff2, from Google Fonts; all SIL OFL).
 * Bundled in the repo so builds never depend on fetching from Google Fonts:
 * next/font/google broke Vercel builds when Google returned an unexpected URL.
 */

/** Space Grotesk, variable font covering weights 300–700. */
export const spaceGrotesk = localFont({
  src: [{ path: './space-grotesk-variable.woff2', weight: '300 700', style: 'normal' }],
  variable: '--font-space-grotesk',
  display: 'swap',
});

/** Poppins 400–900 for the site shell. */
export const poppins = localFont({
  src: [
    { path: './poppins-400.woff2', weight: '400', style: 'normal' },
    { path: './poppins-500.woff2', weight: '500', style: 'normal' },
    { path: './poppins-600.woff2', weight: '600', style: 'normal' },
    { path: './poppins-700.woff2', weight: '700', style: 'normal' },
    { path: './poppins-800.woff2', weight: '800', style: 'normal' },
    { path: './poppins-900.woff2', weight: '900', style: 'normal' },
  ],
  variable: '--font-poppins',
  display: 'swap',
});

/** Poppins 300–700 for blog posts and author pages. */
export const blogPoppins = localFont({
  src: [
    { path: './poppins-300.woff2', weight: '300', style: 'normal' },
    { path: './poppins-400.woff2', weight: '400', style: 'normal' },
    { path: './poppins-500.woff2', weight: '500', style: 'normal' },
    { path: './poppins-600.woff2', weight: '600', style: 'normal' },
    { path: './poppins-700.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-poppins',
  display: 'swap',
});

/** Poppins 400–800 for the Creator Pass and MoonPack pages. */
export const passPoppins = localFont({
  src: [
    { path: './poppins-400.woff2', weight: '400', style: 'normal' },
    { path: './poppins-500.woff2', weight: '500', style: 'normal' },
    { path: './poppins-600.woff2', weight: '600', style: 'normal' },
    { path: './poppins-700.woff2', weight: '700', style: 'normal' },
    { path: './poppins-800.woff2', weight: '800', style: 'normal' },
  ],
  variable: '--pass-font-poppins',
  display: 'swap',
});

/** IBM Plex Mono 400–500, a fallback for code-ish labels on the blog. */
export const plexMono = localFont({
  src: [
    { path: './ibm-plex-mono-400.woff2', weight: '400', style: 'normal' },
    { path: './ibm-plex-mono-500.woff2', weight: '500', style: 'normal' },
  ],
  variable: '--font-blog-mono',
  display: 'swap',
  fallback: ['ui-monospace', 'monospace'],
  adjustFontFallback: false,
});
