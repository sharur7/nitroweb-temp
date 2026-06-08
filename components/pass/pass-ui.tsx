'use client';

import { useEffect, useState, type InputHTMLAttributes, type ReactNode } from 'react';
import type { ChangeEvent } from 'react';
import { createPortal } from 'react-dom';
import { usePassViewport } from '@/lib/use-pass-viewport';

/** Bottom padding so content clears the fixed mobile sticky footer. */
export function usePassStickyScrollPadding(showFooter: boolean): string {
  const { isDesktop, ready } = usePassViewport();

  if (!showFooter) return 'pb-8';
  return ready && isDesktop ? 'pb-8' : 'pb-40';
}

export function PassHeading({
  title,
  subtitle,
}: {
  title: ReactNode;
  subtitle?: string;
}) {
  return (
    <div>
      <h2 className="pass-display text-[clamp(1.45rem,6vw,2.05rem)] leading-[1.12] text-white">
        {title}
      </h2>
      {subtitle && (
        <p className="pass-body mt-2 text-[15px] leading-snug text-white/55">{subtitle}</p>
      )}
    </div>
  );
}

export function PassLabel({ children }: { children: ReactNode }) {
  return <span className="pass-mono text-white/45">{children}</span>;
}

export function PassInput({
  onChange,
  onInput,
  onAnimationStart,
  ...props
}: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className="pass-input"
      onChange={onChange}
      onInput={(event) => {
        onInput?.(event);
        onChange?.(event);
      }}
      onAnimationStart={(event) => {
        onAnimationStart?.(event);
        if (event.animationName === 'pass-autofill-start') {
          onChange?.(event as unknown as ChangeEvent<HTMLInputElement>);
        }
      }}
      {...props}
    />
  );
}

/** Fixed bottom bar on mobile; inline in the step panel on desktop web. */
export function PassStickyFooter({ children }: { children: ReactNode }) {
  const [mounted, setMounted] = useState(false);
  const { isDesktop, ready } = usePassViewport();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const inner = <div className="pass-desktop-footer-inner mx-auto w-full">{children}</div>;

  if (ready && isDesktop) {
    return (
      <div
        className="mt-8 border-t border-white/[0.08] pt-6"
        role="region"
        aria-label="Continue"
      >
        {inner}
      </div>
    );
  }

  return createPortal(
    <div
      className="pass-flow fixed inset-x-0 bottom-0 z-40 border-t border-white/[0.08] bg-[#06070A]/92 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl sm:px-5"
      role="region"
      aria-label="Continue"
    >
      {inner}
    </div>,
    document.body,
  );
}

export function scrollElementToViewportTop(element: HTMLElement | null, offset = 8) {
  if (!element) return;

  const top = element.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
}
