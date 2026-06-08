'use client';

import { useEffect, useState } from 'react';

const PHRASES = [
  'Describe your MCP idea',
  'e.g. Shopify admin copilot for order refunds and inventory alerts',
];

export function useIdeaTypingPlaceholder(active: boolean) {
  const [text, setText] = useState('');
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!active) return;

    const phrase = PHRASES[phraseIndex];
    const typeMs = 42;
    const deleteMs = 28;
    const pauseMs = 2000;

    let timer: ReturnType<typeof setTimeout>;

    if (!deleting && text.length < phrase.length) {
      timer = setTimeout(() => setText(phrase.slice(0, text.length + 1)), typeMs);
    } else if (!deleting && text.length === phrase.length) {
      timer = setTimeout(() => setDeleting(true), pauseMs);
    } else if (deleting && text.length > 0) {
      timer = setTimeout(() => setText(text.slice(0, -1)), deleteMs);
    } else {
      setDeleting(false);
      setPhraseIndex((index) => (index + 1) % PHRASES.length);
    }

    return () => clearTimeout(timer);
  }, [active, deleting, phraseIndex, text]);

  useEffect(() => {
    if (!active) {
      setText('');
      setPhraseIndex(0);
      setDeleting(false);
    }
  }, [active]);

  return text;
}

interface IdeaTextareaWithTypingPlaceholderProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
  className?: string;
  rows?: number;
}

export default function IdeaTextareaWithTypingPlaceholder({
  id,
  value,
  onChange,
  className = '',
  rows = 5,
}: IdeaTextareaWithTypingPlaceholderProps) {
  const [focused, setFocused] = useState(false);
  const showOverlay = value.length === 0;
  const typedPlaceholder = useIdeaTypingPlaceholder(showOverlay && !focused);

  return (
    <div className="relative">
      <textarea
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        rows={rows}
        className={`pass-input min-h-[11rem] resize-none px-5 py-5 text-[16px] leading-relaxed ${className}`}
        aria-label="Describe your MCP idea"
      />
      {showOverlay && !focused ? (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 flex items-start px-5 py-5 text-[16px] leading-relaxed text-white/30"
        >
          <span>
            {typedPlaceholder}
            <span className="pass-typing-caret ml-px inline-block w-[2px] bg-white/50">&nbsp;</span>
          </span>
        </div>
      ) : null}
    </div>
  );
}
