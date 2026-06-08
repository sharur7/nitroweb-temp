'use client';

import type { ReactNode } from 'react';
import { GlowingEffect } from '@/components/ui/glowing-effect';
import { cn } from '@/lib/utils';

interface PassGlowCardProps {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  selected?: boolean;
  as?: 'div' | 'button';
  onClick?: () => void;
  type?: 'button' | 'submit';
}

/** Use-case style glow border shell for pass questionnaire options */
export default function PassGlowCard({
  children,
  className,
  innerClassName,
  selected = false,
  as = 'div',
  onClick,
  type = 'button',
}: PassGlowCardProps) {
  const shell = (
    <div
      className={cn(
        'relative h-full rounded-[1.25rem] border-[0.75px] border-white/10 p-2 sm:rounded-[1.5rem] sm:p-2.5',
        selected && 'border-white/35',
        className,
      )}
    >
      <GlowingEffect
        spread={40}
        glow
        disabled={false}
        proximity={64}
        inactiveZone={0.01}
        borderWidth={3}
        variant="blue"
      />
      <div
        className={cn(
          'relative flex h-full flex-col overflow-hidden rounded-xl border-[0.75px] border-white/10 bg-[#0c0e14]/90 shadow-sm',
          selected && 'border-white/40 bg-white/[0.06]',
          innerClassName,
        )}
      >
        {children}
      </div>
    </div>
  );

  if (as === 'button') {
    return (
      <button type={type} onClick={onClick} className="block h-full w-full text-left">
        {shell}
      </button>
    );
  }

  return shell;
}
