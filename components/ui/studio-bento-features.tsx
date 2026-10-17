"use client";

import * as React from "react";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import {
    Wand2,
    Search,
    MessageSquare,
    Activity,
    FlaskConical,
    Store,
    Mic,
    Box,
    ShieldCheck,
    Workflow,
    ScrollText,
    Layers,
} from "lucide-react";

const brandBlue = "#187CF4";

const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.08, duration: 0.5, ease: "easeOut" },
    }),
};

const stagger = (i: number, base = 0.12) => ({
    delay: base + i * 0.1,
    duration: 0.45,
    ease: "easeOut" as const,
});

const BlueDot = ({ className = "" }: { className?: string }) => (
    <div className={`h-2.5 w-2.5 rounded-full bg-[#187CF4]/80 shadow-[0_0_8px_rgba(24,124,244,0.22)] shrink-0 ${className}`} />
);

const Tag = ({ children, blue = false }: { children: React.ReactNode; blue?: boolean }) => (
    <span className={`rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.22em] ${blue
            ? "border-[#187CF4]/15 bg-[#187CF4]/[0.04] text-[#187CF4]/80"
            : "border-border bg-white/[0.03] text-foreground/50"
        }`}>
        {children}
    </span>
);

/* ═══════════════════════════════════════════════════════════════
   ANIMATED VISUAL PANELS , same style as main landing page
   ═══════════════════════════════════════════════════════════════ */

const GenerateAppsVisual = () => (
    <div className="mt-6 w-full rounded-2xl border border-border bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.01))] p-4 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.04),transparent_28%)]" />
        <div className="relative flex flex-col gap-2.5">
            {[
                { endpoint: "GET /users", tool: "listUsers" },
                { endpoint: "POST /auth", tool: "authenticate" },
                { endpoint: "PUT /data", tool: "updateRecord" },
            ].map((item, i) => (
                <motion.div
                    key={item.endpoint}
                    initial={{ opacity: 0, x: -14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={stagger(i)}
                    viewport={{ once: true }}
                    className="flex items-center gap-3 rounded-xl border border-border bg-white/[0.03] px-3 py-2.5 shadow-[0_10px_25px_rgba(0,0,0,0.2)]"
                >
                    <BlueDot />
                    <span className="font-mono text-[10px] text-foreground/50">{item.endpoint}</span>
                    <motion.div
                        className="flex-1 h-px bg-gradient-to-r from-white/20 to-transparent"
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                        viewport={{ once: true }}
                        style={{ transformOrigin: "left" }}
                    />
                    <span className="font-mono text-[10px] font-bold text-[#187CF4]/70">{item.tool}</span>
                </motion.div>
            ))}
            <div className="flex gap-2 mt-1">
                {["auto-detect", "typesafe", "scaffold"].map((item, i) => (
                    <motion.div key={item} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={stagger(i, 0.4)} viewport={{ once: true }}>
                        <Tag>{item}</Tag>
                    </motion.div>
                ))}
            </div>
        </div>
    </div>
);

const InspectorVisual = () => (
    <div className="mt-4 w-full rounded-2xl border border-border bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.01))] p-4 overflow-hidden relative">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(255,255,255,0.04),transparent_30%)]" />
        <div className="relative flex flex-col gap-2">
            <div className="flex items-center justify-between rounded-xl border border-border bg-background/40 px-3 py-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-foreground/55">Schema</span>
                <Tag blue>browse</Tag>
            </div>
            <div className="mt-1 space-y-2 pl-2">
                {[
                    { label: "tools", count: 12, indent: 0 },
                    { label: "resources", count: 4, indent: 0 },
                    { label: "prompts", count: 8, indent: 0 },
                ].map((node, i) => (
                    <motion.div
                        key={node.label}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={stagger(i)}
                        viewport={{ once: true }}
                        className="flex items-center gap-2"
                    >
                        <motion.div
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: i === 0 ? brandBlue : "rgba(255,255,255,0.3)" }}
                            animate={i === 0 ? { scale: [1, 1.4, 1], opacity: [0.5, 1, 0.5] } : {}}
                            transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                        />
                        <span className="font-mono text-xs text-foreground/60">{node.label}</span>
                        <div className="flex-1 h-px bg-muted/70" />
                        <span className="font-mono text-[10px] text-foreground/30">{node.count}</span>
                    </motion.div>
                ))}
            </div>
        </div>
    </div>
);

