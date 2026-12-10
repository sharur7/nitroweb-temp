"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
    Accordion,
    AccordionItem,
    AccordionTrigger,
    AccordionContent,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";
import { track, trackOutbound, trackWebCtaClicked } from "@/lib/posthog";
import { isCloudConsoleDestination, defaultWebCtaIdFromPath } from "@/lib/web-cta";

export type TabMedia = {
    value: string;
    label: string;
    src?: string;
    alt?: string;
    component?: React.ReactNode;
};

export type ShowcaseStep = {
    id: string;
    title: string;
    text: string;
};

export type FeatureShowcaseProps = {
    eyebrow?: string;
    title: string;
    description?: string;
    stats?: string[];
    steps?: ShowcaseStep[];
    tabs: TabMedia[];
    defaultTab?: string;
    panelMinHeight?: number;
    /** If true, visual goes left and text goes right */
    reverse?: boolean;
    className?: string;
    /** Custom href for the "Get started" CTA button */
    ctaHref?: string;
    /** Custom label for the primary CTA button */
    ctaLabel?: string;
    /** Custom label for the secondary CTA button */
    secondaryCtaLabel?: string;
    /** Custom href for the secondary CTA button */
    secondaryCtaHref?: string;
    /** If true, the visual card has no border (e.g. for Studio, Cloud) */
    hideCardBorder?: boolean;
    containerClassName?: string;
};

