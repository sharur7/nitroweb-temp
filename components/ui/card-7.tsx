'use client';

import * as React from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import { cn } from '@/lib/utils';

export interface InteractiveProductCardProps extends React.HTMLAttributes<HTMLDivElement> {
  imageUrl: string;
  logoUrl?: string;
  logoNode?: React.ReactNode;
  title: string;
  description: string;
  badge?: string;
  showDots?: boolean;
  centerContent?: React.ReactNode;
  footer?: React.ReactNode;
}

export function InteractiveProductCard({
  className,
  imageUrl,
  logoUrl,
  logoNode,
  title,
  description,
  badge,
  showDots = true,
  centerContent,
  footer,
  ...props
}: InteractiveProductCardProps) {
  const reduce = useReducedMotion();
  const cardRef = React.useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), {
    stiffness: 280,
    damping: 28,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), {
    stiffness: 280,
    damping: 28,
  });

  const setPointer = (clientX: number, clientY: number) => {
    if (!cardRef.current || reduce) return;
    const { left, top, width, height } = cardRef.current.getBoundingClientRect();
    mouseX.set((clientX - left) / width - 0.5);
    mouseY.set((clientY - top) / height - 0.5);
  };

  const resetPointer = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onPointerMove={(e) => setPointer(e.clientX, e.clientY)}
      onPointerLeave={resetPointer}
      onPointerCancel={resetPointer}
      style={{
        rotateX: reduce ? 0 : rotateX,
        rotateY: reduce ? 0 : rotateY,
        transformStyle: 'preserve-3d',
        transformPerspective: 1200,
      }}
      whileHover={reduce ? undefined : { scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 320, damping: 26 }}
      className={cn(
        'relative mx-auto w-full max-w-[340px] aspect-[9/12] rounded-3xl bg-card shadow-lg',
        className,
      )}
      {...props}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={imageUrl}
        alt=""
        className="absolute inset-0 h-full w-full rounded-3xl object-cover"
      />
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-black/75 via-black/35 to-black/25" />

      <div className="absolute inset-0 flex flex-col p-5">
        <div className="flex items-start justify-between gap-3 rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
          <div className="min-w-0 flex-1">
            <h3 className="truncate font-heading text-xl font-bold text-white">{title}</h3>
            <p className="text-xs text-white/70">{description}</p>
          </div>
          <div className="flex shrink-0 flex-col items-end gap-2">
            {badge ? (
              <span className="rounded-full bg-black/40 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-white backdrop-blur-sm">
                {badge}
              </span>
            ) : null}
            {logoNode ??
              (logoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={logoUrl} alt="" className="h-4 w-auto" />
              ) : null)}
          </div>
        </div>

        {centerContent ? (
          <div className="flex flex-1 flex-col items-center justify-center py-2">
            {centerContent}
          </div>
        ) : null}

        {footer ? (
          <div className="mt-auto">{footer}</div>
        ) : showDots ? (
          <div className="mt-auto flex w-full justify-center gap-2 pb-2">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className={cn(
                  'h-1.5 w-1.5 rounded-full',
                  index === 0 ? 'bg-white' : 'bg-white/30',
                )}
              />
            ))}
          </div>
        ) : null}
      </div>
    </motion.div>
  );
}
