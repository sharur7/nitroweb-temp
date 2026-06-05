'use client';

import type { InputHTMLAttributes, ReactNode } from 'react';

export function PassHeading({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div>
      <h2 className="pass-display text-[clamp(1.45rem,6vw,2.05rem)] leading-[1.05] text-white">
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

export function PassInput(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input className="pass-input" {...props} />;
}

export function PassStickyFooter({ children }: { children: ReactNode }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-white/[0.08] bg-[#06070A]/96 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl sm:px-5">
      <div className="pass-desktop-footer-inner">{children}</div>
    </div>
  );
}
