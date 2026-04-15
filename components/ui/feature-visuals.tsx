'use client';

import React from 'react';
import { motion } from 'framer-motion';

const brandBlue = '#187CF4';

const stagger = (i: number, base = 0.12) => ({ delay: base + i * 0.1, duration: 0.45, ease: "easeOut" as const });

const BlueDot = ({ className = "" }: { className?: string }) => (
    <div className={`h-2.5 w-2.5 rounded-full bg-[#187CF4]/80 shadow-[0_0_8px_rgba(24,124,244,0.22)] shrink-0 ${className}`} />
);

const Tag = ({ children, blue = false }: { children: React.ReactNode; blue?: boolean }) => (
    <span className={`rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.22em] ${blue
        ? 'border-[#187CF4]/15 bg-[#187CF4]/[0.04] text-[#187CF4]/80'
        : 'border-border bg-muted/90 dark:bg-white/[0.03] text-foreground/50'
        }`}>
        {children}
    </span>
);

export function SDKVisual() {
    return (
        <div className="w-full h-full bg-zinc-200/90 dark:bg-[#050505] flex items-center justify-center p-4 overflow-hidden">
            <div className="relative w-full h-full rounded-2xl border border-border bg-card dark:bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.01))] p-4">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(24,124,244,0.08),transparent_28%)] dark:bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.06),transparent_28%)]" />
                <div className="relative flex h-full flex-col justify-between">
                    <div className="flex items-center justify-between rounded-xl border border-border bg-background/40 px-4 py-2.5">
                        <span className="font-mono text-xs uppercase tracking-[0.24em] text-foreground/55">Decorators</span>
                        <Tag blue>type-safe</Tag>
                    </div>

                    <div className="relative mt-4 space-y-2.5">
                        {[
                            { decorator: "@Tool", desc: "Zod schemas" },
                            { decorator: "@Resource", desc: "data access" },
                            { decorator: "@Prompt", desc: "templates" },
                        ].map((item, i) => (
                            <motion.div
                                key={item.decorator}
                                initial={{ opacity: 0, x: -14 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={stagger(i)}
                                viewport={{ once: true }}
                                className="flex items-center gap-3 rounded-xl border border-border bg-muted/90 dark:bg-white/[0.03] px-4 py-3 shadow-[0_10px_25px_rgba(0,0,0,0.2)]"
                            >
                                <BlueDot />
                                <span className="font-mono text-sm font-bold text-foreground">{item.decorator}</span>
                                <motion.div className="flex-1 h-px bg-gradient-to-r from-foreground/25 to-transparent dark:from-white/20"
                                    initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }}
                                    transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                                    viewport={{ once: true }} style={{ transformOrigin: "left" }} />
                                <span className="font-mono text-[10px] uppercase tracking-widest text-foreground/40">{item.desc}</span>
                            </motion.div>
                        ))}
                    </div>

                    <div className="mt-3 flex gap-2">
                        {["NestJS-style", "auto-schema", "modular"].map((item, i) => (
                            <motion.div key={item}
                                initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={stagger(i, 0.4)}
                                viewport={{ once: true }}>
                                <Tag>{item}</Tag>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export function AuthVisual() {
    return (
        <div className="w-full h-full bg-zinc-200/90 dark:bg-[#050505] flex items-center justify-center p-4 overflow-hidden">
            <div className="relative w-full h-full rounded-2xl border border-border bg-card dark:bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.01))] p-4">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(24,124,244,0.08),transparent_32%)] dark:bg-[radial-gradient(circle_at_50%_30%,rgba(24,124,244,0.05),transparent_32%)]" />
                <div className="relative flex h-full flex-col justify-between">
                    <div className="flex items-center justify-between rounded-xl border border-border bg-background/40 px-4 py-2.5">
                        <span className="font-mono text-xs uppercase tracking-[0.24em] text-foreground/55">Security</span>
                        <Tag blue>compliant</Tag>
                    </div>

                    <div className="relative mt-4 flex items-center justify-center">
                        {/* Concentric security rings radiating outward */}
                        {[80, 120, 160].map((size, i) => (
                            <motion.div
                                key={size}
                                className="absolute rounded-full border border-[#187CF4]"
                                style={{ width: size, height: size }}
                                initial={{ opacity: 0, scale: 0.6 }}
                                whileInView={{ opacity: [0, 0.15 - i * 0.03, 0], scale: [0.6, 1, 1.15] }}
                                transition={{ duration: 3, repeat: Infinity, delay: i * 0.6, ease: "easeOut" }}
                                viewport={{ once: false }}
                            />
                        ))}

                        {/* Static faint ring */}
                        <div className="absolute w-[140px] h-[140px] rounded-full border border-border dark:border-white/[0.04]" />

                        {/* Lock icon */}
                        <motion.div
                            className="relative z-10 flex h-20 w-20 items-center justify-center rounded-2xl border-2 border-[#187CF4]/20 bg-[#187CF4]/[0.04] shadow-[0_0_24px_rgba(24,124,244,0.08)]"
                            animate={{ scale: [1, 1.04, 1] }}
                            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                        >
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-foreground" strokeWidth="2.2" strokeLinecap="round">
                                <rect x="5" y="11" width="14" height="10" rx="2" />
                                <path d="M7 11V7a5 5 0 0110 0v4" />
                                {/* Keyhole dot */}
                                <circle cx="12" cy="16" r="1.5" fill="currentColor" fillOpacity="0.5" stroke="none" />
                            </svg>
                        </motion.div>

                        {/* Small verified checkmark badges on the ring */}
                        {[
                            { x: "-70px", y: "-20px" },
                            { x: "70px", y: "-20px" },
                            { x: "-55px", y: "45px" },
                            { x: "55px", y: "45px" },
                        ].map((pos, i) => (
                            <motion.div
                                key={i}
                                className="absolute flex h-5 w-5 items-center justify-center rounded-full bg-[#187CF4]/10 border border-[#187CF4]/20"
                                style={{ left: `calc(50% + ${pos.x})`, top: `calc(50% + ${pos.y})`, transform: "translate(-50%, -50%)" }}
                                initial={{ opacity: 0, scale: 0 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.4 + i * 0.15, duration: 0.4, ease: "easeOut" }}
                                viewport={{ once: true }}
                            >
                                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#187CF4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M20 6L9 17l-5-5" />
                                </svg>
                            </motion.div>
                        ))}
                    </div>

                    <div className="mt-3 grid grid-cols-2 gap-2">
                        {[
                            { label: "JWT", tag: "auth" },
                            { label: "OAuth 2.1", tag: "PKCE" },
                            { label: "RBAC", tag: "roles" },
                            { label: "API Key", tag: "guard" },
                        ].map((item, i) => (
                            <motion.div key={item.label}
                                initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
                                transition={stagger(i, 0.25)} viewport={{ once: true }}
                                className="rounded-xl border border-border bg-muted/90 dark:bg-white/[0.03] px-3 py-2.5 shadow-[0_8px_20px_rgba(0,0,0,0.18)]"
                            >
                                <div className="flex items-center gap-2">
                                    <BlueDot />
                                    <span className="font-mono text-xs font-bold text-foreground">{item.label}</span>
                                </div>
                                <span className="mt-1 block font-mono text-[10px] uppercase tracking-widest text-foreground/40">{item.tag}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export function StudioVisual() {
    return (
        <div className="w-full h-full bg-zinc-200/90 dark:bg-[#050505] flex items-center justify-center p-4 overflow-hidden">
            <div className="relative w-full h-full rounded-2xl border border-border bg-card dark:bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.01))] p-4">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(24,124,244,0.1),transparent_30%)] dark:bg-[radial-gradient(circle_at_50%_20%,rgba(255,255,255,0.06),transparent_30%)]" />
                <div className="relative flex h-full flex-col justify-between">
                    <div className="flex items-center justify-between rounded-xl border border-border bg-background/40 px-4 py-2.5">
                        <span className="font-mono text-xs uppercase tracking-[0.24em] text-foreground/55">Ops Canvas</span>
                        <Tag blue>visual</Tag>
                    </div>

                    <div className="relative mt-4 flex-1 flex flex-col items-center">
                        <motion.div
                            className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#187CF4]/20 bg-[#187CF4]/[0.04] shadow-[0_0_18px_rgba(24,124,244,0.1)]"
                            initial={{ scale: 0.7, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.4 }} viewport={{ once: true }}
                        >
                            <span className="font-mono text-[11px] font-bold tracking-[0.25em] text-[#187CF4]/80">MCP</span>
                        </motion.div>

                        <motion.div
                            className="w-px h-6 border-l border-dashed border-border"
                            initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }}
                            transition={{ delay: 0.2, duration: 0.4 }}
                            viewport={{ once: true }}
                            style={{ transformOrigin: 'top' }}
                        />

                        <div className="relative z-10 grid grid-cols-3 gap-2 w-full">
                            {[
                                { label: "search", tag: "tool" },
                                { label: "query", tag: "resource" },
                                { label: "notify", tag: "prompt" },
                            ].map((node, i) => (
                                <motion.div key={node.label}
                                    initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
                                    transition={stagger(i, 0.3)} viewport={{ once: true }}
                                    className="rounded-xl border border-border bg-muted/90 dark:bg-white/[0.03] px-3 py-3 shadow-[0_10px_25px_rgba(0,0,0,0.18)]"
                                >
                                    <div className="flex items-center gap-1.5 mb-1">
                                        <motion.div
                                            className="h-2 w-2 rounded-full bg-foreground/50 dark:bg-white/80"
                                            animate={{ scale: [1, 1.4, 1], opacity: [0.4, 1, 0.4] }}
                                            transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                                        />
                                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/45">
                                            {node.tag}
                                        </span>
                                    </div>
                                    <span className="font-mono text-xs font-bold text-foreground">{node.label}</span>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    <div className="mt-3 flex gap-2">
                        {["inspector", "voice", "canvas"].map((item, i) => (
                            <motion.div key={item}
                                initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={stagger(i, 0.45)}
                                viewport={{ once: true }}>
                                <Tag>{item}</Tag>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export function ChatVisual() {
    return (
        <div className="w-full h-full bg-zinc-200/90 dark:bg-[#050505] flex items-center justify-center p-4 overflow-hidden">
            <div className="relative w-full h-full rounded-2xl border border-border bg-card dark:bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.01))] p-4">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_80%,rgba(24,124,244,0.08),transparent_28%)] dark:bg-[radial-gradient(circle_at_30%_80%,rgba(255,255,255,0.05),transparent_28%)]" />
                <div className="relative flex h-full flex-col justify-between">
                    <div className="flex items-center justify-between rounded-xl border border-border bg-background/40 px-4 py-2.5">
                        <span className="font-mono text-xs uppercase tracking-[0.24em] text-foreground/55">Chat UI</span>
                        <Tag blue>white-label</Tag>
                    </div>

                    <div className="relative mt-4 flex-1 space-y-3">
                        {/* AI message */}
                        <motion.div
                            initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }}
                            transition={stagger(0)} viewport={{ once: true }}
                            className="w-[75%] rounded-2xl rounded-tl-md border border-border bg-muted/90 dark:bg-white/[0.03] px-4 py-3 shadow-sm dark:shadow-[0_8px_20px_rgba(0,0,0,0.2)]"
                        >
                            <div className="flex items-center gap-2 mb-2">
                                <BlueDot />
                                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#187CF4]/70">assistant</span>
                            </div>
                            <div className="space-y-1.5">
                                <div className="h-2 w-[90%] rounded bg-foreground/10 dark:bg-white/8" />
                                <div className="h-2 w-[60%] rounded bg-foreground/8 dark:bg-white/6" />
                            </div>
                        </motion.div>

                        {/* User message */}
                        <motion.div
                            initial={{ opacity: 0, x: 12 }} whileInView={{ opacity: 1, x: 0 }}
                            transition={stagger(1)} viewport={{ once: true }}
                            className="ml-auto w-[65%] rounded-2xl rounded-tr-md border border-border dark:border-white/8 bg-muted/80 dark:bg-white/[0.02] px-4 py-3"
                        >
                            <div className="space-y-1.5">
                                <div className="h-2 w-[80%] rounded bg-muted/70" />
                                <div className="h-2 w-[95%] rounded bg-foreground/6 dark:bg-white/4" />
                            </div>
                        </motion.div>

                        {/* Tool call indicator */}
                        <motion.div
                            initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }}
                            transition={stagger(2, 0.3)} viewport={{ once: true }}
                            className="w-[75%] rounded-xl border border-[#187CF4]/12 bg-[#187CF4]/[0.03] px-4 py-2.5"
                        >
                            <div className="flex items-center gap-2">
                                <motion.div className="h-2 w-2 rounded-full bg-[#187CF4]/70"
                                    animate={{ opacity: [0.4, 1, 0.4] }}
                                    transition={{ duration: 1.5, repeat: Infinity }} />
                                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#187CF4]/60">tool: fetch_data</span>
                            </div>
                        </motion.div>
                    </div>

                    <div className="mt-3 flex gap-2">
                        {["streaming", "multi-provider", "branded"].map((item, i) => (
                            <motion.div key={item}
                                initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={stagger(i, 0.45)}
                                viewport={{ once: true }}>
                                <Tag>{item}</Tag>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export function CloudVisual() {
    return (
        <div className="w-full h-full bg-zinc-200/90 dark:bg-[#050505] flex items-center justify-center p-4 overflow-hidden">
            <div className="relative w-full h-full rounded-2xl border border-border bg-card dark:bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.01))] p-4">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,rgba(24,124,244,0.1),transparent_28%)] dark:bg-[radial-gradient(circle_at_70%_25%,rgba(255,255,255,0.06),transparent_28%)]" />
                <div className="relative flex h-full flex-col justify-between">
                    <div className="flex items-center justify-between rounded-xl border border-border bg-background/40 px-4 py-2.5">
                        <span className="font-mono text-xs uppercase tracking-[0.24em] text-foreground/55">Deploy</span>
                        <Tag blue>serverless</Tag>
                    </div>

                    <div className="relative mt-4 grid grid-cols-3 gap-2.5">
                        {[
                            { label: "API-A", status: "live", active: true },
                            { label: "DB-1", status: "idle", active: false },
                            { label: "WEB-X", status: "live", active: true },
                        ].map((pod, i) => (
                            <motion.div key={pod.label}
                                initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }}
                                transition={stagger(i)} viewport={{ once: true }}
                                className="rounded-xl border border-border bg-muted/90 dark:bg-white/[0.03] px-3 py-3 shadow-[0_10px_25px_rgba(0,0,0,0.2)]"
                            >
                                <div className="flex items-center gap-2 mb-1.5">
                                    <div className={`h-2 w-2 rounded-full ${pod.active ? 'bg-[#187CF4]/80 shadow-[0_0_6px_rgba(24,124,244,0.3)]' : 'bg-foreground/25 dark:bg-white/25'}`} />
                                    <span className="font-mono text-[10px] uppercase tracking-widest text-foreground/45">
                                        {pod.status}
                                    </span>
                                </div>
                                <span className="font-mono text-xs font-bold text-foreground">{pod.label}</span>
                            </motion.div>
                        ))}
                    </div>

                    <div className="mt-3 rounded-xl border border-border dark:border-white/8 bg-background/60 dark:bg-background/35 p-3 font-mono text-[10px] leading-relaxed text-foreground/45 space-y-0.5">
                        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.3 }} viewport={{ once: true }}>
                            <span className="text-[#27C93F]">✓</span> git push origin main
                        </motion.div>
                        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.4 }} viewport={{ once: true }}>
                            <span className="text-[#27C93F]">✓</span> Container built , 1.2s
                        </motion.div>
                        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.5 }} viewport={{ once: true }}>
                            <span className="text-[#187CF4]">→</span> https://api.nitro.cloud/v1
                        </motion.div>
                    </div>

                    <div className="mt-3 grid grid-cols-2 gap-2">
                        {[
                            { value: "<2s", label: "cold start" },
                            { value: "∞", label: "auto-scale" },
                        ].map((stat, i) => (
                            <motion.div key={stat.label}
                                initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }}
                                transition={stagger(i, 0.5)} viewport={{ once: true }}
                                className="rounded-xl border border-border bg-background/35 px-3 py-2"
                            >
                                <div className="font-mono text-sm font-bold text-[#187CF4]">{stat.value}</div>
                                <div className="font-mono text-[9px] uppercase tracking-widest text-foreground/40">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export function WidgetsVisual() {
    return (
        <div className="w-full h-full bg-zinc-200/90 dark:bg-[#050505] flex items-center justify-center p-4 overflow-hidden">
            <div className="relative w-full h-full rounded-2xl border border-border bg-card dark:bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.01))] p-4">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(24,124,244,0.08),transparent_28%)] dark:bg-[radial-gradient(circle_at_80%_70%,rgba(255,255,255,0.05),transparent_28%)]" />
                <div className="relative flex h-full flex-col justify-between">
                    <div className="flex items-center justify-between rounded-xl border border-border bg-background/40 px-4 py-2.5">
                        <span className="font-mono text-xs uppercase tracking-[0.24em] text-foreground/55">Widgets</span>
                        <Tag blue>react</Tag>
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-3">
                        {/* Telemetry card */}
                        <motion.div
                            initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
                            transition={stagger(0)} viewport={{ once: true }}
                            className="rounded-xl border border-border bg-muted/90 dark:bg-white/[0.03] p-3 shadow-[0_10px_25px_rgba(0,0,0,0.18)]"
                        >
                            <div className="flex items-center gap-2 mb-3">
                                <BlueDot />
                                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/45">telemetry</span>
                            </div>
                            <svg viewBox="0 0 100 40" className="w-full" fill="none">
                                <path d="M5 35 L25 22 L45 28 L65 12 L85 18 L95 8"
                                    stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.5" />
                                <motion.circle cx="65" cy="12" r="3" fill={brandBlue} fillOpacity="0.7"
                                    animate={{ scale: [1, 1.5, 1], opacity: [0.4, 1, 0.4] }}
                                    transition={{ duration: 2, repeat: Infinity }} />
                            </svg>
                        </motion.div>

                        {/* Action card */}
                        <motion.div
                            initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
                            transition={stagger(1)} viewport={{ once: true }}
                            className="rounded-xl border border-border bg-muted/90 dark:bg-white/[0.03] p-3 shadow-[0_10px_25px_rgba(0,0,0,0.18)]"
                        >
                            <div className="flex items-center gap-2 mb-3">
                                <div className="h-2.5 w-2.5 rounded-full bg-white/70 shrink-0" />
                                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/45">action</span>
                            </div>
                            <div className="space-y-2">
                                <div className="h-3 rounded bg-muted/70" />
                                <div className="h-3 rounded bg-muted/70" />
                                <div className="flex items-center justify-center rounded-full border border-border bg-white/[0.04] py-1.5">
                                    <span className="font-mono text-[10px] font-bold text-foreground/75 uppercase tracking-widest">approve</span>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    <motion.div
                        className="mt-3 rounded-xl border border-[#187CF4]/12 bg-[#187CF4]/[0.03] px-4 py-2.5"
                        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.4 }}
                        viewport={{ once: true }}
                    >
                        <div className="flex items-center gap-2">
                            <motion.div className="h-2 w-2 rounded-full bg-[#187CF4]/70"
                                animate={{ opacity: [0.4, 1, 0.4] }}
                                transition={{ duration: 1.5, repeat: Infinity }} />
                            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#187CF4]/60">rendering chart widget...</span>
                        </div>
                    </motion.div>

                    <div className="mt-3 flex gap-2">
                        {["charts", "forms", "dashboards"].map((item, i) => (
                            <motion.div key={item}
                                initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={stagger(i, 0.5)}
                                viewport={{ once: true }}>
                                <Tag>{item}</Tag>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
