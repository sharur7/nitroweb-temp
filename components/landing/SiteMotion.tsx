'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';

const LOADER_KEY = 'nitrostack-landing-loaded';

/** Brief branded loader, shown once per browser session. */
function PageLoader() {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(false);

  useEffect(() => {
    try {
      if (reduce || sessionStorage.getItem(LOADER_KEY)) return;
      sessionStorage.setItem(LOADER_KEY, '1');
    } catch {
      return;
    }
    setShow(true);
    const id = setTimeout(() => setShow(false), 900);
    return () => clearTimeout(id);
  }, [reduce]);

  return (
    <AnimatePresence>
      {show ? (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center gap-6 bg-background"
          aria-hidden
        >
          <motion.span initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4 }} className="relative h-10 w-10">
            <Image src="/logo.png" alt="" fill sizes="40px" className="object-contain" priority />
          </motion.span>
          <span className="h-0.5 w-32 overflow-hidden rounded-full bg-border">
            <motion.span className="block h-full origin-left bg-[#187CF4]" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1] }} />
          </span>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

/** Thin progress line at the top of the page that tracks scroll position. */
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return <motion.div aria-hidden style={{ scaleX }} className="fixed inset-x-0 top-0 z-[80] h-0.5 origin-left bg-[#187CF4]" />;
}

/**
 * Loader, scroll progress, and a soft fade between pages. Used only by pages
 * that opt into the new landing chrome.
 */
export default function SiteMotion({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  return (
    <>
      <PageLoader />
      <ScrollProgress />
      <motion.div key={pathname} initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}>
        {children}
      </motion.div>
    </>
  );
}
