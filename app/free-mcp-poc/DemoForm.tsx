"use client";

import { useState, type FormEvent, type InputHTMLAttributes } from "react";
import { siteConfig } from "./site";

type Situation = "no-mcp" | "has-mcp" | "not-sure";

const situations: { id: Situation; label: string; hint: string }[] = [
  { id: "no-mcp", label: "We don't have an MCP server yet", hint: "Free POC" },
  { id: "has-mcp", label: "We already have an MCP server", hint: "Free security evaluation" },
  { id: "not-sure", label: "Not sure / just exploring", hint: "Free AI value map" },
];

const TRACKING_PARAMS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
];

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

function trackingParams(): Record<string, string> {
  if (typeof window === "undefined") return {};
  const params = new URLSearchParams(window.location.search);
  return Object.fromEntries(
    TRACKING_PARAMS.flatMap((key) => {
      const val = params.get(key);
      return val ? [[key, val]] : [];
    })
  );
}

function bookingLink(name: string, email: string): string {
  if (!siteConfig.bookingUrl) return "";
  try {
    const url = new URL(siteConfig.bookingUrl);
    url.searchParams.set("name", name);
    url.searchParams.set("email", email);
    return url.toString();
  } catch {
    return siteConfig.bookingUrl;
  }
}

export function DemoForm() {
  const [situation, setSituation] = useState<Situation>("no-mcp");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const lead = {
      name,
      email,
      website: String(data.get("website") ?? "").trim(),
      situation,
      page: typeof window !== "undefined" ? window.location.href : "",
      ...trackingParams(),
    };

    setStatus("sending");
    try {
      if (siteConfig.leadEndpoint) {
        const res = await fetch(siteConfig.leadEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(lead),
        });
        if (!res.ok) throw new Error(`Lead endpoint returned ${res.status}`);
      }

      if (
        typeof window !== "undefined" &&
        window.gtag &&
        siteConfig.googleAds.id &&
        siteConfig.googleAds.conversionLabel
      ) {
        window.gtag("event", "conversion", {
          send_to: `${siteConfig.googleAds.id}/${siteConfig.googleAds.conversionLabel}`,
        });
      }

      setStatus("done");
      if (siteConfig.bookingUrl && typeof window !== "undefined") {
        const redirectUrl = bookingLink(name, email);
        if (redirectUrl) window.location.assign(redirectUrl);
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="rounded-2xl border border-panel bg-surface p-8 text-center">
        <p className="text-2xl font-semibold">You&apos;re in. 🚀</p>
        <p className="mt-3 text-muted">
          {siteConfig.bookingUrl
            ? "Opening our calendar so you can pick a time…"
            : "We'll email you within one business day to set up your free call."}
        </p>
        {siteConfig.bookingUrl ? null : (
          <p className="mt-4 text-sm text-muted">
            Can&apos;t wait? Email{" "}
            <a className="text-accent underline" href={`mailto:${siteConfig.contactEmail}`}>
              {siteConfig.contactEmail}
            </a>
          </p>
        )}
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border border-panel bg-surface p-6 shadow-2xl shadow-brand/10 sm:p-8"
    >
      <fieldset>
        <legend className="text-sm font-medium text-muted">Be honest. Where are you today?</legend>
        <div className="mt-3 grid gap-2">
          {situations.map((s) => (
            <label
              key={s.id}
              className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm transition ${
                situation === s.id
                  ? "border-brand bg-brand/10"
                  : "border-panel hover:border-zinc-600"
              }`}
            >
              <span className="flex items-center gap-3">
                <input
                  type="radio"
                  name="situation"
                  value={s.id}
                  checked={situation === s.id}
                  onChange={() => setSituation(s.id)}
                  className="accent-brand"
                />
                {s.label}
              </span>
              <span className="hidden shrink-0 rounded-full bg-white/5 px-2 py-0.5 text-xs text-accent sm:inline">
                {s.hint}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <Field name="name" label="Your name" autoComplete="name" placeholder="Alex Chen" required />
        <Field
          name="email"
          type="email"
          label="Work email"
          autoComplete="email"
          placeholder="alex@company.com"
          required
        />
      </div>
      <div className="mt-4">
        <Field
          name="website"
          type="url"
          label="Company website"
          autoComplete="url"
          placeholder="https://company.com"
          required
        />
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-6 w-full rounded-xl bg-brand px-6 py-4 text-base font-semibold text-white transition hover:bg-brand-hover disabled:opacity-60 cursor-pointer"
      >
        {status === "sending" ? "Sending…" : "Get me into ChatGPT →"}
      </button>
      {status === "error" ? (
        <p className="mt-3 text-center text-sm text-red-400">
          Something went wrong. Please email us at {siteConfig.contactEmail}.
        </p>
      ) : (
        <p className="mt-3 text-center text-xs text-zinc-500">
          10 minutes · No credit card · No sales gauntlet
        </p>
      )}
    </form>
  );
}

function Field({
  name,
  label,
  type = "text",
  ...rest
}: { name: string; label: string; type?: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="block text-sm font-medium text-muted" htmlFor={name}>
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        className="mt-1.5 w-full rounded-xl border border-panel bg-black/40 px-4 py-3 text-sm outline-none transition placeholder:text-zinc-600 focus:border-brand"
        {...rest}
      />
    </div>
  );
}
