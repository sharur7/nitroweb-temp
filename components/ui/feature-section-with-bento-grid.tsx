"use client";

import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import Image from "next/image";
import createGlobe from "cobe";
import { motion } from "framer-motion";

export type FeatureBentoItem = {
    title: string;
    description: string;
    skeleton?: React.ReactNode;
    className?: string;
};

interface FeaturesSectionWithBentoGridProps {
    features?: FeatureBentoItem[];
}

export function FeaturesSectionWithBentoGrid({
    features,
}: FeaturesSectionWithBentoGridProps) {
    const defaultFeatures: FeatureBentoItem[] = [
        {
            title: "Track issues effectively",
            description: "Track and manage your project issues with ease using our intuitive interface.",
            skeleton: <SkeletonOne />,
            className: "col-span-1 md:col-span-4 lg:col-span-4 border-b md:border-r dark:border-neutral-800",
        },
        {
            title: "Capture pictures with AI",
            description: "Capture stunning photos effortlessly using our advanced AI technology.",
            skeleton: <SkeletonTwo />,
            className: "col-span-1 md:col-span-2 lg:col-span-2 border-b dark:border-neutral-800",
        },
        {
            title: "Watch our AI on YouTube",
            description: "Whether its you or Tyler Durden, you can get to know about our product on YouTube",
            skeleton: <SkeletonThree />,
            className: "col-span-1 md:col-span-3 lg:col-span-3 border-b md:border-r dark:border-neutral-800",
        },
        {
            title: "Deploy in seconds",
            description: "With our blazing fast cloud services you can deploy your model in seconds.",
            skeleton: <SkeletonFour />,
            className: "col-span-1 md:col-span-3 lg:col-span-3 border-b md:border-none",
        },
    ];

    const renderedFeatures = features ?? defaultFeatures;

    return (
        <div className="relative z-20 py-8 lg:py-14 max-w-7xl mx-auto">
            <div className="relative">
                <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-6 mt-6 xl:border rounded-md dark:border-neutral-800 border-border">
                    {renderedFeatures.map((feature) => (
                        <FeatureCard key={feature.title} className={feature.className}>
                            <FeatureTitle>{feature.title}</FeatureTitle>
                            <FeatureDescription>{feature.description}</FeatureDescription>
                            <div className="h-full w-full">{feature.skeleton ?? <SkeletonOne />}</div>
                        </FeatureCard>
                    ))}
                </div>
            </div>
        </div>
    );
}

const FeatureCard = ({ children, className }: { children?: React.ReactNode; className?: string }) => (
    <div className={cn("p-6 sm:p-8 relative overflow-hidden", className)}>
        {children}
    </div>
);

const FeatureTitle = ({ children }: { children?: React.ReactNode }) => (
    <p className="max-w-5xl mx-auto text-left tracking-tight text-foreground text-2xl md:text-3xl font-bold md:leading-snug">
        {children}
    </p>
);

const FeatureDescription = ({ children }: { children?: React.ReactNode }) => (
    <p
        className={cn(
            "text-sm md:text-base max-w-4xl text-left mx-auto",
            "text-neutral-400 font-normal leading-relaxed",
            "text-left max-w-md mx-0 md:text-sm my-3"
        )}
    >
        {children}
    </p>
);

