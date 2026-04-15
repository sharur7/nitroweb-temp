import React from 'react';
import { InfiniteSlider } from '@/components/ui/infinite-slider';

const fallbackLogos = [
    { src: 'https://storage.efferd.com/logo/nvidia-wordmark.svg', alt: 'Nvidia' },
    { src: 'https://storage.efferd.com/logo/supabase-wordmark.svg', alt: 'Supabase' },
    { src: 'https://storage.efferd.com/logo/openai-wordmark.svg', alt: 'OpenAI' },
    { src: 'https://storage.efferd.com/logo/vercel-wordmark.svg', alt: 'Vercel' },
    { src: 'https://storage.efferd.com/logo/github-wordmark.svg', alt: 'GitHub' },
    { src: 'https://storage.efferd.com/logo/claude-wordmark.svg', alt: 'Claude AI' },
    { src: 'https://storage.efferd.com/logo/clerk-wordmark.svg', alt: 'Clerk' },
    { src: 'https://storage.efferd.com/logo/turso-wordmark.svg', alt: 'Turso' },
];

interface LogoChainProps {
    logos?: Array<{ src: string; alt: string }>;
}

const LogoChain = ({ logos }: LogoChainProps) => {
    const displayLogos = logos && logos.length > 0 ? logos : fallbackLogos;

    return (
        <section className="relative py-8 bg-background border-y border-border/50">
            <div className="max-w-7xl mx-auto px-4 mb-8 text-center">
                <h2 className="text-base md:text-lg font-medium text-foreground/30 tracking-tight">
                    Trusted by <span className="text-foreground/60">engineers at top companies</span>
                </h2>
            </div>

            <div className="relative z-10 mx-auto max-w-5xl overflow-hidden py-4 [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
                <InfiniteSlider gap={56} reverse speed={60} speedOnHover={20}>
                    {displayLogos.map((logo) => (
                        <img
                            key={logo.alt}
                            src={logo.src}
                            alt={logo.alt}
                            className="pointer-events-none h-5 md:h-6 select-none brightness-0 opacity-40 transition-opacity hover:opacity-70 dark:invert"
                            loading="lazy"
                        />
                    ))}
                </InfiniteSlider>
            </div>
        </section>
    );
};

export default LogoChain;
