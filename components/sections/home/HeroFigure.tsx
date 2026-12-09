"use client";

import { Radio, RadioGroup } from "@heroui/react";
import Link from "next/link";
import { type CSSProperties, useCallback, useEffect, useRef, useState } from "react";
import ButtonLink from "@/components/ButtonLink";
import { formatDollars, rtmYear } from "@/lib/revenue";
import { demoHref, focusRing, type } from "@/lib/site";

// What every home hero version shares: the clinic sizes, the yearly figure, the size control, the buttons and the fine print.

export const heroSizes = [50, 100, 250, 500] as const;
export type HeroSize = (typeof heroSizes)[number];
const defaultSize: HeroSize = 100;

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

// The chosen clinic size and its yearly figure: patients × a typical RTM month × 12.
export function useHeroFigure() {
  const [size, setSize] = useState<HeroSize>(defaultSize);
  const [shown, countTo] = useCountUp(rtmYear(defaultSize));
  const choose = (next: HeroSize) => {
    setSize(next);
    countTo(rtmYear(next));
  };
  return { size, choose, shown, total: rtmYear(size) };
}

// A segmented radio group. React Aria gives it the radio semantics and the arrow keys.
export function SizeChoice({ size, onChange, labelledBy }: { size: HeroSize; onChange: (size: HeroSize) => void; labelledBy: string }) {
  return (
    <RadioGroup
      aria-labelledby={labelledBy}
      orientation="horizontal"
      value={String(size)}
      onChange={(value) => {
        const next = heroSizes.find((count) => String(count) === value);
        if (next) onChange(next);
      }}
      className="flex-nowrap gap-0 rounded-[4px] border border-hair bg-white"
    >
      {heroSizes.map((count) => (
        <Radio key={count} value={String(count)} className="relative gap-0 not-first:border-l not-first:border-hair">
          <Radio.Content className="h-11 min-w-16 cursor-pointer justify-center rounded-[3px] px-4 text-base font-medium tabular-nums text-navy transition-colors duration-150 data-focus-visible:z-10 data-focus-visible:outline-2 data-focus-visible:outline-offset-2 data-focus-visible:outline-attention data-focus-visible:outline-solid data-hovered:not-data-selected:bg-sky-soft data-selected:bg-navy data-selected:text-white sm:h-10 sm:min-w-14">
            {count}
          </Radio.Content>
        </Radio>
      ))}
    </RadioGroup>
  );
}

// Announces the settled figure once per choice, because the visible number counts through every value on its way.
export function FigureAnnouncement({ size, total }: { size: HeroSize; total: number }) {
  return (
    <p aria-live="polite" className="sr-only">
      {`${size} patients reviewed at home: ${formatDollars(total)} a year`}
    </p>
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
