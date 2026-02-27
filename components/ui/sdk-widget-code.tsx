"use client";

import React from 'react';

const widgetCode = `import {
  useWidgetSDK,
  useToolData,
  useTheme,
  withToolData,
  WidgetLayout,
} from '@nitrostack/widgets';

function FlightResultsWidget() {
  const { callTool, requestFullscreen } = useWidgetSDK();
  const { data, isReady } = useToolData<FlightResult[]>();
  const theme = useTheme();

  if (!isReady) return <Loading />;

  return (
    <WidgetLayout>
      {data.map(flight => (
        <FlightCard
          key={flight.id}
          flight={flight}
          onBook={() => callTool('book_flight', {
            flightId: flight.id,
          })}
        />
      ))}
    </WidgetLayout>
  );
}

export default withToolData(FlightResultsWidget);`;

export default function SDKWidgetCode() {
    const highlightWidget = (text: string) => {
        return text.split('\n').map((line, i) => (
            <div key={i} className="flex">
                <span className="w-10 shrink-0 text-white/20 text-right pr-3 select-none font-mono text-[11px]">{i + 1}</span>
                <span className="font-mono text-[11px] whitespace-pre">
                    {line.split(/(\s+|['"].*?['"]|@\w+|\w+\(|import|from|export|const|return)/).map((part, j) => {
                        if (['import', 'from', 'export', 'const', 'return'].includes(part)) {
                            return <span key={j} className="text-purple-400">{part}</span>;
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
        <div className="w-full h-full bg-black flex flex-col">
            <div className="flex items-center justify-between px-4 py-3 bg-white/5 border-b border-white/10">
                <div className="flex space-x-2">
                    <div className="w-3 h-3 rounded-full bg-[#FF5F56]" />
                    <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                    <div className="w-3 h-3 rounded-full bg-[#27C93F]" />
                </div>
                <div className="text-[11px] text-white/30 font-mono">flight-results.widget.tsx</div>
                <div className="w-12" />
            </div>
            <div className="flex-1 p-5 overflow-auto">
                <div className="space-y-0.5">
                    {highlightWidget(widgetCode)}
                </div>
            </div>
            <div className="px-4 py-2 bg-white/5 border-t border-white/10 flex items-center justify-between text-[10px] text-white/20 font-mono">
                <div className="flex items-center space-x-4">
                    <span>UTF-8</span>
                    <span>TypeScript React</span>
                </div>
                <div>NitroWidgets</div>
            </div>
        </div>
    );
}
