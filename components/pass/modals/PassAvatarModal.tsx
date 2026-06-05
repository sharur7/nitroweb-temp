'use client';

import { useRef, useState, type ChangeEvent } from 'react';
import { motion } from 'framer-motion';
import { EASE_OUT_EXPO } from '@/components/creator-pass/motion-primitives';
import { AVATARS } from '@/components/creator-pass/avatars';
import { CreatorsApiError, uploadCreatorAvatar } from '@/lib/creators-api';
import { avatarIdToDataUrl, avatarIdToPngBlob } from '@/lib/pass-avatar-image';
import GameButton from '../GameButton';
import { PassCameraIcon } from '../PassIcons';

const MAX_PHOTO_BYTES = 5_000_000;

export interface PassAvatarUpdate {
  avatarId: number;
  avatarPreviewUrl: string | null;
  customPhotoUrl: string | null;
  pictureUrl: string;
}

interface PassAvatarModalProps {
  creatorId: string;
  currentAvatarId: number;
  onClose: () => void;
  onUpdated: (update: PassAvatarUpdate) => void;
  onSavingChange?: (saving: boolean) => void;
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') resolve(reader.result);
      else reject(new Error('Failed to read image'));
    };
    reader.onerror = () => reject(reader.error ?? new Error('Failed to read image'));
    reader.readAsDataURL(file);
  });
}

export default function PassAvatarModal({
  creatorId,
  currentAvatarId,
  onClose,
  onUpdated,
  onSavingChange,
}: PassAvatarModalProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedId, setSelectedId] = useState(currentAvatarId);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const setSavingState = (next: boolean) => {
    setSaving(next);
    onSavingChange?.(next);
  };

  const applyUpdate = async (
    upload: () => Promise<{ pictureUrl: string }>,
    preview: { avatarId: number; avatarPreviewUrl: string | null; customPhotoUrl: string | null },
  ) => {
    setSavingState(true);
    setError(null);
    try {
      const result = await upload();
      onUpdated({
        avatarId: preview.avatarId,
        avatarPreviewUrl: preview.avatarPreviewUrl,
        customPhotoUrl: preview.customPhotoUrl,
        pictureUrl: result.pictureUrl,
      });
      onClose();
    } catch (err) {
      if (err instanceof CreatorsApiError) {
        setError(err.message || 'Could not update your photo. Please try again.');
      } else {
        setError('Could not update your photo. Please try again.');
      }
    } finally {
      setSavingState(false);
    }
  };

  const handleCharacterSelect = async (avatarId: number) => {
    if (saving) return;
    setSelectedId(avatarId);
    await applyUpdate(
      async () => {
        const blob = await avatarIdToPngBlob(avatarId);
        return uploadCreatorAvatar(creatorId, blob);
      },
      {
        avatarId,
        avatarPreviewUrl: await avatarIdToDataUrl(avatarId),
        customPhotoUrl: null,
      },
    );
  };

  const handlePhotoPick = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || saving) return;
    if (!file.type.startsWith('image/')) {
      setError('Please choose an image file.');
      return;
    }
    if (file.size > MAX_PHOTO_BYTES) {
      setError('Image must be 5MB or smaller.');
      return;
    }

    const preview = await readFileAsDataUrl(file);
    await applyUpdate(
      () => uploadCreatorAvatar(creatorId, file),
      {
        avatarId: currentAvatarId,
        avatarPreviewUrl: null,
        customPhotoUrl: preview,
      },
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-end justify-center p-4 pb-6 sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="avatar-modal-title"
      onClick={saving ? undefined : onClose}
    >
      <div className="absolute inset-0 bg-black/85 backdrop-blur-lg" />

      <motion.div
        initial={{ y: 64, scale: 0.97, opacity: 0 }}
        animate={{ y: 0, scale: 1, opacity: 1 }}
        exit={{ y: 48, opacity: 0 }}
        transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md overflow-hidden rounded-[28px] border border-white/[0.1] bg-[#0A0B10] shadow-2xl"
      >
        <div className="px-6 pb-6 pt-7 sm:px-7 sm:pb-7 sm:pt-8">
          <h2
            id="avatar-modal-title"
            className="pass-display text-center text-[22px] leading-tight text-white"
          >
            Update your photo
          </h2>
          <p className="pass-body mx-auto mt-2 max-w-[280px] text-center text-[14px] leading-relaxed text-white/55">
            Pick a character or upload your own photo for your Creator Pass.
          </p>

          <p className="pass-mono mt-6 text-[11px] uppercase tracking-[0.14em] text-white/35">
            Choose a character
          </p>
          <div className="mt-3 grid grid-cols-3 gap-3">
            {AVATARS.map((avatar) => {
              const active = selectedId === avatar.id;
              return (
                <button
                  key={avatar.id}
                  type="button"
                  disabled={saving}
                  onClick={() => handleCharacterSelect(avatar.id)}
                  className={`relative aspect-square overflow-hidden rounded-2xl border-2 transition-all ${
                    active
                      ? 'border-[#05A3FD] shadow-[0_0_24px_rgba(5,163,253,0.35)]'
                      : 'border-white/[0.08] hover:border-white/20'
                  } ${saving ? 'opacity-70' : ''}`}
                  aria-label={`Select character ${avatar.id}`}
                  aria-pressed={active}
                >
                  {avatar.render({ className: 'h-full w-full' })}
                  {saving && active && (
                    <span className="absolute inset-0 flex items-center justify-center bg-black/45">
                      <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/25 border-t-[#05A3FD]" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-5">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="sr-only"
              aria-label="Upload profile photo"
              onChange={handlePhotoPick}
              disabled={saving}
            />
            <GameButton
              variant="secondary"
              disabled={saving}
              onClick={() => fileInputRef.current?.click()}
            >
              <span className="inline-flex items-center justify-center gap-2">
                <PassCameraIcon size={16} />
                Upload your photo
              </span>
            </GameButton>
          </div>

          {error && (
            <p className="mt-4 rounded-xl border border-red-500/25 bg-red-500/10 px-4 py-3 text-center text-[13px] text-red-200/90">
              {error}
            </p>
          )}

          {saving && !error && (
            <p className="pass-mono mt-4 text-center text-[12px] text-[#9BD0FF]/80">
              Saving your new photo…
            </p>
          )}

          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            className="mt-4 min-h-[40px] w-full text-[13px] font-medium text-white/40 transition-colors hover:text-white/60 disabled:opacity-40"
          >
            Cancel
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
