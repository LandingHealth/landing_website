"use client";

import type { CSSProperties } from "react";
import { formatDollars, rtmYear } from "@/lib/revenue";
import { type } from "@/lib/site";
import { HeroActions, HeroFinePrint, defaultPatients } from "./HeroFigure";
import RevealPanel from "./RevealPanel";

const delay = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` });

export default function HeroReveal() {
  return (
    <div data-hero-reveal className="grid items-center gap-12 lg:grid-cols-2 lg:gap-x-12">
      <div className="flex flex-col items-start">
        <h1 className={`${type.h1} max-w-xl motion-safe:animate-rise`}>Turn home exercise into a new revenue stream</h1>
        <p style={delay(120)} className="mt-8 flex flex-wrap items-baseline gap-x-3 gap-y-1 motion-safe:animate-rise">
          <span data-hero-figure className={type.revealFigure}>{formatDollars(rtmYear(defaultPatients))}</span>
          <span className={type.lead}>a year</span>
        </p>
        <p style={delay(180)} className={`${type.lead} mt-4 motion-safe:animate-rise`}>{`from ${defaultPatients} patients reviewed at home`}</p>
        <HeroActions style={delay(240)} className="mt-8 motion-safe:animate-rise" />
      </div>
      <div style={delay(300)} className="motion-safe:animate-rise">
        <RevealPanel />
        <HeroFinePrint note="Staff demonstration." className="mt-4" />
      </div>
    </div>
  );
}
