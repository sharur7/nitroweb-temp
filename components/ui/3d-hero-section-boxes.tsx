"use client";

import React, { useEffect, useRef, useState } from 'react';
import Spline from '@splinetool/react-spline';

export function HeroSplineBackground() {
    return (
        <div style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            pointerEvents: 'auto',
            overflow: 'hidden',
        }}>
            <Spline
                style={{
                    width: '100%',
                    height: '100%',
                    pointerEvents: 'auto',
                }}
                scene="https://prod.spline.design/dJqTIQ-tE3ULUPMi/scene.splinecode"
            />
            <div
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    background: `
            linear-gradient(to right, rgba(0, 0, 0, 0.9), transparent 30%, transparent 70%, rgba(0, 0, 0, 0.9)),
            linear-gradient(to bottom, transparent 30%, rgba(0, 0, 0, 1))
          `,
                    pointerEvents: 'none',
                }}
            />
        </div>
    );
}

function ScreenshotSection({ screenshotRef }: { screenshotRef: React.RefObject<HTMLDivElement | null> }) {
    return (
        <section className="relative z-10 container mx-auto px-4 md:px-6 lg:px-8 mt-11 md:mt-12">
            <div ref={screenshotRef} className="bg-gray-900 rounded-xl overflow-hidden shadow-2xl border border-gray-700/50 w-full md:w-[80%] lg:w-[70%] mx-auto transition-transform duration-75">
                <div>
                    <img
                        src="https://images.unsplash.com/photo-1551288049-bbbda546697a?q=80&w=2070&auto=format&fit=crop"
                        alt="App Screenshot"
                        className="w-full h-auto block rounded-lg mx-auto"
                    />
                </div>
            </div>
        </section>
    );
}

function HeroContent() {
    return (
        <div className="text-foreground px-4 max-w-screen-xl mx-auto w-full flex flex-col lg:flex-row justify-between items-start lg:items-center py-16">

            <div className="w-full lg:w-1/2 pr-0 lg:pr-8 mb-8 lg:mb-0">
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 leading-tight tracking-tighter uppercase font-heading">
                    Deploy Your<br />First Server
                </h1>
                <div className="text-xs sm:text-sm text-foreground/30 font-black tracking-[0.3em] mt-4 uppercase font-body">
                    SDK \ AUTH \ STUDIO \ CLOUD
                </div>
            </div>

            <div className="w-full lg:w-1/2 pl-0 lg:pl-8 flex flex-col items-start pt-10 lg:pt-0">
                <p className="text-xl sm:text-2xl text-foreground/60 mb-10 max-w-md font-medium leading-relaxed font-body">
                    Start building production-ready MCP servers today with the world's most advanced framework.
                </p>
                <div className="flex pointer-events-auto flex-col sm:flex-row items-start space-y-4 sm:space-y-0 sm:space-x-4">
                    <button className="bg-white text-black font-black py-4 px-10 rounded-2xl transition duration-300 hover:scale-105 flex items-center justify-center w-full sm:w-auto uppercase tracking-widest text-sm shadow-xl shadow-white/10">
                        <svg className="w-4 h-4 sm:w-5 sm:h-5 mr-3 text-signal-blue" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12 4C11.4477 4 11 4.44772 11 5V11H5C4.44772 11 4 11.4477 4 12C4 12.5523 4.44772 13 5 13H11V19C11 19.5523 11.4477 20 12 20C12.5523 20 13 19.5523 13 19V13H19C19.5523 13 20 12.5523 20 12C20 11.4477 19.5523 11 19 11H13V5C13 4.44772 12.5523 4 12 4Z" fill="currentColor" />
                        </svg>
                        Get Started
                    </button>
                    <a
                        href="https://cloud.nitrostack.ai/contact"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border border-border text-foreground font-black py-4 px-10 rounded-2xl transition duration-300 w-full sm:w-auto hover:bg-white hover:text-black uppercase tracking-widest text-sm text-center"
                    >
                        Contact Us
                    </a>
                </div>
            </div>

        </div>
    );
}

