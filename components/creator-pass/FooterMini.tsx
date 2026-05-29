'use client';

import React from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';

const links = [
  { href: '/', label: 'Home' },
  { href: '/cloud', label: 'Cloud' },
  { href: '/templates', label: 'Templates' },
];

export default function FooterMini() {
  const reduce = useReducedMotion();

  return (
    <motion.footer
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-40px' }}
      variants={{
        hidden: { opacity: 0 },
        show: {
          opacity: 1,
          transition: { staggerChildren: 0.08, delayChildren: 0.05 },
        },
      }}
      className="relative z-10 w-full border-t border-white/5 px-5 py-8 sm:px-8"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-[11px] text-white/40 sm:flex-row">
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 8 },
            show: { opacity: 1, y: 0 },
          }}
        >
          {new Date().getFullYear()} NitroStack. Built for builders.
        </motion.div>
        <div className="flex items-center gap-4">
          {links.map((l) => (
            <motion.div
              key={l.href}
              variants={{
                hidden: { opacity: 0, y: 8 },
                show: { opacity: 1, y: 0 },
              }}
            >
              <Link
                href={l.href}
                className="relative inline-block transition hover:text-white"
              >
                <span className="relative">
                  {l.label}
                  {!reduce && (
                    <motion.span
                      aria-hidden
                      className="absolute -bottom-0.5 left-0 h-px w-full origin-left bg-gradient-to-r from-[#187CF4] to-[#05A3FD]"
                      initial={{ scaleX: 0 }}
                      whileHover={{ scaleX: 1 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    />
                  )}
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.footer>
  );
}
