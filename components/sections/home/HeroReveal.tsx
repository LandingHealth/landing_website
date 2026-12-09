"use client";

import { type CSSProperties, useId } from "react";
import { formatDollars } from "@/lib/revenue";
import { type } from "@/lib/site";
import { FigureAnnouncement, HeroActions, HeroFinePrint, SizeChoice, useHeroFigure } from "./HeroFigure";
import RevealPanel from "./RevealPanel";

const delay = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` });

// The yearly figure beside the footage it comes from: the home video a clinic already assigns left of the divider, the same
// frames as Landing measures them right of it.
export default function HeroReveal() {
  const { size, choose, shown, total } = useHeroFigure();
  const labelId = useId();

  return (
    <div data-hero-reveal className="grid items-center gap-12 lg:grid-cols-2 lg:gap-x-12">
      <div className="flex flex-col items-start">
        <h1 className={`${type.h1} max-w-xl motion-safe:animate-rise`}>Turn home exercise into a new revenue stream</h1>
        <p style={delay(120)} className="mt-8 flex flex-wrap items-baseline gap-x-3 gap-y-1 motion-safe:animate-rise">
          <span data-hero-figure className={type.revealFigure}>
            {formatDollars(shown)}
          </span>
          <span className={type.lead}>a year</span>
        </p>
        <div style={delay(180)} className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3 motion-safe:animate-rise">
          <SizeChoice size={size} onChange={choose} labelledBy={labelId} />
          <span id={labelId} className={type.lead}>
            patients reviewed at home
          </span>
        </div>
        <FigureAnnouncement size={size} total={total} />
        <HeroActions style={delay(240)} className="mt-8 motion-safe:animate-rise" />
      </div>
      <div style={delay(300)} className="motion-safe:animate-rise">
        <RevealPanel />
        <HeroFinePrint note="Staff demonstration." className="mt-4" />
      </div>
    </div>
  );
}
