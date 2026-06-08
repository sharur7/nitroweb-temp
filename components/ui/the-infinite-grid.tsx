"use client";

import React, { useEffect, useId, useRef } from "react";
import {
  motion,
  useMotionValue,
  useMotionTemplate,
  useAnimationFrame,
  type MotionValue,
} from "framer-motion";
import { cn } from "@/lib/utils";

interface InfiniteGridBackgroundProps {
  className?: string;
}

/** Animated infinite grid + cursor spotlight — background layer only */
export function InfiniteGridBackground({ className }: InfiniteGridBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const patternId = useId().replace(/:/g, "");

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const gridOffsetX = useMotionValue(0);
  const gridOffsetY = useMotionValue(0);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const el = containerRef.current;
      if (!el) return;
      const { left, top } = el.getBoundingClientRect();
      mouseX.set(e.clientX - left);
      mouseY.set(e.clientY - top);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [mouseX, mouseY]);

  useAnimationFrame(() => {
    gridOffsetX.set((gridOffsetX.get() + 0.5) % 40);
    gridOffsetY.set((gridOffsetY.get() + 0.5) % 40);
  });

  const maskImage = useMotionTemplate`radial-gradient(300px circle at ${mouseX}px ${mouseY}px, black, transparent)`;

  return (
    <div
      ref={containerRef}
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      <div className="absolute inset-0 z-0 bg-[#06070A]" />

      <div className="absolute inset-0 z-0 opacity-[0.067] text-[#05A3FD]">
        <GridPattern patternId={patternId} offsetX={gridOffsetX} offsetY={gridOffsetY} />
      </div>

      <motion.div
        className="absolute inset-0 z-0 opacity-[0.392] text-[#9BD0FF]"
        style={{ maskImage, WebkitMaskImage: maskImage }}
      >
        <GridPattern patternId={`${patternId}-active`} offsetX={gridOffsetX} offsetY={gridOffsetY} />
      </motion.div>

      <div className="absolute inset-0 z-0">
        <div className="absolute -right-[20%] -top-[20%] h-[40%] w-[40%] rounded-full bg-[#05A3FD]/28 blur-[120px]" />
        <div className="absolute right-[10%] -top-[10%] h-[20%] w-[20%] rounded-full bg-[#187CF4]/22 blur-[100px]" />
        <div className="absolute -bottom-[20%] -left-[10%] h-[40%] w-[40%] rounded-full bg-[#05A3FD]/22 blur-[120px]" />
      </div>
    </div>
  );
}

function GridPattern({
  patternId,
  offsetX,
  offsetY,
}: {
  patternId: string;
  offsetX: MotionValue<number>;
  offsetY: MotionValue<number>;
}) {
  return (
    <svg className="h-full w-full">
      <defs>
        <motion.pattern
          id={patternId}
          width="40"
          height="40"
          patternUnits="userSpaceOnUse"
          x={offsetX}
          y={offsetY}
        >
          <path
            d="M 40 0 L 0 0 0 40"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          />
        </motion.pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}

/** @deprecated Use InfiniteGridBackground for page backgrounds */
export const Component = InfiniteGridBackground;
