'use client';

import { motion, useReducedMotion } from 'framer-motion';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

type GameButtonVariant = 'primary' | 'secondary';

interface GameButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: GameButtonVariant;
  fullWidth?: boolean;
}

export default function GameButton({
  children,
  variant = 'primary',
  fullWidth = true,
  className = '',
  disabled,
  type = 'button',
  ...props
}: GameButtonProps) {
  const reduce = useReducedMotion();
  const pressY = variant === 'primary' ? 4 : 3;

  return (
    <motion.button
      type={type}
      disabled={disabled}
      className={`group relative ${fullWidth ? 'block w-full' : 'inline-block'} ${disabled ? 'cursor-not-allowed opacity-40' : 'cursor-pointer'} ${className}`}
      whileTap={reduce || disabled ? undefined : { scale: 0.985 }}
      {...props}
    >
      <span
        aria-hidden
        className={`absolute inset-x-0 bottom-0 top-[6px] rounded-[12px] ${
          variant === 'primary'
            ? 'bg-[#0a4568] shadow-[0_5px_0_#073552]'
            : 'bg-[#071820] shadow-[0_4px_0_#040c12]'
        } ${disabled ? 'opacity-25' : 'group-active:opacity-50'}`}
      />
      <motion.span
        className={`pass-display relative flex min-h-[50px] items-center justify-center rounded-[12px] px-4 text-[14px] tracking-[0.04em] ${
          variant === 'primary'
            ? 'border border-t-white/90 border-white/20 bg-gradient-to-b from-[#f8fafc] to-[#d9e2ea] text-[#07080c] uppercase'
            : 'border border-[#05A3FD]/30 bg-[#0c1018] text-[#9bd0ff] normal-case'
        }`}
        whileTap={reduce || disabled ? undefined : { y: pressY }}
        transition={{ type: 'spring', stiffness: 700, damping: 32 }}
      >
        <span
          aria-hidden
          className={`pointer-events-none absolute inset-x-2 top-[3px] h-[42%] rounded-t-[8px] ${
            variant === 'primary' ? 'bg-white/55' : 'bg-[#05A3FD]/8'
          }`}
        />
        <span className="relative z-10">{children}</span>
      </motion.span>
    </motion.button>
  );
}
