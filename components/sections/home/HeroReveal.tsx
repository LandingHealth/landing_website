import type { CSSProperties } from "react";
import ButtonLink from "@/components/ButtonLink";
import { demoHref, type } from "@/lib/site";
import RevealPanel from "./RevealPanel";

const delay = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` });

export default function HeroReveal() {
  return (
    <div data-hero-reveal className="grid items-center gap-12 lg:grid-cols-2 lg:gap-x-16 xl:gap-x-20">
      <div className="flex flex-col items-start">
        <h1 className={`${type.hero} motion-safe:animate-rise`}>
          <span className="block">Turn home exercise</span> <span className="block">into a new</span> <span className="block">revenue stream</span>
        </h1>
        {/* The panel's strip gives the amount. The codes and the payer note sit in the calculator's rate table, the next section down. */}
        <p style={delay(80)} className={`${type.lead} mt-6 max-w-xl text-pretty motion-safe:animate-rise`}>
          Landing measures each patient’s home exercise video, and Medicare pays your clinic each month for the PT’s review.
        </p>
        <div data-header-cta style={delay(160)} className="mt-8 flex w-full max-w-sm flex-col gap-3 motion-safe:animate-rise sm:w-auto sm:max-w-none sm:flex-row">
          <ButtonLink href={demoHref} variant="primary">Book a demo</ButtonLink>
          <ButtonLink href="/product" variant="secondary">See the product</ButtonLink>
        </div>
      </div>
      <div style={delay(240)} className="motion-safe:animate-rise">
        <RevealPanel />
        <p className={`${type.caption} mt-3 text-mute`}>Landing staff recorded this video.</p>
      </div>
    </div>
  );
}
