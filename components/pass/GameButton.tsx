'use client';

import { motion, useReducedMotion } from 'framer-motion';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

type GameButtonVariant = 'primary' | 'secondary' | 'outline';

interface GameButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: GameButtonVariant;
  fullWidth?: boolean;
  shine?: boolean;
}

export default function GameButton({
  children,
  variant = 'primary',
  fullWidth = true,
  shine = false,
  className = '',
  disabled,
  type = 'button',
  ...props
}: GameButtonProps) {
  const reduce = useReducedMotion();
  const pressY = variant === 'primary' ? 4 : variant === 'outline' ? 0 : 2;

  return (
    <motion.button
      type={type}
      disabled={disabled}
      className={`group relative overflow-hidden ${fullWidth ? 'block w-full' : 'inline-block'} ${disabled ? 'cursor-not-allowed opacity-40' : 'cursor-pointer'} ${className}`}
      whileTap={reduce || disabled ? undefined : { scale: variant === 'primary' ? 0.985 : 0.99 }}
      {...props}
    >
      {variant !== 'outline' ? (
        <span
          aria-hidden
          className={`absolute inset-x-0 bottom-0 rounded-[12px] ${
            variant === 'primary'
              ? 'top-[6px] bg-[#0a4568] shadow-[0_5px_0_#073552]'
              : 'top-[5px] bg-[#04080c] shadow-[0_2px_0_#020508]'
          } ${disabled ? 'opacity-25' : 'group-active:opacity-50'}`}
        />
      ) : null}
      <motion.span
        className={`relative flex items-center justify-center rounded-[12px] px-4 font-poppins tracking-normal normal-case ${
          variant === 'primary'
            ? 'min-h-[52px] border border-t-white/90 border-white/20 bg-gradient-to-b from-[#ffffff] to-[#e2e8f0] text-lg font-bold text-[#030508]'
            : variant === 'outline'
              ? 'min-h-[52px] border-2 border-white/85 bg-transparent text-[16px] font-semibold text-white hover:bg-white/[0.06]'
              : 'min-h-[46px] border border-white/[0.12] bg-white/[0.04] text-[15px] font-semibold text-white backdrop-blur-sm'
        }`}
        whileTap={reduce || disabled ? undefined : { y: pressY }}
        transition={{ type: 'spring', stiffness: 700, damping: 32 }}
      >
        {variant === 'primary' ? (
          <span
            aria-hidden
            className="pointer-events-none absolute inset-x-2 top-[3px] h-[42%] rounded-t-[8px] bg-white/55"
          />
        ) : variant === 'secondary' ? (
          <span
            aria-hidden
            className="pointer-events-none absolute inset-x-2 top-[3px] h-[42%] rounded-t-[8px] bg-white/[0.04]"
          />
        ) : null}
        {shine && !reduce && !disabled ? (
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 animate-[pass-cta-shine_3.2s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/45 to-transparent"
          />
        ) : null}
        <span className="relative z-10">{children}</span>
      </motion.span>
    </motion.button>
  );
}
