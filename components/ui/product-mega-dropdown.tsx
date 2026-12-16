"use client";

import React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

export type ProductDropdownItem = {
    name: string;
    href: string;
    description: string;
    icon: LucideIcon;
    eyebrow: string;
};

type ProductMegaDropdownProps = {
    open: boolean;
    items: ProductDropdownItem[];
    onSelect?: () => void;
    /** Left-panel heading. Defaults to "NitroStack". */
    title?: string;
    /** Left-panel copy. Defaults to the product suite blurb. */
    description?: string;
};

export function ProductMegaDropdown({
    open,
    items,
    onSelect,
    title = "NitroStack",
    description = "SDK, Studio, cloud infrastructure, and white-label chat in one connected workflow.",
}: ProductMegaDropdownProps) {
    if (!items.length) return null;

    return (
        <AnimatePresence>
            {open && (
                <div className="group/dropdown absolute top-full left-0 z-[70] mt-3 w-[min(720px,calc(100vw-2rem))]">
                    <motion.div
                        initial={{ opacity: 0, y: 12, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 12, scale: 0.98 }}
                        transition={{ duration: 0.22, ease: "easeOut" }}
                        className="overflow-hidden rounded-xl border border-border bg-popover shadow-lg dark:shadow-[0_32px_90px_rgba(0,0,0,0.48),0_0_0_1px_rgba(255,255,255,0.08),0_0_0_1px_rgba(24,124,244,0.2),0_0_40px_rgba(24,124,244,0.12)]"
                    >
                        <div className="grid gap-0 lg:grid-cols-[200px_minmax(0,1fr)]">
                            <div className="border-b border-border p-6 lg:border-b-0 lg:border-r">
                                <h3 className="text-2xl font-black tracking-tight text-foreground">
                                    {title}
                                </h3>
                                <p className="mt-3 text-sm leading-6 text-foreground/55">
                                    {description}
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2">
                                {items.map((item, index) => {
                                    const Icon = item.icon;
                                    const isLastColumn = index % 2 === 1;
                                    const isBottomRow = index >= items.length - 2;

                                    return (
                                        <Link
                                            key={item.name}
                                            href={item.href}
                                            onClick={onSelect}
                                            {...(item.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                                            className={[
                                                "group/item relative flex flex-col p-6 transition-colors",
                                                "border-border hover:bg-white/[0.06]",
                                                !isLastColumn ? "md:border-r" : "",
                                                !isBottomRow ? "border-b" : "",
                                            ].join(" ")}
                                        >
                                            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-white/[0.03] transition-colors group-hover/item:border-[#187CF4] group-hover/item:bg-[#187CF4]">
                                                <Icon className="h-5 w-5 text-[#187CF4] transition-colors group-hover/item:text-foreground" />
                                            </div>
                                            <div className="text-xl font-black tracking-tight text-foreground">
                                                {item.name}
                                            </div>
                                            <p className="mt-2 max-w-[280px] text-sm leading-6 text-foreground/55 transition-colors group-hover/item:text-foreground">
                                                {item.description}
                                            </p>
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
