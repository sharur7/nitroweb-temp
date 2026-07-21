'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronRight, ExternalLink, Github, Video, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import type { SubmissionListItem } from '@/lib/hackathon-submissions-api';

interface Props {
  universityId: string;
  submissions: SubmissionListItem[];
  universityName: string;
}

export default function SubmissionListClient({
  universityId,
  submissions,
  universityName,
}: Props) {
  const [selectedTrack, setSelectedTrack] = useState<string>('all');
  const [activeVideoUrl, setActiveVideoUrl] = useState<string | null>(null);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [activeVideoTitle, setActiveVideoTitle] = useState<string>('');

  // Get unique tracks/themes
  const tracks = Array.from(
    new Set(submissions.map((s) => s.trackName).filter(Boolean)),
  ) as string[];

  // Filter submissions
  const filteredSubmissions = submissions.filter((s) => {
    if (selectedTrack === 'all') return true;
    return s.trackName === selectedTrack;
  });

  const getEmbedUrl = (url: string): string | null => {
    if (!url) return null;
    if (url.includes('youtube.com/watch')) {
      const match = url.match(/[?&]v=([^&#]+)/);
      return match ? `https://www.youtube.com/embed/${match[1]}` : url;
    }
    if (url.includes('youtu.be/')) {
      const match = url.match(/youtu\.be\/([^&#?]+)/);
      return match ? `https://www.youtube.com/embed/${match[1]}` : url;
    }
    if (url.includes('loom.com/share/')) {
      const match = url.match(/loom\.com\/share\/([^&#?]+)/);
      return match ? `https://www.loom.com/embed/${match[1]}` : url;
    }
    return url;
  };

  return (
    <div className="space-y-8">
      {/* Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-muted/10 border border-border/80 rounded-2xl p-4">
        <div className="flex items-center gap-3">
          <label htmlFor="track-filter" className="text-sm font-medium text-foreground/75">
            Filter by Theme/Track:
          </label>
          <select
            id="track-filter"
            value={selectedTrack}
            onChange={(e) => setSelectedTrack(e.target.value)}
            className="rounded-lg border border-border bg-background px-3 py-1.5 text-sm font-medium text-foreground outline-none focus:border-signal-blue/50 focus:ring-1 focus:ring-signal-blue/50"
          >
            <option value="all">All Themes / Tracks</option>
            {tracks.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
        <div className="text-xs text-foreground/45 font-mono">
          Showing {filteredSubmissions.length} of {submissions.length} builds
        </div>
      </div>

      {/* Submissions showcase grid */}
      {filteredSubmissions.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredSubmissions.map((s) => {
            const detailHref = `/university/${universityId}/submissions/${s.id}`;
            return (
              <article
                key={s.id}
                className="group flex flex-col rounded-2xl border border-border bg-muted/20 p-5 transition-all duration-300 hover:border-signal-blue/50 hover:bg-muted/30"
              >
                {/* Track / Theme Tag */}
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  {s.trackName && (
                    <span className="inline-flex items-center rounded-full border border-signal-blue/30 bg-signal-blue/10 px-2.5 py-0.5 text-xs font-medium text-signal-blue">
                      {s.trackName}
                    </span>
                  )}
                  <span className="text-xs text-foreground/45">{s.teamName}</span>
                </div>

                {/* Video Preview */}
                {s.videoUrl ? (
                  <div className="relative mb-4 aspect-video w-full overflow-hidden rounded-xl bg-background border border-border flex items-center justify-center group/video">
                    <Video className="h-8 w-8 text-foreground/20 group-hover/video:scale-110 transition-transform duration-300" />
                    <Button
                      size="icon"
                      onClick={() => {
                        setActiveVideoUrl(s.videoUrl || null);
                        setActiveVideoTitle(s.ideaTitle || 'Demo Video');
                        setVideoModalOpen(true);
                      }}
                      className="absolute inset-0 m-auto h-11 w-11 rounded-full bg-signal-blue text-white shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center hover:bg-signal-blue/90"
                    >
                      <Play className="h-4.5 w-4.5 fill-current ml-0.5" />
                    </Button>
                  </div>
                ) : (
                  <div className="relative mb-4 aspect-video w-full overflow-hidden rounded-xl bg-background/50 border border-dashed border-border/80 flex flex-col items-center justify-center text-foreground/35">
                    <Video className="h-8 w-8 mb-1.5" />
                    <span className="text-xs">No video submitted</span>
                  </div>
                )}

                {/* Project Details */}
                <h2 className="font-poppins text-lg font-semibold leading-snug text-foreground">
                  <Link href={detailHref} className="transition-colors hover:text-signal-blue">
                    {s.ideaTitle || 'MCP project'}
                  </Link>
                </h2>

                {s.ideaDescription && (
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-foreground/55 flex-1">
                    {s.ideaDescription}
                  </p>
                )}

                {/* Links */}
                <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-border/40 pt-3 text-xs text-foreground/50">
                  {s.githubUrl && (
                    <a
                      href={s.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-signal-blue transition-colors"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden /> Source
                    </a>
                  )}
                  {s.mcpUrl && (
                    <a
                      href={s.mcpUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-signal-blue transition-colors"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden /> Live MCP
                    </a>
                  )}
                </div>

                <Link
                  href={detailHref}
                  className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-signal-blue transition-colors group-hover:gap-2"
                  aria-label={`View ${s.ideaTitle || 'project'} details`}
                >
                  View details <ChevronRight className="h-4 w-4" aria-hidden />
                </Link>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-border bg-muted/20 px-6 py-16 text-center">
          <p className="font-poppins text-lg font-medium text-foreground/70">
            No submitted projects in this track
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm text-foreground/45">
            Try choosing a different theme or track to explore other builds.
          </p>
        </div>
      )}

      {/* Video Preview Dialog */}
      <Dialog open={videoModalOpen} onOpenChange={setVideoModalOpen}>
        <DialogContent className="max-w-4xl border-border bg-background p-6">
          <DialogHeader>
            <DialogTitle className="text-foreground">{activeVideoTitle}</DialogTitle>
          </DialogHeader>
          <div className="aspect-video w-full mt-2 rounded-xl overflow-hidden bg-black border border-border">
            {activeVideoUrl && (
              <iframe
                src={getEmbedUrl(activeVideoUrl) || undefined}
                className="h-full w-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
