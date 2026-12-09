"use client";

import Link from "next/link";
import { type ChangeEvent, type CSSProperties, useEffect, useRef, useState } from "react";
import { clampInput, formatDollars, revenueInputs } from "@/lib/revenue";
import { focusRing, type } from "@/lib/site";

const patients = revenueInputs.recoveryPatients;
const perPatient = revenueInputs.monitoringPerPatient.default;

// The "In recovery" stream of the /revenue calculator at its default reimbursement, over twelve months.
const perYear = (count: number) => count * perPatient * 12;

const countMs = 400;
const easeOut = (progress: number) => 1 - (1 - progress) ** 3;

export default function HeroRevenue() {
  const [count, setCount] = useState<number>(patients.default);
  const [shown, setShown] = useState(() => perYear(patients.default));
  const shownRef = useRef(shown);
  const frame = useRef(0);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const show = (value: number) => {
    shownRef.current = value;
    setShown(value);
  };

  const onChange = (event: ChangeEvent<HTMLInputElement>) => {
    const next = clampInput("recoveryPatients", Number(event.currentTarget.value));
    const target = perYear(next);
    setCount(next);
    cancelAnimationFrame(frame.current);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      show(target);
      return;
    }
    const from = shownRef.current;
    const start = performance.now();
    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / countMs);
      show(Math.round(from + (target - from) * easeOut(progress)));
      if (progress < 1) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  };

  const patientCount = patients.format(count);
  const fill = (count - patients.min) / (patients.max - patients.min);

  return (
    <div className="flex w-full flex-col items-center">
      <p className="flex flex-col items-center gap-x-4 gap-y-2 sm:flex-row sm:items-baseline">
        <span data-hero-figure className={type.display}>
          {formatDollars(shown)}
        </span>
        <span className={type.lead}>added a year</span>
      </p>
      {/* The track and its orange fill are drawn here, because a native range track cannot fill up to its thumb without a gradient. The fill ends at the thumb's center. */}
      <div className="relative mt-8 w-full max-w-lg">
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-1/2 h-2 -translate-y-1/2 rounded-full bg-hair">
          <div
            style={{ "--range-fill": fill } as CSSProperties}
            className="h-full w-[calc(0.875rem_+_(100%_-_1.75rem)_*_var(--range-fill))] rounded-full bg-orange"
          />
        </div>
        <input
          type="range"
          className="hero-range relative"
          aria-label={patients.label}
          aria-valuetext={`${patientCount} patients, ${formatDollars(perYear(count))} added a year`}
          min={patients.min}
          max={patients.max}
          step={patients.step}
          value={count}
          onChange={onChange}
        />
      </div>
      <p className={`${type.lead} mt-4 text-pretty tabular-nums`}>
        {patientCount} patients × {formatDollars(perPatient)} reimbursed per patient each month
      </p>
      <p className={`${type.caption} mt-2 text-pretty text-mute`}>
        Before any costs. An estimate, not a forecast.{" "}
        <Link href="/revenue#calculator" className={`rounded-sm font-medium whitespace-nowrap text-navy underline underline-offset-2 ${focusRing}`}>
          Use your own numbers
        </Link>
      </p>
    </div>
  );
}
