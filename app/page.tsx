import type { CSSProperties } from "react";
import ButtonLink from "@/components/ButtonLink";
import ExpandableMedia from "@/components/ExpandableMedia";
import Awards from "@/components/sections/home/Awards";
import HeroArcs from "@/components/sections/home/HeroArcs";
import HeroRevenue from "@/components/sections/home/HeroRevenue";
import SessionDrawing from "@/components/sections/home/SessionDrawing";
import Setup from "@/components/sections/home/Setup";
import WeekGrid from "@/components/sections/home/WeekGrid";
import CtaSheet from "@/components/ui/CtaSheet";
import SectionHeading from "@/components/ui/SectionHeading";
import Sheet from "@/components/ui/Sheet";
import { container, demoHref, focusRing, type } from "@/lib/site";

const delay = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` });

export default function Home() {
  return (
    <main className="overflow-x-clip">
      <section className="relative pt-12 pb-16 sm:pt-16 lg:pb-20">
        <HeroArcs />
        <div className={`${container} relative flex flex-col items-center text-center`}>
          <h1 className={`${type.h1} max-w-4xl motion-safe:animate-rise`}>Turn home exercise into a new revenue stream</h1>
          <div style={delay(120)} className="mt-8 w-full motion-safe:animate-rise">
            <HeroRevenue />
          </div>
          <div
            data-header-cta
            style={delay(240)}
            className="mt-8 flex w-full max-w-sm flex-col gap-3 motion-safe:animate-rise sm:w-auto sm:max-w-none sm:flex-row"
          >
            <ButtonLink href={demoHref} variant="primary">Book a demo</ButtonLink>
            <ButtonLink href="/product" variant="secondary">See the product</ButtonLink>
          </div>
        </div>
      </section>

      <section className={`${container} pb-16 lg:pb-20`}>
        <SectionHeading align="center" title="Patients spend 98.8% of their week outside the clinic." />
        <WeekGrid />
        <p className={`${type.lead} mx-auto mt-8 max-w-2xl text-center text-pretty`}>
          Landing turns that time into reviewed home exercise you can bill for, without adding hours to your week.
        </p>
        <figure className="mt-12 lg:mt-16">
          <ExpandableMedia
            media={{
              video: {
                src: "/workspace/exercise-review-app-zoom.mp4",
                phoneSrc: "/workspace/exercise-review-app-phone.mp4",
                poster: "/workspace/exercise-review-app.jpg",
              },
            }}
            title="PT review"
            className="aspect-[1482/994] w-full rounded-xl border border-hair bg-white shadow-preview max-sm:shadow-none"
          />
        </figure>
      </section>

      <Sheet tone="sky" round="top">
        <SectionHeading align="center" title="How Landing reads a home session." />
        <SessionDrawing />
        <p className="mt-8 text-center">
          <a href="/product" className={`rounded-sm font-medium text-navy underline-offset-4 hover:underline ${focusRing}`}>
            See the product <span aria-hidden>→</span>
          </a>
        </p>
      </Sheet>

      <Setup />

      <Sheet tone="white" round="top" under="peach">
        <Awards />
      </Sheet>

      <CtaSheet />
    </main>
  );
}
