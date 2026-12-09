"use client";

import { type CSSProperties, useEffect, useRef, useState } from "react";
import { formatDollars, rtmReviewMonth, rtmSessionsMonth, typicalRtmMonth } from "@/lib/revenue";
import { type } from "@/lib/site";
import { useCountUp } from "./HeroFigure";

// One patient's month under remote therapeutic monitoring: 16 days of home sessions pay 98977, and 20 minutes
// of PT review pay 98980. The session days are drawn for illustration. The amounts come from lib/revenue.ts.

const days = 30;
const sessionDays = [1, 2, 4, 5, 7, 8, 10, 11, 13, 15, 16, 18, 20, 22, 24, 26] as const;
const reviewDay = 28;
const tickDays = Array.from({ length: days }, (_, index) => index + 1);

const share = (span: number) => `${(span / days) * 100}%`;
// The center of a day's slot along the line.
const at = (day: number) => share(day - 0.5);

// Milliseconds after the drawing enters view. The dots take about 1.6s, then the review mark, then the total counts.
const dotStep = 100;
const sessionsLabelAt = 1600;
const markAt = 1750;
const reviewLabelAt = 2000;
const totalAt = 2250;
const totalCountMs = 600;

const delay = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` });
const row = "col-span-3 grid grid-cols-subgrid items-center";

// The marks show by default. Only with scripting on, which can start the entrance, do they wait hidden until the drawing
// enters view; then each plays its entrance once. Without JavaScript, and under reduced motion, the end state shows.
const waiting = "not-noscript:motion-safe:group-data-[phase=wait]/month:opacity-0";
const pop = `${waiting} motion-safe:group-data-[phase=play]/month:animate-pop`;
const grow = `${waiting} motion-safe:group-data-[phase=play]/month:animate-grow`;
const fade = `${waiting} motion-safe:group-data-[phase=play]/month:animate-fade`;

export default function MonthDrawing() {
  const strip = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<"wait" | "play">("wait");
  const [total, countTo] = useCountUp(typicalRtmMonth);

  useEffect(() => {
    const element = strip.current;
    if (!element || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setPhase("play");
        timer = window.setTimeout(() => countTo(typicalRtmMonth, 0, totalCountMs), totalAt);
      },
      { threshold: 0.5 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, [countTo]);

  const sessions = formatDollars(rtmSessionsMonth);
  const review = formatDollars(rtmReviewMonth);
  const sum = formatDollars(total);

  return (
    <figure data-phase={phase} className="group/month w-full max-w-240 text-left">
      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-x-12">
        <div>
          <div ref={strip} aria-hidden className="relative h-17 sm:h-22">
            {/* Dots and the review mark stand on a shared floor 4px above the day line. */}
            <div className="absolute inset-x-0 top-0 h-12">
              {sessionDays.map((day, index) => (
                <span
                  key={day}
                  style={{ left: at(day), ...delay(index * dotStep) }}
                  className={`absolute bottom-0 size-2.5 -translate-x-1/2 rounded-full bg-blue sm:size-3.5 ${pop}`}
                />
              ))}
              <span
                style={{ left: at(reviewDay), ...delay(markAt) }}
                className={`absolute bottom-0 h-8 w-2.5 -translate-x-1/2 origin-bottom rounded-full bg-orange sm:h-10 sm:w-3.5 ${grow}`}
              />
            </div>
            <span className="absolute inset-x-0 top-13 h-px bg-mute" />
            {tickDays.map((day) => (
              <span key={day} style={{ left: at(day) }} className={`absolute top-13 w-px -translate-x-1/2 bg-mute ${day % 5 === 0 ? "h-3" : "h-1.5"}`} />
            ))}
            {tickDays
              .filter((day) => day % 5 === 0)
              .map((day) => (
                <span key={day} style={{ left: at(day) }} className={`${type.caption} absolute top-17 hidden -translate-x-1/2 leading-none text-mute tabular-nums sm:block`}>
                  {day}
                </span>
              ))}
          </div>

          {/* From lg a bracket under each group of marks carries its amount. */}
          <div aria-hidden className="relative mt-2 hidden h-2.5 lg:block">
            <span
              style={{ left: at(sessionDays[0]), width: share(sessionDays[sessionDays.length - 1] - sessionDays[0]), ...delay(sessionsLabelAt) }}
              className={`absolute inset-y-0 rounded-b-[3px] border-x border-b border-mute ${fade}`}
            />
            <span style={{ left: share(reviewDay - 1), width: share(1), ...delay(reviewLabelAt) }} className={`absolute inset-y-0 rounded-b-[3px] border-x border-b border-mute ${fade}`} />
          </div>
          <div className="mt-3 hidden items-end justify-between gap-8 lg:flex">
            <p style={{ paddingLeft: at(sessionDays[0]), ...delay(sessionsLabelAt) }} className={`flex flex-col ${fade}`}>
              <span className={`${type.h3} tabular-nums`}>{sessions}</span>
              <span className={`${type.small} text-slate`}>16 days of home sessions</span>
            </p>
            <p style={{ paddingRight: share(days - reviewDay), ...delay(reviewLabelAt) }} className={`flex flex-col items-end text-right ${fade}`}>
              <span className={`${type.h3} tabular-nums`}>{review}</span>
              <span className={`${type.small} text-slate`}>20 minutes of your review</span>
            </p>
          </div>
        </div>

        <p style={delay(totalAt)} className={`hidden flex-col self-end lg:flex ${fade}`}>
          <span className={`${type.h3} tabular-nums`}>= {sum}</span>
          <span className={`${type.small} text-slate`}>per patient each month</span>
        </p>
      </div>

      {/* Below lg the amounts stack under the line, each led by the mark it pays for. */}
      <dl className="mx-auto mt-6 grid w-fit grid-cols-[1.5rem_auto_auto] items-center gap-x-3 gap-y-2 lg:hidden">
        <div style={delay(sessionsLabelAt)} className={`${row} ${fade}`}>
          <span aria-hidden className="size-3.5 justify-self-center rounded-full bg-blue" />
          <dt className={`${type.h3} tabular-nums`}>{sessions}</dt>
          <dd className={`${type.small} text-slate`}>16 days of home sessions</dd>
        </div>
        <div style={delay(reviewLabelAt)} className={`${row} ${fade}`}>
          <span aria-hidden className="h-6 w-2.5 justify-self-center rounded-full bg-orange" />
          <dt className={`${type.h3} tabular-nums`}>{review}</dt>
          <dd className={`${type.small} text-slate`}>20 minutes of your review</dd>
        </div>
        <div style={delay(totalAt)} className={`${row} ${fade}`}>
          <span aria-hidden className={`${type.h3} justify-self-center`}>=</span>
          <dt className={`${type.h3} tabular-nums`}>{sum}</dt>
          <dd className={`${type.small} text-slate`}>per patient each month</dd>
        </div>
      </dl>
    </figure>
  );
}