const MarketplaceVisual = () => (
    <div className="mt-4 w-full rounded-2xl border border-border bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.01))] p-4 overflow-hidden relative">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(24,124,244,0.04),transparent_32%)]" />
        <div className="relative flex flex-col items-center">
            <motion.div
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#187CF4]/20 bg-[#187CF4]/[0.04]"
                initial={{ scale: 0.7, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.4 }}
                viewport={{ once: true }}
            >
                <span className="font-mono text-[9px] font-bold tracking-wider text-[#187CF4]/80">MCP</span>
            </motion.div>
            <motion.div
                className="w-px h-6 border-l border-dashed border-border"
                initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }}
                transition={{ delay: 0.2, duration: 0.4 }}
                viewport={{ once: true }}
                style={{ transformOrigin: 'top' }}
            />
            <div className="grid grid-cols-3 gap-2 w-full">
                {["GitHub", "Figma", "Linear"].map((svc, i) => (
                    <motion.div
                        key={svc}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={stagger(i, 0.3)}
                        viewport={{ once: true }}
                        className="rounded-xl border border-border bg-white/[0.03] px-2 py-2 text-center"
                    >
                        <span className="font-mono text-[10px] text-foreground/50">{svc}</span>
                    </motion.div>
                ))}
            </div>
        </div>
    </div>
);

const AIChatVisual = () => (
    <div className="mt-4 w-full rounded-2xl border border-border bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.01))] p-4 overflow-hidden relative">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_80%,rgba(255,255,255,0.04),transparent_28%)]" />
        <div className="relative space-y-2.5">
            <motion.div
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={stagger(0)}
                viewport={{ once: true }}
                className="w-[80%] rounded-2xl rounded-tl-md border border-border bg-white/[0.03] px-3 py-2.5"
            >
                <div className="flex items-center gap-2 mb-1.5">
                    <BlueDot />
                    <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#187CF4]/70">assistant</span>
                </div>
                <div className="space-y-1">
                    <div className="h-1.5 w-[90%] rounded bg-white/8" />
                    <div className="h-1.5 w-[60%] rounded bg-white/6" />
                </div>
            </motion.div>
            <motion.div
                initial={{ opacity: 0, x: 12 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={stagger(1)}
                viewport={{ once: true }}
                className="ml-auto w-[65%] rounded-2xl rounded-tr-md border border-white/8 bg-white/[0.02] px-3 py-2.5"
            >
                <div className="space-y-1">
                    <div className="h-1.5 w-[80%] rounded bg-muted/70" />
                    <div className="h-1.5 w-[95%] rounded bg-white/4" />
                </div>
            </motion.div>
            <motion.div
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={stagger(2, 0.3)}
                viewport={{ once: true }}
                className="w-[80%] rounded-xl border border-[#187CF4]/12 bg-[#187CF4]/[0.03] px-3 py-2"
            >
                <div className="flex items-center gap-2">
                    <motion.div
                        className="h-2 w-2 rounded-full bg-[#187CF4]/70"
                        animate={{ opacity: [0.4, 1, 0.4] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                    />
                    <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#187CF4]/60">tool: fetch_data</span>
                </div>
            </motion.div>
        </div>
    </div>
);

const OpsCanvasVisual = () => (
    <div className="mt-4 w-full rounded-2xl border border-border bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.01))] p-4 overflow-hidden relative">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(255,255,255,0.04),transparent_30%)]" />
        <div className="relative flex flex-col items-center">
            <motion.div
                className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[#187CF4]/20 bg-[#187CF4]/[0.04] shadow-[0_0_18px_rgba(24,124,244,0.08)]"
                initial={{ scale: 0.7, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.4 }}
                viewport={{ once: true }}
            >
                <span className="font-mono text-[9px] font-bold tracking-wider text-[#187CF4]/80">AI</span>
            </motion.div>
            <motion.div
                className="w-px h-5 border-l border-dashed border-border"
                initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }}
                transition={{ delay: 0.2, duration: 0.4 }}
                viewport={{ once: true }}
                style={{ transformOrigin: 'top' }}
            />
            <div className="grid grid-cols-3 gap-2 w-full">
                {[
                    { label: "search", tag: "tool" },
                    { label: "query", tag: "resource" },
                    { label: "notify", tag: "prompt" },
                ].map((node, i) => (
                    <motion.div
                        key={node.label}
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={stagger(i, 0.3)}
                        viewport={{ once: true }}
                        className="rounded-xl border border-border bg-white/[0.03] px-2 py-2.5 shadow-[0_10px_25px_rgba(0,0,0,0.18)]"
                    >
                        <div className="flex items-center gap-1.5 mb-1">
                            <motion.div
                                className="h-2 w-2 rounded-full bg-white/80"
                                animate={{ scale: [1, 1.4, 1], opacity: [0.4, 1, 0.4] }}
                                transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                            />
                            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-foreground/45">{node.tag}</span>
                        </div>
                        <span className="font-mono text-[10px] font-bold text-foreground">{node.label}</span>
                    </motion.div>
                ))}
            </div>
        </div>
    </div>
);

