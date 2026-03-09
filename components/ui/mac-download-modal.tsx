'use client'

import * as React from 'react'
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from '@/components/ui/dialog'
import { Terminal, Check, Copy, Download } from 'lucide-react'
import { track } from '@/lib/posthog'

const QUARANTINE_COMMAND = 'xattr -cr /Applications/NitroStudio.app'

interface MacDownloadModalProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    downloadUrl: string
    platform: string
}

export function MacDownloadModal({
    open,
    onOpenChange,
    downloadUrl,
    platform,
}: MacDownloadModalProps) {
    const [countdown, setCountdown] = React.useState(5)
    const [downloadStarted, setDownloadStarted] = React.useState(false)
    const [copied, setCopied] = React.useState(false)
    const timerRef = React.useRef<ReturnType<typeof setInterval> | null>(null)

    React.useEffect(() => {
        if (!open) {
            setCountdown(5)
            setDownloadStarted(false)
            setCopied(false)
            if (timerRef.current) clearInterval(timerRef.current)
            return
        }

        timerRef.current = setInterval(() => {
            setCountdown((prev) => {
                if (prev <= 1) {
                    if (timerRef.current) clearInterval(timerRef.current)
                    setDownloadStarted(true)

                    const link = document.createElement('a')
                    link.href = downloadUrl
                    link.download = ''
                    document.body.appendChild(link)
                    link.click()
                    document.body.removeChild(link)

                    return 0
                }
                return prev - 1
            })
        }, 1000)

        return () => {
            if (timerRef.current) clearInterval(timerRef.current)
        }
    }, [open, downloadUrl])

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(QUARANTINE_COMMAND)
            setCopied(true)
            track('studio_download_command_copied', { platform })
            setTimeout(() => setCopied(false), 2000)
        } catch {
            const textarea = document.createElement('textarea')
            textarea.value = QUARANTINE_COMMAND
            document.body.appendChild(textarea)
            textarea.select()
            document.execCommand('copy')
            document.body.removeChild(textarea)
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        }
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-2xl">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2.5 text-xl">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#187CF4]/15">
                            <Download className="w-4 h-4 text-[#187CF4]" />
                        </div>
                        NitroStudio for macOS
                    </DialogTitle>
                    <DialogDescription className="text-white/50">
                        {platform === 'mac' || platform === 'mac-silicon'
                            ? 'Apple Silicon (M1 / M2 / M3)'
                            : 'Intel (x64)'}
                    </DialogDescription>
                </DialogHeader>

                {/* Countdown / Download Status */}
                <div className="flex items-center justify-center py-5">
                    {!downloadStarted ? (
                        <div className="flex flex-col items-center gap-3">
                            <div className="relative w-20 h-20 flex items-center justify-center">
                                <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 80 80">
                                    <circle
                                        cx="40" cy="40" r="36"
                                        fill="none"
                                        stroke="rgba(255,255,255,0.08)"
                                        strokeWidth="4"
                                    />
                                    <circle
                                        cx="40" cy="40" r="36"
                                        fill="none"
                                        stroke="#187CF4"
                                        strokeWidth="4"
                                        strokeLinecap="round"
                                        strokeDasharray={`${2 * Math.PI * 36}`}
                                        strokeDashoffset={`${2 * Math.PI * 36 * (countdown / 5)}`}
                                        className="transition-all duration-1000 ease-linear"
                                    />
                                </svg>
                                <span className="text-3xl font-bold text-white font-poppins tabular-nums">
                                    {countdown}
                                </span>
                            </div>
                            <p className="text-sm text-white/40">
                                Downloading in <span className="text-white font-semibold tabular-nums">{countdown}</span>s...
                            </p>
                        </div>
                    ) : (
                        <div className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                            <Check className="w-4 h-4 text-emerald-400" />
                            <span className="text-sm font-semibold text-emerald-400">Download started</span>
                        </div>
                    )}
                </div>

                {/* Command Block — the main highlight */}
                <div className="rounded-xl border border-[#187CF4]/30 bg-[#187CF4]/[0.04] p-5">
                    <div className="flex items-start gap-3 mb-4">
                        <div className="mt-0.5 flex-shrink-0 w-7 h-7 rounded-full bg-amber-500/15 border border-amber-500/25 flex items-center justify-center">
                            <span className="text-amber-400 text-sm font-bold">!</span>
                        </div>
                        <div>
                            <p className="text-sm font-bold text-white mb-0.5">
                                Run this command before opening NitroStudio
                            </p>
                            <p className="text-xs text-white/40 leading-relaxed">
                                After installing the .dmg, paste this in your Terminal to remove the macOS quarantine flag.
                            </p>
                        </div>
                    </div>

                    <div className="relative group/cmd rounded-lg border border-white/10 overflow-hidden">
                        <div className="flex items-center gap-2 px-4 py-2 bg-white/[0.04] border-b border-white/[0.06]">
                            <Terminal className="w-3.5 h-3.5 text-white/25" />
                            <span className="text-[11px] text-white/25 font-semibold uppercase tracking-wider">Terminal</span>
                        </div>
                        <div className="flex items-center justify-between px-5 py-4 bg-black/40">
                            <div className="flex items-center gap-3 min-w-0">
                                <span className="text-emerald-400/60 text-sm font-mono select-none flex-shrink-0">$</span>
                                <code className="text-[15px] font-mono text-emerald-400 font-medium break-all">
                                    {QUARANTINE_COMMAND}
                                </code>
                            </div>
                            <button
                                onClick={handleCopy}
                                className="flex-shrink-0 ml-4 flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all text-xs font-medium"
                            >
                                {copied ? (
                                    <>
                                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                                        <span className="text-emerald-400">Copied</span>
                                    </>
                                ) : (
                                    <>
                                        <Copy className="w-3.5 h-3.5 text-white/50" />
                                        <span className="text-white/50">Copy</span>
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Steps */}
                <div className="flex items-center gap-0 pt-1">
                    {[
                        { n: '1', text: 'Install the .dmg' },
                        { n: '2', text: 'Run the command above' },
                        { n: '3', text: 'Open NitroStudio' },
                    ].map((step, i, arr) => (
                        <React.Fragment key={step.n}>
                            <div className="flex items-center gap-2">
                                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-white/[0.08] flex items-center justify-center text-[10px] font-bold text-white/50">
                                    {step.n}
                                </span>
                                <span className="text-xs text-white/40 whitespace-nowrap">{step.text}</span>
                            </div>
                            {i < arr.length - 1 && (
                                <div className="flex-1 mx-3 h-px bg-white/[0.06]" />
                            )}
                        </React.Fragment>
                    ))}
                </div>
            </DialogContent>
        </Dialog>
    )
}
