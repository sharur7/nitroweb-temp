'use client';

import type { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PassIdeaCardProps {
  children: ReactNode;
  selected?: boolean;
  onClick?: () => void;
  className?: string;
  innerClassName?: string;
}

/** Minimal idea picker card — depth via border light and hairline highlights, not color fills */
export default function PassIdeaCard({
  children,
  selected = false,
  onClick,
  className,
  innerClassName,
}: PassIdeaCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      data-selected={selected ? 'true' : 'false'}
      className={cn('pass-idea-card group block h-full w-full text-left', className)}
    >
      <div className={cn('pass-idea-card-inner', innerClassName)}>
        <span className="pass-idea-card-sheen" aria-hidden />
        {children}
        <span className="pass-idea-card-arrow" aria-hidden>
          <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
        </span>
      </div>
    </button>
  );
}
