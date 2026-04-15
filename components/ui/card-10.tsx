"use client";

import * as React from "react";
import { motion, useSpring, useTransform, animate } from "framer-motion";
import { cn } from "@/lib/utils";

interface StatCardProps extends React.HTMLAttributes<HTMLDivElement> {
    title: string;
    value: number;
    change: number;
    changeDescription: string;
    icon: React.ReactNode;
}

const StatCard = React.forwardRef<HTMLDivElement, StatCardProps>(
    ({ title, value, change, changeDescription, icon, className, ...props }, ref) => {

        const isPositive = change >= 0;

        const motionValue = useSpring(0, {
            damping: 60,
            stiffness: 80,
        });

        const displayValue = useTransform(motionValue, (latest) =>
            Math.round(latest).toLocaleString()
        );

        React.useEffect(() => {
            const controls = animate(motionValue, value, {
                duration: 2.5,
                ease: "easeOut",
            });
            return controls.stop;
        }, [value, motionValue]);

        const ariaLabel = `${title}: ${value}. Change is ${change > 0 ? '+' : ''}${change}% ${changeDescription}.`;

        return (
            <div
                ref={ref}
                className={cn(
                    "flex flex-col gap-4 rounded-3xl border border-white/[0.08] bg-[#0E0F14] p-8 text-card-foreground shadow-2xl transition-all hover:border-border hover:bg-[#121318]",
                    className
                )}
                aria-label={ariaLabel}
                role="region"
                {...props}
            >
                <div className="flex items-baseline gap-2">
                    <motion.h3 className="text-7xl md:text-8xl font-bold tracking-tighter text-foreground">
                        {displayValue}
                    </motion.h3>
                    <span className="text-3xl font-bold text-foreground/30">%</span>
                </div>

                <p className="text-lg font-medium text-foreground/50">{title}</p>

                <div className="mt-2 flex items-center gap-3">
                    <span
                        className={cn(
                            "flex items-center justify-center rounded-full p-2",
                            isPositive ? "bg-emerald-500/10" : "bg-rose-500/10"
                        )}
                    >
                        {icon}
                    </span>
                    <p className="text-base text-foreground/40">
                        <span
                            className={cn(
                                "font-bold",
                                isPositive ? "text-emerald-400" : "text-rose-400"
                            )}
                        >
                            {isPositive ? "+" : ""}
                            {change}%
                        </span>
                        <span className="ml-1">from {changeDescription}</span>
                    </p>
                </div>
            </div>
        );
    }
);

StatCard.displayName = "StatCard";

export { StatCard };
