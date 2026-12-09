"use client";

import { type CSSProperties, useId } from "react";
import { formatDollars, typicalRtmMonth } from "@/lib/revenue";
import { type } from "@/lib/site";
import { FigureAnnouncement, HeroActions, HeroFinePrint, SizeChoice, useHeroFigure } from "./HeroFigure";

const delay = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` });

// The headline carries the live figure. The three lines are inline blocks with real spaces between them, so the H1 reads as one sentence.
export default function HeroStatement() {
  const { size, choose, shown, total } = useHeroFigure();
  const labelId = useId();

  return (
    <div className="flex flex-col items-center text-center">
      <h1 className="motion-safe:animate-rise">
        <span className={`${type.statementLine} inline-block w-full`}>Turn home exercise into</span>{" "}
        <span className="mt-3 inline-flex flex-col items-stretch sm:mt-5">
          <span data-hero-figure className={type.statementFigure}>
            {formatDollars(shown)}
          </span>
          <span aria-hidden style={delay(450)} className="mt-4 h-2.5 rounded-full bg-orange motion-safe:animate-bar lg:mt-7" />
        </span>{" "}
        <span className={`${type.statementLine} mt-3 inline-block w-full sm:mt-5`}>a year</span>
      </h1>
      <div style={delay(180)} className="mt-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-3 motion-safe:animate-rise">
        <SizeChoice size={size} onChange={choose} labelledBy={labelId} />
        <span className={`${type.lead} text-pretty`}>
          <span id={labelId}>patients reviewed at home</span>, at about {formatDollars(typicalRtmMonth)} a patient each month
        </span>
      </div>
      <FigureAnnouncement size={size} total={total} />
      <HeroActions style={delay(240)} className="mt-8 motion-safe:animate-rise" />
      <HeroFinePrint style={delay(360)} className="mt-6 motion-safe:animate-rise" />
    </div>
  );
}
