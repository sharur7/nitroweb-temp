'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PassBrand from './PassBrand';
import {
  PassMenuIcon,
  PassCloseIcon,
  PassExternalIcon,
  PassSocialX,
  PassSocialGithub,
  PassSocialDiscord,
  PassSocialMail,
  PassSocialDocs,
} from './PassIcons';
import { EASE_OUT_EXPO } from '@/components/creator-pass/motion-primitives';

const SITE_URL = 'https://nitrostack.ai';

type MenuItem = {
  label: string;
  href: string;
  external?: boolean;
  icon?: ReactNode;
};

const MENU_SECTIONS: { title: string; items: MenuItem[] }[] = [
  {
    title: 'Connect',
    items: [
      { label: 'X / Twitter', href: 'https://x.com/nitrostackai', external: true, icon: <PassSocialX /> },
      { label: 'GitHub', href: 'https://github.com/nitrocloudofficial/nitrostack', external: true, icon: <PassSocialGithub /> },
      { label: 'Discord', href: 'https://discord.gg/uVWey6UhuD', external: true, icon: <PassSocialDiscord /> },
      { label: 'contact@nitrostack.ai', href: 'mailto:contact@nitrostack.ai', icon: <PassSocialMail /> },
    ],
  },
  {
    title: 'Build',
    items: [
      { label: 'Documentation', href: 'https://docs.nitrostack.ai', external: true, icon: <PassSocialDocs /> },
      { label: 'NitroStudio', href: 'https://nitrostack.ai/studio', external: true },
      { label: 'Templates', href: 'https://nitrostack.ai/templates', external: true },
    ],
  },
];

export default function PassTopBar() {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onPointer = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onPointer);
    };
  }, [open]);

  return (
    <header className="relative z-50 flex items-center justify-between px-4 py-4 sm:px-5">
      <a
        href={SITE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-[10px] outline-none transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[#05A3FD]/45"
        aria-label="NitroStack — nitrostack.ai"
      >
        <PassBrand />
      </a>

      <div ref={panelRef} className="relative">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex h-11 w-11 items-center justify-center rounded-[12px] border border-white/10 bg-[#12151e] text-[#9BD0FF] transition-colors hover:border-[#05A3FD]/40 hover:bg-[#05A3FD]/10"
          aria-expanded={open}
          aria-haspopup="true"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <PassCloseIcon size={20} /> : <PassMenuIcon size={20} />}
        </button>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -6, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4, scale: 0.98 }}
              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
              className="absolute right-0 top-[calc(100%+8px)] w-[min(100vw-2rem,300px)] overflow-hidden rounded-[16px] border border-white/10 bg-[#0c0e14] shadow-[0_20px_60px_-16px_rgba(0,0,0,0.9)]"
              role="menu"
            >
              {MENU_SECTIONS.map((section) => (
                <div key={section.title} className="border-b border-white/[0.06] last:border-0">
                  <p className="pass-mono px-4 pb-1 pt-3 text-white/35">{section.title}</p>
                  <ul className="pb-2">
                    {section.items.map((item) => (
                      <li key={item.href}>
                        <a
                          href={item.href}
                          target={item.external ? '_blank' : undefined}
                          rel={item.external ? 'noopener noreferrer' : undefined}
                          role="menuitem"
                          onClick={() => setOpen(false)}
                          className="pass-body flex items-center gap-3 px-4 py-2.5 text-[14px] text-white/70 transition-colors hover:bg-white/[0.04] hover:text-white"
                        >
                          {item.icon && (
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-[#05A3FD]/20 bg-[#05A3FD]/8 text-[#9BD0FF]">
                              {item.icon}
                            </span>
                          )}
                          <span className="min-w-0 flex-1 truncate">{item.label}</span>
                          {item.external && (
                            <PassExternalIcon className="shrink-0 text-white/30" />
                          )}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
