"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { EyebrowPill } from '@/components/ui/eyebrow-pill';
import {
    Zap,
    TrendingDown,
    ShieldAlert,
    Cpu,
    CheckCircle2,
    XCircle,
    Copy,
    Check,
    Clock,
    Flame
} from 'lucide-react';

interface MetricCardProps {
    value: string;
    suffix?: string;
    label: string;
    description: string;
    icon: React.ReactNode;
}

/* Open stat item: hairline top rule instead of a boxed card (keeps the band light). */
function MetricCard({ value, suffix, label, description, icon }: MetricCardProps) {
    return (
        <div className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-x-4 border-t border-foreground/10 pt-5 sm:block dark:border-white/10">
            <div className="flex items-baseline gap-1">
                <span className="font-poppins text-3xl font-bold leading-none tracking-[-0.03em] text-foreground tabular-nums sm:text-4xl">
                    {value}
                </span>
                {suffix && <span className="font-poppins text-sm font-semibold text-foreground/60 sm:text-base dark:text-white/60">{suffix}</span>}
            </div>
            <div className="sm:mt-4">
                <p className="flex items-center gap-2 font-poppins text-sm font-semibold text-foreground">
                    <span className="inline-flex shrink-0 text-[#187CF4] dark:text-[#9BD0FF] [&_svg]:h-4 [&_svg]:w-4" aria-hidden>{icon}</span>
                    {label}
                </p>
                <p className="mt-1.5 font-poppins text-[13px] leading-relaxed text-foreground/60 dark:text-white/60">
                    {description}
                </p>
            </div>
        </div>
    );
}

