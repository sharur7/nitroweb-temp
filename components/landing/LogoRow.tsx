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

/** "Trusted by" logos in a grid of hairline cells. */
export default function LogoRow({ logos }: { logos?: Array<{ src: string; alt: string }> }) {
  const list = (logos && logos.length > 0 ? logos : FALLBACK).slice(0, 10);
  const cols = list.length % 5 === 0 ? 'lg:grid-cols-5' : 'lg:grid-cols-4';
  return (
    <section className="relative w-full pb-8 pt-10 sm:pt-14">
      <Container>
        <div className="text-center">
          <p className="text-base text-foreground">Join the teams putting MCP into production</p>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">Trusted by developers and enterprise teams</p>
        </div>
      </Container>
      <div className="mx-auto mt-8 w-full max-w-[1140px]">
        <ul className={`grid grid-cols-2 gap-px border-y border-border bg-border sm:grid-cols-4 ${cols}`}>
          {list.map((logo) => (
            <li key={logo.alt} className="flex h-24 items-center justify-center bg-background px-6 sm:h-28">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={logo.src} alt={logo.alt} loading="lazy" className="h-6 w-auto max-w-[120px] select-none object-contain opacity-60 brightness-0 dark:invert" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
