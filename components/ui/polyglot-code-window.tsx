"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Copy, Code2, Terminal, Cpu } from 'lucide-react';
import { useSdkLanguage } from './sdk-language-context';

interface CodeSnippet {
    id: 'typescript' | 'python' | 'codemode';
    label: string;
    filename: string;
    badge: string;
    badgeColor: string;
    icon: React.ReactNode;
    code: string;
    footerNote: string;
}

const SNIPPETS: CodeSnippet[] = [
    {
        id: 'typescript',
        label: 'TypeScript',
        filename: 'calculator.tools.ts',
        badge: 'TypeScript 5.x + Zod',
        badgeColor: 'border-sky-500/30 text-sky-400 bg-sky-500/10',
        icon: <Code2 className="w-3.5 h-3.5 text-sky-400" />,
        footerNote: 'Type-safe decorators, compile-time Zod schema validation, hot reload enabled',
        code: `import { Tool, z, ExecutionContext } from '@nitrostack/core';

export class CalculatorTools {
  @Tool({
    name: 'add_numbers',
    description: 'Add two numbers together with schema validation',
    inputSchema: z.object({
      a: z.number().describe('First number'),
      b: z.number().describe('Second number'),
    }),
    metadata: {
      category: 'math',
      tags: ['calculator', 'stateless'],
    },
  })
  async addNumbers(input: { a: number; b: number }, ctx: ExecutionContext) {
    return {
      result: input.a + input.b,
      timestamp: new Date().toISOString(),
    };
  }
}`
    },
    {
        id: 'python',
        label: 'Python',
        filename: 'calculator_tools.py',
        badge: 'Python 3.10+ & Pydantic',
        badgeColor: 'border-emerald-500/30 text-emerald-400 bg-emerald-500/10',
        icon: <Terminal className="w-3.5 h-3.5 text-emerald-400" />,
        footerNote: 'Pydantic v2 schemas, uv lockfile support, native async/await execution',
        code: `from datetime import datetime, timezone
from pydantic import BaseModel, Field
from nitrostack import injectable, tool, ExecutionContext

class AddNumbersInput(BaseModel):
    a: float = Field(description="First number")
    b: float = Field(description="Second number")

@injectable(deps=[])
class CalculatorController:
    @tool(
        name="add_numbers",
        description="Add two numbers together with schema validation",
        input_schema=AddNumbersInput,
        metadata={"category": "math", "tags": ["calculator", "stateless"]}
    )
    async def add_numbers(self, input_data: AddNumbersInput, ctx: ExecutionContext) -> dict:
        ctx.logger.info(f"Adding {input_data.a} + {input_data.b}")
        return {
            "result": input_data.a + input_data.b,
            "timestamp": datetime.now(timezone.utc).isoformat()
        }`
    },
    {
        id: 'codemode',
        label: 'Code Mode Orchestration',
        filename: 'orchestrate.sandbox.js',
        badge: 'QuickJS WASM Sandbox',
        badgeColor: 'border-purple-500/30 text-purple-400 bg-purple-500/10',
        icon: <Cpu className="w-3.5 h-3.5 text-purple-400" />,
        footerNote: 'Single round-trip pipeline, in-memory QuickJS WebAssembly bridge (< 20ms)',
        code: `// AI models write scripts executed atomically in QuickJS WASM
async function main() {
  console.log("Starting multi-step data pipeline...");

  // 1. Filter raw records locally in sandbox
  const filtered = await callTool('data_filter_records', {
    values: [12, 45, 68, 89, 23, 91, 105, 34],
    min: 50,
  });

  // 2. Aggregate metrics without extra network round-trips
  const aggregated = await callTool('data_aggregate_sum', {
    values: filtered.filtered,
  });

  // 3. Format result and return single computed payload
  return {
    rawCount: 8,
    filteredCount: filtered.filtered.length,
    totalSum: aggregated.sum,
    average: aggregated.avg,
  };
}

return await main();`
    }
];

