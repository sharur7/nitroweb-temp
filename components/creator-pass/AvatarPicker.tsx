'use client';

import React, { useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { AVATARS, getAvatarById } from './avatars';
import { Magnetic, SPRING_BOUNCY, EASE_OUT_EXPO } from './motion-primitives';

interface AvatarPickerProps {
  selectedId: number;
  onSelect: (id: number) => void;
  photoDataUrl: string | null;
  onPhoto: (dataUrl: string | null) => void;
}

export default function AvatarPicker({ selectedId, onSelect, photoDataUrl, onPhoto }: AvatarPickerProps) {
  const reduce = useReducedMotion();
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [hasGenerated, setHasGenerated] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = useCallback((file: File) => {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result;
      if (typeof result === 'string') { onPhoto(result); setHasGenerated(false); }
    };
    reader.readAsDataURL(file);
  }, [onPhoto]);

  const handleGenerate = useCallback(() => {
    onPhoto(null);
    setIsGenerating(true);
    setTimeout(() => {
      const next = AVATARS[Math.floor(Math.random() * AVATARS.length)];
      onSelect(next.id === selectedId ? AVATARS[(AVATARS.findIndex(a => a.id === selectedId) + 1) % AVATARS.length].id : next.id);
      setIsGenerating(false);
      setHasGenerated(true);
    }, 900);
  }, [onPhoto, selectedId, onSelect]);

  const selected = getAvatarById(selectedId);

  const hasPhoto = !!photoDataUrl;
  const hasAvatar = hasGenerated && !hasPhoto;

  return (
    <div className="flex flex-col items-center gap-5">
      {/* Avatar preview */}
      <div className="relative">
        {/* Brand-blue ring — no rainbow conic */}
        <div
          aria-hidden
          className="absolute -inset-3 rounded-3xl opacity-50 blur-xl"
          style={{ background: 'radial-gradient(60% 60% at 50% 50%, rgba(5,163,253,0.55), transparent 80%)' }}
        />
        <div
          aria-hidden
          className="absolute -inset-px rounded-2xl"
          style={{
            background:
              'linear-gradient(135deg, rgba(5,163,253,0.4), rgba(24,124,244,0.1) 40%, rgba(24,124,244,0.1) 60%, rgba(5,163,253,0.35))',
          }}
        />

        <motion.div
          onDragOver={e => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={e => {
            e.preventDefault(); setIsDragging(false);
            const file = e.dataTransfer.files?.[0];
            if (file) handleFile(file);
          }}
          animate={isDragging ? { scale: 1.04 } : { scale: 1 }}
          transition={SPRING_BOUNCY}
          className="relative h-28 w-28 overflow-hidden rounded-2xl border border-white/15 bg-black/40 sm:h-32 sm:w-32"
          style={{ boxShadow: isDragging ? '0 0 0 2px #05A3FD' : undefined }}
        >
          <AnimatePresence mode="wait">
            {isGenerating ? (
              <motion.div
                key="generating"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="flex h-full w-full items-center justify-center"
              >
                {[0, 1, 2].map(i => (
                  <motion.span key={i} className="absolute rounded-full border border-[#05A3FD]/40"
                    initial={{ width: 12, height: 12, opacity: 0.9 }}
                    animate={{ width: [12, 80], height: [12, 80], opacity: [0.9, 0] }}
                    transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.45, ease: 'easeOut' }}
                  />
                ))}
                <motion.div animate={{ rotate: 360 }} transition={{ duration: 1.1, repeat: Infinity, ease: 'linear' }}
                  className="h-9 w-9 rounded-full border-2 border-white/15 border-t-[#05A3FD]" />
              </motion.div>
            ) : hasPhoto ? (
              // eslint-disable-next-line @next/next/no-img-element
              <motion.img key="photo" src={photoDataUrl!} alt="Uploaded photo"
                initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="h-full w-full object-cover" />
            ) : (
              <motion.div key={`av-${selected.id}`}
                initial={{ opacity: 0, scale: 0.86, rotate: reduce ? 0 : -10 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.86, rotate: reduce ? 0 : 10 }}
                transition={SPRING_BOUNCY}
                className="h-full w-full"
              >
                {selected.render({ className: 'h-full w-full' })}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Shine sweep */}
          {!reduce && !isGenerating && (
            <motion.div aria-hidden
              className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 rotate-12 bg-gradient-to-r from-transparent via-white/25 to-transparent mix-blend-overlay"
              animate={{ x: ['0%', '400%'] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', repeatDelay: 1.5 }}
            />
          )}

          {isDragging && (
            <div className="absolute inset-0 flex items-center justify-center rounded-2xl border-2 border-dashed border-[#05A3FD] bg-[#05A3FD]/10">
              <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#9BD0FF]">drop</span>
            </div>
          )}
        </motion.div>

        {/* Remove photo button */}
        {hasPhoto && (
          <motion.button type="button" onClick={() => onPhoto(null)} aria-label="Remove photo"
            initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }} transition={SPRING_BOUNCY}
            className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full border border-white/20 bg-black/80 text-white/80 backdrop-blur-md hover:bg-black hover:text-white"
          >
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path d="M1 1L9 9M9 1L1 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </motion.button>
        )}
      </div>

      {/* PRIMARY: Upload Photo — always the main CTA */}
      <div className="flex flex-col items-center gap-2 w-full">
        <Magnetic strength={0.22}>
          <motion.button
            type="button"
            onClick={() => fileRef.current?.click()}
            whileHover={{ scale: 1.022 }}
            whileTap={{ scale: 0.97 }}
            transition={SPRING_BOUNCY}
            className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-white px-6 py-2.5 text-[13px] font-semibold text-black shadow-[0_12px_36px_-8px_rgba(5,163,253,0.45)]"
          >
            <span aria-hidden
              className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-black/10 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
              <path d="M7.5 2V11M7.5 2L4 5.5M7.5 2L11 5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M2 12H13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <span className="relative z-10">Upload Photo</span>
          </motion.button>
        </Magnetic>

        {/* Drop hint */}
        <span className="text-[10px] text-white/30">or drag a photo here</span>

        {/* SECONDARY: Generate avatar — subtle text link, always visible */}
        <motion.button
          type="button"
          onClick={handleGenerate}
          disabled={isGenerating}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5, ease: EASE_OUT_EXPO }}
          className="mt-1 flex items-center gap-1.5 text-[11px] text-white/45 underline-offset-3 transition-colors hover:text-white/75 disabled:opacity-30"
        >
          <motion.svg width="12" height="12" viewBox="0 0 12 12" fill="none"
            animate={isGenerating ? { rotate: 360 } : {}}
            transition={isGenerating ? { duration: 1, repeat: Infinity, ease: 'linear' } : {}}
          >
            <path d="M10 6A4 4 0 116 2M6 0V4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          </motion.svg>
          {hasGenerated ? 'Generate a different avatar' : 'Generate an avatar instead'}
        </motion.button>

        {/* Show Upload hint even after avatar generation */}
        {hasAvatar && (
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
            className="text-[10px] text-white/35"
          >
            You can still upload your own photo above
          </motion.p>
        )}
      </div>

      <input ref={fileRef} type="file" accept="image/*" className="hidden"
        onChange={e => { const f = e.target.files?.[0]; if (f) handleFile(f); e.target.value = ''; }}
      />
    </div>
  );
}
