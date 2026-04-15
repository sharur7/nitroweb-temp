"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type Card = {
    id: number;
    name: string;
    designation: string;
    content: React.ReactNode;
    image: string;
};

let interval: any;

// ---------------------------
// CardSlide Component
// ---------------------------
export const CardSlide = ({
    items,
    offset = 22,
    scaleFactor = 0.06,
    intervalDuration = 3000,
}: {
    items: Card[];
    offset?: number;
    scaleFactor?: number;
    intervalDuration?: number;
}) => {
    const [cards, setCards] = useState<Card[]>(items);
    const [dynamicOffset, setDynamicOffset] = useState(offset);
    const [dynamicScale, setDynamicScale] = useState(scaleFactor);
    const [cardSize, setCardSize] = useState({ height: "26rem", width: "22rem" });

    // Responsive adjustments
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 640) {
                setDynamicOffset(10);
                setDynamicScale(0.04);
                setCardSize({ height: "26rem", width: "26rem" });
            } else if (window.innerWidth < 1024) {
                setDynamicOffset(14);
                setDynamicScale(0.05);
                setCardSize({ height: "30rem", width: "28rem" });
            } else {
                setDynamicOffset(offset);
                setDynamicScale(scaleFactor);
                setCardSize({ height: "32rem", width: "32rem" });
            }
        };

        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, [offset, scaleFactor]);

    // Auto-rotation
    useEffect(() => {
        interval = setInterval(() => {
            setCards((prev) => {
                const arr = [...prev];
                arr.unshift(arr.pop()!);
                return arr;
            });
        }, intervalDuration);

        return () => clearInterval(interval);
    }, [intervalDuration]);

    return (
        <div
            className="relative flex justify-center"
            style={{
                height: `calc(${cardSize.height} + ${cards.length * dynamicOffset}px)`,
                width: cardSize.width,
            }}
        >
            {cards.map((card, index) => (
                <motion.div
                    key={card.id}
                    className="absolute bg-white dark:bg-card rounded-2xl p-5 sm:p-6 md:p-8 shadow-xl border border-neutral-200 dark:border-white/[0.08] flex flex-col justify-between text-left overflow-hidden"
                    style={{
                        transformOrigin: "top center",
                        height: cardSize.height,
                        width: cardSize.width,
                    }}
                    animate={{
                        top: index * -dynamicOffset,
                        scale: 1 - index * dynamicScale,
                        zIndex: cards.length - index,
                    }}
                    transition={{ type: "spring", stiffness: 120, damping: 18 }}
                >
                    <div className="space-y-3 sm:space-y-4">
                        <div className="font-semibold text-lg sm:text-xl md:text-2xl text-neutral-800 dark:text-neutral-100 font-heading">
                            {card.name}
                        </div>
                        <div className="text-neutral-600 dark:text-neutral-400 text-sm sm:text-base leading-relaxed font-body">
                            {card.content}
                        </div>

                        {/* Image Section */}
                        <div className="mt-3">
                            <img
                                src={card.image}
                                alt={card.name}
                                className="w-full h-40 sm:h-48 md:h-56 rounded-lg border border-neutral-200 dark:border-neutral-800 object-cover shadow-md"
                            />
                        </div>
                    </div>

                    <div className="pt-3 border-t border-neutral-200 dark:border-neutral-800 mt-4">
                        <p className="text-neutral-700 dark:text-sky-blue font-medium text-sm sm:text-base">
                            {card.designation}
                        </p>
                    </div>
                </motion.div>
            ))}
        </div>
    );
};

// ---------------------------
// HeroPreviewWalls Component
// ---------------------------
export function HeroPreviewWalls() {
    const CARDS = [
        {
            id: 0,
            name: "Declarative SDK",
            designation: "Decorator-based Programming",
            content: (
                <p>
                    Build production-ready MCP servers with minimal boilerplate. Use{" "}
                    <span className="font-semibold text-signal-blue">
                        @Tool, @Resource, and @Prompt
                    </span>{" "}
                    decorators with built-in Zod validation to define your server's capabilities in seconds.
                </p>
            ),
            image:
                "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop",
        },
        {
            id: 1,
            name: "Modular Architecture",
            designation: "Enterprise-Scale Organization",
            content: (
                <p>
                    Inspired by NestJS, NitroStack uses a hierarchical{" "}
                    <span className="font-semibold text-signal-blue">
                        module system
                    </span>{" "}
                    to organize tools, providers, and shared logic, ensuring your codebase remains maintainable as your team grows.
                </p>
            ),
            image:
                "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2070&auto=format&fit=crop",
        },
        {
            id: 2,
            name: "Security First",
            designation: "Managed Auth & Governance",
            content: (
                <p>
                    Drop-in support for{" "}
                    <span className="font-semibold text-signal-blue">
                        JWT, OAuth 2.1 (PKCE), and API Keys
                    </span>.
                    Protect your tools with sophisticated guards and manage secure access across your entire MCP ecosystem.
                </p>
            ),
            image:
                "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=2070&auto=format&fit=crop",
        },
    ];

    return (
        <section className="relative w-full overflow-hidden bg-white dark:bg-background text-black dark:text-foreground py-16 sm:py-20 md:py-32">
            {/* Ambient Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-radial-gradient(circle, #187CF4 0%, transparent 70%) opacity-5 pointer-events-none" />

            <div className="max-w-7xl mx-auto text-left px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="inline-block mb-6 border border-neutral-300 dark:border-border rounded-full px-4 py-1.5 text-xs sm:text-sm text-neutral-500 dark:text-foreground/60 font-medium">
                    The ultimate MCP development framework
                </div>

                <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6 font-heading tracking-tight">
                    Build <span className="text-signal-blue">Scalable</span> <br /> MCP Servers Fast
                </h1>

                <p className="text-lg sm:text-xl text-neutral-600 dark:text-foreground/50 max-w-2xl mb-12 font-body leading-relaxed">
                    The first professional-grade framework for the Model Context Protocol. Scaffolding, security, and deployment , handled.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 mb-20">
                    <button className="rounded-xl bg-signal-blue text-foreground px-8 py-4 text-base font-bold hover:scale-105 transition-all shadow-xl shadow-signal-blue/20">
                        Get Started
                    </button>
                    <button className="rounded-xl border border-neutral-400 dark:border-border px-8 py-4 text-base font-bold hover:bg-neutral-100 dark:hover:bg-muted/70 transition-all">
                        Read Docs
                    </button>
                </div>
            </div>

            {/* Background Image Area */}
            <div className="relative flex justify-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 mb-40">
                <div className="relative w-full aspect-[21/9] rounded-3xl overflow-hidden border border-neutral-200 dark:border-border shadow-2xl bg-neutral-100 dark:bg-neutral-900">
                    <img
                        src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop"
                        alt="NitroStack SDK"
                        className="w-full h-full object-cover opacity-50 dark:opacity-30"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80" />
                </div>

                {/* Anchored Card Stack */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/4 sm:-translate-y-1/2 md:translate-y-[-10%] flex justify-center w-full">
                    <CardSlide items={CARDS} />
                </div>
            </div>
        </section>
    );
}
