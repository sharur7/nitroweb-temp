'use client';

import * as React from "react"
import { AppleIcon, WindowsIcon, LinuxIcon } from "@/components/ui/icons"
import type { ReleaseData } from "@/lib/releases"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { track } from "@/lib/posthog"
import { MacDownloadModal } from "@/components/ui/mac-download-modal"

interface CardButton {
    text: string
    icon?: React.ReactNode
    variant?: "default" | "secondary" | "ghost" | "outline" | "link"
    onClick?: () => void
    href?: string
}

interface DownloadCardProps {
    title: string
    description: string
    buttons: CardButton[]
}

const DownloadCard: React.FC<DownloadCardProps> = ({ title, description, buttons }) => {
    return (
        <div className="group relative flex w-full flex-col justify-between gap-4 overflow-hidden rounded-xl border border-border bg-transparent p-6 transition-all duration-300 hover:border-border cursor-pointer">
            <div className="flex flex-col gap-2">
                <h3 className="mb-1 text-lg font-medium text-foreground font-heading">{title}</h3>
                <p className="text-sm text-muted-foreground font-body">{description}</p>
            </div>
            <div className="relative z-10 mt-4 flex w-full flex-col gap-2">
                {buttons.map((button, index) => (
                    <Button
                        key={index}
                        variant={button.variant === "default" ? "secondary" : (button.variant || "secondary")}
                        className={cn(
                            "w-full justify-center font-body text-sm font-medium transition-all duration-300",
                            "hover:!bg-[#187CF4] hover:!text-foreground group-hover:bg-[#187CF4] group-hover:text-foreground",
                            button.variant === "default" && "bg-white text-black hover:!bg-[#187CF4] hover:!text-foreground shadow-sm border-0",
                        )}
                        onClick={button.onClick}
                        asChild={!!button.href}
                    >
                        {button.href ? (
                            <a href={button.href} download onClick={button.onClick}>
                                {button.icon && <span className="mr-2 h-4 w-4 shrink-0 [&_svg]:pointer-events-none [&_svg]:shrink-0">{button.icon}</span>}
                                {button.text}
                            </a>
                        ) : (
                            <>
                                {button.icon && <span className="mr-2 h-4 w-4 shrink-0 [&_svg]:pointer-events-none [&_svg]:shrink-0">{button.icon}</span>}
                                {button.text}
                            </>
                        )}
                    </Button>
                ))}
            </div>
        </div>
    )
}

export const DownloadShowcase = ({ release }: { release: ReleaseData }) => {
    const v = release.version
    const [macModalOpen, setMacModalOpen] = React.useState(false)
    const [macPlatform, setMacPlatform] = React.useState('mac')

    const handleMacDownload = (platform: string, format: string) => {
        track('activation_studio_download_clicked', { platform, format, source_section: 'download', source_page: '/studio' })
        setMacPlatform(platform)
        setMacModalOpen(true)
    }

    const downloadOptions: DownloadCardProps[] = [
        {
            title: "macOS",
            description: "Universal (Apple Silicon & Intel) · v" + v,
            buttons: [
                {
                    text: "Download",
                    icon: <AppleIcon className="h-4 w-4" />,
                    variant: "default",
                    onClick: () => handleMacDownload('mac', 'dmg'),
                },
            ],
        },
        {
            title: "Windows",
            description: "64-bit (x64) · v" + v,
            buttons: [
                {
                    text: "Download",
                    icon: <WindowsIcon className="h-4 w-4" />,
                    variant: "default",
                    href: release.downloads.windows,
                    onClick: () => track('activation_studio_download_clicked', { platform: 'windows', format: 'exe', source_section: 'download', source_page: '/studio' }),
                },
            ],
        },
        {
            title: "Linux",
            description: ".deb (Debian / Ubuntu) · v" + v,
            buttons: [
                {
                    text: "Download",
                    icon: <LinuxIcon className="h-4 w-4" />,
                    variant: "default",
                    href: release.downloads.linux,
                    onClick: () => track('activation_studio_download_clicked', { platform: 'linux', format: 'deb', source_section: 'download', source_page: '/studio' }),
                },
            ],
        },
    ]

    return (
        <section className="w-full bg-background py-16">
            <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 lg:px-0">
                <div className="flex flex-col items-center text-center gap-4">
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground font-heading">
                        Download Studio
                    </h2>
                    <p className="max-w-2xl font-body text-muted-foreground">
                        NitroStudio is available for macOS, Windows, and Linux. Choose your platform to get started.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                    {downloadOptions.map((card, index) => (
                        <DownloadCard key={index} {...card} />
                    ))}
                </div>

                <div className="rounded-2xl border border-border bg-muted/40 p-6 shadow-brand-low dark:bg-[#050608]">
                    <h3 className="mb-4 font-heading text-lg font-semibold text-foreground">
                        System Requirements
                    </h3>
                    <div className="grid gap-6 font-body text-sm text-muted-foreground md:grid-cols-3">
                        <div>
                            <div className="mb-1 flex items-center gap-2 font-semibold text-foreground">
                                <AppleIcon className="h-4 w-4 text-foreground" />
                                <span>macOS</span>
                            </div>
                            <p className="text-xs text-muted-foreground">
                                macOS 12.0 (Monterey) or later
                                <br />
                                Apple Silicon or Intel processor
                                <br />
                                4 GB RAM minimum
                            </p>
                        </div>
                        <div>
                            <div className="mb-1 flex items-center gap-2 font-semibold text-foreground">
                                <WindowsIcon className="h-4 w-4 text-foreground" />
                                <span>Windows</span>
                            </div>
                            <p className="text-xs text-muted-foreground">
                                Windows 10 or later (64-bit)
                                <br />
                                x64 processor
                                <br />
                                4 GB RAM minimum
                            </p>
                        </div>
                        <div>
                            <div className="mb-1 flex items-center gap-2 font-semibold text-foreground">
                                <LinuxIcon className="h-4 w-4 text-foreground" />
                                <span>Linux</span>
                            </div>
                            <p className="text-xs text-muted-foreground">
                                Debian 10+ / Ubuntu 20.04+
                                <br />
                                x64 (amd64) processor
                                <br />
                                4 GB RAM minimum
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <MacDownloadModal
                open={macModalOpen}
                onOpenChange={setMacModalOpen}
                downloadUrl={release.downloads.mac}
                platform={macPlatform}
            />
        </section>
    )
}
