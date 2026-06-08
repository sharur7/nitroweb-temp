'use client';

import { useEffect, useMemo, useState } from 'react';

function initialsFromName(name: string | null | undefined): string {
  if (!name?.trim()) return '?';
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0]!.slice(0, 2).toUpperCase();
  return `${parts[0]![0] ?? ''}${parts[parts.length - 1]![0] ?? ''}`.toUpperCase();
}

interface CreatorAvatarProps {
  src?: string | null;
  name?: string | null;
  size?: number;
  className?: string;
}

export default function CreatorAvatar({
  src,
  name,
  size = 48,
  className = '',
}: CreatorAvatarProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const initials = useMemo(() => initialsFromName(name), [name]);
  const showImage = Boolean(src?.trim()) && !imageFailed;

  useEffect(() => {
    setImageFailed(false);
  }, [src]);

  const dimensionStyle = { width: size, height: size };

  return (
    <div
      className={`relative shrink-0 overflow-hidden rounded-2xl ring-2 ring-border bg-muted/60 ${className}`}
      style={dimensionStyle}
      title={name ?? undefined}
    >
      {showImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src!.trim()}
          alt={name ? `${name} avatar` : 'Creator avatar'}
          width={size}
          height={size}
          loading="lazy"
          decoding="async"
          onError={() => setImageFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <span
          className="flex h-full w-full items-center justify-center font-poppins text-sm font-semibold text-foreground/70"
          aria-hidden
        >
          {initials}
        </span>
      )}
    </div>
  );
}
