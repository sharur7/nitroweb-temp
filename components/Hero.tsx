'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { ContainerScroll } from './ui/container-scroll-animation';
import { AnimatedShinyText } from './ui/animated-shiny-text';
import { Snippet } from './ui/snippet-1';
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
    return (
        <section className="relative min-h-[85vh] bg-black overflow-hidden flex flex-col items-center">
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
                        <div className="flex flex-col items-center justify-center text-center px-4 pt-20 md:pt-10">
                            {/* Poppins font injected via style for this section as requested */}
                            <style>{`
                                @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');
                                .font-poppins { font-family: 'Poppins', sans-serif; }
                            `}</style>

                            {/* Badge — Hackathon (commented out for now)
                            <a href="/hackathon">
                                <motion.aside
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="group mb-8 inline-flex max-w-full cursor-pointer flex-wrap items-center justify-center gap-2 rounded-full border border-gray-800 bg-[#111111]/80 px-4 py-2 backdrop-blur-sm transition-all hover:border-white/15 hover:bg-[#151515] hover:shadow-[0_0_22px_rgba(255,255,255,0.08),0_0_32px_rgba(24,124,244,0.1)]"
                                >
                                    <span className="relative flex h-2 w-2">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-blue opacity-75" />
                                        <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-blue" />
                                    </span>
                                    <AnimatedShinyText
                                        shimmerWidth={140}
                                        className="inline-flex items-center justify-center whitespace-nowrap text-xs text-white"
                                    >
                                        <span className="text-white">NitroStack Hackathon is Live.</span>
                                    </AnimatedShinyText>
                                    <span className="text-xs whitespace-nowrap text-[#187CF4] transition-colors duration-300 group-hover:text-[#05A3FD]">
                                        Join now
                                    </span>
                                    <ArrowRight className="size-3 text-sky-blue transition-transform duration-300 group-hover:translate-x-0.5" />
                                </motion.aside>
                            </a>
                            */}

                            {/* Headline with SaaS template gradient */}
                            <motion.h1
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-semibold text-center max-w-4xl px-6 leading-[1.1] mb-6 font-poppins"
                                style={{
                                    background: "linear-gradient(to bottom, #ffffff, #ffffff, rgba(255, 255, 255, 0.6))",
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                    backgroundClip: "text",
                                    letterSpacing: "-0.04em"
                                }}
                            >
                                The Development Platform <br />
                                <span className="text-sky-blue">for Production MCP</span>
                            </motion.h1>

                            {/* Description */}
                            <motion.p
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="text-sm md:text-base text-center max-w-2xl px-6 mb-5 text-[#9ca3af] font-poppins"
                            >
                                TypeScript framework, visual IDE, serverless cloud, and white-label chat. <br className="hidden md:block" />
                                Build MCP servers with enterprise security and deploy to production in seconds.
                            </motion.p>

                            {/* CTA - Gradient Button with scaling effects */}
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                className="relative z-50 mb-5 flex flex-col items-center gap-4 sm:flex-row"
                            >
                                <a
                                    href="https://docs.nitrostack.ai/quick-start"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => track('activation_docs_link_clicked', { source_page: '/', source_section: 'hero', link_text: 'Get started' })}
                                    className="h-12 px-8 text-base font-semibold rounded-lg bg-white text-black hover:bg-[#187CF4] hover:text-white active:scale-95 transition-all shadow-xl shadow-white/10 font-poppins inline-flex items-center justify-center cursor-pointer"
                                >
                                    Get started
                                </a>
                                <a
                                    href="https://www.youtube.com/@nitrostackai"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => track('activation_demo_clicked', { source_page: '/', source_section: 'hero' })}
                                    className="h-12 px-8 text-base font-medium rounded-lg border border-white/10 text-white hover:bg-[#187CF4] hover:border-[#187CF4] hover:text-white transition-all font-poppins inline-flex items-center justify-center cursor-pointer"
                                >
                                    Watch Demo
                                </a>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.38 }}
                                className="mb-20 w-full max-w-[22.5rem]"
                            >
                                <Snippet text="npx @nitrostack/cli init my-mcp-server" dark transparent />
                            </motion.div>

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
                    <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-xl bg-black">
                        <div
                            className="pointer-events-none absolute inset-x-[12%] bottom-[-6%] z-0 h-[18%] opacity-60 blur-[46px]"
                            style={{
                                background: 'radial-gradient(circle at center, rgba(24,124,244,0.55) 0%, rgba(5,163,253,0.25) 35%, transparent 72%)',
                            }}
                        />
                        <video
                            src="/assets/main_page.mp4"
                            autoPlay
                            loop
                            muted
                            playsInline
                            preload="auto"
                            className="relative z-[1] h-full w-full object-cover"
                        >
                            <source src="/assets/main_page.mp4" type="video/mp4" />
                            Your browser does not support the video tag.
                        </video>
                    </div>
                </ContainerScroll>
            </div>
        </section>
    );
};

export default Hero;
