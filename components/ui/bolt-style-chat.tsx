'use client'

import React, { useState, useEffect, useRef } from 'react'
import {
  Bolt,
  Bell,
  Search,
  Settings,
} from 'lucide-react'
import { AppleIcon, LinuxIcon, WindowsIcon } from '@/components/ui/icons'
import type { ReleaseData } from '@/lib/releases'
import { cn } from '@/lib/utils'
import { track } from '@/lib/posthog'
import { MacDownloadModal } from '@/components/ui/mac-download-modal'

function RayBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 h-full w-full overflow-hidden select-none">
      <div className="absolute inset-0 bg-background" />
      <div
        className="absolute left-1/2 -translate-x-1/2 w-[4000px] h-[1800px] sm:w-[6000px]"
        style={{
          background:
            'radial-gradient(circle at center 800px, rgba(24, 124, 244, 0.7) 0%, rgba(24, 124, 244, 0.3) 14%, rgba(24, 124, 244, 0.15) 18%, rgba(24, 124, 244, 0.06) 22%, transparent 25%)',
        }}
      />
    </div>
  )
}

function AnnouncementBadge({ text }: { text: string }) {
  return (
    <div
      className="relative inline-flex min-h-[32px] cursor-pointer items-center gap-1.5 overflow-hidden rounded-full px-4 py-1.5 text-xs text-foreground transition-all duration-300"
      style={{
        background: 'linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))',
        backdropFilter: 'blur(20px) saturate(140%)',
        boxShadow:
          'inset 0 1px rgba(255,255,255,0.2), inset 0 -1px rgba(0,0,0,0.1), 0 8px 32px -8px rgba(0,0,0,0.1), 0 0 0 1px rgba(255,255,255,0.08)',
      }}
    >
      <Bolt className="relative z-10 size-3 text-foreground" />
      <span className="relative z-10 font-medium">{text}</span>
    </div>
  )
}

interface BoltStyleChatProps {
  headlinePrefix?: string
  headlineSuffix?: string
  subheadline?: string
  announcementText?: string
  release: ReleaseData
}

