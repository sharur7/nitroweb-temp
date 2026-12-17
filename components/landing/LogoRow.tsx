import React from 'react';
import { Container } from './primitives';

const FALLBACK = [
  { src: 'https://storage.efferd.com/logo/nvidia-wordmark.svg', alt: 'Nvidia' },
  { src: 'https://storage.efferd.com/logo/supabase-wordmark.svg', alt: 'Supabase' },
  { src: 'https://storage.efferd.com/logo/openai-wordmark.svg', alt: 'OpenAI' },
  { src: 'https://storage.efferd.com/logo/vercel-wordmark.svg', alt: 'Vercel' },
  { src: 'https://storage.efferd.com/logo/github-wordmark.svg', alt: 'GitHub' },
  { src: 'https://storage.efferd.com/logo/claude-wordmark.svg', alt: 'Claude AI' },
  { src: 'https://storage.efferd.com/logo/clerk-wordmark.svg', alt: 'Clerk' },
  { src: 'https://storage.efferd.com/logo/turso-wordmark.svg', alt: 'Turso' },
];

/**
 * Customer logos in an endless marquee. The list is rendered twice and slides
 * left by half its width, so the loop is seamless. Pauses on hover; stays
 * still for people who prefer reduced motion.
 */
export default function LogoRow({ logos }: { logos?: Array<{ src: string; alt: string }> }) {
  const list = logos && logos.length > 0 ? logos : FALLBACK;
  return (
    <section className="relative w-full pb-10 pt-10 sm:pb-14 sm:pt-14">
      <Container>
        <p className="text-center text-base text-foreground">Join the teams putting MCP into production</p>
      </Container>
      <div className="landing-marquee-wrap relative mx-auto mt-8 w-full max-w-[1320px] overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <ul className="landing-marquee flex w-max items-center" style={{ ['--marquee-dur' as string]: `${Math.max(24, list.length * 4)}s` }}>
          {[...list, ...list].map((logo, i) => (
            <li key={`${logo.alt}-${i}`} aria-hidden={i >= list.length} className="flex h-10 shrink-0 items-center px-8 sm:px-12">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={logo.src}
                alt={i < list.length ? logo.alt : ''}
                loading="lazy"
                className="h-6 w-auto max-w-[130px] select-none object-contain opacity-55 brightness-0 transition-opacity hover:opacity-90 dark:invert"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
