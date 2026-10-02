'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Github, RotateCcw } from 'lucide-react';
import { DiscordIcon, XIcon, YoutubeIcon, LinkedinIcon } from '@/components/ui/icons';
import { Button } from '@/components/ui/button';
import { MenuToggleIcon } from '@/components/ui/menu-toggle-icon';
import { PassExternalIcon } from './PassIcons';
import { EASE_OUT_EXPO } from '@/components/creator-pass/motion-primitives';
import { usePassBrand } from './PassBrandProvider';

const GITHUB_URL = 'https://github.com/nitrocloudofficial/nitrostack';
const CONTACT_URL = '/contact';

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
      { label: 'X', href: 'https://x.com/nitrostackai', external: true, icon: <XIcon className="h-[18px] w-[18px]" /> },
      {
        label: 'Discord',
        href: 'https://discord.gg/QkYesRzU4r',
        external: true,
        icon: <DiscordIcon className="h-[18px] w-[18px]" />,
      },
      {
        label: 'YouTube',
        href: 'https://www.youtube.com/@nitrostack',
        external: true,
        icon: <YoutubeIcon className="h-[18px] w-[18px]" />,
      },
      {
        label: 'LinkedIn',
        href: 'https://linkedin.com/company/nitrostack-ai/',
        external: true,
        icon: <LinkedinIcon className="h-[18px] w-[18px]" />,
      },
    ],
  },
  {
    title: 'Build',
    items: [
      {
        label: 'Documentation',
        href: 'https://docs.nitrostack.ai',
        external: true,
        icon: <FileText className="h-[18px] w-[18px]" />,
      },
      {
        label: 'NitroStudio',
        href: 'https://nitrostack.ai/studio',
        external: true,
        icon: (
          <Image
            src="/logo.png"
            alt=""
            width={16}
            height={16}
            className="h-[18px] w-[18px] object-contain opacity-80 brightness-0 invert"
          />
        ),
      },
    ],
  },
];

function MenuIconBadge({ children }: { children: ReactNode }) {
  return (
    <span className="flex h-10 w-10 shrink-0 items-center justify-center text-white">
      {children}
    </span>
  );
}

interface PassTopBarProps {
  /** Hide logo + menu on questionnaire steps for a cleaner layout */
  minimal?: boolean;
  /** Shown in the menu on the success screen — restarts the pass flow */
  onRestart?: () => void;
}

export default function PassTopBar({ minimal = false, onRestart }: PassTopBarProps) {
  const brand = usePassBrand();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  if (minimal) {
    return <div className="h-3 shrink-0 sm:h-4" aria-hidden />;
  }

  return (
    <header className="relative z-50 w-full">
      <nav className="relative flex h-16 w-full items-center justify-between gap-3 px-4 sm:px-6 md:h-14">
        <Link href={brand.siteUrl} className="group flex shrink-0 items-center space-x-2">
          <div className="relative h-[1.7rem] w-[1.7rem] overflow-hidden rounded-full transition-transform group-hover:scale-110">
            <Image
              src={brand.logoUrl}
              alt=""
              fill
              sizes="27px"
              className="object-contain"
              unoptimized={brand.logoUrl.startsWith('http')}
            />
          </div>
          <span className="text-xl font-bold tracking-tight text-white transition-colors group-hover:text-[#05A3FD]">
            {brand.name}
          </span>
        </Link>

        <div ref={panelRef} className="relative z-[60] flex items-center justify-end">
          <Button
            type="button"
            size="icon"
            variant="outline"
            onClick={() => setOpen((v) => !v)}
            className="size-10 rounded-full border-white/15 bg-white/[0.04] text-white hover:bg-white/[0.08] hover:text-white"
            aria-expanded={open}
            aria-haspopup="true"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            <MenuToggleIcon open={open} className="size-6" duration={300} />
          </Button>

          <AnimatePresence>
            {open && (
              <>
                <motion.button
                  type="button"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className="fixed inset-0 z-50 bg-black/65 backdrop-blur-[3px]"
                  aria-label="Close menu"
                  onClick={() => setOpen(false)}
                />
                <motion.div
                  initial={{ opacity: 0, y: -6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -4, scale: 0.98 }}
                  transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                  className="absolute right-0 top-[calc(100%+8px)] z-[60] w-[min(100vw-2rem,345px)] overflow-hidden rounded-2xl border border-white/10 bg-[#0c0e14]/98 shadow-[0_20px_60px_-16px_rgba(0,0,0,0.9)] backdrop-blur-xl"
                  role="menu"
                >
                  {MENU_SECTIONS.map((section) => (
                    <div key={section.title} className="border-b border-white/[0.06]">
                      <p className="px-4 pb-1.5 pt-3.5 text-[11.5px] font-bold uppercase tracking-[0.12em] text-white/35">
                        {section.title}
                      </p>
                      <ul className="pb-2">
                        {section.items.map((item) => (
                          <li key={item.href}>
                            <a
                              href={item.href}
                              target={item.external ? '_blank' : undefined}
                              rel={item.external ? 'noopener noreferrer' : undefined}
                              role="menuitem"
                              onClick={() => setOpen(false)}
                              className="flex min-h-[55px] items-center gap-3.5 px-4 py-3 text-[16px] font-medium text-white/80 transition-colors hover:bg-white/[0.04] hover:text-white"
                            >
                              {item.icon ? (
                                <MenuIconBadge>{item.icon}</MenuIconBadge>
                              ) : (
                                <span className="flex h-10 w-10 shrink-0 items-center justify-center text-sm font-bold text-white/50">
                                  {item.label.charAt(0)}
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

                  {onRestart ? (
                    <div className="border-b border-white/[0.06]">
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setOpen(false);
                          onRestart();
                        }}
                        className="flex min-h-[55px] w-full items-center gap-3.5 px-4 py-3 text-left text-[16px] font-medium text-white/80 transition-colors hover:bg-white/[0.04] hover:text-white"
                      >
                        <MenuIconBadge>
                          <RotateCcw className="h-[18px] w-[18px]" />
                        </MenuIconBadge>
                        <span className="min-w-0 flex-1">Restart</span>
                      </button>
                    </div>
                  ) : null}

                  <div className="flex flex-col gap-3 p-3.5">
                    <a
                      href={GITHUB_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-center gap-2 rounded-full bg-white px-4 py-3.5 text-[15px] font-bold text-black transition-colors hover:bg-white/90"
                    >
                      <Github className="h-[18px] w-[18px] text-black" />
                      Star us on Github
                    </a>
                    <Link
                      href={CONTACT_URL}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-center rounded-full bg-[#187CF4] px-4 py-3.5 text-[15px] font-bold text-white transition-opacity hover:opacity-90"
                    >
                      Contact us
                    </Link>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </nav>
    </header>
  );
}
