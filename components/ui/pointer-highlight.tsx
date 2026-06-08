"use client";

import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import { useLayoutEffect, useRef, useState } from "react";

export function PointerHighlight({
  children,
  rectangleClassName,
  pointerClassName,
  containerClassName,
  delay = 0.5,
}: {
  children: React.ReactNode;
  rectangleClassName?: string;
  pointerClassName?: string;
  containerClassName?: string;
  delay?: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [ready, setReady] = useState(false);

  useLayoutEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const measure = () => {
      const { width, height } = node.getBoundingClientRect();
      if (width > 0 && height > 0) {
        setDimensions({ width, height });
        setReady(true);
      }
    };

    measure();

    const resizeObserver = new ResizeObserver(() => measure());
    resizeObserver.observe(node);
    void document.fonts?.ready?.then(measure);

    return () => resizeObserver.disconnect();
  }, []);

  return (
    <span
      className={cn("relative inline-block w-fit overflow-visible", containerClassName)}
      ref={containerRef}
    >
      <span className="relative z-10 inline-block">{children}</span>
      {ready && dimensions.width > 0 && dimensions.height > 0 ? (
        <motion.span
          className="pointer-events-none absolute left-0 top-0 z-0 block"
          style={{ width: dimensions.width, height: dimensions.height }}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut", delay }}
          aria-hidden
        >
          <motion.span
            className={cn(
              "absolute left-0 top-0 block border border-neutral-800 dark:border-neutral-200",
              rectangleClassName,
            )}
            initial={{ width: 0, height: 0 }}
            animate={{ width: dimensions.width, height: dimensions.height }}
            transition={{ duration: 1.15, ease: "easeInOut", delay: delay + 0.08 }}
          />
          <motion.span
            className="pointer-events-none absolute left-0 top-0 block"
            initial={{ opacity: 0, x: 0, y: 0 }}
            animate={{
              opacity: 1,
              x: dimensions.width + 4,
              y: dimensions.height + 4,
            }}
            style={{ rotate: -90 }}
            transition={{
              opacity: { duration: 0.15, delay: delay + 0.9 },
              x: { duration: 1.15, ease: "easeInOut", delay: delay + 0.08 },
              y: { duration: 1.15, ease: "easeInOut", delay: delay + 0.08 },
            }}
          >
            <Pointer
              className={cn("h-5 w-5 text-blue-500", pointerClassName)}
            />
          </motion.span>
        </motion.span>
      ) : null}
    </span>
  );
}

const Pointer = ({ ...props }: React.SVGProps<SVGSVGElement>) => {
  return (
    <svg
      stroke="currentColor"
      fill="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 16 16"
      height="1em"
      width="1em"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M14.082 2.182a.5.5 0 0 1 .103.557L8.528 15.467a.5.5 0 0 1-.917-.007L5.57 10.694.803 8.652a.5.5 0 0 1-.006-.916l12.728-5.657a.5.5 0 0 1 .556.103z" />
    </svg>
  );
};
