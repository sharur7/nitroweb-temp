"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";

export type Timeline_02Entry = {
    date: string;
    title: string;
    content: string;
};

interface Timeline_02Props {
    title?: string;
    entries?: Timeline_02Entry[];
}

const defaultTimelineData: Timeline_02Entry[] = [
    {
        date: "2018",
        title: "Ruixen Founded",
        content:
            "Ruixen began as a small innovation lab focused on AI-driven automation solutions, aiming to bridge the gap between research and real-world applications.",
    },
    {
        date: "2020",
        title: "First Major Product Launch",
        content:
            "Ruixen released its flagship AI platform, empowering businesses to automate complex workflows with minimal setup.",
    },
    {
        date: "2023",
        title: "Global Expansion",
        content:
            "Ruixen expanded to multiple countries, partnering with leading enterprises and tech firms. Its solutions became known for reliability, scalability, and adaptability.",
    },
    {
        date: "2025",
        title: "Ruixen AI Cloud",
        content:
            "The company launched Ruixen AI Cloud, offering a unified ecosystem for AI training, deployment, and monitoring.",
    },
];

export default function Timeline_02({
    title = "The Journey of Ruixen",
    entries = defaultTimelineData,
}: Timeline_02Props) {
    return (
        <section className="bg-background py-24">
            <div className="container">
                <h1 className="mb-16 text-center text-4xl font-bold tracking-tight sm:text-5xl text-foreground">{title}</h1>

                <div className="relative mx-auto max-w-5xl">
                    {entries.map((entry, index) => (
                        <motion.div
                            key={`${entry.title}-${index}`}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.15 }}
                            className="relative mb-12 pl-12"
                        >
                            <div className="absolute left-2 top-5 h-3 w-3 rounded-full bg-[#187CF4] ring-4 ring-black" />

                            <h4 className="text-lg font-normal text-foreground">{entry.title}</h4>
                            <p className="mb-2 text-sm text-foreground/60">{entry.date}</p>
                            <Card className="border-border bg-white/[0.02] shadow-sm hover:shadow-md transition">
                                <CardContent className="px-5 py-4">
                                    <p className="leading-relaxed text-foreground/70">{entry.content}</p>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
