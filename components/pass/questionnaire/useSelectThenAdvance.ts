'use client';

import { useCallback, useRef, useState } from 'react';

export const SELECT_ADVANCE_MS = 520;

export function useSelectThenAdvance<T>(onAdvance: (value: T) => void) {
  const [confirming, setConfirming] = useState<T | null>(null);
  const lockedRef = useRef(false);

  const select = useCallback(
    (value: T) => {
      if (lockedRef.current) return;
      lockedRef.current = true;
      setConfirming(value);

      window.setTimeout(() => {
        onAdvance(value);
        lockedRef.current = false;
        setConfirming(null);
      }, SELECT_ADVANCE_MS);
    },
    [onAdvance],
  );

  return { confirming, select, isLocked: confirming !== null };
}