export function BoltStyleChat({
  headlinePrefix = 'The IDE That Understands',
  headlineSuffix = 'MCP',
  subheadline = 'Stop guessing what your MCP server is doing. Visual inspector, AI chat with tool calling, Ops Canvas, voice mode,start seeing it.',
  announcementText = 'NitroStudio v1.2 is now available.',
  release,
}: BoltStyleChatProps) {
  const [macModalOpen, setMacModalOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('Vibe code MCP apps')
  const [activeDropdown, setActiveDropdown] = useState<'windows' | 'linux' | null>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const tabs = [
    {
      name: 'Vibe code MCP apps',
      video:
        'https://res.cloudinary.com/gzjafmbg/video/upload/v1793689850/NitrostackPromo_1080p.mp4',
    },
    { name: 'App', video: '/assets/studio_canvas.mp4' },
    { name: 'Tools', video: '/assets/studio_tools.mp4' },
    { name: 'Chat', video: '/assets/studio_chat.mp4' },
    { name: 'Test Cases', video: '/assets/studio_test_cases.mp4' },
  ]

  const activeVideo = tabs.find((tab) => tab.name === activeTab)?.video || tabs[0].video

  const handleMacDownload = () => {
    track('activation_studio_download_clicked', { platform: 'mac', format: 'dmg', source_section: 'hero', source_page: '/studio' })
    setMacModalOpen(true)
  }

  const handleWindowsClick = (format: 'exe' | 'msi') => {
    track('studio_download_clicked', { platform: 'windows', format, source_section: 'hero', source_page: '/studio' })
    setActiveDropdown(null)
  }

  const handleLinuxClick = (format: 'deb' | 'appimage') => {
    track('studio_download_clicked', { platform: 'linux', format, source_section: 'hero', source_page: '/studio' })
    setActiveDropdown(null)
  }

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setActiveDropdown(null)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <section className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-background">
      <RayBackground />

      <div className="absolute top-[110px] z-10">
        <AnnouncementBadge text={announcementText} />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center px-6 pt-48 pb-0">
        <div className="mb-6 text-center scale-[0.92] origin-top">
          <h1 className="mb-3 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-7xl">
            {headlinePrefix}{' '}
            <span className="bg-gradient-to-b from-[#4da5fc] via-[#4da5fc] to-white bg-clip-text text-transparent">
              {headlineSuffix}
            </span>
          </h1>
          <p className="mx-auto max-w-3xl text-base font-semibold text-[#8a8a8f] sm:text-lg">
            {subheadline}
          </p>
        </div>

        <div className="mb-8 flex flex-col gap-6 scale-[0.92] origin-top z-[20]">
          <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap" ref={dropdownRef}>
            <button
              type="button"
              onClick={handleMacDownload}
              className="flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-white px-6 py-4 text-base font-bold tracking-wider text-black uppercase transition-all duration-300 hover:bg-[#187CF4] hover:text-foreground sm:px-8"
            >
              <AppleIcon className="h-5 w-5" />
              Download for Mac
            </button>

            <div className="relative">
              <button
                type="button"
                onClick={() => setActiveDropdown(activeDropdown === 'windows' ? null : 'windows')}
                className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-border bg-transparent px-6 py-4 text-base font-bold tracking-wider text-foreground uppercase transition-all duration-300 hover:border-[#187CF4] hover:bg-[#187CF4] hover:text-foreground sm:px-8"
              >
                <WindowsIcon className="h-5 w-5" />
                Windows
              </button>
              {activeDropdown === 'windows' && (
                <div className="absolute top-full left-0 mt-2 w-full min-w-[180px] overflow-hidden rounded-xl border border-border bg-background shadow-xl">
                  <a
                    href={release.downloads.windows}
                    download
                    onClick={() => handleWindowsClick('exe')}
                    className="flex cursor-pointer items-center justify-between px-4 py-3 text-sm font-bold text-foreground transition-colors hover:bg-[#187CF4]"
                  >
                    <span>.exe</span>
                    <span className="text-xs text-foreground/50 font-normal">x64</span>
                  </a>
                  <div className="border-t border-border" />
                  <a
                    href={release.downloads.windowsMsi}
                    download
                    onClick={() => handleWindowsClick('msi')}
                    className="flex cursor-pointer items-center justify-between px-4 py-3 text-sm font-bold text-foreground transition-colors hover:bg-[#187CF4]"
                  >
                    <span>.msi</span>
                    <span className="text-xs text-foreground/50 font-normal">x64</span>
                  </a>
                </div>
              )}
            </div>

            <div className="relative">
              <button
                type="button"
                onClick={() => setActiveDropdown(activeDropdown === 'linux' ? null : 'linux')}
                className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-border bg-transparent px-6 py-4 text-base font-bold tracking-wider text-foreground uppercase transition-all duration-300 hover:border-[#187CF4] hover:bg-[#187CF4] hover:text-foreground sm:px-8"
              >
                <LinuxIcon className="h-5 w-5" />
                Linux
              </button>
              {activeDropdown === 'linux' && (
                <div className="absolute top-full left-0 mt-2 w-full min-w-[180px] overflow-hidden rounded-xl border border-border bg-background shadow-xl">
                  <a
                    href={release.downloads.linux}
                    download
                    onClick={() => handleLinuxClick('deb')}
                    className="flex cursor-pointer items-center justify-between px-4 py-3 text-sm font-bold text-foreground transition-colors hover:bg-[#187CF4]"
                  >
                    <span>.deb</span>
                    <span className="text-xs text-foreground/50 font-normal">x64</span>
                  </a>
                  <div className="border-t border-border" />
                  <a
                    href={release.downloads.linuxAppImage}
                    download
                    onClick={() => handleLinuxClick('appimage')}
                    className="flex cursor-pointer items-center justify-between px-4 py-3 text-sm font-bold text-foreground transition-colors hover:bg-[#187CF4]"
                  >
                    <span>.AppImage</span>
                    <span className="text-xs text-foreground/50 font-normal">x64</span>
                  </a>
                </div>
              )}
            </div>
          </div>

        </div>

        <div className="relative z-10 w-full pb-0 pt-6">
          {/* Atmospheric glow behind the dashboard */}
          <div
            className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-0 w-[120%] h-full"
            style={{
              background: 'radial-gradient(ellipse 60% 50% at 50% 60%, rgba(24,124,244,0.08) 0%, transparent 70%)',
            }}
          />

          <div className="relative mx-auto w-full max-w-5xl">
            <div className="flex items-center justify-between border-b border-white/[0.06] bg-white/[0.03] backdrop-blur-sm px-4 py-2.5">
              <div className="flex min-w-0 items-center gap-4">
                <span className="shrink-0 font-heading text-sm font-bold text-foreground">Studio</span>
                <div className="hidden items-center gap-4 font-body text-sm sm:flex">
                  {tabs.map((tab) => (
                    <button
                      key={tab.name}
                      type="button"
                      onClick={() => setActiveTab(tab.name)}
                      className={cn(
                        'cursor-pointer transition-colors',
                        activeTab === tab.name ? 'font-medium text-foreground' : 'text-gray-400 hover:text-foreground'
                      )}
                    >
                      {tab.name}
                    </button>
                  ))}
                </div>
                <div className="flex min-w-0 items-center gap-2 overflow-x-auto font-body text-xs sm:hidden">
                  {tabs.map((tab) => (
                    <button
                      key={tab.name}
                      type="button"
                      onClick={() => setActiveTab(tab.name)}
                      className={cn(
                        'cursor-pointer whitespace-nowrap transition-colors',
                        activeTab === tab.name ? 'font-medium text-foreground' : 'text-gray-400 hover:text-foreground'
                      )}
                    >
                      {tab.name}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Search className="h-4 w-4 text-gray-400" aria-hidden />
                <Bell className="h-4 w-4 text-gray-400" aria-hidden />
                <Settings className="h-4 w-4 text-gray-400" aria-hidden />
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-5xl">
            <div className="relative aspect-video overflow-hidden">
              {/* Video scaled up slightly to crop dark edges from the recordings */}
              <video
                key={activeVideo}
                src={activeVideo}
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                className="absolute inset-0 h-full w-full scale-[1.04] object-cover"
              >
                <source src={activeVideo} type="video/mp4" />
                Your browser does not support the video tag.
              </video>

              {/* Side gradient masks to fade video edges into the background */}
              <div className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-background/60 to-transparent z-10" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-background/60 to-transparent z-10" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-background/70 to-transparent z-10" />
            </div>
          </div>
        </div>
      </div>

      <MacDownloadModal
        open={macModalOpen}
        onOpenChange={setMacModalOpen}
        downloadUrl={release.downloads.mac}
        platform="mac"
      />
    </section>
  )
}

export default BoltStyleChat
