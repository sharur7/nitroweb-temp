"use client";

import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { useSdkLanguage } from './sdk-language-context';

interface PolyglotTimelineStepProps {
    title: string;
    description: string;
    tsCode: string;
    pyCode: string;
}

export default function PolyglotTimelineStep({
    title,
    description,
    tsCode,
    pyCode
}: PolyglotTimelineStepProps) {
    const { language: lang, setLanguage: setLang } = useSdkLanguage();
    const [copied, setCopied] = useState(false);

    const activeCode = lang === 'ts' ? tsCode : pyCode;

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(activeCode);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            // fallback
        }
    };

    return (
        <div className="grid min-w-0 grid-cols-[minmax(0,1fr)]">
            <p className="font-bold text-base text-foreground font-poppins mb-1.5">{title}</p>
            <p className="mt-1 max-w-xl text-sm text-muted-foreground font-poppins mb-4 leading-relaxed">
                {description}
            </p>

            <div className="min-w-0 rounded-xl border border-border/80 bg-[#0B0D13] overflow-hidden max-w-2xl">
                <div className="flex items-center justify-between px-3 py-2 border-b border-border/60 bg-muted/20">
                    <div className="flex items-center gap-1">
                        <button
                            type="button"
                            onClick={() => setLang('ts')}
                            className={`px-2.5 py-1 rounded text-xs font-semibold font-poppins transition-colors cursor-pointer ${
                                lang === 'ts'
                                    ? 'bg-primary text-primary-foreground'
                                    : 'text-muted-foreground hover:text-foreground'
                            }`}
                        >
                            TypeScript
                        </button>
                        <button
                            type="button"
                            onClick={() => setLang('py')}
                            className={`px-2.5 py-1 rounded text-xs font-semibold font-poppins transition-colors cursor-pointer ${
                                lang === 'py'
                                    ? 'bg-primary text-primary-foreground'
                                    : 'text-muted-foreground hover:text-foreground'
                            }`}
                        >
                            Python
                        </button>
                    </div>

                    <button
                        type="button"
                        onClick={handleCopy}
                        className="text-muted-foreground hover:text-foreground px-2 py-1.5 -mr-1 text-xs flex items-center gap-1 cursor-pointer"
                        title="Copy snippet"
                    >
                        {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                        <span className="font-mono text-[11px]">{copied ? 'Copied' : 'Copy'}</span>
                    </button>
                </div>

                <div className="p-4 font-mono text-[13px] leading-relaxed overflow-x-auto text-white/85">
                    <pre className="whitespace-pre">{activeCode}</pre>
                </div>
            </div>
        </div>
    );
}