export const SkeletonOne = () => (
    <div className="relative h-64 overflow-hidden rounded-2xl border border-border bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.01))] p-4">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.08),transparent_28%),radial-gradient(circle_at_80%_80%,rgba(255,255,255,0.04),transparent_30%)]" />
        <div className="relative flex h-full flex-col justify-between">
            <div className="flex items-center justify-between rounded-xl border border-border bg-background/40 px-4 py-3">
                <span className="font-mono text-xs uppercase tracking-[0.24em] text-foreground/55">Deploy flow</span>
                <span className="rounded-full border border-[#187CF4]/12 bg-[#187CF4]/[0.035] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-[#187CF4]/80">
                    required
                </span>
            </div>

            <div className="relative mt-5 grid grid-cols-3 gap-3">
                {[
                    { label: "nitrostack-cli", meta: "SDK scaffold" },
                    { label: "test", meta: "validate" },
                    { label: "one click deploy", meta: "live URL" },
                ].map((step, i) => (
                    <motion.div
                        key={step.label}
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.12, duration: 0.45, ease: "easeOut" }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <div className="rounded-2xl border border-border bg-white/[0.03] px-4 py-4 shadow-[0_12px_30px_rgba(0,0,0,0.24)]">
                            <div className="mb-3 flex items-center gap-2">
                                <div className="h-2.5 w-2.5 rounded-full bg-[#187CF4]/80 shadow-[0_0_8px_rgba(24,124,244,0.22)]" />
                                <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-foreground/45">
                                    step {i + 1}
                                </span>
                            </div>
                            <p className="font-mono text-sm text-foreground">
                                {i === 0 ? "npx nitrostack-cli" : i === 2 ? "one click deploy" : "npx nitrostack-test"}
                            </p>
                            <p className="mt-2 text-[11px] leading-relaxed text-foreground/50">{step.meta}</p>
                        </div>
                        {i < 2 && (
                            <motion.div
                                className="absolute left-[calc(100%-2px)] top-1/2 hidden h-px w-3 translate-y-[-50%] bg-gradient-to-r from-white/35 to-transparent md:block"
                                initial={{ scaleX: 0, opacity: 0 }}
                                whileInView={{ scaleX: 1, opacity: 1 }}
                                transition={{ delay: 0.18 + i * 0.12, duration: 0.45 }}
                                viewport={{ once: true }}
                                style={{ transformOrigin: "left" }}
                            />
                        )}
                    </motion.div>
                ))}
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3">
                {["build", "checks", "production"].map((item, i) => (
                    <motion.div
                        key={item}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.4 + i * 0.1, duration: 0.35 }}
                        viewport={{ once: true }}
                        className="rounded-xl border border-white/8 bg-background/35 px-3 py-2 text-center text-[10px] uppercase tracking-[0.22em] text-foreground/45"
                    >
                        {item}
                    </motion.div>
                ))}
            </div>
        </div>
    </div>
);

