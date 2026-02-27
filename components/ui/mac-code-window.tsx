"use client";

import React from 'react';
import { motion } from 'framer-motion';

const MacCodeWindow = () => {
    const code = `import { Tool, z, ExecutionContext } from 'nitrostack';

export class CalculatorTools {
  @Tool({
    name: 'add_numbers',
    description: 'Add two numbers together',
    inputSchema: z.object({
      a: z.number().describe('First number'),
      b: z.number().describe('Second number'),
    }),
    metadata: {
      category: 'math',
      tags: ['calculator', 'arithmetic'],
    },
  })
  async addNumbers(input: { a: number; b: number }, ctx: ExecutionContext) {
    return { result: input.a + input.b };
  }
}`;

    // Token-based syntax highlighting mock
    const highlightCode = (text: string) => {
        return text.split('\n').map((line, i) => (
            <div key={i} className="flex">
                <span className="w-12 shrink-0 text-white/20 text-right pr-4 select-none font-mono text-xs">{i + 1}</span>
                <span className="font-mono text-xs md:text-sm whitespace-pre">
                    {line.split(/(\s+|['"].*?['"]|@\w+|\w+\(|import|from|class|async|return|await|export)/).map((part, j) => {
                        if (['import', 'from', 'class', 'async', 'return', 'await', 'export'].includes(part)) {
                            return <span key={j} className="text-purple-400">{part}</span>;
                        }
                        if (part.startsWith('@')) {
                            return <span key={j} className="text-yellow-400">{part}</span>;
                        }
                        if (part.endsWith('(')) {
                            return <span key={j} className="text-sky-400">{part}</span>;
                        }
                        if (part.startsWith("'") || part.startsWith('"')) {
                            return <span key={j} className="text-green-400">{part}</span>;
                        }
                        return <span key={j} className="text-white/80">{part}</span>;
                    })}
                </span>
            </div>
        ));
    };

    return (
        <div className="w-full h-full min-h-[560px] bg-black overflow-hidden shadow-2xl flex flex-col">
            {/* Header / Mac dots */}
            <div className="flex items-center justify-between px-4 py-3 bg-white/5 border-b border-white/10">
                <div className="flex space-x-2">
                    <div className="w-3 h-3 rounded-full bg-[#FF5F56]" />
                    <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                    <div className="w-3 h-3 rounded-full bg-[#27C93F]" />
                </div>
                <div className="text-[11px] text-white/30 font-mono">calculator.tools.ts</div>
                <div className="w-12" /> {/* spacer */}
            </div>

            {/* Code Content */}
            <div className="flex-1 p-6 overflow-auto scrollbar-hide">
                <div className="space-y-1">
                    {highlightCode(code)}
                </div>
            </div>

            {/* Footer / Status bar */}
            <div className="px-4 py-2 bg-white/5 border-t border-white/10 flex items-center justify-between text-[10px] text-white/20 font-mono">
                <div className="flex items-center space-x-4">
                    <span>UTF-8</span>
                    <span>TypeScript</span>
                </div>
                <div>Line 1, Column 1</div>
            </div>
        </div>
    );
};

export default MacCodeWindow;
