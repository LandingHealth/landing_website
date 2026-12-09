"use client";

import { type } from "@/lib/site";
import { FixedFigure, HeroActions, HeroFinePrint, TypedFigure, delay, type HeroFigureVersion } from "./HeroFigure";
import RevealPanel from "./RevealPanel";

// `figure` picks how the patient count under the figure shows: as plain text, or as a number the visitor types.
export default function HeroReveal({ figure = "fixed" }: { figure?: HeroFigureVersion }) {
  return (
    <div data-hero-reveal className="grid items-center gap-12 lg:grid-cols-2 lg:gap-x-12">
      <div className="flex flex-col items-start">
        <h1 className={`${type.h1} max-w-xl motion-safe:animate-rise`}>Turn home exercise into a new revenue stream</h1>
        {figure === "typed" ? <TypedFigure /> : <FixedFigure />}
        <HeroActions style={delay(240)} className="mt-8 motion-safe:animate-rise" />
      </div>
      <div style={delay(300)} className="motion-safe:animate-rise">
        <RevealPanel />
        <HeroFinePrint note="Staff demonstration." className="mt-4" />
      </div>
    </div>
  );
}
