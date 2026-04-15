"use client";

import React, { Suspense, lazy } from "react";
import { ArrowRight, BookOpen, Globe, Rocket, Shield } from "lucide-react";

const Spline = lazy(() => import("@splinetool/react-spline"));

interface GalaxyInteractiveHeroSectionProps {
  registerUrl: string;
  docsUrl: string;
}

function HeroSplineBackground() {
  return (
    <div className="absolute inset-0 z-0 h-full w-full overflow-hidden">
      <Suspense fallback={<div className="h-full w-full bg-background" />}>
        <Spline
          style={{ width: "100%", height: "100%" }}
          scene="https://prod.spline.design/us3ALejTXl6usHZ7/scene.splinecode"
        />
      </Suspense>
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(to right, rgba(0, 0, 0, 0.85), transparent 30%, transparent 70%, rgba(0, 0, 0, 0.85)), linear-gradient(to bottom, transparent 50%, rgba(0, 0, 0, 0.95))",
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,#187CF422_0%,transparent_60%)]" />
    </div>
  );
}

export default function GalaxyInteractiveHeroSection({
  registerUrl,
  docsUrl,
}: GalaxyInteractiveHeroSectionProps) {
  return (
    <section className="relative min-h-[92vh] overflow-hidden bg-background">
      <HeroSplineBackground />

      <div className="relative z-10 mx-auto flex min-h-[92vh] w-full max-w-6xl flex-col justify-center px-6 pt-28 pb-24 text-left">
        <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-border bg-muted/70 px-4 py-2 font-poppins backdrop-blur-sm">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#187CF4] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#187CF4]" />
          </span>
          <span className="text-xs whitespace-nowrap text-[#9ca3af]">
            7-Day Build Sprint · March 2026
          </span>
        </div>

        <h1 className="mb-6 max-w-4xl font-poppins text-4xl leading-[1.08] font-semibold tracking-[-0.04em] text-foreground md:text-6xl lg:text-7xl">
          Build Production MCP.
          <br />
          <span className="text-[#187CF4]">Deploy It Live.</span>
        </h1>

        <p className="mb-8 max-w-2xl font-poppins text-sm text-[#9ca3af] md:text-base">
          The NitroStack Hackathon isn&apos;t a demo contest. Build real MCP integrations,
          deploy them to production, and get judged on what actually ships.
        </p>

        <div className="mb-10 flex flex-wrap items-center gap-4 text-xs text-foreground/70 font-poppins">
          <span className="flex items-center gap-1.5">
            <Rocket className="size-3.5 text-[#187CF4]" /> Deploy in minutes
          </span>
          <span className="h-3 w-px bg-white/25" />
          <span className="flex items-center gap-1.5">
            <Shield className="size-3.5 text-[#187CF4]" /> Production-ready judging
          </span>
          <span className="h-3 w-px bg-white/25" />
          <span className="flex items-center gap-1.5">
            <Globe className="size-3.5 text-[#187CF4]" /> Real-world integrations
          </span>
        </div>

        <div className="flex flex-col items-start gap-4 sm:flex-row">
          <a
            href={registerUrl}
            className="inline-flex h-12 cursor-pointer items-center justify-center rounded-lg bg-white px-8 font-poppins text-base font-semibold text-black shadow-xl shadow-white/10 transition-all hover:bg-[#187CF4] hover:text-foreground active:scale-95"
          >
            Register Now
            <ArrowRight className="ml-2 size-4" />
          </a>
          <a
            href={docsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 cursor-pointer items-center justify-center rounded-lg border border-border px-8 font-poppins text-base font-medium text-foreground transition-all hover:border-[#187CF4] hover:bg-[#187CF4] hover:text-foreground"
          >
            <BookOpen className="mr-2 size-4" />
            View Docs
          </a>
        </div>
      </div>
    </section>
  );
}
