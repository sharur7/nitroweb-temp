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
                <span className="w-10 shrink-0 text-foreground/20 text-right pr-3 select-none font-mono text-[11px]">{i + 1}</span>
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
                        return <span key={j} className="text-foreground/80">{part}</span>;
                    })}
                </span>
            </div>
        ));
    };

    return (
        <div className="w-full h-full bg-background flex flex-col">
            <div className="flex-1 p-5 overflow-auto">
                <div className="space-y-0.5">
                    {highlightWidget(widgetCode)}
                </div>
            </div>
        </div>
    );
}
