"use client";

import { Slider } from "@heroui/react";
import { useState } from "react";
import { formatDollars, rtmYear } from "@/lib/revenue";
import { type } from "@/lib/site";

// The home hero's yearly figure and the slider that sets the patient count behind the figure.
// The figure is patients × a typical RTM month × 12 (`rtmYear` in lib/revenue.ts).
const patientRange = { min: 10, max: 500, step: 10, start: 100 } as const;

// `revealFigure` with its size capped by the column's width, so "a year" stays beside the largest figure in a narrow column.
// Nothing under the figure then moves as the slider changes the figure's length.
const figure = `${type.revealFigure} text-[length:min(clamp(4rem,1.6rem+4.9vw,6rem),21.5cqw_-_1rem)]!`;

// The slider is a thin navy line with a white knob. The track stays 32px tall, so a press near the line still moves the knob.
// HeroUI insets the knob with side borders that turn the accent color when the fill reaches an end, so the track has no border here.
// Its 10px side margins keep the knob inside the ends of the line. `before` draws the whole line, and `after` fills the 10px left of the knob's lowest position.
const track =
  "mx-2.5 h-8 w-auto rounded-none border-0 bg-transparent before:absolute before:-inset-x-2.5 before:top-1/2 before:h-1 before:-translate-y-1/2 before:rounded-full before:bg-hair after:absolute after:top-1/2 after:-left-2.5 after:h-1 after:w-2.5 after:-translate-y-1/2 after:rounded-l-full after:bg-navy";
const fill = "top-1/2 h-1 -translate-y-1/2 bg-navy";
const thumb = "w-6 bg-transparent after:size-5 after:rounded-full after:border-2 after:border-navy after:bg-white after:shadow-none";

export default function HeroFigure() {
  const [patients, setPatients] = useState<number>(patientRange.start);

  return (
    <>
      <p aria-live="polite" style={{ animationDelay: "120ms" }} className="@container mt-10 flex w-full items-baseline gap-x-3 motion-safe:animate-rise lg:mt-12">
        <span data-hero-figure className={figure}>{formatDollars(rtmYear(patients))}</span>
        <span className={`${type.lead} shrink-0 whitespace-nowrap`}>a year</span>
      </p>
      <div style={{ animationDelay: "180ms" }} className="mt-4 w-full max-w-md motion-safe:animate-rise">
        <p className={`${type.lead} text-balance`}>
          from reviewing <span className="inline-block min-w-[3ch] text-center font-medium text-navy tabular-nums">{patients}</span> patients’ home exercise
        </p>
        <Slider
          aria-label="Patients whose home exercise the clinic reviews"
          className="mt-2.5"
          value={patients}
          onChange={(next: number | number[]) => setPatients(Array.isArray(next) ? next[0] : next)}
          minValue={patientRange.min}
          maxValue={patientRange.max}
          step={patientRange.step}
        >
          <Slider.Track className={track}>
            <Slider.Fill className={fill} />
            <Slider.Thumb className={thumb} />
          </Slider.Track>
        </Slider>
      </div>
    </>
  );
}
