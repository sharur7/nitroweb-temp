'use client';

import { type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

type ShinyButtonVariant = 'indigo' | 'white' | 'brand';

interface ShinyButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: ShinyButtonVariant;
  /** Filled / inverted state (e.g. explore panel open) */
  active?: boolean;
}

export default function ShinyButton({
  children,
  variant = 'indigo',
  active = false,
  className,
  type = 'button',
  ...props
}: ShinyButtonProps) {
  if (variant === 'brand') {
    return (
      <button
        type={type}
        className={cn(
          'w-full overflow-hidden rounded-2xl px-1 py-1 transition-all duration-75 active:translate-y-0.5 active:scale-[0.99]',
          active
            ? 'bg-gradient-to-b from-[#3dbfff] to-[#0484c9]'
            : 'bg-gradient-to-b from-[#05A3FD] to-[#0484c9]',
          className,
        )}
        {...props}
      >
        <div
          className={cn(
            'rounded-xl border border-t-white/35 border-[#05A3FD]/40 px-4 py-3 font-poppins text-base font-semibold leading-snug text-white transition-colors sm:py-3.5',
            active
              ? 'bg-gradient-to-b from-[#2eb8ff] to-[#05A3FD] shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]'
              : 'bg-gradient-to-b from-[#05A3FD] to-[#0490e0] shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]',
            'active:shadow-[inset_0px_0px_3px_0px_rgba(0,0,0,0.18)]',
          )}
        >
          {children}
        </div>
      </button>
    );
  }

  if (variant === 'white') {
    return (
      <button
        type={type}
        className={cn(
          'w-full overflow-hidden rounded-2xl px-1 py-1 transition-all duration-75 active:translate-y-0.5 active:scale-[0.99]',
          active
            ? 'bg-gradient-to-b from-white to-neutral-200'
            : 'bg-gradient-to-b from-white to-white/75',
          className,
        )}
        {...props}
      >
        <div
          className={cn(
            'rounded-xl px-4 py-3 font-poppins text-base font-semibold leading-snug transition-colors sm:py-3.5',
            'border border-white bg-white text-[#06070A] active:shadow-[inset_0px_0px_3px_0px_rgba(0,0,0,0.12)]',
          )}
        >
          {children}
        </div>
      </button>
    );
  }

  return (
    <button
      type={type}
      className={cn(
        'overflow-hidden rounded-2xl bg-gradient-to-b from-indigo-500 to-indigo-800 px-1 py-1 text-white transition-all duration-75 active:translate-y-0.5 active:scale-[0.99]',
        className,
      )}
      {...props}
    >
      <div className="rounded-xl bg-gradient-to-b from-indigo-600 to-indigo-700 px-3 py-1 active:shadow-[inset_0px_0px_3px_0px_#4338ca]">
        {children}
      </div>
    </button>
  );
}
