'use client';

import { useEffect, useRef, useState } from 'react';
import { killCreatorPassScrollTriggers } from '@/lib/gsap-scroll-cleanup';

export interface DeviceMotion {
  /** Viewport ≤ 767px */
  isMobile: boolean;
  /** Primary input is touch */
  isTouch: boolean;
  /** User prefers reduced motion */
  reduceMotion: boolean;
  /** Use lighter animations (mobile, touch, or reduced motion) */
  preferLightMotion: boolean;
  /** Pass card width in px for current viewport */
  passCardWidth: number;
  ready: boolean;
}

function getPassCardWidth(): number {
  if (typeof window === 'undefined') return 300;
  const w = window.innerWidth;
  if (w < 380) return Math.min(272, w - 48);
  if (w < 640) return Math.min(300, w - 56);
  if (w < 1024) return 320;
  return 340;
}

export function useDeviceMotion(): DeviceMotion {
  const [state, setState] = useState<DeviceMotion>({
    isMobile: false,
    isTouch: false,
    reduceMotion: false,
    preferLightMotion: false,
    passCardWidth: 300,
    ready: false,
  });
  const wasMobileRef = useRef<boolean | null>(null);

  useEffect(() => {
    const mqMobile = window.matchMedia('(max-width: 767px)');
    const mqTouch = window.matchMedia('(pointer: coarse)');
    const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');

    const sync = () => {
      const isMobile = mqMobile.matches;
      const isTouch = mqTouch.matches;
      const reduceMotion = mqReduce.matches;

      if (wasMobileRef.current !== null && wasMobileRef.current !== isMobile) {
        killCreatorPassScrollTriggers();
      }
      wasMobileRef.current = isMobile;

      setState({
        isMobile,
        isTouch,
        reduceMotion,
        preferLightMotion: isMobile || isTouch || reduceMotion,
        passCardWidth: getPassCardWidth(),
        ready: true,
      });
    };

    sync();
    mqMobile.addEventListener('change', sync);
    mqTouch.addEventListener('change', sync);
    mqReduce.addEventListener('change', sync);
    window.addEventListener('resize', sync, { passive: true });
    window.addEventListener('orientationchange', sync, { passive: true });

    return () => {
      mqMobile.removeEventListener('change', sync);
      mqTouch.removeEventListener('change', sync);
      mqReduce.removeEventListener('change', sync);
      window.removeEventListener('resize', sync);
      window.removeEventListener('orientationchange', sync);
    };
  }, []);

  return state;
}