const TestCasesVisual = () => (
    <div className="mt-4 w-full rounded-2xl border border-border bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.01))] p-4 overflow-hidden relative">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,rgba(255,255,255,0.04),transparent_28%)]" />
        <div className="relative flex flex-col gap-2">
            {[
                { name: "auth.login", status: "pass", width: "w-full" },
                { name: "tools.list", status: "pass", width: "w-[90%]" },
                { name: "data.fetch", status: "run", width: "w-[65%]" },
            ].map((test, i) => (
                <motion.div
                    key={test.name}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={stagger(i)}
                    viewport={{ once: true }}
                    className="flex items-center gap-2"
                >
                    <div className={cn(
                        "h-2 w-2 rounded-full shrink-0",
                        test.status === "pass" ? "bg-muted/700" : "bg-[#187CF4]/70"
                    )} />
                    <span className="font-mono text-[10px] text-foreground/50 w-20 shrink-0">{test.name}</span>
                    <div className="flex-1 h-2 rounded-full bg-muted/70 overflow-hidden">
                        <motion.div
                            className={cn("h-full rounded-full", test.status === "pass" ? "bg-white/20" : "bg-[#187CF4]/40")}
                            initial={{ width: 0 }}
                            whileInView={{ width: "100%" }}
                            transition={{ delay: 0.2 + i * 0.15, duration: 0.6, ease: "easeOut" }}
                            viewport={{ once: true }}
                        />
                    </div>
                    <span className={cn(
                        "font-mono text-[9px] uppercase tracking-wider shrink-0",
                        test.status === "pass" ? "text-foreground/40" : "text-[#187CF4]/60"
                    )}>{test.status}</span>
                </motion.div>
            ))}
        </div>
    </div>
);

/* ═══════════════════════════════════════════════════════════════
   MINI VISUALS , for secondary feature cards (unchanged)
   ═══════════════════════════════════════════════════════════════ */

const VoiceWaveVisual = () => (
    <div className="flex items-end gap-[3px] h-8 mt-4">
        {[0.4, 0.7, 1, 0.6, 0.9, 0.5, 0.8, 1, 0.3, 0.7, 0.5, 0.9].map((h, i) => (
            <motion.div
                key={i}
                className="w-1 rounded-full bg-white/20"
                initial={{ height: `${h * 32}px` }}
                animate={{ height: [`${h * 32}px`, `${h * 16}px`, `${h * 32}px`] }}
                transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.08, ease: "easeInOut" }}
            />
        ))}
        <div className="ml-2 h-3 w-3 rounded-full bg-[#187CF4]/60 animate-pulse" />
    </div>
);

const WidgetBlocksVisual = () => (
    <div className="mt-4 w-full rounded-2xl border border-border bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.01))] p-3 overflow-hidden relative">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(255,255,255,0.05),transparent_28%)]" />
        <div className="relative flex flex-col gap-2.5">
            <div className="flex items-center justify-between rounded-lg border border-border bg-background/40 px-3 py-1.5">
                <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-foreground/55">Gallery</span>
                <Tag blue>live</Tag>
            </div>
            <div className="grid grid-cols-3 gap-2">
                {[
                    { label: "Chart", tag: "telemetry" },
                    { label: "Table", tag: "data" },
                    { label: "Map", tag: "geo" },
                ].map((widget, i) => (
                    <motion.div
                        key={widget.label}
                        className="rounded-lg border border-border bg-white/[0.03] p-2 shadow-[0_8px_20px_rgba(0,0,0,0.18)]"
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={stagger(i)}
                        viewport={{ once: true }}
                    >
                        <div className="flex items-center gap-1.5 mb-1.5">
                            <motion.div
                                className="h-1.5 w-1.5 rounded-full bg-[#187CF4]/80"
                                animate={{ scale: [1, 1.5, 1], opacity: [0.4, 1, 0.4] }}
                                transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                            />
                            <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-foreground/45">{widget.tag}</span>
                        </div>
                        <svg viewBox="0 0 60 20" className="w-full" fill="none">
                            <motion.path
                                d={i === 0 ? "M2 18 L15 10 L30 14 L45 4 L58 8" : i === 1 ? "M2 16 L20 6 L40 12 L58 4" : "M2 14 L15 8 L30 16 L45 6 L58 10"}
                                stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.4"
                                initial={{ pathLength: 0 }}
                                whileInView={{ pathLength: 1 }}
                                transition={{ delay: 0.2 + i * 0.15, duration: 0.8 }}
                                viewport={{ once: true }}
                            />
                            <motion.circle
                                cx={i === 0 ? "45" : i === 1 ? "40" : "45"}
                                cy={i === 0 ? "4" : i === 1 ? "12" : "6"}
                                r="2" fill={brandBlue} fillOpacity="0.7"
                                animate={{ scale: [1, 1.6, 1], opacity: [0.4, 1, 0.4] }}
                                transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
                            />
                        </svg>
                    </motion.div>
                ))}
            </div>
            <div className="flex flex-wrap gap-1.5">
                {["iframe", "fullscreen", "preview"].map((item, i) => (
                    <motion.div key={item} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={stagger(i, 0.4)} viewport={{ once: true }}>
                        <Tag>{item}</Tag>
                    </motion.div>
                ))}
            </div>
        </div>
    </div>
);

