'use client';

import React, { useState, useEffect } from 'react';
import Prism from 'prismjs';
import 'prismjs/components/prism-clike';
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-typescript';
import 'prismjs/components/prism-jsx';
import 'prismjs/components/prism-tsx';
import 'prismjs/components/prism-python';
import 'prismjs/components/prism-json';
import 'prismjs/components/prism-bash';
import 'prismjs/components/prism-css';
import 'prismjs/components/prism-markup';
import 'prismjs/components/prism-yaml';
import 'prismjs/components/prism-sql';
import 'prismjs/components/prism-go';
import 'prismjs/components/prism-rust';
import 'prismjs/themes/prism-tomorrow.css';
import { Check, Copy, Terminal } from 'lucide-react';

interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
}

export function CodeBlock({ code, language = 'typescript', filename }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    Prism.highlightAll();
  }, [code, language]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy code', err);
    }
  };

  const normalizedLang = (language || 'text').toLowerCase();
  const displayLang = normalizedLang === 'sh' || normalizedLang === 'shell' ? 'bash' : normalizedLang;

  return (
    <div className="my-6 overflow-hidden rounded-xl border border-border bg-[#1e1e2e] shadow-lg text-left">
      {/* Slack-style Code Header Bar */}
      <div className="flex items-center justify-between border-b border-white/10 bg-[#181825] px-4 py-2.5 text-xs text-slate-300">
        <div className="flex items-center gap-2 font-mono">
          <Terminal className="h-3.5 w-3.5 text-signal-blue" />
          {filename ? (
            <span className="font-semibold text-slate-200">{filename}</span>
          ) : (
            <span className="uppercase tracking-wider text-slate-400 font-semibold">{displayLang}</span>
          )}
        </div>

        <button
          onClick={handleCopy}
          type="button"
          className="flex items-center gap-1.5 rounded-md bg-white/5 px-2.5 py-1 text-xs font-medium text-slate-300 transition-all hover:bg-white/15 hover:text-white active:scale-95 cursor-pointer"
          aria-label="Copy code to clipboard"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" />
              <span className="text-emerald-400 font-medium">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5 text-slate-400" />
              <span>Copy code</span>
            </>
          )}
        </button>
      </div>

      {/* Code Container */}
      <div className="overflow-x-auto p-4 font-mono text-sm leading-relaxed text-slate-100">
        <pre className="!m-0 !p-0 !bg-transparent !border-0 font-mono text-sm">
          <code className={`language-${displayLang} font-mono text-sm`}>
            {code}
          </code>
        </pre>
      </div>
    </div>
  );
}
