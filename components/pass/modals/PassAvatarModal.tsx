'use client';

import { useRef, useState, type ChangeEvent } from 'react';
import { Plus } from 'lucide-react';
import { motion } from 'framer-motion';
import { EASE_OUT_EXPO } from '@/components/creator-pass/motion-primitives';
import { AVATARS } from '@/components/creator-pass/avatars';
import { CreatorsApiError, uploadCreatorAvatar } from '@/lib/creators-api';
import { avatarIdToDataUrl, avatarIdToPngBlob } from '@/lib/pass-avatar-image';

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
  /** User-uploaded photo only — not character avatar previews */
  currentCustomPhotoUrl?: string | null;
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
  currentCustomPhotoUrl = null,
  onClose,
  onUpdated,
  onSavingChange,
}: PassAvatarModalProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedId, setSelectedId] = useState(currentAvatarId);
  const [localPreview, setLocalPreview] = useState<string | null>(currentCustomPhotoUrl);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const displayPreview = localPreview;
  const hasCustomPhoto = !!displayPreview;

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
    if (saving || hasCustomPhoto) return;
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
    setLocalPreview(preview);
    await applyUpdate(
      () => uploadCreatorAvatar(creatorId, file),
      {
        avatarId: currentAvatarId,
        avatarPreviewUrl: null,
        customPhotoUrl: preview,
      },
    );
  };

  const openFilePicker = () => {
    if (!saving) fileInputRef.current?.click();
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
        <div className="px-6 pb-6 pt-7 font-poppins sm:px-7 sm:pb-7 sm:pt-8">
          <h2
            id="avatar-modal-title"
            className="text-center text-[22px] font-bold leading-tight tracking-[-0.02em] text-white"
          >
            Update your photo
          </h2>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="sr-only"
            aria-label="Upload profile photo"
            onChange={handlePhotoPick}
            disabled={saving}
          />

          <div className="mt-6">
            <button
              type="button"
              onClick={openFilePicker}
              disabled={saving}
              className="group relative w-full overflow-hidden rounded-[20px] border border-white/[0.08] bg-white/[0.02] transition-all hover:border-white/16 hover:bg-white/[0.04] disabled:opacity-60"
              style={{ aspectRatio: '4 / 3' }}
              aria-label="Add photo"
            >
              {displayPreview ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={displayPreview}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover"
                />
              ) : (
                <div className="relative flex h-full w-full flex-col items-center justify-center gap-2.5">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-white/55 transition-all group-hover:scale-[1.03] group-hover:border-white/18 group-hover:bg-white/[0.08] group-hover:text-white/80 sm:h-[52px] sm:w-[52px]">
                    <Plus className="h-5 w-5 sm:h-[22px] sm:w-[22px]" strokeWidth={2} aria-hidden />
                  </span>
                  <span className="font-poppins text-[13px] font-medium text-white/35 transition-colors group-hover:text-white/50">
                    Tap to upload
                  </span>
                </div>
              )}

              {displayPreview && !saving ? (
                <span className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/35">
                  <span className="flex h-12 w-12 scale-90 items-center justify-center rounded-2xl border border-white/20 bg-black/50 text-white opacity-0 backdrop-blur-sm transition-all group-hover:scale-100 group-hover:opacity-100">
                    <Plus className="h-6 w-6" strokeWidth={2} aria-hidden />
                  </span>
                </span>
              ) : null}

              {saving ? (
                <span className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-[2px]">
                  <span className="h-7 w-7 animate-spin rounded-full border-2 border-white/25 border-t-[#05A3FD]" />
                </span>
              ) : null}
            </button>

          </div>

          <div className={`mt-7 transition-opacity ${hasCustomPhoto ? 'pointer-events-none opacity-35' : ''}`}>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/35">
              Or pick an avatar
            </p>
            <div className="pass-avatar-scroll -mx-1 flex gap-2.5 overflow-x-auto px-1 pb-1">
              {AVATARS.map((avatar) => {
                const active = selectedId === avatar.id;
                return (
                  <button
                    key={avatar.id}
                    type="button"
                    disabled={saving || hasCustomPhoto}
                    onClick={() => handleCharacterSelect(avatar.id)}
                    className={`relative h-[68px] w-[68px] shrink-0 snap-start overflow-hidden rounded-2xl border-2 transition-all sm:h-[72px] sm:w-[72px] ${
                      active
                        ? 'border-[#05A3FD] shadow-[0_0_20px_rgba(5,163,253,0.35)]'
                        : 'border-white/[0.08] hover:border-white/20'
                    } ${saving ? 'opacity-70' : ''}`}
                    aria-label={`Select ${avatar.name}`}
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
          </div>

          {error && (
            <p className="mt-4 rounded-xl border border-red-500/25 bg-red-500/10 px-4 py-3 text-center text-[13px] text-red-200/90">
              {error}
            </p>
          )}

          {saving && !error && (
            <p className="mt-4 text-center text-[12px] font-medium text-[#9BD0FF]/80">
              Saving…
            </p>
          )}

          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            className="mt-5 min-h-[40px] w-full text-[13px] font-medium text-white/40 transition-colors hover:text-white/60 disabled:opacity-40"
          >
            Cancel
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
