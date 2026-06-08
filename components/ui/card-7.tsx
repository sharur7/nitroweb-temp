'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export interface InteractiveCardTiltOptions {
  enabled?: boolean;
  maxRotate?: number;
  scale?: number;
  onMove?: (nx: number, ny: number) => void;
  onLeave?: () => void;
}

export function useInteractiveCardTilt({
  enabled = true,
  maxRotate = 8,
  scale = 1.05,
  onMove,
  onLeave,
}: InteractiveCardTiltOptions = {}) {
  const cardRef = React.useRef<HTMLDivElement>(null);
  const [style, setStyle] = React.useState<React.CSSProperties>({
    transformStyle: 'preserve-3d',
  });

  const updateFromPoint = React.useCallback(
    (clientX: number, clientY: number) => {
      if (!cardRef.current || !enabled) return;

      const { left, top, width, height } = cardRef.current.getBoundingClientRect();
      const x = clientX - left;
      const y = clientY - top;

      const rotateX = ((y - height / 2) / (height / 2)) * -maxRotate;
      const rotateY = ((x - width / 2) / (width / 2)) * maxRotate;

      onMove?.(x / width - 0.5, y / height - 0.5);

      setStyle({
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${scale}, ${scale}, ${scale})`,
        transition: 'transform 0.1s ease-out',
        transformStyle: 'preserve-3d',
      });
    },
    [enabled, maxRotate, onMove, scale],
  );

  const reset = React.useCallback(() => {
    onLeave?.();
    setStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
      transition: 'transform 0.4s ease-in-out',
      transformStyle: 'preserve-3d',
    });
  }, [onLeave]);

  const handleMouseMove = React.useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      updateFromPoint(e.clientX, e.clientY);
    },
    [updateFromPoint],
  );

  const handleMouseLeave = React.useCallback(() => {
    reset();
  }, [reset]);

  const handleTouchStart = React.useCallback(
    (e: React.TouchEvent<HTMLDivElement>) => {
      const touch = e.touches[0];
      if (touch) updateFromPoint(touch.clientX, touch.clientY);
    },
    [updateFromPoint],
  );

  const handleTouchEnd = React.useCallback(() => {
    reset();
  }, [reset]);

  React.useEffect(() => {
    const el = cardRef.current;
    if (!el || !enabled) return;

    const onTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;
      e.preventDefault();
      updateFromPoint(touch.clientX, touch.clientY);
    };

    el.addEventListener('touchmove', onTouchMove, { passive: false });
    return () => el.removeEventListener('touchmove', onTouchMove);
  }, [enabled, updateFromPoint]);

  const handlers = React.useMemo(
    () => ({
      onMouseMove: handleMouseMove,
      onMouseLeave: handleMouseLeave,
      onTouchStart: handleTouchStart,
      onTouchEnd: handleTouchEnd,
      onTouchCancel: handleTouchEnd,
    }),
    [handleMouseLeave, handleMouseMove, handleTouchEnd, handleTouchStart],
  );

  return { cardRef, style, handlers, reset };
}

interface InteractiveProductCardProps extends React.HTMLAttributes<HTMLDivElement> {
  imageUrl: string;
  logoUrl: string;
  title: string;
  description: string;
  price: string;
}

export function InteractiveProductCard({
  className,
  imageUrl,
  logoUrl,
  title,
  description,
  price,
  ...props
}: InteractiveProductCardProps) {
  const { cardRef, style, handlers } = useInteractiveCardTilt();

  return (
    <div
      ref={cardRef}
      {...handlers}
      style={{ ...style, touchAction: 'none' }}
      className={cn(
        'relative aspect-[9/12] w-full max-w-[340px] rounded-3xl bg-card shadow-lg',
        className,
      )}
      {...props}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={imageUrl}
        alt={title}
        className="absolute inset-0 h-full w-full rounded-3xl object-cover transition-transform duration-300 group-hover:scale-110"
        style={{ transform: 'translateZ(-20px) scale(1.1)' }}
      />
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

      <div
        className="absolute inset-0 flex flex-col p-5"
        style={{ transform: 'translateZ(40px)' }}
      >
        <div className="flex items-start justify-between rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
          <div className="flex flex-col">
            <h3 className="text-xl font-bold text-white">{title}</h3>
            <p className="text-xs text-white/70">{description}</p>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoUrl} alt="Brand Logo" className="h-4 w-auto" />
        </div>

        <div className="absolute left-5 top-[108px]">
          <div className="rounded-full bg-black/40 px-4 py-1.5 text-sm font-semibold text-white backdrop-blur-sm">
            {price}
          </div>
        </div>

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
      </div>
    </div>
  );
}
