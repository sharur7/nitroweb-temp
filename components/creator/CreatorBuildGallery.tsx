'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface CreatorBuildGalleryProps {
  images: string[];
  title?: string | null;
}

export default function CreatorBuildGallery({ images, title }: CreatorBuildGalleryProps) {
  const [index, setIndex] = useState(0);
  const safeImages = images.filter(Boolean);

  if (safeImages.length === 0) return null;

  const hasMany = safeImages.length > 1;
  const current = safeImages[index]!;

  return (
    <div className="space-y-4">
      <div className="relative overflow-hidden rounded-2xl border border-border bg-muted/30">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={current}
          alt={title ? `${title} screenshot ${index + 1}` : `Build screenshot ${index + 1}`}
          className="aspect-video w-full object-cover"
          loading="lazy"
        />
        {hasMany && (
          <>
            <button
              type="button"
              onClick={() => setIndex((i) => (i === 0 ? safeImages.length - 1 : i - 1))}
              className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/80 text-foreground shadow-sm backdrop-blur transition-colors hover:bg-background"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setIndex((i) => (i === safeImages.length - 1 ? 0 : i + 1))}
              className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/80 text-foreground shadow-sm backdrop-blur transition-colors hover:bg-background"
              aria-label="Next image"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-background/80 px-3 py-1 text-xs text-foreground/70 backdrop-blur">
              {index + 1} / {safeImages.length}
            </div>
          </>
        )}
      </div>

      {hasMany && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {safeImages.map((src, i) => (
            <button
              key={`${src}-${i}`}
              type="button"
              onClick={() => setIndex(i)}
              className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-lg border transition-colors ${
                i === index ? 'border-signal-blue ring-2 ring-signal-blue/30' : 'border-border opacity-75 hover:opacity-100'
              }`}
              aria-label={`Show image ${i + 1}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" className="h-full w-full object-cover" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
