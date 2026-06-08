'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import type { BuildIdea } from '../types';
import { EASE_OUT_EXPO } from '@/components/creator-pass/motion-primitives';
import { createCreatorIdea, CreatorsApiError } from '@/lib/creators-api';
import { mapCreatorIdeaToBuildIdea } from '@/lib/creators-pass-data';
import {
  categoriesPresentInIdeas,
  type IdeaCategoryId,
} from '@/lib/idea-categories';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import ExplodingInput from '@/components/ui/exploding-input';
import IdeaTitleText from '../IdeaTitleText';
import { useIdeaTypingPlaceholder } from '../IdeaTypingPlaceholder';
import { SHOW_BUILD_TYPE_UI } from '../pass-config';
import ShinyButton from '@/components/ui/shiny-button';
import GameButton from '../GameButton';
import PassIdeaCard from '../PassIdeaCard';
import { PassCheckIcon } from '../PassIcons';
import {
  PassHeading,
  PassStickyFooter,
  usePassStickyScrollPadding,
} from '../pass-ui';
import OptionSelectFlash from './OptionSelectFlash';
import { useSelectThenAdvance } from './useSelectThenAdvance';

const BUILD_TYPE_LABELS: Record<'app' | 'server', string> = {
  app: 'App',
  server: 'Server',
};

const IDEA_PAGE_SIZE = 9;
const OPTION_MIN_H = 'min-h-[5.5rem]';

type BuildMode = 'explore' | 'own';

function domainFromIdea(idea: string): string {
  const segment = idea.split(/[-|,]/)[0]?.trim() ?? idea;
  return (
    segment
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 48) || 'custom'
  );
}

function OptionCheck({ selected }: { selected: boolean }) {
  return (
    <span
      className={`flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-[6px] border-2 transition-colors ${
        selected ? 'border-white bg-white text-[#06070A]' : 'border-white/25 bg-transparent'
      }`}
    >
      {selected ? <PassCheckIcon size={11} /> : null}
    </span>
  );
}

interface QuestionBuildProps {
  ideas: BuildIdea[];
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  onIdeaCreated: (idea: BuildIdea) => void;
  onNext: () => void;
}

