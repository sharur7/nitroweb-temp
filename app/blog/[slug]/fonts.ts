import { IBM_Plex_Mono, Poppins } from 'next/font/google';

/** Monospace kept only as a fallback for code-ish labels. */
export const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
  variable: '--font-blog-mono',
});

/** Poppins — same typeface as nitrostack.ai, used across the blog post and author pages. */
export const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-poppins',
});