export default function PolyglotCodeWindow() {
    const { language, setLanguage } = useSdkLanguage();
    const [activeTab, setActiveTab] = useState<'typescript' | 'python' | 'codemode'>('typescript');
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        if (language === 'py') {
            setActiveTab('python');
        } else if (language === 'ts') {
            setActiveTab('typescript');
        }
    }, [language]);

    const handleTabClick = (tabId: 'typescript' | 'python' | 'codemode') => {
        setActiveTab(tabId);
        if (tabId === 'typescript') {
            setLanguage('ts');
        } else if (tabId === 'python') {
            setLanguage('py');
        }
    };

    const current = SNIPPETS.find(s => s.id === activeTab) || SNIPPETS[0];

    const copyCode = async () => {
        try {
            await navigator.clipboard.writeText(current.code);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            // clipboard fallback
        }
    };

    const highlightCode = (text: string) => {
        return text.split('\n').map((line, i) => (
            <div key={i} className="flex leading-6 hover:bg-white/[0.02] px-2 rounded transition-colors">
                <span className="w-8 sm:w-10 shrink-0 text-white/25 text-right pr-3 sm:pr-4 select-none font-mono text-xs leading-6">
                    {i + 1}
                </span>
                <span className="font-mono text-[13px] md:text-sm whitespace-pre">
                    {line.split(/(\s+|['"].*?['"]|@\w+|def\s+|async\s+|class\s+|import\s+|from\s+|export\s+|const\s+|return\s+|await\s+|\/\/.*|#.*)/).map((part, j) => {
                        if (part.startsWith('//') || part.startsWith('#')) {
                            return <span key={j} className="text-white/45 italic">{part}</span>;
                        }
                        if (['import', 'from', 'class', 'async', 'return', 'await', 'export', 'const', 'def'].includes(part.trim())) {
                            return <span key={j} className="text-purple-400 font-semibold">{part}</span>;
                        }
                        if (part.startsWith('@')) {
                            return <span key={j} className="text-amber-400 font-semibold">{part}</span>;
                        }
                        if (part.startsWith("'") || part.startsWith('"')) {
                            return <span key={j} className="text-emerald-400">{part}</span>;
                        }
                        if (['callTool', 'addNumbers', 'add_numbers', 'main', 'console', 'log'].some(fn => part.includes(fn))) {
                            return <span key={j} className="text-sky-400">{part}</span>;
                        }
                        return <span key={j} className="text-white/85">{part}</span>;
                    })}
                </span>
            </div>
        ));
    };

    return (
        <div className="w-full min-w-0 rounded-xl border border-border/80 bg-background overflow-hidden flex flex-col transition-all text-left">
            {/* Header bar */}
            <div className="flex flex-nowrap items-center justify-between gap-2 px-3 sm:px-4 py-2.5 sm:py-3 border-b border-border/70 bg-muted/40">
                {/* Mac Dots & Tabs */}
                <div className="flex min-w-0 flex-1 items-center gap-3">
                    <div className="hidden sm:flex shrink-0 items-center gap-1.5 pr-2 border-r border-border/60">
                        <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
                        <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                        <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                    </div>

                    {/* Language Switcher Tabs */}
                    <div className="flex min-w-0 max-w-full items-center gap-1 overflow-x-auto bg-background/70 p-1 rounded-lg border border-border/60 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                        {SNIPPETS.map(item => {
                            const isActive = activeTab === item.id;
                            return (
                                <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => handleTabClick(item.id)}
                                    className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap px-2.5 py-1.5 rounded-md text-xs font-medium font-poppins transition-all cursor-pointer ${
                                        isActive
                                            ? 'bg-muted text-foreground shadow-sm border border-border/70'
                                            : 'text-muted-foreground hover:text-foreground hover:bg-muted/30 border border-transparent'
                                    }`}
                                >
                                    {item.icon}
                                    <span>{item.label}</span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* File info & Copy */}
                <div className="flex shrink-0 items-center gap-2.5 ml-auto">
                    <span className={`hidden sm:inline-flex items-center px-2 py-0.5 rounded text-[11px] font-mono border ${current.badgeColor}`}>
                        {current.badge}
                    </span>
                    <button
                        type="button"
                        onClick={copyCode}
                        className="inline-flex min-h-8 items-center gap-1.5 px-2.5 py-1 rounded-md text-xs text-muted-foreground hover:text-foreground bg-background/60 hover:bg-muted border border-border/60 transition-colors cursor-pointer"
                        title="Copy code snippet"
                        aria-label="Copy code snippet"
                    >
                        {copied ? (
                            <>
                                <Check className="w-3.5 h-3.5 text-emerald-400" />
                                <span className="hidden text-emerald-400 font-mono text-[11px] sm:inline">Copied</span>
                            </>
                        ) : (
                            <>
                                <Copy className="w-3.5 h-3.5" />
                                <span className="hidden font-mono text-[11px] sm:inline">Copy</span>
                            </>
                        )}
                    </button>
                </div>
            </div>

            {/* Code Body */}
            <div className="relative p-3 sm:p-4 md:p-6 min-h-[300px] sm:min-h-[380px] max-h-[440px] sm:max-h-[500px] overflow-auto scrollbar-thin scrollbar-thumb-border bg-[#0B0D13]">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={current.id}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-0.5"
                    >
                        {highlightCode(current.code)}
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Footer Status Bar */}
            <div className="flex items-center justify-between px-4 py-2 text-[11px] font-mono text-muted-foreground border-t border-border/60 bg-muted/20">
                <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>{current.filename}</span>
                </span>
                <span className="hidden sm:inline-block text-muted-foreground/75">
                    {current.footerNote}
                </span>
            </div>
        </div>
    );
}