const SkillsFlowVisual = () => (
    <div className="mt-4 w-full rounded-2xl border border-border bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.01))] p-3 overflow-hidden relative">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.06),transparent_28%)]" />
        <div className="relative flex flex-col gap-2.5">
            <div className="flex items-center justify-between rounded-lg border border-border bg-background/40 px-3 py-1.5">
                <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-foreground/55">Workflow</span>
                <Tag blue>ordered</Tag>
            </div>
            <div className="relative">
                <div className="flex items-center justify-between">
                    {["Detect", "Plan", "Execute"].map((step, i) => (
                        <motion.div
                            key={step}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={stagger(i)}
                            viewport={{ once: true }}
                            className="rounded-lg border border-border bg-white/[0.03] px-2.5 py-2 shadow-[0_8px_20px_rgba(0,0,0,0.18)] z-10 relative"
                        >
                            <div className="flex items-center gap-1.5 mb-0.5">
                                <motion.div
                                    className="h-1.5 w-1.5 rounded-full"
                                    style={{ backgroundColor: i === 2 ? brandBlue : "rgba(255,255,255,0.5)" }}
                                    animate={{ scale: [1, 1.5, 1], opacity: [0.4, 1, 0.4] }}
                                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
                                />
                                <span className="font-mono text-[8px] uppercase tracking-widest text-foreground/40">step {i + 1}</span>
                            </div>
                            <span className="font-mono text-[9px] font-bold text-foreground">{step}</span>
                        </motion.div>
                    ))}
                </div>
                <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ top: 0, left: 0 }}>
                    {[
                        { x1: "22%", x2: "44%" },
                        { x1: "56%", x2: "78%" },
                    ].map((line, i) => (
                        <motion.line
                            key={i}
                            x1={line.x1} y1="50%" x2={line.x2} y2="50%"
                            stroke="white" strokeOpacity="0.15" strokeWidth="1.5" strokeDasharray="4 4"
                            initial={{ pathLength: 0 }}
                            whileInView={{ pathLength: 1 }}
                            transition={{ delay: 0.2 + i * 0.15, duration: 0.5 }}
                            viewport={{ once: true }}
                        />
                    ))}
                </svg>
            </div>
            <div className="flex flex-wrap gap-1.5">
                {["markdown", "multi-step", "enforced"].map((item, i) => (
                    <motion.div key={item} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={stagger(i, 0.4)} viewport={{ once: true }}>
                        <Tag>{item}</Tag>
                    </motion.div>
                ))}
            </div>
        </div>
    </div>
);

const MultiTabVisual = () => (
    <div className="mt-4 w-full rounded-2xl border border-border bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.01))] p-3 overflow-hidden relative">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(24,124,244,0.04),transparent_32%)]" />
        <div className="relative flex flex-col gap-2.5">
            <div className="flex items-center justify-between rounded-lg border border-border bg-background/40 px-3 py-1.5">
                <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-foreground/55">Sessions</span>
                <Tag blue>multi</Tag>
            </div>
            <div className="relative flex flex-col items-center">
                <motion.div
                    className="mb-1 flex h-8 w-8 items-center justify-center rounded-xl border border-[#187CF4]/20 bg-[#187CF4]/[0.04] shadow-[0_0_14px_rgba(24,124,244,0.08)]"
                    animate={{ scale: [1, 1.06, 1] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                >
                    <span className="font-mono text-[8px] font-bold tracking-wider text-[#187CF4]/80">ALL</span>
                </motion.div>
                <motion.div
                    className="w-px h-4 border-l border-dashed border-border"
                    initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }}
                    transition={{ delay: 0.2, duration: 0.4 }}
                    viewport={{ once: true }}
                    style={{ transformOrigin: 'top' }}
                />
                <div className="mt-3 grid grid-cols-3 gap-1.5">
                    {[
                        { label: "Proj A", count: "4 tools", active: false },
                        { label: "Proj B", count: "7 tools", active: false },
                        { label: "All", count: "14 total", active: true },
                    ].map((tab, i) => (
                        <motion.div
                            key={tab.label}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={stagger(i, 0.25)}
                            viewport={{ once: true }}
                            className="rounded-lg border border-border bg-white/[0.03] px-2 py-1.5 shadow-[0_8px_20px_rgba(0,0,0,0.18)]"
                        >
                            <div className="flex items-center gap-1 mb-0.5">
                                <motion.div
                                    className={cn("h-1.5 w-1.5 rounded-full", tab.active ? "bg-[#187CF4]/80" : "bg-white/30")}
                                    animate={tab.active ? { scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] } : {}}
                                    transition={{ duration: 2, repeat: Infinity }}
                                />
                                <span className="font-mono text-[8px] font-bold text-foreground">{tab.label}</span>
                            </div>
                            <span className="font-mono text-[7px] uppercase tracking-widest text-foreground/35">{tab.count}</span>
                        </motion.div>
                    ))}
                </div>
            </div>
            <div className="flex flex-wrap gap-1.5">
                {["tabs", "switcher", "aggregate"].map((item, i) => (
                    <motion.div key={item} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={stagger(i, 0.4)} viewport={{ once: true }}>
                        <Tag>{item}</Tag>
                    </motion.div>
                ))}
            </div>
        </div>
    </div>
);

