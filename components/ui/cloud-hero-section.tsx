'use client';

import React from 'react';
import { ArrowRightIcon } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import DashboardPreview from '@/components/DashboardPreview';
import { trackOutbound } from '@/lib/posthog';

/* ─── OrbitingCircles Component ─── */
export interface OrbitingCirclesProps
    extends React.HTMLAttributes<HTMLDivElement> {
    className?: string;
    children?: React.ReactNode;
    reverse?: boolean;
    duration?: number;
    delay?: number;
    radius?: number;
    path?: boolean;
    iconSize?: number;
    speed?: number;
    stroke?: string;
}

export function OrbitingCircles({
    className,
    children,
    reverse,
    duration = 20,
    radius = 160,
    path = true,
    iconSize = 30,
    speed = 1,
    stroke,
    ...props
}: OrbitingCirclesProps) {
    const calculatedDuration = duration / speed;
    return (
        <>
            {path && (
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    version="1.1"
                    className="pointer-events-none absolute inset-0 size-full"
                >
                    <circle
                        className={cn('stroke-white/10 stroke-1', stroke && stroke)}
                        strokeDasharray="5 5"
                        cx="50%"
                        cy="50%"
                        r={radius}
                        fill="none"
                    />
                </svg>
            )}
            {React.Children.map(children, (child, index) => {
                const angle = (360 / React.Children.count(children)) * index;
                return (
                    <div
                        style={
                            {
                                '--duration': calculatedDuration,
                                '--radius': radius,
                                '--angle': angle,
                                '--icon-size': `${iconSize}px`,
                            } as React.CSSProperties
                        }
                        className={cn(
                            `absolute flex size-[var(--icon-size)] transform-gpu animate-orbit items-center justify-center rounded-full`,
                            { '[animation-direction:reverse]': reverse },
                            className,
                        )}
                        {...props}
                    >
                        {child}
                    </div>
                );
            })}
        </>
    );
}

interface CloudHeroSectionProps {
    badge?: { text: string; subtext: string };
    title?: React.ReactNode;
    description?: string;
    ctaPrimary?: { text: string; href: string };
    ctaSecondary?: { text: string; href: string };
    previewImage?: string;
    previewVideo?: string;
}

