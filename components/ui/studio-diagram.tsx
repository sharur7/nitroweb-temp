"use client";

import React from "react";
import { motion } from "motion/react";
import { Folder, HeartHandshake, Sparkles } from "lucide-react";
import { useTheme } from "next-themes";

const InspectorIcon = ({ x = "0", y = "0" }: { x: string; y: string }) => (
    <svg x={x} y={y} width="5" height="5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-foreground">
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
    </svg>
);

export default function StudioDiagram() {
    const { resolvedTheme } = useTheme();
    const isDark = resolvedTheme === "dark";

    const studioPulse = isDark
        ? {
              backgroundColor: ["#141516", "#141516", "rgba(24,124,244,0.35)", "#141516"],
              borderTopColor: [
                  "rgba(255,255,255,0.45)",
                  "rgba(255,255,255,0.45)",
                  "rgba(24,124,244,0.85)",
                  "rgba(255,255,255,0.45)",
              ],
              boxShadow: [
                  "0 0 18px rgba(255,255,255,0.12), 0 0 28px rgba(24,124,244,0.08)",
                  "0 0 18px rgba(255,255,255,0.12), 0 0 28px rgba(24,124,244,0.08)",
                  "0 0 26px rgba(24,124,244,0.45), 0 0 36px rgba(24,124,244,0.28)",
                  "0 0 18px rgba(255,255,255,0.12), 0 0 28px rgba(24,124,244,0.08)",
              ],
          }
        : {
              backgroundColor: ["#f4f4f5", "#f4f4f5", "rgba(24,124,244,0.22)", "#f4f4f5"],
              borderTopColor: ["#d4d4d8", "#d4d4d8", "rgba(24,124,244,0.75)", "#d4d4d8"],
              boxShadow: [
                  "0 0 12px rgba(24,124,244,0.12)",
                  "0 0 12px rgba(24,124,244,0.12)",
                  "0 0 20px rgba(24,124,244,0.28)",
                  "0 0 12px rgba(24,124,244,0.12)",
              ],
          };

    return (
        <div className="relative flex h-full w-full flex-col items-center justify-center bg-background overflow-hidden">
            <div className="relative flex h-full w-full max-w-[500px] flex-col items-center -translate-y-[10%]">
                {/* SVG Paths */}
                <svg
                    className="h-full sm:w-full text-muted"
                    width="100%"
                    height="100%"
                    viewBox="0 0 200 100"
                >
                    <g stroke="currentColor" fill="none" strokeWidth="1.6" strokeDasharray="100 100" pathLength="100">
                        <path d="M 31 10 v 15 q 0 5 5 5 h 59 q 5 0 5 5 v 45" />
                        <path d="M 77 10 v 10 q 0 5 5 5 h 13 q 5 0 5 5 v 45" />
                        <path d="M 124 10 v 10 q 0 5 -5 5 h -14 q -5 0 -5 5 v 45" />
                        <path d="M 170 10 v 15 q 0 5 -5 5 h -60 q -5 0 -5 5 v 45" />
                        <animate attributeName="stroke-dashoffset" from="100" to="0" dur="1s" fill="freeze" calcMode="spline" keySplines="0.25,0.1,0.5,1" keyTimes="0; 1" />
                    </g>

                    {/* Blue flow lights */}
                    <g mask="url(#studio-mask-1)">
                        <circle className="studio-db studio-db-1" cx="0" cy="0" r="14" fill="url(#studio-blue-grad)" />
                    </g>
                    <g mask="url(#studio-mask-2)">
                        <circle className="studio-db studio-db-2" cx="0" cy="0" r="14" fill="url(#studio-blue-grad)" />
                    </g>
                    <g mask="url(#studio-mask-3)">
                        <circle className="studio-db studio-db-3" cx="0" cy="0" r="14" fill="url(#studio-blue-grad)" />
                    </g>
                    <g mask="url(#studio-mask-4)">
                        <circle className="studio-db studio-db-4" cx="0" cy="0" r="14" fill="url(#studio-blue-grad)" />
                    </g>

                    {/* Badges */}
                    <g stroke="currentColor" fill="none" strokeWidth="0.4" className="text-border">
                        <g>
                            <rect className="fill-zinc-200 dark:fill-[#18181B]" x="14" y="5" width="34" height="10" rx="5" />
                            <InspectorIcon x="18" y="7.5" />
                            <text x="28" y="12" className="fill-foreground" stroke="none" fontSize="5" fontWeight="500">Tools</text>
                        </g>
                        <g>
                            <rect className="fill-zinc-200 dark:fill-[#18181B]" x="56" y="5" width="42" height="10" rx="5" />
                            <InspectorIcon x="60" y="7.5" />
                            <text x="70" y="12" className="fill-foreground" stroke="none" fontSize="5" fontWeight="500">Resources</text>
                        </g>
                        <g>
                            <rect className="fill-zinc-200 dark:fill-[#18181B]" x="108" y="5" width="38" height="10" rx="5" />
                            <InspectorIcon x="112" y="7.5" />
                            <text x="122" y="12" className="fill-foreground" stroke="none" fontSize="5" fontWeight="500">Prompts</text>
                        </g>
                        <g>
                            <rect className="fill-zinc-200 dark:fill-[#18181B]" x="150" y="5" width="40" height="10" rx="5" />
                            <InspectorIcon x="154" y="7.5" />
                            <text x="165" y="12" className="fill-foreground" stroke="none" fontSize="5" fontWeight="500">Tasks</text>
                        </g>
                    </g>

                    <defs>
                        <mask id="studio-mask-1">
                            <path d="M 31 10 v 15 q 0 5 5 5 h 59 q 5 0 5 5 v 55" strokeWidth="2" stroke="white" fill="none" />
                        </mask>
                        <mask id="studio-mask-2">
                            <path d="M 77 10 v 10 q 0 5 5 5 h 13 q 5 0 5 5 v 55" strokeWidth="2" stroke="white" fill="none" />
                        </mask>
                        <mask id="studio-mask-3">
                            <path d="M 124 10 v 10 q 0 5 -5 5 h -14 q -5 0 -5 5 v 55" strokeWidth="2" stroke="white" fill="none" />
                        </mask>
                        <mask id="studio-mask-4">
                            <path d="M 170 10 v 15 q 0 5 -5 5 h -60 q -5 0 -5 5 v 55" strokeWidth="2" stroke="white" fill="none" />
                        </mask>
                        <radialGradient id="studio-blue-grad" fx="1">
                            <stop offset="0%" stopColor="rgba(24,124,244,1)" />
                            <stop offset="40%" stopColor="rgba(24,124,244,0.9)" />
                            <stop offset="70%" stopColor="rgba(5,163,253,0.6)" />
                            <stop offset="100%" stopColor="transparent" />
                            <animate attributeName="fx" values="0;1;0" dur="3.8s" repeatCount="indefinite" />
                        </radialGradient>
                    </defs>
                </svg>

                {/* Main Box */}
                <div className="absolute bottom-10 flex w-full flex-col items-center">
                    {/* Bottom shadow */}
                    <div className="absolute -bottom-4 h-[110px] w-[66%] rounded-lg bg-[#187CF4]/20 blur-[18px]" />
                    {/* Box title */}
                    <div className="absolute -top-3 z-20 flex items-center justify-center rounded-lg border border-border bg-muted dark:bg-[#101112] px-3 py-1.5 sm:-top-4 sm:py-2">
                        <Sparkles className="size-3.5 text-foreground/70" />
                        <span className="ml-2 text-xs font-medium text-foreground/70">MCP Studio</span>
                    </div>
                    {/* Outer circle , blue ring, white text */}
                    <motion.div
                        className="absolute -bottom-8 z-30 grid h-[60px] w-[60px] place-items-center rounded-full border-t-2 border-border bg-card text-xs font-semibold text-foreground dark:border-white/45 dark:bg-[#141516]"
                        animate={studioPulse}
                        transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: "linear",
                            times: [0, 0.8, 0.975, 1],
                        }}
                    >
                        Studio
                    </motion.div>
                    {/* Box content */}
                    <div className="relative z-10 flex h-[150px] w-full items-center justify-center overflow-hidden rounded-lg border border-border bg-background shadow-md">
                        <div className="absolute bottom-8 left-12 z-10 flex h-7 items-center gap-2 rounded-full border border-border bg-muted px-3 text-xs text-foreground/70 dark:bg-[#101112]">
                            <HeartHandshake className="size-4" />
                            <span>Developers</span>
                        </div>
                        <div className="absolute right-16 z-10 hidden h-7 items-center gap-2 rounded-full border border-border bg-muted px-3 text-xs text-foreground/70 sm:flex dark:bg-[#101112]">
                            <Folder className="size-4" />
                            <span>Enterprise</span>
                        </div>

                        <motion.div
                            className="absolute -bottom-14 h-[100px] w-[100px] rounded-full border-t-2 border-border dark:border-white/18"
                            animate={{ scale: [0.98, 1.02, 0.98, 1, 1, 1, 1, 1, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                        />
                        <motion.div
                            className="absolute -bottom-20 h-[145px] w-[145px] rounded-full border-t-2 border-border/80 dark:border-white/16"
                            animate={{ scale: [1, 1, 1, 0.98, 1.02, 0.98, 1, 1, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                        />
                        <motion.div
                            className="absolute -bottom-[100px] h-[190px] w-[190px] rounded-full border-t-2 border-border/60 dark:border-white/14"
                            animate={{ scale: [1, 1, 1, 1, 1, 0.98, 1.02, 0.98, 1, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                        />
                        <motion.div
                            className="absolute -bottom-[120px] h-[235px] w-[235px] rounded-full border-t-2 border-border/50 dark:border-white/12"
                            animate={{ scale: [1, 1, 1, 1, 1, 1, 0.98, 1.02, 0.98, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
