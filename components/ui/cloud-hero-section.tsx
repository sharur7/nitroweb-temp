'use client';

import React from 'react';
import { ArrowRightIcon } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import DashboardPreview from '@/components/DashboardPreview';
import { trackOutbound, trackWebCtaClicked } from '@/lib/posthog';
import { isCloudConsoleDestination } from '@/lib/web-cta';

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
    stroke = "currentColor",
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
                        className={cn(
                            'stroke-border stroke-1 dark:stroke-white/10',
                            stroke && stroke
                        )}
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
    ctaPrimary = { text: "Apply for Early Access", href: "https://cloud.nitrostack.ai/early-access" },
    ctaSecondary = { text: "Sign up", href: "https://cloud.nitrostack.ai/auth/login" },
    previewImage,
    previewVideo
}: CloudHeroSectionProps) {
    return (
        <div className="relative flex flex-col items-center justify-center w-full py-20 pt-24 md:pt-38 bg-background overflow-hidden">
            {/* Mobile glow */}
            <div className="absolute flex lg:hidden size-40 rounded-full bg-[#187CF4] blur-[10rem] top-0 left-1/2 -translate-x-1/2 -z-10" />

            <div className="flex flex-col items-center justify-center gap-y-8 relative">
                {/* Orbiting Circles , direct children so absolute SVGs fill relative parent */}
                <OrbitingCircles speed={0.5} radius={300} className="hidden md:flex" />
                <OrbitingCircles speed={0.25} radius={400} className="hidden md:flex" />
                <OrbitingCircles speed={0.1} radius={500} className="hidden md:flex" />

                <div className="flex flex-col items-center justify-center text-center gap-y-4 bg-transparent">
                    {/* Spark Badge */}
                    <button className="group relative grid overflow-hidden rounded-full px-2 py-1 shadow-[0_1000px_0_0_hsl(0_0%_15%)_inset] transition-colors duration-200 mx-auto">
                        <span>
                            <span className="spark mask-gradient absolute inset-0 h-[100%] w-[100%] animate-flip overflow-hidden rounded-full [mask:linear-gradient(white,_transparent_50%)] before:absolute before:aspect-square before:w-[200%] before:rotate-[-90deg] before:animate-rotate before:bg-[conic-gradient(from_0deg,transparent_0_340deg,white_360deg)] before:content-[''] before:[inset:0_auto_auto_50%] before:[translate:-50%_-15%]" />
                        </span>
                        <span className="backdrop absolute inset-[1px] rounded-full bg-background transition-colors duration-200 group-hover:bg-neutral-800" />
                        <span className="z-10 flex max-w-[min(100vw-2rem,28rem)] flex-wrap items-center justify-center gap-x-2 gap-y-1 px-1 py-0.5 text-sm text-foreground">
                            <span className="flex h-[18px] shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-[#187CF4] to-[#05A3FD] px-2 py-[0.5px] text-[9px] font-medium tracking-wide text-foreground">
                                {badge.text}
                            </span>
                            <span className="text-center text-[13px] leading-snug sm:text-sm">{badge.subtext}</span>
                        </span>
                    </button>

                    {/* Headline */}
                    <h1 className="mx-auto max-w-4xl px-2 text-center text-3xl font-bold !leading-tight text-foreground sm:text-4xl lg:text-7xl">
                        {title}
                    </h1>

                    {/* Subtext */}
                    <p className="max-w-xl mx-auto mt-2 text-base lg:text-lg text-center text-muted-foreground">
                        {description}
                    </p>

                    {/* CTA Buttons */}
                    <div className="z-20 mt-6 flex w-full max-w-md flex-col items-stretch justify-center gap-3 px-4 sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4">
                        <Link
                            href={ctaPrimary.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex w-full items-center gap-2 sm:w-auto"
                            onClick={() => {
                                if (isCloudConsoleDestination(ctaPrimary.href)) {
                                    try {
                                        const url = new URL(ctaPrimary.href);
                                        trackWebCtaClicked({
                                            cta_id: 'cloud_page_hero_primary',
                                            destination: `${url.origin}${url.pathname}`,
                                            source_page: '/cloud',
                                            source_section: 'hero',
                                            cta_label: ctaPrimary.text,
                                        });
                                    } catch {
                                        /* ignore */
                                    }
                                }
                            }}
                        >
                            <Button
                                size="lg"
                                className="w-full rounded-xl cursor-pointer bg-foreground text-background hover:bg-[#187CF4] hover:text-primary-foreground dark:bg-white dark:text-black sm:w-auto"
                            >
                                {ctaPrimary.text}
                                <ArrowRightIcon className="size-4 group-hover:translate-x-1 transition-all duration-300" />
                            </Button>
                        </Link>
                        <Link href={ctaSecondary.href} target="_blank" rel="noopener noreferrer" className="group flex w-full items-center gap-2 sm:w-auto" onClick={() => {
                            if (ctaSecondary.href.includes('/auth/')) {
                                trackOutbound('activation_external_signup_clicked', { destination_url: ctaSecondary.href, source_page: '/cloud', source_section: 'hero', cta_label: ctaSecondary.text });
                            }
                            if (isCloudConsoleDestination(ctaSecondary.href)) {
                                try {
                                    const url = new URL(ctaSecondary.href);
                                    trackWebCtaClicked({
                                        cta_id: 'cloud_page_hero_secondary',
                                        destination: `${url.origin}${url.pathname}`,
                                        source_page: '/cloud',
                                        source_section: 'hero',
                                        cta_label: ctaSecondary.text,
                                    });
                                } catch {
                                    /* ignore */
                                }
                            }
                        }}>
                            <Button size="lg" className="w-full rounded-xl border border-border bg-transparent text-foreground hover:border-[#187CF4] hover:bg-[#187CF4] hover:text-primary-foreground cursor-pointer sm:w-auto">
                                {ctaSecondary.text}
                            </Button>
                        </Link>
                    </div>

                    {/* Dashboard Screenshot with Glow */}
                    <div className="relative rounded-xl lg:rounded-[32px] border border-border p-2 backdrop-blur-lg mt-10 max-w-6xl mx-auto">
                        {/* Glow Effects */}
                        <div className="absolute top-1/8 left-1/2 -z-10 bg-gradient-to-r from-[#05A3FD] to-[#187CF4] w-1/2 lg:w-3/4 -translate-x-1/2 h-1/4 -translate-y-1/2 inset-0 blur-[4rem] lg:blur-[10rem] animate-image-glow" />
                        <div className="hidden lg:block absolute -top-1/8 left-1/2 -z-20 bg-[#187CF4] w-1/4 -translate-x-1/2 h-1/4 -translate-y-1/2 inset-0 blur-[10rem] animate-image-glow" />

                        <div className="rounded-lg lg:rounded-[22px] border border-border bg-background overflow-hidden">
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
                    <div className="bg-gradient-to-t from-background to-transparent absolute bottom-0 inset-x-0 w-full h-1/2 pointer-events-none" />
                </div>
            </div>
        </div>
    );
}
