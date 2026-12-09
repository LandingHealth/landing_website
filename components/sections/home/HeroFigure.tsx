"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import ButtonLink from "@/components/ButtonLink";
import { demoHref, focusRing, type } from "@/lib/site";

// The home hero's patient count, its buttons and its fine print.

// The clinic size the yearly figure assumes: patients × a typical RTM month × 12 (`rtmYear` in lib/revenue.ts).
export const defaultPatients = 100;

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
