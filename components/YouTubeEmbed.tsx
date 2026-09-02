import React from 'react';
import { getYouTubeEmbedUrl } from '@/lib/youtube';

interface YouTubeEmbedProps {
  url?: string;
  caption?: string;
}

export function YouTubeEmbed({ url, caption }: YouTubeEmbedProps) {
  if (!url) return null;

  const embedUrl = getYouTubeEmbedUrl(url);
  if (!embedUrl) return null;

  return (
    <figure className="my-8">
      <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-border bg-black shadow-md">
        <iframe
          src={embedUrl}
          title={caption || 'YouTube Video'}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
          className="absolute inset-0 w-full h-full border-0"
        />
      </div>
      {caption && (
        <figcaption className="text-center text-sm text-foreground/40 mt-2.5">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