const AuthLockVisual = () => (
    <div className="mt-4 w-full rounded-2xl border border-border bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.01))] p-3 overflow-hidden relative">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(24,124,244,0.05),transparent_32%)]" />
        <div className="relative flex flex-col gap-2.5">
            <div className="flex items-center justify-between rounded-lg border border-border bg-background/40 px-3 py-1.5">
                <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-foreground/55">Security</span>
                <Tag blue>compliant</Tag>
            </div>
            <div className="relative flex items-center justify-center py-3">
                {/* Concentric security rings */}
                {[40, 60, 80].map((size, i) => (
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
                <div className="absolute w-[70px] h-[70px] rounded-full border border-white/[0.04]" />
                <motion.div
                    className="relative z-10 flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#187CF4]/20 bg-[#187CF4]/[0.04] shadow-[0_0_18px_rgba(24,124,244,0.08)]"
                    animate={{ scale: [1, 1.06, 1] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
                        <rect x="5" y="11" width="14" height="10" rx="2" />
                        <path d="M7 11V7a5 5 0 0110 0v4" />
                        <circle cx="12" cy="16" r="1.5" fill="white" fillOpacity="0.5" stroke="none" />
                    </svg>
                </motion.div>
                {/* Checkmark badges */}
                {[
                    { x: "-38px", y: "-12px" },
                    { x: "38px", y: "-12px" },
                    { x: "-30px", y: "22px" },
                    { x: "30px", y: "22px" },
                ].map((pos, i) => (
                    <motion.div
                        key={i}
                        className="absolute flex h-4 w-4 items-center justify-center rounded-full bg-[#187CF4]/10 border border-[#187CF4]/20"
                        style={{ left: `calc(50% + ${pos.x})`, top: `calc(50% + ${pos.y})`, transform: 'translate(-50%, -50%)' }}
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.4 + i * 0.15, duration: 0.4, ease: "easeOut" }}
                        viewport={{ once: true }}
                    >
                        <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="#187CF4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M20 6L9 17l-5-5" />
                        </svg>
                    </motion.div>
                ))}
            </div>
            <div className="grid grid-cols-2 gap-1.5">
                {[
                    { label: "OAuth 2.1", tag: "PKCE" },
                    { label: "JWT", tag: "token" },
                    { label: "API Key", tag: "guard" },
                    { label: "Deep Link", tag: "desktop" },
                ].map((item, i) => (
                    <motion.div key={item.label}
                        initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }}
                        transition={stagger(i, 0.25)} viewport={{ once: true }}
                        className="rounded-lg border border-border bg-white/[0.03] px-2 py-1.5 shadow-[0_8px_20px_rgba(0,0,0,0.18)]"
                    >
                        <div className="flex items-center gap-1">
                            <BlueDot className="!h-1.5 !w-1.5" />
                            <span className="font-mono text-[8px] font-bold text-foreground">{item.label}</span>
                        </div>
                        <span className="font-mono text-[7px] uppercase tracking-widest text-foreground/35">{item.tag}</span>
                    </motion.div>
                ))}
            </div>
        </div>
    </div>
);

