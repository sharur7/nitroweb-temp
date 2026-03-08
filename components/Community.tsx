'use client';

import React from 'react';
import { Github } from 'lucide-react';
import { DiscordIcon, XIcon, YoutubeIcon, LinkedinIcon } from '@/components/ui/icons';
import { cn } from '@/lib/utils';
import { LinesPatternCard, LinesPatternCardBody } from '@/components/ui/card-with-lines-patter';
import { Button } from '@/components/ui/button';

const socialLinks = [
    { name: 'Discord', href: 'https://discord.com/invite/5fMj9FUA' },
    { name: 'X', href: 'https://x.com/nitrostackai' },
    { name: 'YouTube', href: 'https://www.youtube.com/@nitrostackai' },
    { name: 'LinkedIn', href: 'https://linkedin.com/company/nitrostack-ai/' },
    { name: 'GitHub', href: 'https://github.com/nitrocloudofficial/nitrostack' },
];

interface CommunityProps {
    title?: string;
    description?: string;
}

const Community = ({ title, description }: CommunityProps) => {
    const displayTitle = title ?? "Join Us\nCommunity";
    const displayDescription = description ?? (
        <>
            Connect with thousands of developers building the next generation of
            <span className="text-white ml-2 font-semibold italic">Model Context Protocol</span> solutions.
            Get early access, share your projects, and shape the future of AI.
        </>
    );

    return (
        <section className="py-12 bg-black overflow-hidden" id="community">
            <div className="mx-auto px-4 w-full max-w-[1400px]">
                <LinesPatternCard className="rounded-[2.5rem] border-white/10 bg-[#0E0F14]">
                    <LinesPatternCardBody className="py-12 md:py-16">
                        <div className="relative flex flex-col items-center text-center space-y-12">
                            <div className="space-y-6">
                                <h2 className="text-balance text-3xl font-bold leading-[0.95] sm:text-4xl md:text-6xl font-poppins text-white whitespace-pre-line">
                                    {displayTitle}
                                </h2>
                                <p className="max-w-xl text-sm text-muted-foreground font-poppins">
                                    {displayDescription}
                                </p>
                            </div>

                            {/* Social Buttons Container */}
                            <div className="flex flex-wrap items-center justify-center gap-6 pt-4">
                                {socialLinks.map((social) => (
                                    <a
                                        key={social.name}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group/btn"
                                    >
                                        <Button
                                            variant="secondary"
                                            size="lg"
                                            className="px-8 py-6 rounded-full border border-white/10 hover:bg-[#187CF4] hover:border-[#187CF4] hover:text-white transition-all font-bold font-poppins cursor-pointer"
                                        >
                                            <span className="group-hover/btn:text-white transition-colors">{social.name}</span>
                                        </Button>
                                    </a>
                                ))}
                            </div>

                        </div>
                    </LinesPatternCardBody>
                </LinesPatternCard>
            </div>
        </section>
    );
};

export default Community;