export default function CloudHeroSection({
    badge = { text: "NEW", subtext: "NitroCloud Infrastructure is here" },
    title = (
        <>
            The Cloud for{' '}
            <span
                style={{
                    background: 'linear-gradient(135deg, #187CF4, #05A3FD)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                }}
            >
                AI-Agent{' '}
            </span>
            Intelligence
        </>
    ),
    description = "Deploy production-ready MCP servers to the edge in seconds. Global availability, managed security, and scale-to-zero serverless runtimes.",
    ctaPrimary = { text: "Apply for Early Access", href: "#early-access" },
    ctaSecondary = { text: "Sign up", href: "https://cloud.nitrostack.ai/signup" },
    previewImage,
    previewVideo
}: CloudHeroSectionProps) {
    return (
        <div className="relative flex flex-col items-center justify-center w-full py-12 pt-32 md:pt-48 bg-black overflow-hidden cloud-hero-font">
            {/* Mobile glow */}
            <div className="absolute flex lg:hidden size-40 rounded-full bg-signal-blue blur-[10rem] top-0 left-1/2 -translate-x-1/2 -z-10" />

            <div className="flex flex-col items-center justify-center gap-y-8 relative">
                {/* Orbiting Circles - hidden on mobile */}
                <div className="hidden md:block">
                    <OrbitingCircles speed={0.5} radius={300} />
                    <OrbitingCircles speed={0.25} radius={400} />
                    <OrbitingCircles speed={0.1} radius={500} />
                </div>

                <div className="flex flex-col items-center justify-center text-center gap-y-4">
                    {/* Spark Badge */}
                    <button className="group relative grid overflow-hidden rounded-full px-2 py-1 shadow-[0_1000px_0_0_hsl(0_0%_15%)_inset] transition-colors duration-200 mx-auto">
                        <span>
                            <span className="spark mask-gradient absolute inset-0 h-[100%] w-[100%] animate-flip overflow-hidden rounded-full [mask:linear-gradient(white,_transparent_50%)] before:absolute before:aspect-square before:w-[200%] before:rotate-[-90deg] before:animate-rotate before:bg-[conic-gradient(from_0deg,transparent_0_340deg,white_360deg)] before:content-[''] before:[inset:0_auto_auto_50%] before:[translate:-50%_-15%]" />
                        </span>
                        <span className="backdrop absolute inset-[1px] rounded-full bg-black transition-colors duration-200 group-hover:bg-neutral-900" />
                        <span className="z-10 py-0.5 text-sm text-neutral-100 flex items-center">
                            <span className="px-2 py-[0.5px] h-[18px] tracking-wide flex items-center justify-center rounded-full bg-gradient-to-r from-signal-blue to-sky-blue text-[9px] font-medium mr-2 text-white">
                                {badge.text}
                            </span>
                            {badge.subtext}
                        </span>
                    </button>

                    {/* Headline */}
                    <h1
                        className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold text-center !leading-tight max-w-4xl mx-auto px-4"
                        style={{
                            background: 'linear-gradient(to bottom, #ffffff, #ffffff, rgba(255, 255, 255, 0.6))',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                            letterSpacing: '-0.04em',
                        }}
                    >
                        {title}
                    </h1>

                    {/* Subtext */}
                    <p className="max-w-xl mx-auto mt-2 text-base lg:text-lg text-center text-white/50">
                        {description}
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row items-center justify-center mt-6 gap-4 z-20 px-4 w-full sm:w-auto">
                        <Link href={ctaPrimary.href} className="flex items-center gap-2 group w-full sm:w-auto">
                            <Button size="lg" className="rounded-xl bg-white text-black font-bold hover:bg-white/90 hover:scale-105 active:scale-95 transition-all shadow-xl shadow-white/10 h-12 px-8 w-full sm:w-auto">
                                {ctaPrimary.text}
                                <ArrowRightIcon className="size-4 group-hover:translate-x-1 transition-all duration-300" />
                            </Button>
                        </Link>
                        <Link
                            href={ctaSecondary.href}
                            className="flex items-center gap-2 group w-full sm:w-auto"
                            onClick={() => trackOutbound('activation_external_signup_clicked', { destination_url: 'https://cloud.nitrostack.ai/signup', source_page: '/cloud', source_section: 'hero', cta_label: 'Sign up' })}
                        >
                            <Button size="lg" variant="outline" className="rounded-xl border-white/20 text-white hover:bg-white/5 font-bold h-12 px-8 w-full sm:w-auto">
                                {ctaSecondary.text}
                            </Button>
                        </Link>
                    </div>

                    {/* Dashboard Screenshot with Glow */}
                    <div className="relative rounded-xl lg:rounded-[32px] border border-white/10 p-2 backdrop-blur-lg mt-10 max-w-6xl mx-auto">
                        {/* Glow Effects */}
                        <div className="absolute top-1/8 left-1/2 -z-10 bg-gradient-to-r from-sky-blue to-signal-blue w-1/2 lg:w-3/4 -translate-x-1/2 h-1/4 -translate-y-1/2 inset-0 blur-[4rem] lg:blur-[10rem] animate-image-glow" />
                        <div className="hidden lg:block absolute -top-1/8 left-1/2 -z-20 bg-signal-blue w-1/4 -translate-x-1/2 h-1/4 -translate-y-1/2 inset-0 blur-[10rem] animate-image-glow" />

                        <div className="rounded-lg lg:rounded-[22px] border border-white/10 bg-[#0a0a0a] overflow-hidden">
                            {previewVideo ? (
                                <video
                                    src={previewVideo}
                                    autoPlay
                                    loop
                                    muted
                                    playsInline
                                    preload="auto"
                                    className="w-full h-auto rounded-lg object-cover"
                                >
                                    <source src={previewVideo} type="video/quicktime" />
                                    Your browser does not support the video tag.
                                </video>
                            ) : previewImage ? (
                                <img src={previewImage} alt="Feature preview" className="w-full h-auto rounded-lg object-cover" />
                            ) : (
                                <DashboardPreview />
                            )}
                        </div>
                    </div>

                    {/* Bottom Fade */}
                    <div className="bg-gradient-to-t from-black to-transparent absolute bottom-0 inset-x-0 w-full h-1/2 pointer-events-none" />
                </div>
            </div>
        </div>
    );
}
