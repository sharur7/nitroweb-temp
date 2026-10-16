'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ContainerScroll } from './ui/container-scroll-animation';
import GetDemoModal from './GetDemoModal';
import { track } from '@/lib/posthog';

/* Concentrated laser beams */
const BEAMS = [
    { left: '40%', h: 320, dur: 3.5, del: 0.0, op: 0.20, color: '#187CF4' },
    { left: '44%', h: 260, dur: 4.0, del: 1.5, op: 0.18, color: '#7B61FF' },
    { left: '47%', h: 350, dur: 3.2, del: 0.8, op: 0.25, color: '#187CF4' },
    { left: '50%', h: 400, dur: 3.0, del: 0.0, op: 0.30, color: '#05A3FD' },
    { left: '53%', h: 330, dur: 3.4, del: 1.2, op: 0.22, color: '#187CF4' },
    { left: '56%', h: 240, dur: 4.2, del: 2.0, op: 0.16, color: '#7B61FF' },
];

const Hero = () => {
    const [demoModalOpen, setDemoModalOpen] = useState(false);

    return (
        <section className="relative min-h-[85vh] bg-background overflow-hidden flex flex-col items-center">
            {/* LASER BEAMS */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
                {BEAMS.map((beam, i) => (
                    <div
                        key={i}
                        className="absolute bottom-0"
                        style={{
                            left: beam.left,
                            width: '1.5px',
                            height: `${beam.h}px`,
                            background: `linear-gradient(to top, transparent, ${beam.color}${Math.round(beam.op * 255).toString(16).padStart(2, '0')}, transparent)`,
                            animationName: 'laser-up',
                            animationDuration: `${beam.dur}s`,
                            animationTimingFunction: 'linear',
                            animationIterationCount: 'infinite',
                            animationDelay: `${beam.del}s`,
                            filter: 'blur(1.5px)',
                        }}
                    />
                ))}
            </div>

            {/* ─── STATIC GLOW , behind the dashboard, not on top ─── */}
            <div className="absolute top-[52%] left-1/2 -translate-x-1/2 w-[80%] md:w-[60%] h-[300px] pointer-events-none z-[5]">
                <div
                    className="w-full h-full opacity-20 blur-[120px]"
                    style={{
                        background: 'radial-gradient(circle at center, #187CF4 0%, #05A3FD 30%, transparent 70%)',
                    }}
                />
            </div>

            <div className="relative z-10 w-full">
                <ContainerScroll
                    titleComponent={
                        <div className="flex flex-col items-center justify-center text-center px-4 pt-12 sm:pt-16 md:pt-14">
                            {/* Poppins font injected via style for this section as requested */}
                            <style>{`
                                @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');
                                .font-poppins { font-family: 'Poppins', sans-serif; }
                            `}</style>

                            {/* Headline with SaaS template gradient */}
                            <motion.h1
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="text-2xl sm:text-4xl md:text-5xl lg:text-7xl font-semibold text-center max-w-4xl px-2 sm:px-6 leading-[1.15] sm:leading-[1.1] mb-3 sm:mb-6 font-poppins tracking-[-0.03em] sm:tracking-[-0.04em]"
                            >
                                <span className="text-hero-gradient">
                                    The Development Platform
                                </span>
                                <br />
                                <span className="text-sky-blue">for Production MCP</span>
                            </motion.h1>

                            {/* Description */}
                            <motion.p
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="text-xs sm:text-sm md:text-base text-center max-w-2xl px-3 sm:px-6 mb-4 sm:mb-5 text-muted-foreground font-poppins leading-relaxed"
                            >
                                Build MCP servers with enterprise security and deploy to production in seconds.
                            </motion.p>

                            {/* CTA - Gradient Button with scaling effects */}
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                className="relative z-50 mb-3 sm:mb-4 flex flex-col items-center gap-3 sm:gap-4 sm:flex-row w-full sm:w-auto px-4 sm:px-0"
                            >
                                <a
                                    href="https://cloud.nitrostack.ai/auth/signup"
                                    onClick={() => track('core_product_cta_clicked', { source_page: '/', source_section: 'hero', cta_label: 'Start Building Free', destination: 'signup' })}
                                    className="h-11 sm:h-12 w-full sm:w-auto px-7 sm:px-8 text-sm sm:text-base font-semibold rounded-lg bg-foreground text-background hover:bg-[#187CF4] hover:text-primary-foreground active:scale-95 transition-all shadow-xl shadow-foreground/10 dark:bg-white dark:text-black dark:shadow-white/10 font-poppins inline-flex items-center justify-center cursor-pointer"
                                >
                                    Start Building Free
                                </a>
                                <button
                                    type="button"
                                    onClick={() => {
                                        track('get_demo_clicked', { source_page: '/', source_section: 'hero' });
                                        setDemoModalOpen(true);
                                    }}
                                    className="h-11 sm:h-12 w-full sm:w-auto px-7 sm:px-8 text-sm sm:text-base font-medium rounded-lg border border-border text-foreground hover:bg-[#187CF4] hover:border-[#187CF4] hover:text-primary-foreground transition-all font-poppins inline-flex items-center justify-center cursor-pointer"
                                >
                                    Get Demo
                                </button>
                            </motion.div>

                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.4 }}
                                className="text-[11px] sm:text-xs text-muted-foreground/80 font-poppins text-center mb-8 sm:mb-12"
                            >
                                No credit card required &bull; Deploy in seconds
                            </motion.p>

                            {/* Glow at dashboard top edge , moves with scroll for the parallax effect */}
                            <div className="absolute top-[80%] left-1/2 -translate-x-1/2 w-[130%] h-[220px] pointer-events-none z-0">
                                <div
                                    className="w-full h-full opacity-35 blur-[96px]"
                                    style={{
                                        background: 'radial-gradient(circle at center, #187CF4 0%, rgba(24,124,244,0.55) 38%, transparent 72%)',
                                    }}
                                />
                            </div>
                        </div>
                    }
                >
                    <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-xl bg-background">
                        <div
                            className="pointer-events-none absolute inset-x-[12%] bottom-[-6%] z-0 h-[18%] opacity-60 blur-[46px]"
                            style={{
                                background: 'radial-gradient(circle at center, rgba(24,124,244,0.55) 0%, rgba(5,163,253,0.25) 35%, transparent 72%)',
                            }}
                        />
                        <video
                            src="https://res.cloudinary.com/pozsrvi8/video/upload/v1791326691/NitrostackPromo_1080p.mp4"
                            poster="/assets/nitrostack-banner.png"
                            autoPlay
                            loop
                            muted
                            playsInline
                            preload="auto"
                            className="relative z-[1] h-full w-full object-cover"
                        >
                            <source
                                src="https://res.cloudinary.com/pozsrvi8/video/upload/v1791326691/NitrostackPromo_1080p.mp4"
                                type="video/mp4"
                            />
                            <source
                                src="/assets/main_page.mp4"
                                type="video/mp4"
                            />
                            Your browser does not support the video tag.
                        </video>
                    </div>
                </ContainerScroll>
            </div>

            <GetDemoModal
                open={demoModalOpen}
                onOpenChange={setDemoModalOpen}
                sourcePage="/"
                sourceSection="hero"
            />
        </section>
    );
};

export default Hero;
