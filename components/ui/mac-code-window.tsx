"use client";

import React from 'react';
import { motion } from 'framer-motion';

interface MacCodeWindowProps {
    code?: string;
    filename?: string;
}

const MacCodeWindow = ({
    code: providedCode,
    filename = 'calculator.tools.ts'
}: MacCodeWindowProps) => {
    const defaultCode = `import { Tool, z, ExecutionContext } from '@nitrostack/core';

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

    const code = providedCode || defaultCode;

    // Token-based syntax highlighting mock
    const highlightCode = (text: string) => {
        return text.split('\n').map((line, i) => (
            <div key={i} className="flex">
                <span className="w-12 shrink-0 text-foreground/20 text-right pr-4 select-none font-mono text-xs">{i + 1}</span>
                <span className="font-mono text-xs md:text-sm whitespace-pre">
                    {line.split(/(\s+|['"].*?['"]|@\w+|\w+\(|import|from|class|async|return|await|export|const)/).map((part, j) => {
                        if (['import', 'from', 'class', 'async', 'return', 'await', 'export', 'const'].includes(part)) {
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
                        return <span key={j} className="text-foreground/80">{part}</span>;
                    })}
                </span>
            </div>
        ));
    };

    return (
        <div className="w-full h-full min-h-[428px] bg-background overflow-hidden shadow-2xl flex flex-col">
            {/* Code Content */}
            <div className="flex-1 p-6 overflow-auto scrollbar-hide">
                <div className="space-y-1">
                    {highlightCode(code)}
                </div>
            </div>
        </div>
    );
};

export default MacCodeWindow;