export default function CodeModeShowcase() {
    const [activeComparison, setActiveComparison] = useState<'codemode' | 'traditional'>('codemode');
    const [copied, setCopied] = useState(false);

    const sampleScript = `// Model writes JS; NitroStack evaluates in QuickJS WASM sandbox
async function executePipeline() {
  // 1. In-memory micro-tool execution (zero network latency)
  const items = await callTool('inventory_check_stock', { warehouseId: 'W-9' });
  
  // 2. Filter & aggregate without sending intermediate payloads to the model
  const urgent = items.records.filter(i => i.qty < i.reorderThreshold);
  const audit = await callTool('finance_audit_ledger', {
    skus: urgent.map(u => u.sku)
  });

  // 3. Return ONLY the computed insight to the agent
  return {
    reorderCount: urgent.length,
    estimatedCost: audit.totalProjectedCost,
    recommendedBatchId: audit.batchReference
  };
}

return await executePipeline();`;

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(sampleScript);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            // clipboard fallback
        }
    };

    return (
        <section className="relative w-full bg-background py-14 sm:py-20 lg:py-24 border-t border-border/40" id="code-mode">
            <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6">
                {/* Header */}
                <div className="mx-auto mb-10 flex max-w-3xl flex-col items-center text-center sm:mb-12">
                    <EyebrowPill icon={<Flame />}>Flagship Innovation &bull; Code Mode</EyebrowPill>
                    <h2 className="mt-5 text-balance font-poppins text-3xl font-bold leading-tight tracking-[-0.03em] text-foreground sm:text-4xl">
                        Zero Network Bloat. <span className="text-[#187CF4] dark:text-sky-blue">Up to 98% Fewer Tokens.</span> Pure Execution.
                    </h2>
                    <p className="mt-4 max-w-2xl font-poppins text-sm leading-relaxed text-foreground/60 sm:text-base dark:text-white/60">
                        Traditional MCP forces models to ingest hundreds of tool schemas and hop through serialized network round-trips. Code Mode transforms this: an in-memory QuickJS WebAssembly sandbox where AI models write and execute orchestration scripts atomically.
                    </p>
                </div>

                {/* Efficiency Numbers Grid */}
                <div className="mb-12 grid grid-cols-1 gap-y-6 sm:mb-16 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-10 lg:grid-cols-4">
                    <MetricCard
                        value="98%"
                        label="Up to 98% Reduction"
                        description="Collapses 100+ raw tool schemas (15,000–40,000 tokens) down to 3 meta-tools (~300 tokens)."
                        icon={<TrendingDown className="w-5 h-5" />}
                    />
                    <MetricCard
                        value="1"
                        suffix="Round-Trip"
                        label="Single Network Hop"
                        description="Chains multi-step pipelines in a single atomic request instead of 6+ serialized HTTP calls over the wire."
                        icon={<Zap className="w-5 h-5" />}
                    />
                    <MetricCard
                        value="<20"
                        suffix="ms"
                        label="In-Memory Speed"
                        description="Tools resolve in-memory inside the pre-warmed worker pool with zero HTTP serialization latency."
                        icon={<Clock className="w-5 h-5" />}
                    />
                    <MetricCard
                        value="128"
                        suffix="MB"
                        label="Sandboxed Safety"
                        description="Strict WebAssembly memory caps, 15s CPU timeout, and zero Node.js/system API leakage."
                        icon={<ShieldAlert className="w-5 h-5" />}
                    />
                </div>

                {/* Interactive Architectural Comparison */}
                <div className="overflow-hidden rounded-2xl border border-foreground/10 bg-foreground/[0.02] dark:border-white/10 dark:bg-white/[0.02]">
                    {/* View Switcher Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 md:p-7 border-b border-foreground/10 dark:border-white/10">
                        <div>
                            <h3 className="!text-lg md:!text-xl !leading-snug font-bold font-poppins text-foreground flex items-center gap-2">
                                <Cpu className="w-5 h-5 shrink-0 text-[#187CF4] dark:text-[#9BD0FF]" />
                                Interactive Architecture Comparison
                            </h3>
                            <p className="text-[13px] md:text-sm text-foreground/60 dark:text-white/60 font-poppins mt-1">
                                See how Code Mode transforms multi-step AI tool interactions in real numbers.
                            </p>
                        </div>

                        {/* Toggle Buttons */}
                        <div className="flex items-center gap-1.5 p-1 bg-background/80 rounded-xl border border-border/80 self-start sm:self-auto">
                            <button
                                type="button"
                                onClick={() => setActiveComparison('codemode')}
                                className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-poppins transition-all cursor-pointer flex items-center gap-1.5 ${
                                    activeComparison === 'codemode'
                                        ? 'bg-primary text-primary-foreground shadow-sm'
                                        : 'text-muted-foreground hover:text-foreground'
                                }`}
                            >
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                <span>NitroStack Code Mode</span>
                            </button>
                            <button
                                type="button"
                                onClick={() => setActiveComparison('traditional')}
                                className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-poppins transition-all cursor-pointer flex items-center gap-1.5 ${
                                    activeComparison === 'traditional'
                                        ? 'bg-rose-500/10 text-rose-400 border border-rose-500/30'
                                        : 'text-muted-foreground hover:text-foreground'
                                }`}
                            >
                                <XCircle className="w-3.5 h-3.5" />
                                <span>Traditional MCP</span>
                            </button>
                        </div>
                    </div>

                    {/* Comparison Body */}
                    <div className="p-5 md:p-7">
                        <AnimatePresence mode="wait">
                            {activeComparison === 'codemode' ? (
                                <motion.div
                                    key="codemode"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ duration: 0.25 }}
                                    className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
                                >
                                    {/* Left: Code Script Preview */}
                                    <div className="lg:col-span-7 rounded-xl border border-border/70 bg-[#0B0D13] p-4 md:p-5 font-mono text-xs md:text-sm overflow-hidden">
                                        <div className="flex items-center justify-between pb-3 mb-3 border-b border-border/60 text-muted-foreground text-xs">
                                            <span className="flex items-center gap-2 text-[#9BD0FF]">
                                                <span className="w-2 h-2 rounded-full bg-[#05A3FD]" />
                                                orchestrate.sandbox.js (QuickJS WASM)
                                            </span>
                                            <button
                                                type="button"
                                                onClick={handleCopy}
                                                className="hover:text-foreground flex items-center gap-1 text-[11px] cursor-pointer"
                                            >
                                                {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                                                <span>{copied ? 'Copied' : 'Copy'}</span>
                                            </button>
                                        </div>
                                        <pre className="text-white/80 leading-relaxed overflow-x-auto whitespace-pre">
                                            <code>{sampleScript}</code>
                                        </pre>
                                    </div>

                                    {/* Right: Execution Flow Stats */}
                                    <div className="lg:col-span-5 flex flex-col gap-5">
                                        <div className="border-l-2 border-emerald-500/60 pl-4">
                                            <div className="flex items-center gap-2 text-emerald-400 font-bold font-poppins text-sm mb-1">
                                                <CheckCircle2 className="w-4 h-4" />
                                                Atomic 1-Round-Trip Execution
                                            </div>
                                            <p className="text-[13px] leading-relaxed text-foreground/60 dark:text-white/60 font-poppins">
                                                The model searches tools with <code className="text-emerald-400">search</code>, fetches parameter schemas with <code className="text-emerald-400">get_schema</code>, and dispatches the script to <code className="text-emerald-400">execute</code>.
                                            </p>
                                        </div>

                                        <div className="divide-y divide-foreground/10 border-y border-foreground/10 font-poppins dark:divide-white/10 dark:border-white/10">
                                            <div className="flex items-center justify-between gap-4 py-3 text-xs sm:text-[13px]">
                                                <span className="text-foreground/60 dark:text-white/60">Context Tokens Used</span>
                                                <span className="text-right font-mono font-bold text-emerald-500 dark:text-emerald-400">~320 tokens (-98%)</span>
                                            </div>
                                            <div className="flex items-center justify-between gap-4 py-3 text-xs sm:text-[13px]">
                                                <span className="text-foreground/60 dark:text-white/60">Network Round-Trips</span>
                                                <span className="text-right font-mono font-bold text-emerald-500 dark:text-emerald-400">1 Atomic Call (vs. 6+)</span>
                                            </div>
                                            <div className="flex items-center justify-between gap-4 py-3 text-xs sm:text-[13px]">
                                                <span className="text-foreground/60 dark:text-white/60">Intermediate Data On Wire</span>
                                                <span className="text-right font-mono font-bold text-emerald-500 dark:text-emerald-400">0 KB (Kept in sandbox)</span>
                                            </div>
                                            <div className="flex items-center justify-between gap-4 py-3 text-xs sm:text-[13px]">
                                                <span className="text-foreground/60 dark:text-white/60">Execution Latency</span>
                                                <span className="text-right font-mono font-bold text-emerald-500 dark:text-emerald-400">18 ms (In-memory worker)</span>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-2 text-xs text-muted-foreground font-poppins pt-2">
                                            <ShieldAlert className="w-4 h-4 text-primary shrink-0" />
                                            <span>Guest runtime has zero access to <code className="text-primary">process</code>, <code className="text-primary">fs</code>, or native sockets.</span>
                                        </div>
                                    </div>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="traditional"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ duration: 0.25 }}
                                    className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
                                >
                                    {/* Left: Chatty Round-Trip Trace */}
                                    <div className="lg:col-span-7 rounded-xl border border-border/70 bg-[#0B0D13] p-4 md:p-5 font-mono text-xs overflow-hidden">
                                        <div className="pb-3 mb-3 border-b border-border/60 text-rose-400 font-semibold flex items-center gap-2">
                                            <span className="w-2 h-2 rounded-full bg-rose-400" />
                                            Traditional Serialized Wire Trace
                                        </div>
                                        <div className="divide-y divide-white/10 text-white/60">
                                            <div className="py-2 text-rose-300">
                                                1. tools/list &rarr; Server sends 120 schemas <span className="font-bold">(+38,400 tokens in prompt)</span>
                                            </div>
                                            <div className="py-2">
                                                2. tools/call: inventory_check_stock &rarr; Network latency: 95ms
                                            </div>
                                            <div className="py-2 text-rose-300">
                                                3. Response returns 450 raw records <span className="font-bold">(+12,200 tokens wire bloat)</span>
                                            </div>
                                            <div className="py-2">
                                                4. tools/call: finance_audit_ledger &rarr; Network latency: 110ms
                                            </div>
                                            <div className="py-2">
                                                5. tools/call: finance_format_report &rarr; Network latency: 85ms
                                            </div>
                                        </div>
                                    </div>

                                    {/* Right: Overhead Analysis */}
                                    <div className="lg:col-span-5 flex flex-col gap-5">
                                        <div className="border-l-2 border-rose-500/60 pl-4">
                                            <div className="flex items-center gap-2 text-rose-400 font-bold font-poppins text-sm mb-1">
                                                <XCircle className="w-4 h-4" />
                                                Severe Context &amp; Network Tax
                                            </div>
                                            <p className="text-[13px] leading-relaxed text-foreground/60 dark:text-white/60 font-poppins">
                                                Every intermediate step travels back through the LLM context window, burning API budget, multiplying latency, and increasing model hallucinations.
                                            </p>
                                        </div>

                                        <div className="divide-y divide-foreground/10 border-y border-foreground/10 font-poppins dark:divide-white/10 dark:border-white/10">
                                            <div className="flex items-center justify-between gap-4 py-3 text-xs sm:text-[13px]">
                                                <span className="text-foreground/60 dark:text-white/60">Context Tokens Used</span>
                                                <span className="text-right font-mono font-bold text-rose-500 dark:text-rose-400">~38,400+ tokens</span>
                                            </div>
                                            <div className="flex items-center justify-between gap-4 py-3 text-xs sm:text-[13px]">
                                                <span className="text-foreground/60 dark:text-white/60">Network Round-Trips</span>
                                                <span className="text-right font-mono font-bold text-rose-500 dark:text-rose-400">6 Serialized Round-Trips</span>
                                            </div>
                                            <div className="flex items-center justify-between gap-4 py-3 text-xs sm:text-[13px]">
                                                <span className="text-foreground/60 dark:text-white/60">Intermediate Wire Payload</span>
                                                <span className="text-right font-mono font-bold text-rose-500 dark:text-rose-400">~180 KB JSON transfer</span>
                                            </div>
                                            <div className="flex items-center justify-between gap-4 py-3 text-xs sm:text-[13px]">
                                                <span className="text-foreground/60 dark:text-white/60">Cumulative Latency</span>
                                                <span className="text-right font-mono font-bold text-rose-500 dark:text-rose-400">~420 ms</span>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Footer Explainer Bar */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-4 sm:px-6 border-t border-foreground/10 text-xs font-poppins dark:border-white/10">
                        <span className="text-foreground/60 dark:text-white/60">
                            Scaffold a Code Mode server immediately with our dedicated preset:
                        </span>
                        <div className="flex min-w-0 max-w-full items-center gap-2 overflow-x-auto whitespace-nowrap font-mono text-xs bg-background/80 px-3 py-2 rounded-lg border border-border/80 text-foreground">
                            <span className="text-muted-foreground/60">$</span>
                            <span>npx @nitrostack/cli init my-orchestrator --preset code-mode</span>
                        </div>
                    </div>
                </div>

                {/* 3 Synthetic Meta-Tools Highlights */}
                <div className="mt-12 grid grid-cols-1 gap-y-6 sm:mt-16 md:grid-cols-3 md:gap-x-10">
                    <div className="border-t border-foreground/10 pt-5 dark:border-white/10">
                        <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg border border-foreground/10 bg-foreground/[0.04] font-mono text-xs font-bold text-[#187CF4] dark:border-white/10 dark:bg-white/[0.05] dark:text-[#9BD0FF]">
                            01
                        </div>
                        <h4 className="font-mono font-bold text-foreground text-sm mb-1.5">search(query)</h4>
                        <p className="text-[13px] text-foreground/60 dark:text-white/60 font-poppins leading-relaxed">
                            Queries tool catalog keywords and descriptions without returning bulky schemas. The model discovers relevant tools dynamically on demand.
                        </p>
                    </div>

                    <div className="border-t border-foreground/10 pt-5 dark:border-white/10">
                        <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg border border-foreground/10 bg-foreground/[0.04] font-mono text-xs font-bold text-[#187CF4] dark:border-white/10 dark:bg-white/[0.05] dark:text-[#9BD0FF]">
                            02
                        </div>
                        <h4 className="font-mono font-bold text-foreground text-sm mb-1.5">get_schema(tool_names)</h4>
                        <p className="text-[13px] text-foreground/60 dark:text-white/60 font-poppins leading-relaxed">
                            Fetches exact Zod or Pydantic parameter schemas only for the specific tools needed for the pending workflow script.
                        </p>
                    </div>

                    <div className="border-t border-foreground/10 pt-5 dark:border-white/10">
                        <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg border border-foreground/10 bg-foreground/[0.04] font-mono text-xs font-bold text-[#187CF4] dark:border-white/10 dark:bg-white/[0.05] dark:text-[#9BD0FF]">
                            03
                        </div>
                        <h4 className="font-mono font-bold text-foreground text-sm mb-1.5">execute(script)</h4>
                        <p className="text-[13px] text-foreground/60 dark:text-white/60 font-poppins leading-relaxed">
                            Evaluates JavaScript in the isolated QuickJS WebAssembly worker. Executes in-memory tool chains and returns only the final computed summary.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
