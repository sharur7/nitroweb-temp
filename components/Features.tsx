import React from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import {
    SDKVisual,
    AuthVisual,
    StudioVisual,
    ChatVisual,
    CloudVisual,
    WidgetsVisual,
} from "@/components/ui/feature-visuals";

const features = [
    {
        title: "Declarative TypeScript SDK",
        description: "@Tool, @Resource, @Prompt decorators with Zod schemas. NestJS-inspired modular architecture with full type safety and automatic JSON schema generation.",
        visual: <SDKVisual />,
        tag: "SDK",
    },
    {
        title: "Enterprise Authentication",
        description: "JWT, OAuth 2.1 with PKCE, and API Key modules with drop-in guards, pipes, and exception filters. Compliance-ready security from day one.",
        visual: <AuthVisual />,
        tag: "Security",
    },
    {
        title: "Visual Development IDE",
        description: "NitroStudio: visual MCP inspector, AI chat with tool calling, Ops Canvas for reasoning visualization, and voice mode across 7 languages.",
        visual: <StudioVisual />,
        tag: "Studio",
    },
    {
        title: "White-Label Chat Client",
        description: "NitroChat connects to MCP servers via HTTP/SSE with full branding control. Multi-provider AI, enterprise security, and one-click deployment.",
        visual: <ChatVisual />,
        tag: "Chat",
    },
    {
        title: "Serverless Cloud Platform",
        description: "NitroCloud: deploy on push, scale to zero, custom domains, and auto SSL. ClickHouse-powered monitoring and real-time analytics dashboard.",
        visual: <CloudVisual />,
        tag: "Cloud",
    },
    {
        title: "Interactive Widget System",
        description: "React SDK for rich tool UIs inside AI conversations. Charts, forms, and dashboards: MCP tools that deliver visual, actionable responses.",
        visual: <WidgetsVisual />,
        tag: "Widgets",
    }
];

export default function Features() {
    return (
        <section className="w-full py-12 lg:py-20 bg-background" id="features">
            <div className="container mx-auto px-4 max-w-7xl">
                <div className="flex flex-col items-center text-center gap-8 mb-12">
                    <Badge variant="outline" className="bg-muted/70 text-foreground border-border px-4 py-1 rounded-full text-sm font-bold font-poppins">
                        Features
                    </Badge>
                    <h2 className="text-balance text-3xl font-bold leading-[0.95] sm:text-4xl md:text-5xl font-poppins text-foreground">
                        Everything You Need for MCP Development
                    </h2>
                    <p className="mt-5 max-w-xl text-sm text-muted-foreground font-poppins">
                        A complete, integrated platform from TypeScript framework to serverless cloud. Built for developer speed and enterprise reliability.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, idx) => (
                        <div
                            key={idx}
                            className="group relative flex h-full flex-col items-start overflow-hidden rounded-[2rem] border border-border bg-card/80 shadow-sm transition-all duration-300 hover:border-border hover:shadow-md dark:border-white/10 dark:bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0.01))] dark:hover:border-white/10 dark:hover:shadow-[0_16px_40px_rgba(255,255,255,0.04)]"
                        >
                            <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 dark:bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.06),transparent_40%)] bg-[radial-gradient(circle_at_top,rgba(24,124,244,0.06),transparent_40%)]" />
                            <div className="relative w-full aspect-[4/3] overflow-hidden">
                                {feature.visual}
                                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent pointer-events-none" />
                            </div>

                            <div className="p-8 space-y-3">
                                <h3 className="text-foreground text-xl font-bold font-poppins">
                                    {feature.title}
                                </h3>
                                <p className="text-foreground/50 text-sm font-medium leading-relaxed font-poppins">
                                    {feature.description}
                                </p>
                            </div>

                            <div className="px-8 pb-8 mt-auto">
                                <p className="text-[10px] border font-bold border-[#187CF4]/20 rounded-full text-foreground px-3 py-1 bg-[#187CF4]/10 uppercase tracking-widest font-poppins">
                                    {feature.tag}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
