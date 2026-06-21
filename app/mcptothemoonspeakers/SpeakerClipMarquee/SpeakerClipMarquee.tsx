"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  DEFAULT_DRIVE_FOLDER_URL,
  SPEAKER_CLIPS,
  type SpeakerClip,
} from "./speakerClipsData";
import "./SpeakerClipMarquee.css";

const DEFAULT_LABEL = "\u201CJoin MCP to the Moon\u201D";

const PlayIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="#15171c">
    <path d="M8 5v14l11-7z" />
  </svg>
);

type ClipCardProps = {
  clip: SpeakerClip;
  tag: string;
  defaultLabel: string;
  onOpen: (clip: SpeakerClip) => void;
};

const ClipCard: React.FC<ClipCardProps> = ({
  clip,
  tag,
  defaultLabel,
  onOpen,
}) => {
  const [thumbFailed, setThumbFailed] = useState(false);
  const hasId = Boolean(clip.id?.trim());
  const label = clip.name?.trim() ? clip.name : defaultLabel;

  return (
    <div
      className="scm-clip"
      role="button"
      tabIndex={0}
      onClick={() => onOpen(clip)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen(clip);
        }
      }}
    >
      <span className="scm-tag">{tag}</span>
      {hasId && !thumbFailed ? (
        <img
          loading="lazy"
          referrerPolicy="no-referrer"
          src={`https://lh3.googleusercontent.com/d/${clip.id}=w320`}
          alt={clip.name || "speaker clip"}
          onError={(e) => {
            const img = e.currentTarget;
            const fallback = `https://drive.google.com/thumbnail?id=${clip.id}&sz=w320`;
            if (img.src !== fallback) {
              img.src = fallback;
            } else {
              setThumbFailed(true);
            }
          }}
        />
      ) : (
        <div className="scm-ph" />
      )}
      <div className="scm-ov" />
      <div className="scm-play">
        <PlayIcon />
      </div>
      <div className="scm-name">{label}</div>
    </div>
  );
};

type MarqueeRowProps = {
  clips: SpeakerClip[];
  reverse?: boolean;
  tag: string;
  defaultLabel: string;
  onOpen: (clip: SpeakerClip) => void;
};

const MarqueeRow: React.FC<MarqueeRowProps> = ({
  clips,
  reverse = false,
  tag,
  defaultLabel,
  onOpen,
}) => {
  const looped = useMemo(() => [...clips, ...clips], [clips]);

  return (
    <div className="scm-marquee">
      <div className={`scm-track${reverse ? " scm-rev" : ""}`}>
        {looped.map((clip, i) => (
          <ClipCard
            key={`${clip.id || clip.file}-${i}`}
            clip={clip}
            tag={tag}
            defaultLabel={defaultLabel}
            onOpen={onOpen}
          />
        ))}
      </div>
    </div>
  );
};

type LightboxProps = {
  clip: SpeakerClip | null;
  defaultLabel: string;
  driveFolderUrl: string;
  onClose: () => void;
};

const Lightbox: React.FC<LightboxProps> = ({
  clip,
  defaultLabel,
  driveFolderUrl,
  onClose,
}) => {
  useEffect(() => {
    if (!clip) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [clip, onClose]);

  if (!clip) return null;

  const hasId = Boolean(clip.id?.trim());
  const label = clip.name?.trim() ? clip.name : defaultLabel;

  return (
    <div
      className="scm-lb scm-open"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="scm-box">
        <button
          type="button"
          className="scm-close"
          aria-label="Close"
          onClick={onClose}
        >
          &times;
        </button>
        {hasId ? (
          <>
            <div className="scm-frame">
              <iframe
                src={`https://drive.google.com/file/d/${clip.id}/preview`}
                allow="autoplay; fullscreen"
                allowFullScreen
                title={label}
              />
            </div>
            <div className="scm-cap">{label}</div>
          </>
        ) : (
          <div className="scm-tip">
            <b>This clip needs a Drive file ID to play.</b>
            <br />
            <br />
            Open <code>{clip.file}</code> in Google Drive →{" "}
            <b>Share → Anyone with the link</b> → Copy link, then paste the
            file ID into your clips data.
            <br />
            <br />
            <a
              href={driveFolderUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#9fb8e6" }}
            >
              Open the Drive folder →
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

export type SpeakerClipMarqueeProps = {
  clips?: SpeakerClip[];
  title?: string;
  subtitle?: string;
  tag?: string;
  defaultLabel?: string;
  allClipsUrl?: string;
  allClipsLabel?: string;
  maxWidth?: string;
  className?: string;
};

export const SpeakerClipMarquee: React.FC<SpeakerClipMarqueeProps> = ({
  clips = SPEAKER_CLIPS,
  title = "\uD83C\uDF99\uFE0F The speakers are doing the inviting.",
  subtitle = "25+ summit speakers on camera telling people to join \u2014 tap any clip to play.",
  tag = "Summit \u201926",
  defaultLabel = DEFAULT_LABEL,
  allClipsUrl = DEFAULT_DRIVE_FOLDER_URL,
  allClipsLabel = "View all clips \u2192",
  maxWidth = "1120px",
  className,
}) => {
  const [activeClip, setActiveClip] = useState<SpeakerClip | null>(null);

  const row1 = useMemo(
    () => clips.filter((_, i) => i % 2 === 0),
    [clips],
  );
  const row2 = useMemo(
    () => clips.filter((_, i) => i % 2 === 1),
    [clips],
  );

  const openClip = useCallback((clip: SpeakerClip) => {
    setActiveClip(clip);
  }, []);

  const closeClip = useCallback(() => {
    setActiveClip(null);
  }, []);

  return (
    <>
      <section
        className={["scm-band", className].filter(Boolean).join(" ")}
        style={{ ["--scm-maxw" as string]: maxWidth }}
      >
        <div className="scm-head">
          <span className="scm-title">{title}</span>
          <span className="scm-subtitle">{subtitle}</span>
          {allClipsUrl ? (
            <a
              className="scm-allclips"
              href={allClipsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {allClipsLabel}
            </a>
          ) : null}
        </div>

        <MarqueeRow
          clips={row1}
          tag={tag}
          defaultLabel={defaultLabel}
          onOpen={openClip}
        />
        <MarqueeRow
          clips={row2}
          reverse
          tag={tag}
          defaultLabel={defaultLabel}
          onOpen={openClip}
        />
      </section>

      <Lightbox
        clip={activeClip}
        defaultLabel={defaultLabel}
        driveFolderUrl={allClipsUrl}
        onClose={closeClip}
      />
    </>
  );
};
