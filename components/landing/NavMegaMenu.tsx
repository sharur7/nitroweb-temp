'use client';

import React, { useLayoutEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ProductArt, type ArtKind } from './ProductArt';

export type MegaItem = {
  name: string;
  href: string;
  description: string;
  icon: LucideIcon;
  /** Illustration shown on the item's card (cards layout). */
  preview?: ArtKind;
};

export type MegaFeatured = {
  eyebrow: string;
  title: string;
  body: string;
  href: string;
  cta: string;
  image?: string;
};

export type MegaMenuConfig = {
  key: string;
  label: string;
  items: MegaItem[];
  activePaths: string[];
  /** "cards": a row of illustrated product cards. "featured": list plus a fixed card on the right. */
  layout: 'cards' | 'featured';
  featured?: MegaFeatured;
};

function MenuLink({ href, onClick, className, children, onMouseEnter }: { href: string; onClick?: () => void; className?: string; children: React.ReactNode; onMouseEnter?: () => void }) {
  const external = href.startsWith('http');
  return (
    <Link
      href={href}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onFocus={onMouseEnter}
      className={className}
      {...(external && !href.includes('cloud.nitrostack.ai') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </Link>
  );
}

/** Baseten-style product row: icon, name, one line, and an illustration. */
function ProductCards({ items, onSelect }: { items: MegaItem[]; onSelect?: () => void }) {
  return (
    <ul className="grid grid-cols-2 gap-2 p-1 sm:grid-cols-3 lg:grid-cols-5">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <li key={item.name}>
            <MenuLink
              href={item.href}
              onClick={onSelect}
              className="group flex h-full flex-col rounded-md p-3 transition-colors hover:bg-[#187CF4]/[0.06] dark:hover:bg-white/[0.04]"
            >
              <span className="flex items-center gap-2 text-sm font-medium text-foreground">
                <Icon className="h-4 w-4 text-[#1366D6] dark:text-[#7FB8FF]" />
                {item.name}
                <ArrowRight className="ml-auto h-3.5 w-3.5 -translate-x-1 text-[#1366D6] opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
              </span>
              <span className="mt-1.5 block min-h-[2.6em] text-[12.5px] leading-snug text-muted-foreground">{item.description}</span>
              <span className="mt-3 block aspect-[5/3] overflow-hidden rounded-lg transition-transform duration-300 group-hover:-translate-y-0.5">
                {item.preview ? <ProductArt kind={item.preview} /> : null}
              </span>
            </MenuLink>
          </li>
        );
      })}
    </ul>
  );
}

/**
 * Landing-style mega menu: a row of illustrated product cards, or a list
 * with a featured card on the right.
 */
export function NavMegaMenu({ open, menu, onSelect }: { open: boolean; menu: MegaMenuConfig; onSelect?: () => void }) {
  const cards = menu.layout === 'cards';
  const width = cards ? 'w-[min(1080px,calc(100vw-2rem))]' : 'w-[min(700px,calc(100vw-2rem))]';
  const ref = useRef<HTMLDivElement>(null);
  const [left, setLeft] = useState<number | null>(null);

  // Card rows are centred on the page, wherever their trigger sits in the nav.
  useLayoutEffect(() => {
    if (!open || !cards) return;
    const place = () => {
      const parent = ref.current?.parentElement;
      if (!parent || !ref.current) return;
      const w = ref.current.offsetWidth;
      setLeft(window.innerWidth / 2 - w / 2 - parent.getBoundingClientRect().left);
    };
    place();
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, [open, cards]);

  return (
    <AnimatePresence>
      {open ? (
        <div
          ref={ref}
          style={cards ? { left: left ?? 0, visibility: left === null ? 'hidden' : undefined } : undefined}
          className={cn('absolute top-full z-[70] pt-3', cards ? '' : 'left-1/2 -translate-x-1/2', width)}
        >
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="overflow-hidden rounded-lg border border-border bg-white p-2 dark:bg-card"
          >
            {cards ? (
              <ProductCards items={menu.items} onSelect={onSelect} />
            ) : (
              <div className="grid grid-cols-[1fr_1fr] gap-2">
                <ul className="flex flex-col gap-0.5 p-1">
                  {menu.items.map((item) => {
                    const Icon = item.icon;
                    return (
                      <li key={item.name}>
                        <MenuLink href={item.href} onClick={onSelect} className="group flex items-start gap-3 rounded-md px-3 py-2.5 transition-colors hover:bg-[#187CF4]/[0.07]">
                          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#187CF4]/10 text-[#1366D6] transition-colors group-hover:bg-[#187CF4] group-hover:text-white dark:text-[#7FB8FF]">
                            <Icon className="h-4 w-4" />
                          </span>
                          <span className="min-w-0">
                            <span className="flex items-center gap-1 text-sm font-medium text-foreground">
                              {item.name}
                              {item.href.startsWith('http') ? <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" /> : null}
                            </span>
                            <span className="mt-0.5 block text-[13px] leading-snug text-muted-foreground">{item.description}</span>
                          </span>
                        </MenuLink>
                      </li>
                    );
                  })}
                </ul>

                {menu.featured ? (
                  <MenuLink href={menu.featured.href} onClick={onSelect} className="group flex flex-col overflow-hidden rounded-md bg-[#F4F7FC] dark:bg-white/[0.04]">
                    {menu.featured.image ? (
                      <div className="relative aspect-[16/8] w-full overflow-hidden bg-black">
                        <Image src={menu.featured.image} alt="" fill sizes="340px" className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]" />
                      </div>
                    ) : null}
                    <div className="flex flex-1 flex-col p-4">
                      <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#1366D6] dark:text-[#7FB8FF]">{menu.featured.eyebrow}</span>
                      <span className="mt-1.5 text-[15px] font-medium leading-snug text-foreground">{menu.featured.title}</span>
                      <span className="mt-1 text-[13px] leading-snug text-muted-foreground">{menu.featured.body}</span>
                      <span className="mt-auto inline-flex items-center gap-1 pt-3 text-[13px] font-medium text-[#1366D6] dark:text-[#7FB8FF]">
                        {menu.featured.cta} <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </MenuLink>
                ) : null}
              </div>
            )}
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
