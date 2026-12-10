"use client";

import { Slider } from "@heroui/react";
import { useState } from "react";
import { formatDollars, rtmYear } from "@/lib/revenue";
import { type } from "@/lib/site";

// The home hero's yearly figure and the slider that sets the patient count behind the figure.
// The figure is patients × a typical RTM month × 12 (`rtmYear` in lib/revenue.ts).
const patientRange = { min: 10, max: 500, step: 10, start: 100 } as const;

export default function HeroFigure() {
  const [patients, setPatients] = useState<number>(patientRange.start);

  return (
    <>
      <p aria-live="polite" style={{ animationDelay: "120ms" }} className="mt-8 flex flex-wrap items-baseline gap-x-3 gap-y-1 motion-safe:animate-rise">
        <span data-hero-figure className={type.revealFigure}>{formatDollars(rtmYear(patients))}</span>
        <span className={type.lead}>a year</span>
      </p>
      <div style={{ animationDelay: "180ms" }} className="mt-4 w-full max-w-md motion-safe:animate-rise">
        <p className={type.lead}>
          from reviewing <span className="font-medium text-navy tabular-nums">{patients}</span> patients’ home exercise
        </p>
        <Slider
          aria-label="Patients whose home exercise the clinic reviews"
          className="mt-4"
          value={patients}
          onChange={(next: number | number[]) => setPatients(Array.isArray(next) ? next[0] : next)}
          minValue={patientRange.min}
          maxValue={patientRange.max}
          step={patientRange.step}
        >
          <Slider.Track className="data-[fill-start=true]:border-s-blue">
            <Slider.Fill className="bg-blue" />
            <Slider.Thumb className="bg-blue after:bg-white" />
          </Slider.Track>
        </Slider>
      </div>
    </>
  );
}