export function FeatureShowcase({
    eyebrow = "Discover",
    title,
    description,
    stats = ["1 reference", "30s setup", "Share‑ready"],
    steps = [
        { id: "step-1", title: "Drop a reference", text: "Upload a single image. We read it like a brief and extract palette, texture and cues." },
        { id: "step-2", title: "Pick the vibe", text: "Switch between mockup, screen, or abstract views and tune the mood instantly." },
        { id: "step-3", title: "Export & share", text: "Get a moodboard ready for your team with consistent visuals and notes." },
    ],
    tabs,
    defaultTab,
    panelMinHeight = 490,
    reverse = false,
    className,
    ctaHref = "#start",
    ctaLabel = "Get started",
    secondaryCtaLabel,
    secondaryCtaHref = "#examples",
    hideCardBorder = false,
    containerClassName,
}: FeatureShowcaseProps) {
    const initial = defaultTab ?? (tabs[0]?.value ?? "tab-0");
    const pathname = usePathname();

    const handleCtaClick = (href: string, label: string) => {
        if (href.startsWith('https://docs')) {
            track('activation_docs_link_clicked', { source_page: pathname, source_section: 'products', link_text: label });
        } else if (href.startsWith('/')) {
            track('core_product_cta_clicked', { product: title.toLowerCase().replace('nitro', '').trim(), cta_label: label, cta_href: href, section: 'products' });
        } else if (href.includes('signup')) {
            trackOutbound('activation_external_signup_clicked', { destination_url: href, source_page: pathname, source_section: 'products', cta_label: label });
        }
        if (isCloudConsoleDestination(href)) {
            try {
                const url = new URL(href);
                trackWebCtaClicked({
                    cta_id: `${defaultWebCtaIdFromPath(pathname)}_products_cloud`,
                    destination: `${url.origin}${url.pathname}`,
                    source_page: pathname,
                    source_section: 'products',
                    cta_label: label,
                });
            } catch {
                /* ignore */
            }
        }
    };

    const textColumn = (
        <div className="md:col-span-6">
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');
                .font-poppins { font-family: 'Poppins', sans-serif; }
            `}</style>
            <Badge variant="outline" className="mb-5 font-poppins">
                {eyebrow}
            </Badge>

            <h2 className="text-balance text-3xl font-bold leading-[0.95] sm:text-4xl md:text-5xl font-poppins">
                {title}
            </h2>

            {description ? (
                <p className="mt-5 max-w-xl text-sm text-muted-foreground font-poppins">{description}</p>
            ) : null}

            {stats.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2">
                    {stats.map((s, i) => (
                        <Badge
                            key={i}
                            variant="secondary"
                            className="bg-muted/70 text-foreground border-border text-xs"
                        >
                            {s}
                        </Badge>
                    ))}
                </div>
            )}

            <div className="mt-8 max-w-xl">
                <Accordion type="single" collapsible className="w-full">
                    {steps.map((step) => (
                        <AccordionItem key={step.id} value={step.id}>
                            <AccordionTrigger className="text-left text-sm font-medium font-poppins">
                                {step.title}
                            </AccordionTrigger>
                            <AccordionContent className="text-xs text-muted-foreground font-poppins">
                                {step.text}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>

                <div className="mt-6 flex flex-wrap gap-3 font-poppins">
                    <Button asChild size="default" className="rounded-full bg-white text-black hover:bg-[#187CF4] hover:text-foreground">
                        <Link href={ctaHref} onClick={() => handleCtaClick(ctaHref, ctaLabel)}>{ctaLabel}</Link>
                    </Button>
                    {secondaryCtaLabel && (
                        <Button
                            asChild
                            size="default"
                            variant="outline"
                            className="rounded-full border border-border bg-transparent text-foreground hover:border-[#187CF4] hover:bg-[#187CF4] hover:text-foreground"
                        >
                            <Link href={secondaryCtaHref} onClick={() => handleCtaClick(secondaryCtaHref, secondaryCtaLabel)}>{secondaryCtaLabel}</Link>
                        </Button>
                    )}
                </div>
            </div>
        </div>
    );

    const visualColumn = (
        <div className="md:col-span-6">
            <Card
                className={cn(
                    "relative overflow-hidden rounded-2xl bg-white/[0.02] p-0 shadow-sm",
                    hideCardBorder ? "border-0" : "border border-border"
                )}
                style={{ minHeight: undefined }}
            >
                <div className="hidden md:block">
                    <Tabs defaultValue={initial} className="relative w-full flex flex-col">
                        <div className="relative w-full" style={{ height: panelMinHeight, minHeight: panelMinHeight }}>
                            {tabs.map((t, idx) => (
                                <TabsContent
                                    key={t.value}
                                    value={t.value}
                                    className={cn(
                                        "absolute inset-0 m-0 h-full w-full",
                                        "data-[state=inactive]:hidden"
                                    )}
                                >
                                    {t.component ? (
                                        <div className="h-full w-full">
                                            {t.component}
                                        </div>
                                    ) : (
                                        <img
                                            src={t.src}
                                            alt={t.alt ?? t.label}
                                            className="h-full w-full object-cover"
                                            loading={idx === 0 ? "eager" : "lazy"}
                                        />
                                    )}
                                </TabsContent>
                            ))}
                        </div>

                        {tabs.length > 1 && (
                            <div className="flex w-full justify-center py-4">
                                <TabsList className="flex gap-1.5 rounded-2xl border border-border bg-background/40 p-1.5 font-poppins shadow-lg backdrop-blur-md">
                                    {tabs.map((t) => (
                                        <TabsTrigger
                                            key={t.value}
                                            value={t.value}
                                            className="rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-300 cursor-pointer data-[state=active]:bg-[#187CF4] data-[state=active]:text-foreground data-[state=active]:shadow-[0_0_15px_rgba(24,124,244,0.3)] hover:text-foreground"
                                        >
                                            {t.label}
                                        </TabsTrigger>
                                    ))}
                                </TabsList>
                            </div>
                        )}
                    </Tabs>
                </div>
                <div className="block md:hidden">
                    <Tabs defaultValue={initial} className="relative w-full flex flex-col">
                        <div className="relative w-full aspect-[4/3]">
                            {tabs.map((t, idx) => (
                                <TabsContent
                                    key={t.value}
                                    value={t.value}
                                    className={cn(
                                        "absolute inset-0 m-0 h-full w-full",
                                        "data-[state=inactive]:hidden"
                                    )}
                                >
                                    {t.component ? (
                                        <div className="h-full w-full">
                                            {t.component}
                                        </div>
                                    ) : (
                                        <img
                                            src={t.src}
                                            alt={t.alt ?? t.label}
                                            className="h-full w-full object-cover"
                                            loading={idx === 0 ? "eager" : "lazy"}
                                        />
                                    )}
                                </TabsContent>
                            ))}
                        </div>

                        {tabs.length > 1 && (
                            <div className="flex w-full justify-center py-4">
                                <TabsList className="flex gap-1 rounded-xl border border-border bg-background/40 p-1 font-poppins backdrop-blur-sm">
                                    {tabs.map((t) => (
                                        <TabsTrigger
                                            key={t.value}
                                            value={t.value}
                                            className="rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer data-[state=active]:bg-[#187CF4] data-[state=active]:text-foreground"
                                        >
                                            {t.label}
                                        </TabsTrigger>
                                    ))}
                                </TabsList>
                            </div>
                        )}
                    </Tabs>
                </div>
            </Card>
        </div>
    );

    return (
        <section className={cn("w-full bg-background text-foreground", className)}>
            <div className={cn("container mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-6 py-12 md:grid-cols-12 md:py-16 lg:gap-12", containerClassName)}>
                {reverse ? (
                    <>
                        {visualColumn}
                        {textColumn}
                    </>
                ) : (
                    <>
                        {textColumn}
                        {visualColumn}
                    </>
                )}
            </div>
        </section>
    );
}
