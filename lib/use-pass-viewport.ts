'use client';

import { useEffect, useState } from 'react';

export const PASS_DESKTOP_MEDIA_QUERY = '(min-width: 1024px)';

export interface PassViewport {
  /** Viewport ≥ 1024px — matches pass.css `lg` layout rules */
  isDesktop: boolean;
  ready: boolean;
}

export function usePassViewport(): PassViewport {
  const [state, setState] = useState<PassViewport>({
    isDesktop: false,
    ready: false,
  });

  useEffect(() => {
    const mq = window.matchMedia(PASS_DESKTOP_MEDIA_QUERY);

    const sync = () => {
      setState({ isDesktop: mq.matches, ready: true });
    };

    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  return state;
}