export const SkeletonThree = () => (
    <div className="relative h-64 overflow-hidden rounded-2xl border border-border bg-[linear-gradient(180deg,rgba(255,255,255,0.035),rgba(255,255,255,0.01))] p-4">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_18%,rgba(255,255,255,0.08),transparent_24%),radial-gradient(circle_at_24%_84%,rgba(255,255,255,0.05),transparent_30%)]" />
        <div className="relative flex h-full flex-col justify-between">
            <div className="flex items-center justify-between rounded-xl border border-border bg-background/35 px-4 py-3">
                <span className="font-mono text-xs uppercase tracking-[0.24em] text-foreground/55">Public repo</span>
                <span className="rounded-full border border-[#187CF4]/12 bg-[#187CF4]/[0.035] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-[#187CF4]/80">
                    required
                </span>
            </div>

            <div className="relative mt-4 flex-1 overflow-hidden rounded-2xl border border-border bg-background/35 p-4">
                <motion.div
                    className="absolute inset-x-4 top-5 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent"
                    initial={{ scaleX: 0, opacity: 0 }}
                    whileInView={{ scaleX: 1, opacity: 1 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    viewport={{ once: true }}
                    style={{ transformOrigin: "center" }}
                />

                <div className="grid h-full grid-cols-[minmax(0,1fr)_88px] gap-4">
                    <div className="flex flex-col justify-between">
                        <div className="rounded-xl border border-border bg-white/[0.03] p-4 shadow-[0_12px_30px_rgba(0,0,0,0.24)]">
                            <div className="mb-3 flex items-center gap-2">
                                <div className="h-2.5 w-2.5 rounded-full bg-[#187CF4]/75 shadow-[0_0_8px_rgba(24,124,244,0.2)]" />
                                <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-foreground/45">
                                    repo check
                                </span>
                            </div>

                            <div className="space-y-2">
                                {[
                                    "README.md",
                                    "src/server.ts",
                                    "nitrostack.config.ts",
                                ].map((file, i) => (
                                    <motion.div
                                        key={file}
                                        initial={{ opacity: 0, x: -10 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.12 + i * 0.1, duration: 0.35 }}
                                        viewport={{ once: true }}
                                        className="flex items-center justify-between rounded-lg border border-white/8 bg-background/30 px-3 py-2"
                                    >
                                        <span className="truncate font-mono text-[11px] text-foreground/75">{file}</span>
                                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/50">
                                            synced
                                        </span>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        <div className="mt-3 flex items-center gap-2">
                            {["commit", "push", "live"].map((item, i) => (
                                <motion.div
                                    key={item}
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.34 + i * 0.1, duration: 0.35 }}
                                    viewport={{ once: true }}
                                    className="rounded-full border border-border bg-background/35 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/50"
                                >
                                    {item}
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    <div className="relative flex flex-col items-center justify-center">
                        <motion.div
                            className="absolute top-6 h-[72%] w-px bg-gradient-to-b from-white/10 via-white/28 to-transparent"
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ delay: 0.15, duration: 0.5 }}
                            viewport={{ once: true }}
                        />
                        {[0, 1, 2].map((step) => (
                            <motion.div
                                key={step}
                                className="relative z-10 mb-5 flex h-10 w-10 items-center justify-center rounded-2xl border border-border bg-white/[0.04] shadow-[0_0_18px_rgba(255,255,255,0.08)] last:mb-0"
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.2 + step * 0.12, duration: 0.35 }}
                                viewport={{ once: true }}
                            >
                                <motion.div
                                    className="h-2.5 w-2.5 rounded-full bg-white/90"
                                    animate={{ scale: [1, 1.35, 1], opacity: [0.5, 0.95, 0.5] }}
                                    transition={{ duration: 1.8, repeat: Infinity, delay: step * 0.22 }}
                                />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    </div>
);

export const SkeletonTwo = () => {
    const apis = [
        { name: "GitHub API", tag: "connected" },
        { name: "Stripe", tag: "streaming" },
        { name: "Slack", tag: "active" },
        { name: "Datadog", tag: "synced" },
    ];

    return (
        <div className="relative flex h-64 flex-col items-center justify-center overflow-hidden rounded-2xl border border-border bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0.01))] p-4">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(255,255,255,0.08),transparent_28%)]" />
            <motion.div
                className="relative z-10 mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-border bg-white/[0.04] shadow-[0_0_18px_rgba(255,255,255,0.08)]"
                initial={{ scale: 0.7, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                viewport={{ once: true }}
            >
                <span className="font-mono text-xs font-bold tracking-[0.25em] text-[#187CF4]/80">MCP</span>
            </motion.div>

            <svg className="absolute inset-0 h-full w-full pointer-events-none" style={{ top: 0, left: 0 }}>
                {[
                    { x2: "24%", y2: "62%" },
                    { x2: "76%", y2: "62%" },
                    { x2: "24%", y2: "84%" },
                    { x2: "76%", y2: "84%" },
                ].map((line, i) => (
                    <motion.line
                        key={i}
                        x1="50%"
                        y1="30%"
                        x2={line.x2}
                        y2={line.y2}
                        stroke="rgba(255,255,255,0.55)"
                        strokeWidth="1.5"
                        strokeOpacity="0.35"
                        initial={{ pathLength: 0 }}
                        whileInView={{ pathLength: 1 }}
                        transition={{ delay: 0.18 + i * 0.1, duration: 0.55, ease: "easeOut" }}
                        viewport={{ once: true }}
                    />
                ))}
            </svg>

            <div className="relative z-10 grid w-full max-w-[260px] grid-cols-2 gap-3">
                {apis.map((api, i) => (
                    <motion.div
                        key={api.name}
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 + i * 0.12, duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
                        viewport={{ once: true }}
                        className="flex flex-col gap-1.5 rounded-xl border border-border bg-white/[0.03] px-4 py-3 shadow-[0_10px_25px_rgba(0,0,0,0.18)] backdrop-blur-sm"
                    >
                        <div className="flex items-center gap-2">
                            <div className="w-2.5 h-2.5 rounded-full bg-white/85 shrink-0 shadow-[0_0_8px_rgba(255,255,255,0.35)]" />
                            <span className="text-xs text-foreground font-mono font-medium truncate">{api.name}</span>
                        </div>
                        <span className="text-[10px] text-foreground/50 font-mono uppercase tracking-widest">{api.tag}</span>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export const SkeletonFour = () => (
    <div className="relative mt-4 h-64 overflow-hidden rounded-2xl border border-border bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0.01))]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_60%_50%,rgba(255,255,255,0.05),transparent_36%)]" />
        <div className="pointer-events-none absolute inset-y-6 right-6 w-[250px] rounded-full border border-white/6 opacity-35" />
        <div className="pointer-events-none absolute right-12 top-1/2 h-[210px] w-[210px] -translate-y-1/2 rounded-full border border-white/8 opacity-60" />
        <motion.div
            className="pointer-events-none absolute right-[66px] top-[46px] h-2.5 w-2.5 rounded-full bg-white/85 shadow-[0_0_14px_rgba(255,255,255,0.4)]"
            animate={{ y: [0, 10, 0], opacity: [0.3, 0.75, 0.3] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
            className="pointer-events-none absolute right-[120px] bottom-[34px] h-2 w-2 rounded-full bg-white/85 shadow-[0_0_12px_rgba(255,255,255,0.45)]"
            animate={{ y: [0, -8, 0], opacity: [0.28, 0.72, 0.28] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
        />
        <div className="pointer-events-none absolute right-[86px] top-[68px] h-px w-[92px] rotate-[18deg] bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-70" />
        <div className="absolute right-2 top-1/2 flex h-[254px] w-[254px] -translate-y-1/2 items-center justify-center">
            <Globe size={254} />
        </div>
        <div className="absolute left-4 top-4 z-10 space-y-2">
            {["reliability", "validation", "architecture"].map((item, i) => (
                <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + i * 0.1, duration: 0.4 }}
                    viewport={{ once: true }}
                    className="rounded-full border border-border bg-background/40 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.24em] text-foreground/60 backdrop-blur-sm"
                >
                    {item}
                </motion.div>
            ))}
        </div>
        <div className="absolute bottom-4 left-4 z-10 grid grid-cols-2 gap-2">
            {[
                { value: "12", label: "regions" },
                { value: "24/7", label: "uptime" },
            ].map((stat, i) => (
                <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35 + i * 0.1, duration: 0.35 }}
                    viewport={{ once: true }}
                    className="rounded-xl border border-border bg-background/35 px-3 py-2 backdrop-blur-sm"
                >
                    <div className="font-mono text-sm text-foreground">{stat.value}</div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">{stat.label}</div>
                </motion.div>
            ))}
        </div>
    </div>
);

export const Globe = ({
    className,
    size = 254,
}: {
    className?: string;
    size?: number;
}) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        let phi = 0;
        if (!canvasRef.current) return;

        const renderSize = Math.round(size * 2);

        const globe = createGlobe(canvasRef.current, {
            devicePixelRatio: 2,
            width: renderSize,
            height: renderSize,
            phi: 0,
            theta: 0,
            dark: 1,
            diffuse: 1.2,
            mapSamples: 16000,
            mapBrightness: 6,
            baseColor: [0.3, 0.3, 0.3],
            markerColor: [0.1, 0.8, 1],
            glowColor: [1, 1, 1],
            markers: [
                { location: [37.7595, -122.4367], size: 0.05 },
                { location: [40.7128, -74.006], size: 0.07 },
                { location: [51.5074, -0.1278], size: 0.06 },
                { location: [48.8566, 2.3522], size: 0.05 },
                { location: [35.6762, 139.6503], size: 0.06 },
                { location: [1.3521, 103.8198], size: 0.05 },
                { location: [-33.8688, 151.2093], size: 0.05 },
                { location: [28.6139, 77.209], size: 0.06 },
                { location: [-23.5505, -46.6333], size: 0.05 },
                { location: [55.7558, 37.6173], size: 0.05 },
                { location: [-1.2921, 36.8219], size: 0.04 },
                { location: [30.0444, 31.2357], size: 0.04 },
            ],
            onRender: (state) => {
                state.phi = phi;
                phi += 0.01;
            },
        });

        return () => globe.destroy();
    }, [size]);

    return (
        <canvas
            ref={canvasRef}
            style={{ width: size, height: size, maxWidth: "100%", aspectRatio: 1 }}
            className={cn("block shrink-0", className)}
        />
    );
};