const LogsVisual = () => (
    <div className="mt-4 w-full rounded-2xl border border-border bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.01))] p-3 overflow-hidden relative">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,rgba(255,255,255,0.06),transparent_28%)]" />
        <div className="relative flex flex-col gap-2.5">
            <div className="flex items-center justify-between rounded-lg border border-border bg-background/40 px-3 py-1.5">
                <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-foreground/55">Logs</span>
                <Tag blue>live</Tag>
            </div>
            <div className="rounded-lg border border-white/8 bg-background/35 p-2 font-mono text-[9px] leading-relaxed text-foreground/45 space-y-1">
                {[
                    { level: "INFO", icon: "→", iconColor: "text-foreground/40", msg: "server.start()" },
                    { level: "WARN", icon: "⚠", iconColor: "text-yellow-500/50", msg: "retry attempt 2" },
                    { level: "OK", icon: "✓", iconColor: "text-[#27C93F]", msg: "tools.registered()" },
                ].map((line, i) => (
                    <motion.div
                        key={i}
                        className="flex items-center gap-1.5"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.2 + i * 0.12 }}
                        viewport={{ once: true }}
                    >
                        <span className={line.iconColor}>{line.icon}</span>
                        <span className="text-foreground/25">12:0{i}</span>
                        <span className="text-foreground/40">[{line.level}]</span>
                        <span className="text-foreground/30">{line.msg}</span>
                    </motion.div>
                ))}
                <motion.div
                    className="flex items-center gap-1.5"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    viewport={{ once: true }}
                >
                    <span className="text-[#187CF4]">→</span>
                    <span className="text-foreground/25">12:03</span>
                    <span className="text-[#187CF4]/60">[PING]</span>
                    <motion.span
                        className="text-[#187CF4]/40"
                        animate={{ opacity: [0.3, 0.8, 0.3] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                    >
                        health: OK , 12ms
                    </motion.span>
                </motion.div>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
                {[
                    { value: "12ms", label: "latency" },
                    { value: "100%", label: "uptime" },
                ].map((stat, i) => (
                    <motion.div key={stat.label}
                        initial={{ opacity: 0, y: 6 }} whileInView={{ opacity: 1, y: 0 }}
                        transition={stagger(i, 0.5)} viewport={{ once: true }}
                        className="rounded-lg border border-border bg-background/35 px-2 py-1.5"
                    >
                        <div className="flex items-center gap-1">
                            <motion.div
                                className="h-1.5 w-1.5 rounded-full bg-[#187CF4]/70"
                                animate={{ scale: [1, 1.4, 1], opacity: [0.5, 1, 0.5] }}
                                transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                            />
                            <span className="font-mono text-[9px] font-bold text-[#187CF4]/80">{stat.value}</span>
                        </div>
                        <span className="font-mono text-[7px] uppercase tracking-widest text-foreground/35">{stat.label}</span>
                    </motion.div>
                ))}
            </div>
        </div>
    </div>
);

/* ═══════════════════════════════════════════════════════════════
   BENTO CARDS , primary 6 (existing content + new visual panels)
   ═══════════════════════════════════════════════════════════════ */

const GenerateAppsCard = () => (
    <Card className="flex h-full flex-col border-border bg-background/40 backdrop-blur-sm">
        <CardHeader className="flex-1">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-muted/70 border border-border">
                <Wand2 className="h-6 w-6 text-foreground" />
            </div>
            <div className="flex items-center gap-2 mb-2">
                <CardTitle className="font-heading">Generate MCP Apps</CardTitle>
            </div>
            <CardDescription className="font-body text-foreground/60 text-sm leading-relaxed">
                Turn any REST API into a fully scaffolded MCP server. Paste a Swagger/OpenAPI URL or drop a Postman Collection , AI detects endpoints and generates typesafe MCP tools automatically.
            </CardDescription>
            <div className="mt-6 space-y-3">
                {[
                    { label: "Swagger / OpenAPI", desc: "Enter a URL, get a complete MCP project" },
                    { label: "Postman Import", desc: "Drag-drop Collection JSON (v2.0 / v2.1)" },
                    { label: "AI Tool Generation", desc: "Typesafe tools with auto-detected schemas" },
                    { label: "Instant Scaffold", desc: "Full NitroStack project, ready to run" },
                ].map((item) => (
                    <div key={item.label} className="flex items-start gap-3 text-sm">
                        <div className="mt-1 h-1.5 w-1.5 rounded-full bg-[#187CF4]/70 shrink-0" />
                        <div>
                            <span className="text-foreground font-medium">{item.label}</span>
                            <span className="text-foreground/40 ml-1">, {item.desc}</span>
                        </div>
                    </div>
                ))}
            </div>
            <GenerateAppsVisual />
        </CardHeader>
    </Card>
);

const InspectorCard = () => (
    <Card className="h-full border-border bg-background/40 backdrop-blur-sm">
        <CardContent className="flex h-full flex-col justify-between p-6">
            <div>
                <div className="flex items-center gap-2 mb-1">
                    <Search className="h-4 w-4 text-foreground/70" />
                    <CardTitle className="text-base font-medium font-heading">MCP Inspector</CardTitle>
                </div>
                <CardDescription className="font-body text-foreground/60 text-sm leading-relaxed">
                    Browse every tool, resource, prompt, and task your server exposes. Schema visualization, form-based execution, and widget preview , test your entire stack without writing a single test.
                </CardDescription>
            </div>
            <InspectorVisual />
            <div className="flex flex-wrap gap-1.5 mt-4">
                {["Tools", "Resources", "Prompts", "Tasks", "Canvas"].map((t) => (
                    <span key={t} className="px-2 py-0.5 rounded-full bg-muted/70 border border-border text-[11px] text-foreground/50 font-medium">
                        {t}
                    </span>
                ))}
            </div>
        </CardContent>
    </Card>
);

const MarketplaceCard = () => (
    <Card className="relative h-full w-full overflow-hidden border-border bg-background/40 backdrop-blur-sm">
        <div
            className="absolute inset-0 opacity-10"
            style={{
                backgroundImage: "radial-gradient(rgba(255,255,255,0.4) 1px, transparent 1px)",
                backgroundSize: "16px 16px",
            }}
        />
        <CardContent className="relative z-10 flex h-full flex-col justify-between p-6">
            <div>
                <div className="flex items-center gap-2 mb-1">
                    <Store className="h-4 w-4 text-foreground/70" />
                    <CardTitle className="text-base font-medium font-heading">Marketplace</CardTitle>
                </div>
                <CardDescription className="font-body text-foreground/60 text-sm leading-relaxed">
                    One-click connect to pre-built MCP servers for GitHub, Figma, Linear, Jira, Supabase, Vercel, and more.
                </CardDescription>
            </div>
            <MarketplaceVisual />
            <div className="flex flex-wrap gap-1.5 mt-4">
                {["1-Click", "Pre-built", "Verified"].map((t) => (
                    <span key={t} className="px-2 py-0.5 rounded-full bg-muted/70 border border-border text-[11px] text-foreground/50 font-medium">
                        {t}
                    </span>
                ))}
            </div>
        </CardContent>
    </Card>
);

const AIChatCard = () => (
    <Card className="h-full border-border bg-background/40 backdrop-blur-sm">
        <CardContent className="flex h-full flex-col justify-between p-6">
            <div className="flex items-start justify-between">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <MessageSquare className="h-4 w-4 text-foreground/70" />
                        <CardTitle className="text-base font-medium font-heading">AI Chat</CardTitle>
                    </div>
                    <CardDescription className="font-body text-foreground/60 text-sm leading-relaxed">
                        Conversational AI that invokes your MCP tools in real time. Streaming responses, multi-turn context, and automatic token optimization.
                    </CardDescription>
                </div>
            </div>
            <AIChatVisual />
            <div className="mt-4 flex items-center gap-3">
                <Badge variant="outline" className="border-border text-foreground/60 bg-muted/70 text-[10px]">
                    Gemini
                </Badge>
                <Badge variant="outline" className="border-border text-foreground/60 bg-muted/70 text-[10px]">
                    OpenAI
                </Badge>
                <Badge variant="outline" className="border-[#187CF4]/20 text-[#187CF4]/70 bg-[#187CF4]/5 text-[10px]">
                    Streaming
                </Badge>
            </div>
        </CardContent>
    </Card>
);

const OpsCanvasCard = () => (
    <Card className="h-full border-border bg-background/40 backdrop-blur-sm">
        <CardContent className="flex h-full flex-col justify-between p-6">
            <div>
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-muted/70 border border-border">
                    <Activity className="h-5 w-5 text-foreground/70" />
                </div>
                <CardTitle className="text-base font-medium font-heading">Ops Canvas</CardTitle>
                <CardDescription className="font-body text-foreground/60 text-sm leading-relaxed">
                    Visual React Flow graph of every AI decision , which tools, what order, how long. Per-turn token usage, latency metrics, and fullscreen debugging.
                </CardDescription>
            </div>
            <OpsCanvasVisual />
        </CardContent>
    </Card>
);

const TestCasesCard = () => (
    <Card className="h-full border-border bg-background/40 backdrop-blur-sm">
        <CardContent className="flex h-full flex-col justify-between p-6">
            <div>
                <div className="flex items-center gap-2 mb-1">
                    <FlaskConical className="h-4 w-4 text-foreground/70" />
                    <CardTitle className="text-base font-medium font-heading">Test Cases</CardTitle>
                    <Badge variant="outline" className="border-[#187CF4]/20 text-[#187CF4]/70 bg-[#187CF4]/5 text-[10px]">
                        AI Generator
                    </Badge>
                </div>
                <CardDescription className="font-body text-foreground/60 text-sm leading-relaxed max-w-lg">
                    Define scenarios with expected tool calls and arguments. AI auto-generates test suites from tool schemas. Run all, track pass/fail, inspect results , your MCP CI.
                </CardDescription>
            </div>
            <TestCasesVisual />
            <div className="flex items-center gap-2 mt-4">
                {["Pass", "Fail", "Run All"].map((label) => (
                    <span
                        key={label}
                        className={cn(
                            "px-2.5 py-1 rounded-md border text-[11px] font-medium",
                            label === "Pass" && "border-border bg-muted/70 text-foreground/60",
                            label === "Fail" && "border-border bg-muted/70 text-foreground/40",
                            label === "Run All" && "border-[#187CF4]/20 bg-[#187CF4]/5 text-[#187CF4]/70"
                        )}
                    >
                        {label}
                    </span>
                ))}
            </div>
        </CardContent>
    </Card>
);

/* ═══════════════════════════════════════════════════════════════
   SECONDARY FEATURE CARD (with mini diagram) , unchanged
   ═══════════════════════════════════════════════════════════════ */

interface FeatureCardProps {
    icon: React.ReactNode;
    title: string;
    description: string;
    visual: React.ReactNode;
}

const FeatureCard = ({ icon, title, description, visual }: FeatureCardProps) => (
    <Card className="h-full border-border bg-background/40 backdrop-blur-sm">
        <CardContent className="flex h-full flex-col justify-between p-6">
            <div>
                <div className="flex items-center gap-2 mb-1">
                    {icon}
                    <CardTitle className="text-base font-medium font-heading">{title}</CardTitle>
                </div>
                <CardDescription className="font-body text-foreground/60 text-sm leading-relaxed">
                    {description}
                </CardDescription>
            </div>
            {visual}
        </CardContent>
    </Card>
);

/* ═══════════════════════════════════════════════════════════════
   MAIN EXPORT
   ═══════════════════════════════════════════════════════════════ */

export function StudioBentoFeatures() {
    return (
        <div className="w-full max-w-7xl mx-auto px-6 py-16 lg:py-24">
            {/* Section Header */}
            <div className="mb-16 text-center space-y-4">
                <Badge variant="outline" className="bg-muted/70 text-foreground border-border px-4 py-1 rounded-full text-sm font-bold">
                    Features
                </Badge>
                <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground font-heading">
                    Everything You Need to Build MCP
                </h2>
                <p className="text-lg text-foreground/50 max-w-2xl mx-auto font-body">
                    From API-to-MCP generation to visual debugging , every tool built for developers who ship production MCP servers.
                </p>
            </div>

            {/* Unified Bento Grid , all 12 features */}
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                className="grid w-full grid-cols-1 gap-6 md:grid-cols-12 auto-rows-[minmax(220px,auto)]"
            >
                {/* Row 1-3: GenerateApps (tall left, col 1-4, row 1-3) */}
                <motion.div custom={0} variants={fadeUp} className="md:col-span-4 md:row-span-3">
                    <GenerateAppsCard />
                </motion.div>

                {/* Row 1: Inspector (col 5-8) */}
                <motion.div custom={1} variants={fadeUp} className="md:col-span-4 md:row-span-1">
                    <InspectorCard />
                </motion.div>

                {/* Row 1: Marketplace (col 9-12) */}
                <motion.div custom={2} variants={fadeUp} className="md:col-span-4 md:row-span-1">
                    <MarketplaceCard />
                </motion.div>

                {/* Row 2: AIChat (col 5-8) */}
                <motion.div custom={3} variants={fadeUp} className="md:col-span-4 md:row-span-1">
                    <AIChatCard />
                </motion.div>

                {/* Row 2: OpsCanvas (col 9-12) */}
                <motion.div custom={4} variants={fadeUp} className="md:col-span-4 md:row-span-1">
                    <OpsCanvasCard />
                </motion.div>

                {/* Row 3: TestCases (col 5-12, wide) */}
                <motion.div custom={5} variants={fadeUp} className="md:col-span-8 md:row-span-1">
                    <TestCasesCard />
                </motion.div>

                {/* Row 4: Voice Mode */}
                <motion.div custom={6} variants={fadeUp} className="md:col-span-4 md:row-span-1">
                    <FeatureCard
                        icon={<Mic className="h-4 w-4 text-foreground/70" />}
                        title="Voice Mode"
                        description="Full speech-to-text and ElevenLabs text-to-speech in 7 languages. Hands-free MCP development with a voice orb UI."
                        visual={<VoiceWaveVisual />}
                    />
                </motion.div>

                {/* Row 4: Widget System */}
                <motion.div custom={7} variants={fadeUp} className="md:col-span-4 md:row-span-1">
                    <FeatureCard
                        icon={<Box className="h-4 w-4 text-foreground/70" />}
                        title="Widget System"
                        description="Custom UI components rendered from tool outputs inside isolated iframes. Widget gallery with live preview and fullscreen expansion."
                        visual={<WidgetBlocksVisual />}
                    />
                </motion.div>

                {/* Row 4: Skills */}
                <motion.div custom={8} variants={fadeUp} className="md:col-span-4 md:row-span-1">
                    <FeatureCard
                        icon={<Workflow className="h-4 w-4 text-foreground/70" />}
                        title="Skills"
                        description="Markdown-based instruction sets that guide AI through multi-step, multi-tool workflows with enforced ordering."
                        visual={<SkillsFlowVisual />}
                    />
                </motion.div>

                {/* Row 5: Multi-Project Tabs */}
                <motion.div custom={9} variants={fadeUp} className="md:col-span-4 md:row-span-1">
                    <FeatureCard
                        icon={<Layers className="h-4 w-4 text-foreground/70" />}
                        title="Multi-Project Tabs"
                        description="Connect to multiple MCP servers simultaneously. Independent sessions, project switcher, and &quot;All&quot; mode aggregate tools across your entire stack."
                        visual={<MultiTabVisual />}
                    />
                </motion.div>

                {/* Row 5: Authentication */}
                <motion.div custom={10} variants={fadeUp} className="md:col-span-4 md:row-span-1">
                    <FeatureCard
                        icon={<ShieldCheck className="h-4 w-4 text-foreground/70" />}
                        title="Authentication"
                        description="Full OAuth 2.1 with PKCE, dynamic client registration, JWT tokens, and API key support. Desktop deep linking for seamless flows."
                        visual={<AuthLockVisual />}
                    />
                </motion.div>

                {/* Row 5: Real-Time Logs & Health */}
                <motion.div custom={11} variants={fadeUp} className="md:col-span-4 md:row-span-1">
                    <FeatureCard
                        icon={<ScrollText className="h-4 w-4 text-foreground/70" />}
                        title="Real-Time Logs & Health"
                        description="SSE-based live log streaming with level filtering, auto-scroll, and export. Health checks with auto-refresh and ping testing."
                        visual={<LogsVisual />}
                    />
                </motion.div>
            </motion.div>
        </div>
    );
}