function MiniNavbar() {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
            <div className="container mx-auto px-4 py-8 flex items-center justify-between">
                {/* Logo or placeholder if needed */}
                <div />
                <div className="pointer-events-auto">
                    <a href="https://cloud.nitrostack.ai/contact" className="border border-border text-foreground px-6 py-2 rounded-full text-sm font-bold backdrop-blur-md hover:bg-white hover:text-black transition duration-300">
                        Let's Talk!
                    </a>
                </div>
            </div>
        </nav>
    );
}

export const SDKFinalCTASection = () => {
    const screenshotRef = useRef<HTMLDivElement>(null);
    const heroContentRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleScroll = () => {
            if (screenshotRef.current && heroContentRef.current) {
                requestAnimationFrame(() => {
                    const scrollPosition = window.pageYOffset;
                    const sectionTop = screenshotRef.current?.parentElement?.offsetTop || 0;
                    const relativeScroll = Math.max(0, scrollPosition - (sectionTop - window.innerHeight));

                    if (screenshotRef.current) {
                        // Only apply effect when near the section
                        screenshotRef.current.style.transform = `translateY(-${Math.min(relativeScroll * 0.2, 100)}px)`;
                    }

                    // Fade out based on scroll
                    const maxScroll = 600;
                    const opacity = 1 - Math.min(scrollPosition / maxScroll, 1);
                    if (heroContentRef.current) {
                        heroContentRef.current.style.opacity = opacity.toString();
                    }
                });
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className="relative overflow-hidden bg-background">
            <MiniNavbar />

            <div className="relative h-screen sm:h-[80vh] lg:h-screen">
                <div className="absolute inset-0 z-0 pointer-events-auto">
                    <HeroSplineBackground />
                </div>

                <div ref={heroContentRef} style={{
                    position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
                    display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 10, pointerEvents: 'none'
                }}>
                    <HeroContent />
                </div>
            </div>

            <div className="bg-background relative z-10" style={{ marginTop: '-15vh' }}>
                <ScreenshotSection screenshotRef={screenshotRef} />
                <div className="container mx-auto px-4 py-24 text-foreground text-center">
                    <h2 className="text-3xl md:text-5xl font-bold mb-8 font-heading tracking-tight">Ready for the Next Generation of AI Apps?</h2>
                    <p className="text-center max-w-2xl mx-auto opacity-60 text-lg font-body">
                        NitroStack provides the foundation you need to build secure, scalable, and interactive MCP servers that wow users.
                    </p>
                </div>
            </div>
        </div>
    );
};

export const StudioDownloadSection = () => {
    return (
        <div className="relative h-screen bg-background overflow-hidden flex items-center justify-center">
            <div className="absolute inset-0 z-0 opacity-50">
                <HeroSplineBackground />
            </div>

            <div className="relative z-10 container mx-auto px-4 text-center">
                <h2 className="text-5xl md:text-7xl lg:text-9xl font-bold text-foreground mb-8 font-heading tracking-tighter uppercase leading-none">
                    Start Building <br /> in NitroStudio
                </h2>
                <p className="text-xl md:text-2xl text-foreground/50 mb-12 max-w-2xl mx-auto font-body">
                    Download the desktop application to unlock the full power of visual MCP development.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                    <button className="bg-white text-black font-black py-4 px-12 rounded-2xl hover:scale-105 active:scale-95 transition-all text-sm uppercase tracking-widest shadow-2xl shadow-white/20">
                        Download for macOS
                    </button>
                    <button className="border border-border text-foreground font-black py-4 px-12 rounded-2xl hover:bg-muted/70 transition-all text-sm uppercase tracking-widest">
                        Windows & Linux
                    </button>
                </div>
            </div>
        </div>
    );
};

