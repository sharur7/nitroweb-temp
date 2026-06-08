'use client';

import { useMemo } from 'react';
import { splitIdeaTitleWithHighlights } from '@/lib/pass-idea-title-highlight';

interface IdeaTitleTextProps {
  title: string;
  ideaId: string;
  className?: string;
}

export default function IdeaTitleText({ title, ideaId, className = '' }: IdeaTitleTextProps) {
  const segments = useMemo(
    () => splitIdeaTitleWithHighlights(title, ideaId),
    [title, ideaId],
  );

  return (
    <p className={`pass-idea-title text-left text-[18px] sm:text-[19px] ${className}`.trim()}>
      {segments.map((segment, index) =>
        segment.highlight ? (
          <span key={index} className="pass-idea-title-em">
            {segment.text}
          </span>
        ) : (
          <span key={index}>{segment.text}</span>
        ),
      )}
    </p>
  );
}
