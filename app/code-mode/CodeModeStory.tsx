"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

const BLOG =
  "https://nitrostack.ai/blog/introducing-code-mode-and-mcp-tool-transforms-in-nitrostack";

const TODAY_TOOLS = [
  "get_customers",
  "list_invoices",
  "filter_subscriptions",
  "calculate_churn",
  "export_logs",
  "search_orders",
  "update_plan",
  "send_invoice",
  "get_usage",
  "list_teams",
];

const todayCopy = [
  "The server answers tools/list with every tool. Those schemas sit in the prompt before anyone types.",
  "The model calls one tool. The full payload comes back into the chat, and the model has to read it.",
  "The next step is another turn. Filter, then aggregate, and each hop sends the intermediate data back.",
];

const codeCopy = [
  "Code Mode hides that catalog. The model only receives search, get_schema, and execute.",
  "execute runs a short script beside your tools. The filtering happens on the server, not in the chat.",
  "The model receives the return value. The thousand rows never leave the worker.",
];

export function CodeModeStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(media.matches);
    apply();
    media.addEventListener("change", apply);

    const onScroll = () => {
      const section = sectionRef.current;
      if (!section) return;
      const range = section.offsetHeight - window.innerHeight;
      const next = range <= 0 ? 0 : -section.getBoundingClientRect().top / range;
      setProgress(Math.min(1, Math.max(0, next)));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      media.removeEventListener("change", apply);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  if (reduced) {
    return (
      <section className="cm-story cm-story-static" ref={sectionRef}>
        <Scene mode="today" step={2} />
        <Scene mode="code" step={2} />
        <p className="cm-story-note">
          The write-up is{" "}
          <a href={BLOG}>Introducing Code Mode and MCP Tool Transforms</a>.
        </p>
      </section>
    );
  }

  const codeMode = progress >= 0.5;
  const phase = codeMode ? (progress - 0.5) / 0.5 : progress / 0.5;
  const step = phase < 0.34 ? 0 : phase < 0.67 ? 1 : 2;

  return (
    <section className="cm-story" ref={sectionRef} aria-label="How Code Mode differs from a normal tool call">
      <div className="cm-story-pin">
        <Scene
          key={codeMode ? "code" : "today"}
          mode={codeMode ? "code" : "today"}
          step={step}
          progress={progress}
        />
      </div>
    </section>
  );
}

function Scene({
  mode,
  step,
  progress = 1,
}: {
  mode: "today" | "code";
  step: number;
  progress?: number;
}) {
  const copy = mode === "today" ? todayCopy[step] : codeCopy[step];
  return (
    <div className="cm-scene">
      <div className="cm-scene-copy">
        <p className="cm-kicker">{mode === "today" ? "01 · How you do it today" : "02 · Code Mode"}</p>
        <h2>{mode === "today" ? "One tool, then another." : "One script. One result."}</h2>
        <p className="cm-muted">{copy}</p>
        <ol className="cm-scene-steps" aria-hidden="true">
          {(mode === "today" ? ["Catalog", "First call", "Next call"] : ["Three tools", "Script", "Result"]).map(
            (label, index) => (
              <li key={label} data-on={index <= step}>
                {label}
              </li>
            ),
          )}
        </ol>
        {typeof progress === "number" ? (
          <div className="cm-story-track" aria-hidden="true">
            <span style={{ width: `${Math.round(progress * 100)}%` }} />
          </div>
        ) : null}
      </div>
      <Board mode={mode} step={step} />
    </div>
  );
}

function Board({ mode, step }: { mode: "today" | "code"; step: number }) {
  return (
    <div className="cm-board" data-mode={mode} data-step={step}>
      <Pane title="Model">
        {mode === "today" ? <TodayModel step={step} /> : <CodeModel step={step} />}
      </Pane>
      <div className="cm-flow" aria-hidden="true">
        <span className="cm-flow-line" />
        <span className="cm-packet">
          {mode === "today"
            ? step === 0
              ? "tools/list"
              : step === 1
                ? "1,000 rows"
                : "next payload"
            : step === 0
              ? "3 tools"
              : step === 1
                ? "execute()"
                : "return"}
        </span>
      </div>
      <Pane title="MCP server">
        {mode === "today" ? <TodayServer step={step} /> : <CodeServer step={step} />}
      </Pane>
    </div>
  );
}

function Pane({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="cm-pane">
      <p className="cm-pane-title">{title}</p>
      <div className="cm-pane-body">{children}</div>
    </div>
  );
}

function TodayModel({ step }: { step: number }) {
  return (
    <>
      <div className="cm-chip-cloud" data-show={step === 0 ? "true" : "false"}>
        {TODAY_TOOLS.map((tool) => (
          <span key={tool} className="cm-chip">
            {tool}
          </span>
        ))}
      </div>
      <div className="cm-stack" data-show={step > 0 ? "true" : "false"}>
        <div className="cm-call">call get_customers</div>
        <div className="cm-blob">1,000 customer rows land in the chat</div>
        <div className="cm-call" data-show={step > 1 ? "true" : "false"}>
          call calculate_churn
        </div>
        <div className="cm-blob" data-show={step > 1 ? "true" : "false"}>
          another payload, another turn
        </div>
      </div>
    </>
  );
}

function TodayServer({ step }: { step: number }) {
  return (
    <div className="cm-chip-cloud">
      {TODAY_TOOLS.map((tool) => (
        <span
          key={tool}
          className="cm-chip"
          data-hot={
            (step === 1 && tool === "get_customers") ||
            (step === 2 && (tool === "get_customers" || tool === "calculate_churn"))
          }
        >
          {tool}
        </span>
      ))}
    </div>
  );
}

function CodeModel({ step }: { step: number }) {
  return (
    <>
      <div className="cm-chip-cloud">
        {["search", "get_schema", "execute"].map((tool) => (
          <span key={tool} className="cm-chip cm-chip-meta" data-hot={step === 0 || tool === "execute"}>
            {tool}
          </span>
        ))}
      </div>
      <div className="cm-result" data-show={step === 2 ? "true" : "false"}>
        <span>return</span>
        {"{ totalAnalyzed, highRiskCount }"}
      </div>
    </>
  );
}

function CodeServer({ step }: { step: number }) {
  return (
    <>
      <p className="cm-hidden-note" data-show={step === 0 ? "true" : "false"}>
        Real tools stay off the prompt.
      </p>
      <pre className="cm-script" data-show={step > 0 ? "true" : "false"}>
        <code>{`const rows = await callTool(
  "get_customers", { limit: 1000 }
);
const active = rows.filter(
  (row) => row.status === "active"
);
return { totalAnalyzed: active.length };`}</code>
      </pre>
      <div className="cm-local" data-show={step > 0 ? "true" : "false"}>
        <span>callTool</span>
        <span>stays on the server</span>
      </div>
    </>
  );
}

export { BLOG };
