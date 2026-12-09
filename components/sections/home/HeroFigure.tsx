"use client";

import { NumberField } from "@heroui/react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type ChangeEvent, type CSSProperties, type KeyboardEvent } from "react";
import ButtonLink from "@/components/ButtonLink";
import { formatDollars, rtmYear } from "@/lib/revenue";
import { demoHref, focusRing, type } from "@/lib/site";

// The home hero's patient count, its buttons and its fine print.

// The clinic size the yearly figure assumes: patients × a typical RTM month × 12 (`rtmYear` in lib/revenue.ts).
export const defaultPatients = 100;

// The most patients the typed count takes. Its figure, $846,000, fits on one line at 390 and 1024 wide; the one for 1000, $1,128,000, runs 2.5px past the column at 1024.
export const maxPatients = 750;

// The arrow keys move the typed count by this many patients.
const arrowStep = 10;

// How long the typed count rests before the live region reads out its figure, so typing 250 announces once, not three times.
const settleMs = 1000;

const typedFormat: Intl.NumberFormatOptions = { maximumFractionDigits: 0, useGrouping: false };

// The two ways the hero shows the patient count: as plain text, or as a number the visitor types.
export type HeroFigureVersion = "fixed" | "typed";

export const delay = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` });

const isPatientCount = (value: number) => Number.isInteger(value) && value >= 1 && value <= maxPatients;

const countMs = 400;
const easeOut = (progress: number) => 1 - (1 - progress) ** 3;

// A number that counts to its next value instead of jumping. Reduced motion jumps.
export function useCountUp(initial: number) {
  const [shown, setShown] = useState(initial);
  const shownRef = useRef(initial);
  const frame = useRef(0);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const countTo = useCallback((target: number, from = shownRef.current, ms = countMs) => {
    const show = (value: number) => {
      shownRef.current = value;
      setShown(value);
    };
    cancelAnimationFrame(frame.current);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      show(target);
      return;
    }
    const start = performance.now();
    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / ms);
      show(Math.round(from + (target - from) * easeOut(progress)));
      if (progress < 1) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  }, []);

  return [shown, countTo] as const;
}

function YearFigure({ amount }: { amount: number }) {
  return (
    <p style={delay(120)} className="mt-8 flex flex-wrap items-baseline gap-x-3 gap-y-1 motion-safe:animate-rise">
      <span data-hero-figure className={type.revealFigure}>{formatDollars(amount)}</span>
      <span className={type.lead}>a year</span>
    </p>
  );
}

export function FixedFigure() {
  return (
    <>
      <YearFigure amount={rtmYear(defaultPatients)} />
      <p style={delay(180)} className={`${type.lead} mt-4 motion-safe:animate-rise`}>{`from ${defaultPatients} patients reviewed at home`}</p>
    </>
  );
}

// The figure follows every keystroke that makes a valid count. An empty or invalid entry keeps the last valid count, and the field shows it again on blur.
export function TypedFigure() {
  const [patients, setPatients] = useState(defaultPatients);
  const [settled, setSettled] = useState(defaultPatients);
  const [shown, countTo] = useCountUp(rtmYear(defaultPatients));
  const settle = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(settle.current), []);

  const choose = (value: number) => {
    if (!isPatientCount(value) || value === patients) return;
    setPatients(value);
    countTo(rtmYear(value));
    clearTimeout(settle.current);
    settle.current = setTimeout(() => setSettled(value), settleMs);
  };

  // The field reports a new value only on blur, Enter, Home or End, so each keystroke is read here.
  const onType = (event: ChangeEvent<HTMLInputElement>) => {
    const text = event.currentTarget.value;
    if (/^[1-9]\d*$/.test(text)) choose(Number(text));
  };

  // Runs before the field's own arrow handling, which steps by 1, and stops it.
  const onArrow = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
    event.preventDefault();
    event.stopPropagation();
    const next = patients + (event.key === "ArrowUp" ? arrowStep : -arrowStep);
    choose(Math.min(maxPatients, Math.max(1, next)));
  };

  return (
    <>
      <YearFigure amount={shown} />
      <div style={delay(180)} className={`${type.lead} mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-1 motion-safe:animate-rise`}>
        <span>from</span>
        <NumberField
          aria-label="Patients reviewed at home"
          value={patients}
          onChange={choose}
          minValue={1}
          maxValue={maxPatients}
          commitBehavior="validate"
          formatOptions={typedFormat}
        >
          <NumberField.Group className="h-11 bg-field data-focus-visible:outline-2 data-focus-visible:outline-offset-2 data-focus-visible:outline-solid data-focus-visible:outline-attention">
            <NumberField.Input
              inputMode="numeric"
              onChange={onType}
              onKeyDownCapture={onArrow}
              className="h-full w-[calc(4ch_+_1.5rem)] py-0 text-center text-lg font-medium text-navy sm:text-xl"
            />
          </NumberField.Group>
        </NumberField>
        <span>patients reviewed at home</span>
      </div>
      <p aria-live="polite" className="sr-only">
        {`${settled} patients reviewed at home: ${formatDollars(rtmYear(settled))} a year`}
      </p>
    </>
  );
}

export function HeroActions({ className = "", style }: { className?: string; style?: CSSProperties }) {
  return (
    <div data-header-cta style={style} className={`flex w-full max-w-sm flex-col gap-3 sm:w-auto sm:max-w-none sm:flex-row ${className}`}>
      <ButtonLink href={demoHref} variant="primary">Book a demo</ButtonLink>
      <ButtonLink href="/product" variant="secondary">See the product</ButtonLink>
    </div>
  );
}

// The source of the figure. A version that shows footage puts a note about it first.
export function HeroFinePrint({ className = "", style, note }: { className?: string; style?: CSSProperties; note?: string }) {
  return (
    <p style={style} className={`${type.caption} max-w-3xl text-pretty text-mute ${className}`}>
      {note ? `${note} ` : null}2026 Medicare national average for remote therapeutic monitoring, codes 98977 and 98980. Before any costs. Your payer sets the rate.{" "}
      <Link href="/revenue#calculator" className={`rounded-sm font-medium whitespace-nowrap text-navy underline underline-offset-2 ${focusRing}`}>
        Use your own numbers
      </Link>
    </p>
  );
}
