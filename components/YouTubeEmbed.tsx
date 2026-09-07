import React from 'react';
import { getYouTubeEmbedUrl } from '@/lib/youtube';

interface YouTubeEmbedProps {
  url?: string;
  caption?: string;
  /** YouTube Shorts / vertical video. Uses a 9:16 frame instead of 16:9. */
  portrait?: boolean;
}

export function YouTubeEmbed({ url, caption, portrait = false }: YouTubeEmbedProps) {
  if (!url) return null;

  const embedUrl = getYouTubeEmbedUrl(url);
  if (!embedUrl) return null;

  return (
    <figure className={portrait ? 'my-0' : 'my-8'}>
      <div
        className={
          portrait
            ? 'relative mx-auto aspect-[9/16] w-full overflow-hidden rounded-2xl border border-border bg-black shadow-md'
            : 'relative aspect-video w-full overflow-hidden rounded-xl border border-border bg-black shadow-md'
        }
      >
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
