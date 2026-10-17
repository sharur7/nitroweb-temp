"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

export default function CloudPin() {
    const [transform, setTransform] = useState(
        "translate(-50%,-50%) rotateX(0deg)"
    );

    const onMouseEnter = () => {
        setTransform("translate(-50%,-50%) rotateX(40deg) scale(0.8)");
    };
    const onMouseLeave = () => {
        setTransform("translate(-50%,-50%) rotateX(0deg) scale(1)");
    };

    return (
        <div
            className="relative group/pin z-50 h-full w-full cursor-default overflow-hidden bg-background"
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
        >
            {/* Card with perspective */}
            <div
                style={{
                    perspective: "1000px",
                    transform: "rotateX(70deg) translateZ(0deg)",
                }}
                className="absolute left-1/2 top-1/2 ml-[0.09375rem] mt-4 -translate-x-1/2 -translate-y-1/2 scale-[0.4] min-[380px]:scale-[0.48] sm:scale-[0.85] md:scale-[0.7] lg:scale-[0.95] xl:scale-100"
            >
                <div
                    style={{ transform }}
                    className="absolute left-1/2 top-1/2 flex items-start justify-start overflow-hidden rounded-2xl border-2 border-white/30 bg-background p-4 shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_0_34px_rgba(255,255,255,0.08),0_8px_16px_rgb(0_0_0/0.4)] transition duration-700 group-hover/pin:border-border/500 group-hover/pin:shadow-[0_0_0_1px_rgba(255,255,255,0.12),0_0_42px_rgba(255,255,255,0.12),0_8px_16px_rgb(0_0_0/0.4)]"
                >
                    <div className="relative z-50">
                        <div className="flex flex-col p-4 tracking-tight text-slate-100/50 w-[28rem] h-[28rem]">
                            {/* Header */}
                            <div className="flex items-center gap-2">
                                <div className="size-2.5 rounded-full bg-[#27C93F] animate-pulse" />
                                <div className="text-[11px] text-foreground/50 font-mono">NitroCloud Deploy</div>
                            </div>

                            {/* Content */}
                            <div className="flex-1 mt-4 space-y-3">
                                <div className="space-y-1">
                                    <div className="text-[10px] text-foreground/40 uppercase tracking-widest">Deployment</div>
                                    <div className="text-lg font-semibold text-foreground">Production</div>
                                    <div className="flex items-center gap-1.5">
                                        <div className="size-1.5 rounded-full bg-[#27C93F]" />
                                        <span className="text-[11px] text-[#27C93F]">Live , 99.99% uptime</span>
                                    </div>
                                </div>

                                {/* Stats */}
                                <div className="grid grid-cols-2 gap-2">
                                    <div className="rounded-lg border border-border/50 bg-white/[0.02] px-2.5 py-1.5">
                                        <div className="text-lg font-bold text-[#187CF4]">&lt;2s</div>
                                        <div className="text-[9px] text-foreground/40">Cold Start</div>
                                    </div>
                                    <div className="rounded-lg border border-border/50 bg-white/[0.02] px-2.5 py-1.5">
                                        <div className="text-lg font-bold text-[#05A3FD]">∞</div>
                                        <div className="text-[9px] text-foreground/40">Auto-Scale</div>
                                    </div>
                                </div>

                                {/* Deploy log */}
                                <div className="rounded-lg bg-white/[0.03] border border-border/50 p-2 font-mono text-[9px] leading-relaxed text-foreground/50 space-y-0.5">
                                    <div><span className="text-[#27C93F]">✓</span> git push origin main</div>
                                    <div><span className="text-[#27C93F]">✓</span> Container built , 1.2s</div>
                                    <div><span className="text-[#27C93F]">✓</span> Knative rollout , 0.8s</div>
                                    <div><span className="text-[#187CF4]">→</span> https://api.nitro.cloud/v1</div>
                                </div>

                                {/* Security tags */}
                                <div className="flex items-center justify-between">
                                    <div className="flex gap-1.5">
                                        {["AES-256", "JWT", "SSL"].map((tag) => (
                                            <span key={tag} className="text-[8px] px-1.5 py-0.5 rounded border border-border text-foreground/40 bg-white/[0.02]">{tag}</span>
                                        ))}
                                    </div>
                                    <span className="text-[9px] text-foreground/30 font-mono">v2.4.1</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Pin Perspective - visible on hover */}
            <motion.div className="pointer-events-none w-full h-full flex items-center justify-center opacity-0 group-hover/pin:opacity-100 z-[60] transition duration-500">
                <div className="w-96 h-80 -mt-7 flex-none inset-0 relative">
                    <div className="absolute top-0 inset-x-0 flex justify-center">
                        <span className="relative flex space-x-2 items-center z-10 rounded-full bg-zinc-950 py-0.5 px-4 ring-1 ring-white/10">
                            <span className="relative z-20 text-foreground text-xs font-bold inline-block py-0.5">
                                nitro.cloud/deploy
                            </span>
                            <span className="absolute -bottom-0 left-[1.125rem] h-px w-[calc(100%-2.25rem)] bg-gradient-to-r from-sky-400/0 via-sky-400/90 to-sky-400/0 transition-opacity duration-500" />
                        </span>
                    </div>

                    <div
                        style={{
                            perspective: "1000px",
                            transform: "rotateX(70deg) translateZ(0)",
                        }}
                        className="absolute left-1/2 top-1/2 ml-[0.09375rem] mt-4 -translate-x-1/2 -translate-y-1/2"
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0, x: "-50%", y: "-50%" }}
                            animate={{ opacity: [0, 1, 0.5, 0], scale: 1, z: 0 }}
                            transition={{ duration: 6, repeat: Infinity, delay: 0 }}
                            className="absolute left-1/2 top-1/2 h-[11.25rem] w-[11.25rem] rounded-[50%] bg-sky-500/[0.08] shadow-[0_8px_16px_rgb(0_0_0/0.4)]"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0, x: "-50%", y: "-50%" }}
                            animate={{ opacity: [0, 1, 0.5, 0], scale: 1, z: 0 }}
                            transition={{ duration: 6, repeat: Infinity, delay: 2 }}
                            className="absolute left-1/2 top-1/2 h-[11.25rem] w-[11.25rem] rounded-[50%] bg-sky-500/[0.08] shadow-[0_8px_16px_rgb(0_0_0/0.4)]"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0, x: "-50%", y: "-50%" }}
                            animate={{ opacity: [0, 1, 0.5, 0], scale: 1, z: 0 }}
                            transition={{ duration: 6, repeat: Infinity, delay: 4 }}
                            className="absolute left-1/2 top-1/2 h-[11.25rem] w-[11.25rem] rounded-[50%] bg-sky-500/[0.08] shadow-[0_8px_16px_rgb(0_0_0/0.4)]"
                        />
                    </div>

                    <motion.div className="absolute right-1/2 bottom-1/2 h-20 w-[2px] translate-y-[14px] bg-gradient-to-b from-transparent to-white/90 blur-[3px] group-hover/pin:h-40" />
                    <motion.div className="absolute right-1/2 bottom-1/2 h-20 w-[2px] translate-y-[14px] bg-gradient-to-b from-transparent to-white/90 group-hover/pin:h-40" />
                    <motion.div className="absolute right-1/2 translate-x-[1.5px] bottom-1/2 bg-[#187CF4] translate-y-[14px] w-[4px] h-[4px] rounded-full z-40 blur-[3px]" />
                    <motion.div className="absolute right-1/2 translate-x-[0.5px] bottom-1/2 bg-[#05A3FD] translate-y-[14px] w-[2px] h-[2px] rounded-full z-40" />
                </div>
            </motion.div>
        </div>
    );
}
