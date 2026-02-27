'use client';

import React from 'react';
import { MessageCircle, Github, Twitter, Share2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { LinesPatternCard, LinesPatternCardBody } from '@/components/ui/card-with-lines-patter';
import { Button } from '@/components/ui/button';

const socialLinks = [
    { name: 'Discord', icon: MessageCircle, href: '#' },
    { name: 'X', icon: Twitter, href: '#' },
    { name: 'Reddit', icon: Share2, href: '#' },
    { name: 'GitHub', icon: Github, href: '#' },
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
        <section className="py-24 bg-black overflow-hidden" id="community">
            <div className="mx-auto px-4 w-full max-w-[1400px]">
                <LinesPatternCard className="rounded-[2.5rem] border-white/10 bg-[#0E0F14]">
                    <LinesPatternCardBody className="py-16 md:py-24">
                        <div className="relative flex flex-col items-center text-center space-y-12">
                            <div className="space-y-6">
                                <h2 className="text-5xl md:text-8xl font-black tracking-tighter text-white leading-[0.9] font-poppins uppercase whitespace-pre-line">
                                    {displayTitle}
                                </h2>
                                <p className="text-xl text-white/50 max-w-2xl mx-auto font-body">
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
                                            className="flex items-center gap-3 px-8 py-6 rounded-full border border-white/10 hover:bg-white hover:text-black transition-all font-bold tracking-tight uppercase"
                                        >
                                            <social.icon size={20} className="text-white group-hover/btn:text-black transition-colors" />
                                            <span className="group-hover/btn:text-black transition-colors">{social.name}</span>
                                        </Button>
                                    </a>
                                ))}
                            </div>

                            {/* Stats / Metadata snippet */}
                            <div className="flex flex-wrap items-center justify-center gap-8 pt-12 border-t border-white/5 text-[10px] text-white/30 tracking-[0.2em] uppercase font-bold">
                                <div className="flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-signal-blue animate-pulse shadow-[0_0_10px_#187CF4]" />
                                    12,482 DEVELOPERS ONLINE
                                </div>
                                <div className="hidden md:block w-px h-4 bg-white/10" />
                                <div>NITROSTACK OPEN SOURCE</div>
                                <div className="hidden md:block w-px h-4 bg-white/10" />
                                <div>EST. 2024</div>
                            </div>
                        </div>
                    </LinesPatternCardBody>
                </LinesPatternCard>
            </div>
        </section>
    );
};

export default Community;
