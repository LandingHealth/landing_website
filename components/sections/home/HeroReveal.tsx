import Link from "next/link";
import type { CSSProperties } from "react";
import ButtonLink from "@/components/ButtonLink";
import { formatDollars, typicalRtmMonth } from "@/lib/revenue";
import { demoHref, focusRing, type } from "@/lib/site";
import RevealPanel from "./RevealPanel";

const delay = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` });

export default function HeroReveal() {
  return (
    <div data-hero-reveal className="grid items-center gap-12 lg:grid-cols-2 lg:gap-x-16 xl:gap-x-20">
      <div className="flex flex-col items-start">
        <h1 className={`${type.hero} motion-safe:animate-rise`}>
          <span className="block">Turn home exercise</span> <span className="block">into a new</span> <span className="block">revenue stream</span>
        </h1>
        <div data-header-cta style={delay(120)} className="mt-10 flex w-full max-w-sm flex-col gap-3 motion-safe:animate-rise sm:w-auto sm:max-w-none sm:flex-row">
          <ButtonLink href={demoHref} variant="primary">Book a demo</ButtonLink>
          <ButtonLink href="/product" variant="secondary">See the product</ButtonLink>
        </div>
        {/* The source of the amount in the panel's strip. The codes and the payer note sit in the calculator's rate table further down the page. */}
        <p style={delay(180)} className={`${type.caption} mt-6 max-w-md text-pretty text-mute motion-safe:animate-rise`}>
          Medicare pays a 2026 national average of {formatDollars(typicalRtmMonth)} per patient each month.
          <Link href="/#calculator" className={`mt-1 block w-fit rounded-sm font-medium text-navy underline underline-offset-2 ${focusRing}`}>
            Open the revenue calculator
          </Link>
        </p>
      </div>
      <div style={delay(240)} className="motion-safe:animate-rise">
        <RevealPanel />
        <p className={`${type.caption} mt-3 text-mute`}>Landing staff recorded this video.</p>
      </div>
    </div>
  );
}