export default function QuestionBuild({
  ideas,
  selectedId,
  onSelect,
  onIdeaCreated,
  onNext,
}: QuestionBuildProps) {
  const [mode, setMode] = useState<BuildMode>('explore');
  const [categoryFilter, setCategoryFilter] = useState<IdeaCategoryId | 'all'>('all');
  const [visibleCount, setVisibleCount] = useState(IDEA_PAGE_SIZE);
  const [customIdeaText, setCustomIdeaText] = useState('');
  const [customIdeaType, setCustomIdeaType] = useState<'app' | 'server'>('app');
  const [typeMenuOpen, setTypeMenuOpen] = useState(false);
  const [customError, setCustomError] = useState<string | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [ideaFocused, setIdeaFocused] = useState(false);
  const typeMenuRef = useRef<HTMLDivElement>(null);
  const exploreTabsRef = useRef<HTMLDivElement>(null);

  const { confirming: confirmingIdeaId, select: selectIdea, isLocked: ideaSelectLocked } =
    useSelectThenAdvance((id: string) => {
      onSelect(id);
      onNext();
    });

  const hasIdeaText = customIdeaText.trim().length > 0;
  const showOverlay = customIdeaText.length === 0;
  const typedPlaceholder = useIdeaTypingPlaceholder(showOverlay && !ideaFocused);
  const canSubmitOwn = customIdeaText.trim().length >= 8;
  const scrollPadding = usePassStickyScrollPadding(true);

  const ideaCategories = useMemo(() => categoriesPresentInIdeas(ideas), [ideas]);
  const filteredIdeas = useMemo(
    () =>
      categoryFilter === 'all'
        ? ideas
        : ideas.filter((idea) => idea.category === categoryFilter),
    [ideas, categoryFilter],
  );
  const displayedIdeas = useMemo(
    () => filteredIdeas.slice(0, visibleCount),
    [filteredIdeas, visibleCount],
  );
  const canShowMore = filteredIdeas.length > displayedIdeas.length;

  useEffect(() => {
    setVisibleCount(IDEA_PAGE_SIZE);
  }, [categoryFilter]);

  useEffect(() => {
    if (!SHOW_BUILD_TYPE_UI || !typeMenuOpen) return;

    const onPointerDown = (event: MouseEvent) => {
      if (!typeMenuRef.current?.contains(event.target as Node)) {
        setTypeMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', onPointerDown);
    return () => document.removeEventListener('mousedown', onPointerDown);
  }, [typeMenuOpen]);

  const handleOwnIdea = () => {
    setMode('own');
    onSelect(null);
    setCustomError(null);
  };

  const handleBrowseIdeas = () => {
    setMode('explore');
    setCustomIdeaText('');
    setCustomError(null);
    setIdeaFocused(false);
  };

  const handleCreateIdea = async () => {
    const idea = customIdeaText.trim();
    if (idea.length < 8) {
      setCustomError('Describe your idea in at least 8 characters.');
      return;
    }

    setIsCreating(true);
    setCustomError(null);

    try {
      const created = await createCreatorIdea({
        idea,
        domain: domainFromIdea(idea),
        type: customIdeaType,
      });
      const mapped = mapCreatorIdeaToBuildIdea(created);
      onIdeaCreated(mapped);
      onSelect(mapped.id);
      setCustomIdeaText('');
      onNext();
    } catch (error) {
      setCustomError(
        error instanceof CreatorsApiError
          ? error.message
          : 'Could not save your idea. Please try again.',
      );
    } finally {
      setIsCreating(false);
    }
  };

  const categoryTabs: Array<{ id: IdeaCategoryId | 'all'; label: string }> = [
    { id: 'all', label: 'All' },
    ...ideaCategories.map((c) => ({ id: c.id, label: c.label })),
  ];

  return (
    <>
      <div className={`flex min-h-0 flex-1 flex-col ${scrollPadding}`}>
        <div className="shrink-0 px-4 pt-2 sm:px-5">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
          >
            <PassHeading
              title={
                mode === 'explore' ? (
                  <>
                    What MCP will you build? Pick one{' '}
                    <span className="inline-block translate-y-px" aria-hidden>
                      👇
                    </span>
                  </>
                ) : (
                  'What MCP will you build?'
                )
              }
            />
          </motion.div>

          <AnimatePresence mode="wait">
            {mode === 'own' ? (
              <motion.div
                key="own-idea"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
                className="mt-5"
              >
                <div className={`pass-idea-shell flex h-full ${OPTION_MIN_H} items-stretch ${ideaFocused ? 'pass-idea-shell--focused' : ''}`}>
                  <label htmlFor="custom-idea" className="relative z-[1] flex h-full min-h-0 w-full flex-1">
                    <textarea
                      id="custom-idea"
                      value={customIdeaText}
                      onChange={(e) => {
                        setCustomIdeaText(e.target.value);
                        if (customError) setCustomError(null);
                      }}
                      onFocus={() => setIdeaFocused(true)}
                      onBlur={() => setIdeaFocused(false)}
                      className="pass-idea-field"
                      aria-label="Describe your MCP idea"
                      autoFocus
                    />
                    {showOverlay && !ideaFocused ? (
                      <div
                        aria-hidden
                        className="pointer-events-none absolute inset-0 flex items-center text-[16px] leading-snug text-white/30"
                      >
                        <span>
                          {typedPlaceholder}
                          <span className="pass-typing-caret ml-px inline-block w-[2px] bg-white/50">&nbsp;</span>
                        </span>
                      </div>
                    ) : null}
                    <ExplodingInput
                      content={[
                        <span key="1" className="text-lg">
                          ✨
                        </span>,
                        <span key="2" className="text-lg">
                          🚀
                        </span>,
                        <span key="3" className="text-lg">
                          💡
                        </span>,
                      ]}
                      count={2}
                      gravity={0.55}
                      duration={2.4}
                    />
                  </label>
                </div>

                <button
                  type="button"
                  onClick={handleBrowseIdeas}
                  className="mt-4 font-poppins text-[13px] font-medium text-white/55 underline-offset-4 transition-colors hover:text-white/78 hover:underline"
                >
                  ← Back to MCP Ideas
                </button>

                {SHOW_BUILD_TYPE_UI && hasIdeaText ? (
                  <div className="mt-5 flex w-full items-center justify-between gap-4 px-0">
                    <span className="font-poppins text-[15px] font-semibold text-white">Build type</span>
                    <div ref={typeMenuRef} className="relative inline-flex items-center">
                      <button
                        type="button"
                        onClick={() => setTypeMenuOpen((open) => !open)}
                        className="inline-flex items-center gap-1.5 font-poppins text-[15px] font-semibold text-white transition-colors hover:text-white/80"
                        aria-expanded={typeMenuOpen}
                        aria-haspopup="listbox"
                      >
                        {BUILD_TYPE_LABELS[customIdeaType]}
                        <ChevronDown
                          className={`h-4 w-4 text-white/60 transition-transform ${typeMenuOpen ? 'rotate-180' : ''}`}
                        />
                      </button>

                      <AnimatePresence>
                        {typeMenuOpen ? (
                          <motion.div
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.18 }}
                            role="listbox"
                            className="absolute right-0 top-full z-20 mt-2 min-w-[10rem] overflow-hidden rounded-xl border border-white/15 bg-[#0c0e14] py-1 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.8)]"
                          >
                            {(['app', 'server'] as const).map((type) => {
                              const active = customIdeaType === type;
                              return (
                                <button
                                  key={type}
                                  type="button"
                                  role="option"
                                  aria-selected={active}
                                  onClick={() => {
                                    setCustomIdeaType(type);
                                    setTypeMenuOpen(false);
                                  }}
                                  className={`flex w-full items-center px-4 py-2.5 text-left font-poppins text-[15px] font-medium transition-colors ${
                                    active
                                      ? 'bg-[#05A3FD]/12 text-[#9BD0FF]'
                                      : 'text-white/75 hover:bg-white/[0.04] hover:text-white'
                                  }`}
                                >
                                  {BUILD_TYPE_LABELS[type]}
                                </button>
                              );
                            })}
                          </motion.div>
                        ) : null}
                      </AnimatePresence>
                    </div>
                  </div>
                ) : null}

                {customError ? (
                  <p
                    className="mt-4 rounded-xl border border-red-400/30 bg-red-500/10 px-3 py-2.5 text-[13px] text-red-200"
                    role="alert"
                  >
                    {customError}
                  </p>
                ) : null}
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

        <AnimatePresence mode="wait">
          {mode === 'explore' ? (
            <motion.div
              key="explore"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mt-7 flex min-h-0 flex-1 flex-col px-4 sm:mt-8 sm:px-5"
            >
              {ideas.length === 0 ? (
                <p className="pass-body rounded-xl border border-white/10 bg-white/[0.03] px-4 py-5 text-center text-[14px] text-white/55">
                  Curated ideas are loading. Try again in a moment.
                </p>
              ) : (
                <>
                  <div
                    ref={exploreTabsRef}
                    className="pass-idea-filter-bar sticky top-0 z-20 -mx-4 mb-6 shrink-0 scroll-mt-2 px-4 pb-3.5 pt-1 backdrop-blur-md sm:-mx-5 sm:mb-7 sm:px-5"
                  >
                    <Tabs
                      value={categoryFilter}
                      onValueChange={(value) => setCategoryFilter(value as IdeaCategoryId | 'all')}
                      className="w-full"
                    >
                      <div className="overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                        <TabsList
                          variant="button"
                          size="lg"
                          className="min-w-min gap-1.5 bg-transparent p-0 font-poppins"
                        >
                          {categoryTabs.map((tab) => (
                            <TabsTrigger
                              key={tab.id}
                              value={tab.id}
                              className="pass-idea-filter-tab text-[15px] font-semibold sm:text-base"
                            >
                              {tab.label}
                            </TabsTrigger>
                          ))}
                        </TabsList>
                      </div>
                    </Tabs>
                  </div>

                  <div className="min-h-0 flex-1 overflow-y-auto pb-2">
                    {filteredIdeas.length === 0 ? (
                      <p className="pass-body rounded-xl border border-white/10 bg-white/[0.03] px-4 py-5 text-center text-[14px] text-white/55">
                        No ideas in this category yet. Try another filter.
                      </p>
                    ) : (
                      <>
                        <div className="pass-idea-grid grid grid-cols-1 sm:grid-cols-2">
                          {displayedIdeas.map((idea, i) => {
                            const selected =
                              confirmingIdeaId === idea.id || selectedId === idea.id;
                            const dimmed = ideaSelectLocked && confirmingIdeaId !== idea.id;

                            return (
                              <motion.div
                                key={idea.id}
                                layout
                                initial={{ opacity: 0, y: 10 }}
                                animate={{
                                  opacity: dimmed ? 0.45 : 1,
                                  y: 0,
                                  scale: confirmingIdeaId === idea.id ? [1, 1.02, 1.01] : 1,
                                }}
                                transition={{
                                  duration: confirmingIdeaId === idea.id ? 0.52 : 0.32,
                                  delay: confirmingIdeaId === idea.id ? 0 : i * 0.03,
                                  ease: EASE_OUT_EXPO,
                                }}
                                className={`relative ${
                                  ideaSelectLocked && confirmingIdeaId !== idea.id
                                    ? 'pointer-events-none'
                                    : ''
                                }`}
                              >
                                <PassIdeaCard
                                  selected={selected}
                                  onClick={() => selectIdea(idea.id)}
                                  innerClassName="relative"
                                >
                                  <OptionSelectFlash active={confirmingIdeaId === idea.id} />
                                  <div className="relative z-10 flex h-full min-h-[7.5rem] flex-col justify-between gap-6 pr-6">
                                    <div className="flex items-start justify-between gap-4">
                                      <span className="pass-idea-category">
                                        <span className="pass-idea-category-dot" aria-hidden />
                                        {idea.categoryLabel}
                                      </span>
                                      <motion.span
                                        animate={
                                          confirmingIdeaId === idea.id
                                            ? { scale: [1, 1.2, 1], rotate: [0, -8, 0] }
                                            : { scale: 1 }
                                        }
                                        transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
                                      >
                                        <OptionCheck selected={selected} />
                                      </motion.span>
                                    </div>
                                    <IdeaTitleText title={idea.title} ideaId={idea.id} />
                                  </div>
                                </PassIdeaCard>
                              </motion.div>
                            );
                          })}
                        </div>

                        {canShowMore ? (
                          <button
                            type="button"
                            onClick={() =>
                              setVisibleCount((count) =>
                                Math.min(count + IDEA_PAGE_SIZE, filteredIdeas.length),
                              )
                            }
                            className="mt-5 w-full rounded-xl border border-white/15 bg-white/[0.03] py-3.5 font-poppins text-[14px] font-semibold text-white/75 transition-colors hover:border-white/30 hover:bg-white/[0.06]"
                          >
                            Show more
                          </button>
                        ) : null}
                      </>
                    )}
                  </div>
                </>
              )}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      <PassStickyFooter>
        {mode === 'explore' ? (
          <ShinyButton variant="white" onClick={handleOwnIdea}>
            I have my own idea
          </ShinyButton>
        ) : (
          <GameButton
            disabled={isCreating || !canSubmitOwn}
            shine={false}
            onClick={handleCreateIdea}
          >
            {isCreating ? 'Saving…' : 'Continue'}
          </GameButton>
        )}
      </PassStickyFooter>
    </>
  );
}
