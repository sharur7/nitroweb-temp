'use client';

import { motion } from 'framer-motion';
import type { IdeaCategory, IdeaCategoryId } from '@/lib/idea-categories';

interface IdeaCategoryFiltersProps {
  categories: IdeaCategory[];
  active: IdeaCategoryId | 'all';
  onChange: (id: IdeaCategoryId | 'all') => void;
}

export default function IdeaCategoryFilters({
  categories,
  active,
  onChange,
}: IdeaCategoryFiltersProps) {
  const tabs: Array<{ id: IdeaCategoryId | 'all'; label: string }> = [
    { id: 'all', label: 'All' },
    ...categories.map((c) => ({ id: c.id, label: c.label })),
  ];

  return (
    <div className="-mx-1 mt-4 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <div className="flex min-w-min gap-2 px-1">
        {tabs.map((tab) => {
          const selected = active === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChange(tab.id)}
              className={`relative shrink-0 rounded-full px-3.5 py-2 text-[12px] font-medium transition-colors sm:text-[13px] ${
                selected ? 'text-[#06070A]' : 'text-white/55 hover:text-white/80'
              }`}
            >
              {selected && (
                <motion.span
                  layoutId="idea-category-pill"
                  className="absolute inset-0 rounded-full bg-white shadow-[0_4px_20px_rgba(255,255,255,0.12)]"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                />
              )}
              <span className="relative z-[1]">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
