"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface PointerHighlightProps {
    children: React.ReactNode;
    rectangleClassName?: string;
    pointerClassName?: string;
    containerClassName?: string;
}

export function PointerHighlight({
    children,
    rectangleClassName,
    pointerClassName,
    containerClassName,
}: PointerHighlightProps) {
    const [isHovered, setIsHovered] = useState(false);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const containerRef = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (containerRef.current) {
                const rect = containerRef.current.getBoundingClientRect();
                setPosition({
                    x: e.clientX - rect.left,
                    y: e.clientY - rect.top,
                });
            }
        };

        const el = containerRef.current;
        if (el) {
            el.addEventListener("mousemove", handleMouseMove);
            return () => el.removeEventListener("mousemove", handleMouseMove);
        }
    }, []);

    return (
        <span
            ref={containerRef}
            className={cn("relative cursor-pointer", containerClassName)}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <AnimatePresence>
                {isHovered && (
                    <>
                        {/* Background highlight */}
                        <motion.span
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className={cn(
                                "absolute inset-0 rounded-md border px-1",
                                rectangleClassName
                            )}
                        />
                        {/* Pointer dot */}
                        <motion.span
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0 }}
                            className={cn(
                                "pointer-events-none absolute z-20 rounded-full",
                                pointerClassName
                            )}
                            style={{
                                left: position.x,
                                top: position.y,
                                transform: "translate(-50%, -50%)",
                            }}
                        >
                            <svg
                                width="12"
                                height="12"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path d="M5.65376 12.3673H5.46026L5.31717 12.4976L0.500002 16.8829L0.500002 1.19841L11.7841 12.3673H5.65376Z" />
                            </svg>
                        </motion.span>
                    </>
                )}
            </AnimatePresence>
            {children}
        </span>
    );
}
