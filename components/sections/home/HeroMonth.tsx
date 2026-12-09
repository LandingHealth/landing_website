"use client";

import { type CSSProperties, useId } from "react";
import { formatDollars } from "@/lib/revenue";
import { type } from "@/lib/site";
import { FigureAnnouncement, HeroActions, HeroFinePrint, SizeChoice, useHeroFigure } from "./HeroFigure";
import MonthDrawing from "./MonthDrawing";

const delay = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` });

// The yearly figure for a chosen clinic size, then one patient's month to show where it comes from.
export default function HeroMonth() {
  const { size, choose, shown, total } = useHeroFigure();
  const labelId = useId();

  return (
    <div className="flex flex-col items-center text-center">
      <h1 className={`${type.h1} max-w-4xl motion-safe:animate-rise`}>Turn home exercise into a new revenue stream</h1>
      <p style={delay(120)} className="mt-8 flex flex-col items-center gap-x-4 gap-y-2 motion-safe:animate-rise sm:flex-row sm:items-baseline">
        <span data-hero-figure className={type.display}>
          {formatDollars(shown)}
        </span>
        <span className={type.lead}>a year</span>
      </p>
      <div style={delay(180)} className="mt-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-3 motion-safe:animate-rise">
        <SizeChoice size={size} onChange={choose} labelledBy={labelId} />
        <span id={labelId} className={type.lead}>
          patients reviewed at home
        </span>
      </div>
      <FigureAnnouncement size={size} total={total} />
      <HeroActions style={delay(240)} className="mt-8 motion-safe:animate-rise" />
      <div style={delay(360)} className="mt-12 flex w-full justify-center motion-safe:animate-rise lg:mt-14">
        <MonthDrawing />
      </div>
      <HeroFinePrint style={delay(360)} className="mt-10 motion-safe:animate-rise" />
    </div>
  );
}
