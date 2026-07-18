'use client';

import Link from 'next/link';
import { Github, Star } from 'lucide-react';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { formatStarCount, GITHUB_REPO_URL } from '@/lib/github-repo';

interface GitHubStarLinkProps {
  className?: string;
  iconClassName?: string;
  labelClassName?: string;
  countClassName?: string;
  showLabel?: boolean;
  iconSize?: number;
  onClick?: () => void;
}

export function GitHubStarLink({
  className,
  iconClassName,
  labelClassName,
  countClassName,
  showLabel = true,
  iconSize = 16,
  onClick,
}: GitHubStarLinkProps) {
  const [stars, setStars] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;

    fetch('/api/github/stars')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { stars?: number | null } | null) => {
        if (!cancelled && typeof data?.stars === 'number') {
          setStars(data.stars);
        }
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <Link
      href={GITHUB_REPO_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={onClick}
      aria-label={
        stars != null
          ? `GitHub repository, ${stars.toLocaleString()} stars`
          : 'GitHub repository'
      }
    >
      <Github
        size={iconSize}
        className={cn('text-foreground/80 group-hover:text-foreground', iconClassName)}
      />
      {showLabel ? (
        <span
          className={cn(
            'text-sm font-bold text-foreground/80 group-hover:text-foreground',
            labelClassName,
          )}
        >
          GitHub
        </span>
      ) : null}
      {stars != null ? (
        <span
          className={cn(
            'inline-flex items-center gap-1 text-sm font-bold tabular-nums text-foreground/80 group-hover:text-foreground',
            countClassName,
          )}
        >
          {showLabel ? <span className="text-foreground/35">·</span> : null}
          <Star className="h-3.5 w-3.5 fill-current opacity-80" />
          {formatStarCount(stars)}
        </span>
      ) : null}
    </Link>
  );
}
