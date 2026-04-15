'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'
import { Card } from '@/components/ui/card'
import { ArrowRight, Pizza, Layout, Sparkles, Plus, Globe, ArrowUp } from 'lucide-react'
import { motion } from 'framer-motion'

// --- Illustration Component ---
const AIAssistantIllustration = () => {
    return (
        <Card
            aria-hidden
            className="relative space-y-4 p-6 bg-background/80 border-border backdrop-blur-md">
            <div className="w-fit">
                <Sparkles className="size-4 fill-sky-400 stroke-sky-400" />
                <p className="mt-3 line-clamp-2 text-sm text-foreground font-medium font-body">I'd like to order a large Pepperoni pizza with extra cheese and a coke.</p>
                <ul
                    role="list"
                    className="text-foreground/50 mt-4 space-y-2.5 text-sm font-body">
                    {[
                        { value: '10k+', emoji: '🍕', label: 'Pizzas Delivered' },
                        { value: '99%', emoji: '🚀', label: 'Response Accuracy' },
                        { value: '24/7', emoji: '🕒', label: 'Agent Availability' },
                    ].map((stat, index) => (
                        <li
                            key={index}
                            className="-ml-0.5 flex items-center gap-2">
                            <span>{stat.emoji}</span>
                            <span className="text-foreground font-medium">{stat.value}</span> {stat.label}
                        </li>
                    ))}
                </ul>
            </div>
            <div className="bg-muted/70 -mx-3 -mb-3 space-y-3 rounded-lg p-3 border border-border/50">
                <div className="text-foreground/40 text-[10px] uppercase tracking-wider font-bold font-body">NitroChat Pizzaz Engine</div>

                <div className="flex justify-between items-center">
                    <div className="flex gap-2">
                        <div className="p-1.5 rounded-full bg-muted/70 border border-border text-foreground/60">
                            <Plus size={14} />
                        </div>
                        <div className="p-1.5 rounded-full bg-muted/70 border border-border text-foreground/60">
                            <Globe size={14} />
                        </div>
                    </div>

                    <div className="p-1.5 rounded-full bg-white text-black">
                        <ArrowUp size={14} strokeWidth={3} />
                    </div>
                </div>
            </div>
        </Card>
    )
}

// --- Main Section Component ---
export default function LiveDemoSection() {
    return (
        <section className="py-24 bg-background relative overflow-hidden" id="demo">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] pointer-events-none opacity-20 blur-[120px]"
                style={{ background: 'radial-gradient(circle, #3b82f6 0%, transparent 70%)' }} />

            <div className="mx-auto w-full max-w-3xl px-6 relative z-10">
                <h2 className="text-foreground text-balance text-3xl font-bold md:text-4xl font-heading">
                    <span className="text-foreground/50">See NitroChat In Action ,</span> Live AI Agent Demos
                </h2>

                <div className="mt-12 space-y-12">
                    {/* Visual Card with AI Illustration */}
                    <Card className="relative overflow-hidden p-0 border-border bg-muted/70">
                        <img
                            src="https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=2070&auto=format&fit=crop"
                            alt="Pizza background"
                            className="absolute inset-0 size-full object-cover opacity-30"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
                        <div className="relative m-auto max-w-sm p-4 sm:p-12">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5 }}
                            >
                                <AIAssistantIllustration />
                            </motion.div>
                        </div>
                    </Card>

                    {/* CTA Grid */}
                    <div className="grid sm:grid-cols-2 gap-6">
                        {/* CTA 1: Pizzaz.ai */}
                        <a
                            href="https://nitrochat-mcp-cloud-chat-69853e78-default.app.nitrocloud.ai/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group block p-6 rounded-2xl bg-muted/70 border border-border hover:bg-muted/90 transition-all duration-300 hover:border-border hover:-translate-y-1"
                        >
                            <div className="flex items-start justify-between mb-3">
                                <div className="p-2.5 rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-400 group-hover:scale-110 transition-transform">
                                    <Pizza size={22} />
                                </div>
                                <div className="p-1.5 rounded-full bg-muted/70 text-foreground/40 group-hover:text-foreground group-hover:bg-muted/90 transition-colors">
                                    <ArrowRight size={16} />
                                </div>
                            </div>
                            <h3 className="text-xl font-bold text-foreground mb-2 font-heading">Pizza.ai</h3>
                            <p className="text-foreground/50 text-sm leading-relaxed font-body">
                                A full-stack pizza ordering agent with interactive widgets, real-time menu browsing, and ordering capabilities.
                            </p>
                        </a>

                        {/* CTA 2: Pizzaz.ai Embed */}
                        <a
                            href="https://nitrochat-mcp-cloud-chat-69853e78-default.app.nitrocloud.ai/try-embed"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group block p-6 rounded-2xl bg-muted/70 border border-border hover:bg-muted/90 transition-all duration-300 hover:border-border hover:-translate-y-1"
                        >
                            <div className="flex items-start justify-between mb-3">
                                <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 group-hover:scale-110 transition-transform">
                                    <Layout size={22} />
                                </div>
                                <div className="p-1.5 rounded-full bg-muted/70 text-foreground/40 group-hover:text-foreground group-hover:bg-muted/90 transition-colors">
                                    <ArrowRight size={16} />
                                </div>
                            </div>
                            <h3 className="text-xl font-bold text-foreground mb-2 font-heading">Pizza.ai Embed</h3>
                            <p className="text-foreground/50 text-sm leading-relaxed font-body">
                                An embeddable pizza ordering assistant demonstrating NitroChat's widget embedding capabilities.
                            </p>
                            <div className="mt-3 inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-[10px] font-bold text-purple-300 uppercase tracking-widest">
                                Embedded Widget
                            </div>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}
