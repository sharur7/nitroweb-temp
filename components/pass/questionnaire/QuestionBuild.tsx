'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { BuildIdea } from '../types';
import { EASE_OUT_EXPO } from '@/components/creator-pass/motion-primitives';
import { createCreatorIdea, CreatorsApiError } from '@/lib/creators-api';
import { ideaIconIdForKey, mapCreatorIdeaToBuildIdea } from '@/lib/creators-pass-data';
import GameButton from '../GameButton';
import { PassIdeaIcon, PassCheckIcon } from '../PassIcons';
import { PassHeading, PassInput, PassStickyFooter } from '../pass-ui';

const INITIAL_COUNT = 6;
const CUSTOM_IDEA_ICON = 'personal';

function domainFromIdea(idea: string): string {
  const segment = idea.split(/[—–\-|,]/)[0]?.trim() ?? idea;
  return (
    segment
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 48) || 'custom'
  );
}

interface QuestionBuildProps {
  ideas: BuildIdea[];
  selectedId: string | null;
  showMore: boolean;
  onSelect: (id: string) => void;
  onToggleMore: () => void;
  onIdeaCreated: (idea: BuildIdea) => void;
  onNext: () => void;
}

export default function QuestionBuild({
  ideas,
  selectedId,
  showMore,
  onSelect,
  onToggleMore,
  onIdeaCreated,
  onNext,
}: QuestionBuildProps) {
  const [showCustomForm, setShowCustomForm] = useState(false);
  const [customIdeaText, setCustomIdeaText] = useState('');
  const [customIdeaType, setCustomIdeaType] = useState<'app' | 'server'>('app');
  const [customError, setCustomError] = useState<string | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  const visible = showMore ? ideas : ideas.slice(0, INITIAL_COUNT);
  const canContinue = Boolean(selectedId);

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
      setShowCustomForm(false);
      setCustomIdeaText('');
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

  return (
    <div className="flex flex-1 flex-col pb-28">
      <div className="flex-1 px-4 pt-2 sm:px-5">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
        >
          <PassHeading
            title="What would you build first?"
            subtitle="Pick a curated idea or create your own — it gets saved for other builders too."
          />
        </motion.div>

        <motion.button
          type="button"
          layout
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
          onClick={() => setShowCustomForm((open) => !open)}
          className={`pass-panel mt-5 w-full p-3.5 text-left transition-[border-color,box-shadow] duration-200 sm:p-4 ${
            showCustomForm
              ? 'border-[#05A3FD]/50 shadow-[0_0_0_1px_rgba(5,163,253,0.4),inset_0_1px_0_rgba(155,208,255,0.12)]'
              : 'hover:border-white/14'
          }`}
        >
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] border border-[#05A3FD]/35 bg-[#05A3FD]/12">
              <PassIdeaIcon id={CUSTOM_IDEA_ICON} size={24} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="pass-display block text-[14px] text-white">Create your own idea</span>
              <span className="pass-body mt-0.5 block text-[12px] text-white/45">
                Add it to the library and build with it on your pass
              </span>
            </span>
            <span className="pass-mono text-[#9BD0FF]">{showCustomForm ? '−' : '+'}</span>
          </div>
        </motion.button>

        <AnimatePresence>
          {showCustomForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="pass-panel mt-3 space-y-4 p-4 sm:p-5">
                <div>
                  <label htmlFor="custom-idea" className="pass-mono mb-2 block text-white/40">
                    Your MCP idea
                  </label>
                  <textarea
                    id="custom-idea"
                    value={customIdeaText}
                    onChange={(e) => {
                      setCustomIdeaText(e.target.value);
                      if (customError) setCustomError(null);
                    }}
                    rows={3}
                    placeholder="e.g. Shopify admin copilot — order refunds and inventory alerts"
                    className="pass-input min-h-[6.5rem] resize-none py-3"
                  />
                </div>

                <div>
                  <span className="pass-mono mb-2 block text-white/40">Build type</span>
                  <div className="grid grid-cols-2 gap-2">
                    {(['app', 'server'] as const).map((type) => {
                      const active = customIdeaType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setCustomIdeaType(type)}
                          className={`rounded-xl border px-3 py-2.5 text-[13px] font-medium capitalize transition-colors ${
                            active
                              ? 'border-[#05A3FD]/50 bg-[#05A3FD]/12 text-[#9BD0FF]'
                              : 'border-white/10 bg-white/[0.02] text-white/50 hover:border-white/20'
                          }`}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {customError && (
                  <p className="rounded-xl border border-red-400/30 bg-red-500/10 px-3 py-2.5 text-[13px] text-red-200" role="alert">
                    {customError}
                  </p>
                )}

                <GameButton disabled={isCreating} onClick={handleCreateIdea}>
                  {isCreating ? 'Saving idea…' : 'Save & select idea'}
                </GameButton>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {ideas.length === 0 ? (
          <p className="pass-body mt-6 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-5 text-center text-[14px] text-white/55">
            Curated ideas are loading. Use &ldquo;Create your own idea&rdquo; above to continue.
          </p>
        ) : (
          <>
            <p className="pass-mono mt-6 text-white/35">Curated ideas</p>
            <div className="pass-idea-grid mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {visible.map((idea, i) => {
                const selected = selectedId === idea.id;
                return (
                  <motion.button
                    key={idea.id}
                    type="button"
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.32, delay: i * 0.03, ease: EASE_OUT_EXPO }}
                    onClick={() => onSelect(idea.id)}
                    whileTap={{ scale: 0.98 }}
                    className={`pass-panel relative overflow-hidden p-3.5 text-left transition-[border-color,box-shadow] duration-200 sm:p-4 ${
                      selected
                        ? 'border-[#05A3FD]/50 shadow-[0_0_0_1px_rgba(5,163,253,0.4),inset_0_1px_0_rgba(155,208,255,0.12)]'
                        : 'hover:border-white/14'
                    }`}
                  >
                    {selected && (
                      <motion.div
                        layoutId="idea-select"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#05A3FD]/18 to-transparent"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    <div className="relative flex items-center gap-3">
                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] border ${
                          selected
                            ? 'border-[#05A3FD]/35 bg-[#05A3FD]/12'
                            : 'border-white/8 bg-black/40'
                        }`}
                      >
                        <PassIdeaIcon id={idea.icon || ideaIconIdForKey(idea.id)} size={24} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="pass-display block text-[14px] text-white">{idea.title}</span>
                        <span className="pass-body mt-0.5 block text-[12px] text-white/45">
                          {idea.desc}
                        </span>
                      </span>
                      <span
                        className={`flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-[6px] border-2 transition-colors ${
                          selected
                            ? 'border-[#05A3FD] bg-[#05A3FD] text-[#07080c]'
                            : 'border-white/15 bg-transparent'
                        }`}
                      >
                        {selected && <PassCheckIcon size={11} />}
                      </span>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {!showMore && ideas.length > INITIAL_COUNT && (
              <button
                type="button"
                onClick={onToggleMore}
                className="pass-body mt-4 w-full py-2 text-center text-[13px] text-[#9BD0FF]/80 hover:text-[#9BD0FF]"
              >
                Show {ideas.length - INITIAL_COUNT} more ideas →
              </button>
            )}
          </>
        )}
      </div>

      <PassStickyFooter>
        <GameButton disabled={!canContinue} onClick={onNext}>
          Continue
        </GameButton>
      </PassStickyFooter>
    </div>
  );
}
