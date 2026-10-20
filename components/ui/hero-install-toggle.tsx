"use client";

import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { useSdkLanguage } from './sdk-language-context';

export default function HeroInstallToggle() {
    const { language: lang, setLanguage: setLang } = useSdkLanguage();
    const [copied, setCopied] = useState(false);

    const commands = {
        ts: 'npx @nitrostack/cli init my-server --preset code-mode',
        py: 'pip install nitrostack && nitrostack-py init my-server',
    };

    const currentCommand = commands[lang];

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(currentCommand);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            // clipboard fallback
        }
    };

    return (
        <div className="flex flex-col items-center gap-2 w-full">
            <div className="flex items-center gap-1.5 p-1 rounded-full bg-muted/60 border border-border/80 backdrop-blur-md mb-1">
                <button
                    type="button"
                    onClick={() => setLang('ts')}
                    className={`min-h-8 px-3.5 py-1.5 rounded-full text-xs font-semibold font-poppins transition-all cursor-pointer ${
                        lang === 'ts'
                            ? 'bg-foreground text-background dark:bg-white dark:text-black shadow-sm'
                            : 'text-muted-foreground hover:text-foreground'
                    }`}
                >
                    TypeScript
                </button>
                <button
                    type="button"
                    onClick={() => setLang('py')}
                    className={`min-h-8 px-3.5 py-1.5 rounded-full text-xs font-semibold font-poppins transition-all cursor-pointer ${
                        lang === 'py'
                            ? 'bg-foreground text-background dark:bg-white dark:text-black shadow-sm'
                            : 'text-muted-foreground hover:text-foreground'
                    }`}
                >
                    Python
                </button>
            </div>

            <div className="flex min-w-0 items-center justify-between gap-3 px-4 py-2.5 rounded-xl border border-border/80 bg-muted/40 hover:bg-muted/60 transition-colors w-full max-w-md">
                <div className="flex min-w-0 items-center gap-2 font-mono text-[13px] text-foreground/90 overflow-x-auto scrollbar-none whitespace-nowrap">
                    <span className="text-muted-foreground/60 select-none">$</span>
                    <span>{currentCommand}</span>
                </div>
                <button
                    type="button"
                    onClick={handleCopy}
                    className="p-2 -mr-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer shrink-0"
                    title="Copy command"
                >
                    {copied ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                        <Copy className="w-3.5 h-3.5" />
                    )}
                </button>
            </div>
        </div>
    );
}
