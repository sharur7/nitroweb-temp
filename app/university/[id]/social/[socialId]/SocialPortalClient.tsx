'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  Loader2,
  AlertCircle,
  Search,
  Users,
  Github,
  Play,
  Linkedin,
  Twitter,
  Instagram,
  LogOut,
  Globe,
  Trophy,
  Star,
  Layers,
  ArrowUpDown,
  Video,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  socialApi,
  loadScopedToken,
  saveScopedToken,
  clearScopedToken,
  type SocialUserInfo,
  type SocialProject,
  HackathonApiError,
} from '@/lib/hackathon-onboarding-api';

export default function SocialPortalClient({
  socialId,
  initialToken,
}: {
  socialId: string;
  initialToken: string | null;
}) {
  const tokenKey = `social:${socialId}`;
  const [booting, setBooting] = useState(true);
  const [token, setToken] = useState<string | null>(null);
  const [socialUser, setSocialUser] = useState<SocialUserInfo | null>(null);
  const [projects, setProjects] = useState<SocialProject[]>([]);
  const [loadingProjects, setLoadingProjects] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTrack, setSelectedTrack] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'rating' | 'newest' | 'title'>('rating');
  const [viewMode, setViewMode] = useState<'all' | 'byTrack'>('all');
  const [signedOut, setSignedOut] = useState(false);
  const ran = useRef(false);

  // Video Modal State
  const [activeProject, setActiveProject] = useState<SocialProject | null>(null);
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedTrack, sortBy, viewMode]);

  const verify = async () => {
    if (!initialToken) return;
    try {
      const res = await socialApi.verify(socialId, initialToken);
      saveScopedToken(tokenKey, res.token);
      setToken(res.token);
      setSocialUser(res.socialUser);
    } catch (err) {
      console.error(err);
      setError('Invalid or expired verification link.');
    }
  };

  useEffect(() => {
    if (ran.current) return;
    ran.current = true;

    const existing = loadScopedToken(tokenKey);
    if (existing) {
      socialApi
        .me(existing)
        .then((u) => {
          setToken(existing);
          setSocialUser(u);
        })
        .catch(async () => {
          if (initialToken) await verify();
          else setError('Your session expired. Use the link from your email.');
        })
        .finally(() => setBooting(false));
    } else if (initialToken) {
      verify().finally(() => setBooting(false));
    } else {
      setError('Verification token missing. Please use the link sent to your email.');
      setBooting(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [socialId, initialToken]);

  useEffect(() => {
    if (!token) return;
    setLoadingProjects(true);
    socialApi
      .projects(token)
      .then((p) => setProjects(p))
      .catch((err) => {
        console.error(err);
        if (err instanceof HackathonApiError && err.status === 401) {
          handleSignOut();
        }
      })
      .finally(() => setLoadingProjects(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const handleSignOut = () => {
    clearScopedToken(tokenKey);
    setToken(null);
    setSocialUser(null);
    setSignedOut(true);
  };

  // Helper to parse Loom/YouTube URL into embeddable format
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

  // Extract unique track names
  const availableTracks = Array.from(
    new Set(projects.map((p) => p.trackName).filter(Boolean)),
  ) as string[];

  // Filter & Sort Projects
  const filteredProjects = projects
    .filter((p) => {
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        p.teamName.toLowerCase().includes(q) ||
        p.ideaTitle.toLowerCase().includes(q) ||
        p.ideaDescription.toLowerCase().includes(q) ||
        (p.trackName || '').toLowerCase().includes(q);

      const matchesTrack =
        selectedTrack === 'all' ||
        (p.trackName || 'General').toLowerCase() === selectedTrack.toLowerCase();

      return matchesSearch && matchesTrack;
    })
    .sort((a, b) => {
      if (sortBy === 'rating') {
        const scoreA = a.averageScore || 0;
        const scoreB = b.averageScore || 0;
        if (scoreB !== scoreA) return scoreB - scoreA;
        return (b.judgeCount || 0) - (a.judgeCount || 0);
      }
      if (sortBy === 'newest') {
        return (
          new Date(b.submittedAt || 0).getTime() -
          new Date(a.submittedAt || 0).getTime()
        );
      }
      return (a.ideaTitle || '').localeCompare(b.ideaTitle || '');
    });

  // Group by Track for Section View
  const projectsByTrackMap = new Map<string, SocialProject[]>();
  filteredProjects.forEach((p) => {
    const track = p.trackName || 'General Track';
    if (!projectsByTrackMap.has(track)) {
      projectsByTrackMap.set(track, []);
    }
    projectsByTrackMap.get(track)!.push(p);
  });

  const totalPages = Math.ceil(filteredProjects.length / itemsPerPage);
  const paginatedProjects = filteredProjects.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  if (booting) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-4">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
        <p className="text-zinc-400 text-sm">Setting up secure social portal session...</p>
      </div>
    );
  }

  if (signedOut) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-zinc-900/40 border border-zinc-800 rounded-3xl p-8 text-center backdrop-blur-md">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-zinc-800 ring-1 ring-zinc-700">
            <LogOut className="h-8 w-8 text-zinc-400" />
          </div>
          <h1 className="text-2xl font-bold text-white">Signed Out</h1>
          <p className="mt-2 text-sm text-zinc-400">
            Your session has ended. To log back in, please click the link in your invitation email.
          </p>
        </div>
      </div>
    );
  }

  if (error || !socialUser) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-zinc-900/40 border border-red-500/20 rounded-3xl p-8 text-center backdrop-blur-md">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-500/10 ring-1 ring-red-500/30">
            <AlertCircle className="h-8 w-8 text-red-400" />
          </div>
          <h1 className="text-2xl font-bold text-white">Portal Error</h1>
          <p className="mt-2 text-sm text-zinc-400">{error || 'An unexpected error occurred.'}</p>
        </div>
      </div>
    );
  }

  // Render a Single Project Card
  const renderProjectCard = (project: SocialProject) => (
    <div
      key={project.id}
      className="group relative flex flex-col rounded-2xl border border-zinc-800/80 bg-zinc-900/20 p-6 transition-all duration-300 hover:border-zinc-700/80 hover:bg-zinc-900/30 backdrop-blur-sm"
    >
      {/* Header Badges: Track + Rating/Leaderboard Score */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        {project.trackName ? (
          <div className="inline-flex rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
            {project.trackName}
          </div>
        ) : (
          <div />
        )}

        {project.averageScore && project.averageScore > 0 ? (
          <div className="flex items-center gap-1.5 rounded-full border border-amber-500/40 bg-amber-500/10 px-3 py-1 text-xs font-bold text-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.15)]">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            <span>Score: {project.averageScore}</span>
            {project.trackRank && (
              <span className="ml-1 rounded bg-amber-400/20 px-1.5 py-0.5 text-[10px] font-extrabold text-amber-300">
                #{project.trackRank} Rank
              </span>
            )}
          </div>
        ) : (
          <div className="rounded-full bg-zinc-800/60 px-2.5 py-1 text-[11px] font-medium text-zinc-400">
            Unrated
          </div>
        )}
      </div>

      {/* Video Play Preview */}
      {project.videoUrl ? (
        <div className="relative mb-4 aspect-video w-full overflow-hidden rounded-xl bg-zinc-950 border border-zinc-800/80 flex items-center justify-center group/video">
          <Video className="h-8 w-8 text-zinc-700 group-hover/video:scale-110 transition-transform duration-300" />
          <Button
            size="icon"
            onClick={() => {
              setActiveProject(project);
              setVideoModalOpen(true);
            }}
            className="absolute inset-0 m-auto h-12 w-12 rounded-full bg-primary text-white shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
          >
            <Play className="h-5 w-5 fill-current ml-0.5" />
          </Button>
        </div>
      ) : (
        <div className="relative mb-4 aspect-video w-full overflow-hidden rounded-xl bg-zinc-950/40 border border-dashed border-zinc-800 flex flex-col items-center justify-center text-zinc-600">
          <Video className="h-8 w-8 mb-2" />
          <span className="text-xs">No video submitted</span>
        </div>
      )}

      {/* Project Info */}
      <h3 className="text-lg font-bold text-white group-hover:text-primary transition-colors">
        {project.ideaTitle || 'Untitled Build'}
      </h3>
      <p className="text-xs font-semibold text-zinc-400 mt-0.5">
        by {project.teamName}
      </p>
      <p className="mt-3 text-sm text-zinc-400 line-clamp-3 flex-1">
        {project.ideaDescription || 'No description provided.'}
      </p>

      {/* Action Links */}
      <div className="mt-5 flex gap-2 border-t border-zinc-800/60 pt-4">
        {project.githubUrl && (
          <Button
            variant="outline"
            size="sm"
            asChild
            className="flex-1 text-xs border-zinc-800 bg-zinc-950/30 hover:bg-zinc-800 hover:text-white"
          >
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
              <Github className="h-3.5 w-3.5 mr-1.5" />
              Code
            </a>
          </Button>
        )}
        {project.mcpUrl && (
          <Button
            variant="outline"
            size="sm"
            asChild
            className="flex-1 text-xs border-zinc-800 bg-zinc-950/30 hover:bg-zinc-800 hover:text-white"
          >
            <a href={project.mcpUrl} target="_blank" rel="noopener noreferrer">
              <Globe className="h-3.5 w-3.5 mr-1.5" />
              App
            </a>
          </Button>
        )}
      </div>

      {/* Team Members Social Info */}
      <div className="mt-4 space-y-2 border-t border-zinc-800/60 pt-4">
        <div className="text-xs font-semibold text-zinc-500 flex items-center justify-between">
          <span className="flex items-center gap-1.5">
            <Users className="h-3.5 w-3.5" /> Team Members
          </span>
          {project.judgeCount ? (
            <span className="text-[10px] text-zinc-400 font-mono">
              {project.judgeCount} {project.judgeCount === 1 ? 'review' : 'reviews'}
            </span>
          ) : null}
        </div>
        <div className="space-y-2">
          {project.members.map((m) => (
            <div key={m.id} className="flex items-center justify-between text-xs">
              <span className="text-zinc-300 truncate max-w-[140px]" title={m.fullName || m.email}>
                {m.fullName || m.email}
                {m.isLeader && <span className="ml-1 text-[10px] text-zinc-500 font-semibold">(L)</span>}
              </span>
              <div className="flex items-center gap-1.5">
                {m.githubUrl && (
                  <a
                    href={m.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-600 hover:text-white transition-colors"
                  >
                    <Github className="h-3 w-3" />
                  </a>
                )}
                {m.linkedinUrl && (
                  <a
                    href={m.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-600 hover:text-[#0a66c2] transition-colors"
                  >
                    <Linkedin className="h-3 w-3" />
                  </a>
                )}
                {m.xUrl && (
                  <a
                    href={m.xUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-600 hover:text-white transition-colors"
                  >
                    <Twitter className="h-3 w-3" />
                  </a>
                )}
                {m.instagramUrl && (
                  <a
                    href={m.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-600 hover:text-[#e1306c] transition-colors"
                  >
                    <Instagram className="h-3 w-3" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="relative mx-auto min-h-[90vh] w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-zinc-800 pb-8 md:flex-row md:items-center md:justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-primary flex items-center gap-1.5">
            <Trophy className="h-4 w-4 text-amber-400" /> Social Media &amp; Submissions Portal
          </span>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {socialUser.university?.name || 'University Hackathon'}
          </h1>
          <p className="mt-2 text-sm text-zinc-400">
            Welcome, <span className="font-semibold text-white">{socialUser.name || socialUser.email}</span>. Explore projects track-wise and rating-wise based on leaderboard scores.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" onClick={handleSignOut} className="border-zinc-800 bg-zinc-900/50 hover:bg-zinc-800/80">
            <LogOut className="h-4 w-4 mr-2" />
            Sign Out
          </Button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="mt-8 space-y-6">
        {/* Controls Bar: Search + Track Filter + Leaderboard Sort + View Mode */}
        <div className="flex flex-col gap-4 bg-zinc-900/30 border border-zinc-800/80 rounded-2xl p-4 backdrop-blur lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-3 h-4.5 w-4.5 text-zinc-500" />
            <Input
              type="text"
              placeholder="Search by title, team, description or track..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 border-zinc-800 bg-zinc-950/40 text-sm focus-visible:ring-primary/40 focus-visible:border-primary/40"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Sort Selector */}
            <div className="flex items-center gap-2 border border-zinc-800 bg-zinc-950/40 rounded-xl px-3 py-1.5 text-xs text-zinc-300">
              <ArrowUpDown className="h-3.5 w-3.5 text-zinc-400" />
              <span className="text-zinc-500 font-medium">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-transparent text-white font-semibold outline-none cursor-pointer"
              >
                <option value="rating" className="bg-zinc-900">⭐ Leaderboard Rating</option>
                <option value="newest" className="bg-zinc-900">🕒 Newest First</option>
                <option value="title" className="bg-zinc-900">🔤 Title (A-Z)</option>
              </select>
            </div>

            {/* View Mode Toggle */}
            <div className="flex items-center gap-1 rounded-xl border border-zinc-800 bg-zinc-950/40 p-1">
              <button
                onClick={() => setViewMode('all')}
                className={`flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-lg transition-colors ${
                  viewMode === 'all'
                    ? 'bg-primary text-white'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Trophy className="h-3.5 w-3.5" /> All Grid
              </button>
              <button
                onClick={() => setViewMode('byTrack')}
                className={`flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-lg transition-colors ${
                  viewMode === 'byTrack'
                    ? 'bg-primary text-white'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Layers className="h-3.5 w-3.5" /> Track-wise
              </button>
            </div>
          </div>
        </div>

        {/* Track Filter Pills (if more than 1 track exists) */}
        {availableTracks.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider mr-1">
              Tracks:
            </span>
            <button
              onClick={() => setSelectedTrack('all')}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                selectedTrack === 'all'
                  ? 'bg-primary text-white shadow-sm'
                  : 'border border-zinc-800 bg-zinc-900/30 text-zinc-400 hover:border-zinc-700 hover:text-white'
              }`}
            >
              All Tracks ({projects.length})
            </button>
            {availableTracks.map((track) => {
              const count = projects.filter((p) => p.trackName === track).length;
              return (
                <button
                  key={track}
                  onClick={() => setSelectedTrack(track)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    selectedTrack === track
                      ? 'bg-primary text-white shadow-sm'
                      : 'border border-zinc-800 bg-zinc-900/30 text-zinc-400 hover:border-zinc-700 hover:text-white'
                  }`}
                >
                  {track} ({count})
                </button>
              );
            })}
          </div>
        )}

        {/* Project Content Section */}
        {loadingProjects ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="text-sm text-zinc-500 font-medium">Loading submissions &amp; leaderboard rankings...</p>
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="text-center py-20 bg-zinc-950/20 border border-zinc-900/50 rounded-2xl">
            <p className="text-zinc-500 text-sm">No project submissions match your search or track filter.</p>
          </div>
        ) : viewMode === 'byTrack' ? (
          /* Track-wise Grouped Section View */
          <div className="space-y-10">
            {Array.from(projectsByTrackMap.entries()).map(([trackName, trackProjects]) => (
              <div key={trackName} className="space-y-4">
                <div className="flex items-center justify-between border-b border-zinc-800/80 pb-3">
                  <div className="flex items-center gap-2">
                    <Trophy className="h-5 w-5 text-amber-400" />
                    <h2 className="text-xl font-extrabold text-white tracking-tight">
                      {trackName}
                    </h2>
                    <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
                      {trackProjects.length} {trackProjects.length === 1 ? 'build' : 'builds'}
                    </span>
                  </div>
                  <span className="text-xs text-zinc-500 font-mono">
                    Ranked by Leaderboard Rating
                  </span>
                </div>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {trackProjects.map(renderProjectCard)}
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Standard Paginated Grid View */
          <div className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {paginatedProjects.map(renderProjectCard)}
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between border-t border-zinc-800/60 pt-6">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                  className="border-zinc-800 bg-zinc-950/30 hover:bg-zinc-800 hover:text-white"
                >
                  Previous
                </Button>
                <div className="text-xs text-zinc-400">
                  Page {currentPage} of {totalPages}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                  className="border-zinc-800 bg-zinc-950/30 hover:bg-zinc-800 hover:text-white"
                >
                  Next
                </Button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Video Preview Modal */}
      <Dialog open={videoModalOpen} onOpenChange={setVideoModalOpen}>
        <DialogContent className="max-w-4xl border-zinc-800 bg-zinc-950 p-6 text-white">
          <DialogHeader>
            <DialogTitle className="text-white flex items-center gap-2">
              <Video className="h-5 w-5 text-primary" />
              {activeProject?.ideaTitle || 'Project Video'}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="aspect-video w-full rounded-xl overflow-hidden bg-black border border-zinc-800">
              {activeProject?.videoUrl && (
                <iframe
                  src={getEmbedUrl(activeProject.videoUrl) || undefined}
                  className="h-full w-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              )}
            </div>
            {activeProject && (
              <div className="space-y-2 bg-zinc-900/40 p-4 rounded-xl border border-zinc-800">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-zinc-500 font-semibold uppercase tracking-wider">
                    Team: {activeProject.teamName}
                  </span>
                  {activeProject.trackName && (
                    <span className="text-xs bg-primary/10 px-2.5 py-0.5 rounded-full text-primary font-semibold">
                      {activeProject.trackName}
                    </span>
                  )}
                </div>
                <p className="text-sm text-zinc-300 whitespace-pre-wrap mt-2">
                  {activeProject.ideaDescription}
                </p>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
