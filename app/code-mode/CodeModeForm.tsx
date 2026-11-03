"use client";

import { useState, type FormEvent, type InputHTMLAttributes } from "react";
import { siteConfig } from "@/app/free-mcp-poc/site";
import { trackGoogleAdsConversion } from "@/lib/gtag";
import { SIGNUP_CTA_URL } from "@/lib/signup-cta";

type Situation = "no-mcp" | "has-mcp" | "not-sure";

const situations: { id: Situation; label: string; hint: string }[] = [
  { id: "no-mcp", label: "We don't have an MCP server yet", hint: "Free POC" },
  {
    id: "has-mcp",
    label: "We already have an MCP server",
    hint: "Code Mode review",
  },
  { id: "not-sure", label: "Not sure if Code Mode fits", hint: "We'll say so" },
];

const TRACKING_PARAMS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
];

function trackingParams(): Record<string, string> {
  if (typeof window === "undefined") return {};
  const params = new URLSearchParams(window.location.search);
  return Object.fromEntries(
    TRACKING_PARAMS.flatMap((key) => {
      const val = params.get(key);
      return val ? [[key, val]] : [];
    }),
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

export function CodeModeForm() {
  const [situation, setSituation] = useState<Situation>("has-mcp");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">(
    "idle",
  );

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
      topic: "code-mode",
      page: typeof window !== "undefined" ? window.location.href : "/code-mode",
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

      trackGoogleAdsConversion({ value: 1.0, currency: "INR" });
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
      <div className="rounded-xl border border-[var(--cm-line)] bg-[var(--cm-card)] p-8">
        <p className="text-2xl font-semibold tracking-tight">You&apos;re in.</p>
        <p className="cm-muted mt-3">
          {siteConfig.bookingUrl
            ? "Opening the same POC calendar used by the free MCP form."
            : "We'll email you within one business day."}
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-xl border border-[var(--cm-line)] bg-[var(--cm-card)] p-6 sm:p-7"
    >
      <p className="text-2xl font-semibold leading-tight tracking-tight">Apply for a Code Mode POC</p>
      <p className="cm-muted mt-2 text-sm leading-relaxed">
        Same form as the{" "}
        <a href="/free-mcp-poc">free MCP POC</a>. After it sends, this page
        opens the{" "}
        <a href={siteConfig.bookingUrl}>POC calendar</a>.
      </p>

      <fieldset className="mt-5">
        <legend className="text-sm font-medium">Where are you today?</legend>
        <div className="mt-2 grid gap-2">
          {situations.map((item) => (
            <label
              key={item.id}
              className="cm-choice"
              data-on={situation === item.id}
            >
              <span className="flex items-center gap-2.5">
                <input
                  type="radio"
                  name="situation"
                  value={item.id}
                  checked={situation === item.id}
                  onChange={() => setSituation(item.id)}
                  className="accent-[#187cf4]"
                />
                {item.label}
              </span>
              <span className="hidden text-xs text-[var(--cm-blue)] sm:inline">
                {item.hint}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-4 grid gap-3">
        <Field name="name" label="Your name" autoComplete="name" placeholder="Alex Chen" required />
        <Field
          name="email"
          type="email"
          label="Work email"
          autoComplete="email"
          placeholder="alex@company.com"
          required
        />
        <Field
          name="website"
          type="url"
          label="Company website"
          autoComplete="url"
          placeholder="https://company.com"
          required
        />
      </div>

      <button type="submit" disabled={status === "sending"} className="cm-btn mt-5 w-full">
        {status === "sending" ? "Sending…" : "Apply for a Code Mode POC"}
      </button>
      {status === "error" ? (
        <p className="mt-3 text-center text-sm text-red-700">
          Something went wrong. Email {siteConfig.contactEmail}.
        </p>
      ) : (
        <p className="mt-3 text-center text-xs text-[var(--cm-faint)]">
          Or use the longer{" "}
          <a href="/free-pocs">free POC application</a>.
        </p>
      )}
      <p className="mt-3 text-center text-xs text-[var(--cm-faint)]">
        <a href={SIGNUP_CTA_URL}>Sign up for NitroStack Cloud to deploy</a>
      </p>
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
      <label className="block text-sm font-medium" htmlFor={name}>
        {label}
      </label>
      <input id={name} name={name} type={type} className="cm-field" {...rest} />
    </div>
  );
}
