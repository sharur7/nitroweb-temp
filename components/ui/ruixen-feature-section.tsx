"use client";

import { cn } from "@/lib/utils";
import { CardContent } from "@/components/ui/card";
import { Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import React from "react";

export const Highlight = ({
    children,
    className,
}: {
    children: React.ReactNode;
    className?: string;
}) => (
    <span
        className={cn(
            "font-bold bg-[#187CF4]/20 text-[#187CF4] px-1 py-0.5",
            className
        )}
    >
        {children}
    </span>
);

type RuixenCard = {
    id: number;
    name: string;
    designation: string;
    content: React.ReactNode;
};

type Integration = {
    name: string;
    desc: string;
    icon: string;
};

type Stat = {
    value: string;
    label: string;
};

interface RuixenSectionProps {
    leftTitle: React.ReactNode;
    rightTitle: React.ReactNode;
    cards: RuixenCard[];
    integrations: Integration[];
    stats: Stat[];
    testimonial: {
        quote: string;
        author: string;
        role: string;
    };
}

export default function RuixenSection({
    leftTitle,
    rightTitle,
    cards,
    integrations,
    stats,
    testimonial,
}: RuixenSectionProps) {
    return (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 relative">
                <div className="flex flex-col items-start justify-center border border-border p-4 sm:p-6 lg:p-8 rounded-tl-2xl rounded-tr-2xl lg:rounded-tr-none lg:rounded-bl-2xl">
                    <div className="relative w-full mb-4 sm:mb-6">
                        <div className="absolute inset-x-0 -bottom-2 h-16 sm:h-20 lg:h-24 bg-gradient-to-t from-background to-transparent z-10" />
                        <CardStack items={cards} />
                    </div>
                    <div className="text-lg sm:text-xl lg:text-2xl font-normal text-foreground leading-relaxed">
                        {leftTitle}
                    </div>
                </div>

                <div className="flex flex-col items-center justify-start border border-border border-t-0 lg:border-t lg:border-l-0 p-4 sm:p-6 lg:p-8 rounded-bl-2xl rounded-br-2xl lg:rounded-bl-none lg:rounded-tr-2xl">
                    <div className="text-lg sm:text-xl lg:text-2xl font-normal text-foreground mb-4 sm:mb-6 leading-relaxed">
                        {rightTitle}
                    </div>
                    <div className="relative mt-auto w-full inline-flex items-center justify-center rounded-xl border border-border bg-background px-4 sm:px-6 lg:px-8 py-2">
                        <CardContent className="p-3 sm:p-4 lg:p-6 space-y-3 sm:space-y-4 bg-background border border-border rounded-2xl sm:rounded-3xl z-10 w-full">
                            {integrations.map((item, i) => (
                                <div
                                    key={i}
                                    className="flex items-center justify-between p-2 sm:p-3 border border-border rounded-xl sm:rounded-2xl hover:bg-muted/70 transition"
                                >
                                    <div className="flex items-center gap-2 sm:gap-3 flex-1">
                                        <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-lg bg-muted/70 flex items-center justify-center text-sm sm:text-lg flex-shrink-0">
                                            {item.icon}
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <p className="text-xs sm:text-sm font-medium text-foreground truncate">
                                                {item.name}
                                            </p>
                                            <p className="text-xs text-foreground/50 line-clamp-1 sm:line-clamp-2">
                                                {item.desc}
                                            </p>
                                        </div>
                                    </div>
                                    <button className="rounded-full border border-border p-1.5 sm:p-2 text-xs font-semibold flex-shrink-0 ml-2 text-foreground/60 hover:text-foreground transition-colors">
                                        <Plus className="w-3 h-3 sm:w-4 sm:h-4" />
                                    </button>
                                </div>
                            ))}
                        </CardContent>
                    </div>
                </div>
            </div>

            <div className="mt-12 sm:mt-16 lg:mt-20 grid gap-8 lg:grid-cols-2 lg:gap-12 xl:gap-16">
                <div className="flex justify-center items-center p-4 sm:p-6">
                    <div className="grid grid-cols-3 gap-6 sm:gap-8 lg:gap-6 xl:gap-8 w-full text-center sm:text-left">
                        {stats.map((stat, i) => (
                            <div key={i} className="space-y-2 sm:space-y-3">
                                <div className="text-2xl sm:text-3xl lg:text-4xl font-medium text-foreground">
                                    {stat.value}
                                </div>
                                <p className="text-sm sm:text-base text-foreground/50">
                                    {stat.label}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="relative">
                    <blockquote className="border-l-2 border-border pl-4 sm:pl-6 lg:pl-8 text-foreground/60">
                        <p className="text-sm sm:text-base lg:text-lg leading-relaxed">
                            {testimonial.quote}
                        </p>
                        <div className="mt-4 sm:mt-6 space-y-1">
                            <cite className="block font-medium text-sm sm:text-base text-foreground not-italic">
                                {testimonial.author}
                            </cite>
                            <span className="text-xs text-foreground/40">
                                {testimonial.role}
                            </span>
                        </div>
                    </blockquote>
                </div>
            </div>
        </section>
    );
}

export const CardStack = ({
    items,
    offset,
    scaleFactor,
}: {
    items: RuixenCard[];
    offset?: number;
    scaleFactor?: number;
}) => {
    const CARD_OFFSET = offset || 10;
    const SCALE_FACTOR = scaleFactor || 0.06;
    const [cards, setCards] = useState<RuixenCard[]>(items);
    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

    useEffect(() => {
        intervalRef.current = setInterval(() => {
            setCards((prevCards) => {
                const newArray = [...prevCards];
                newArray.unshift(newArray.pop()!);
                return newArray;
            });
        }, 5000);

        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current);
        };
    }, []);

    return (
        <div className="relative mx-auto h-48 w-full md:h-48 md:w-96 my-4">
            {cards.map((card, index) => (
                <motion.div
                    key={card.id}
                    className="absolute bg-background h-48 w-full md:h-48 md:w-96 rounded-3xl p-4 shadow-xl border border-white/[0.1] flex flex-col justify-between"
                    style={{ transformOrigin: "top center" }}
                    animate={{
                        top: index * -CARD_OFFSET,
                        scale: 1 - index * SCALE_FACTOR,
                        zIndex: cards.length - index,
                    }}
                >
                    <div className="font-normal text-foreground/70">{card.content}</div>
                    <div>
                        <p className="text-foreground font-medium">{card.name}</p>
                        <p className="text-foreground/50 font-normal">{card.designation}</p>
                    </div>
                </motion.div>
            ))}
        </div>
    );
};
