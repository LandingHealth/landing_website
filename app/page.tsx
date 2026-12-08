import type { CSSProperties } from "react";
import ButtonLink from "@/components/ButtonLink";
import ExpandableMedia from "@/components/ExpandableMedia";
import Awards from "@/components/sections/home/Awards";
import HeroArcs from "@/components/sections/home/HeroArcs";
import SessionDrawing from "@/components/sections/home/SessionDrawing";
import DarkCard from "@/components/ui/DarkCard";
import GradientFrame from "@/components/ui/GradientFrame";
import SectionHeading from "@/components/ui/SectionHeading";
import Sheet from "@/components/ui/Sheet";
import { container, demoHref, focusRing, type } from "@/lib/site";

const setupSteps = [{ title: "We set up your clinic" }, { title: "You add your patients" }, { title: "You start reviewing" }] as const;

const delay = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` });

export default function Home() {
  return (
    <main className="overflow-x-clip">
      <section className="relative pt-16 pb-16 sm:pt-24 lg:pt-28 lg:pb-20">
        <HeroArcs />
        <div className={`${container} relative flex flex-col items-center text-center`}>
          <h1 className={`${type.h1} max-w-4xl motion-safe:animate-rise`}>Turn home exercise into a new revenue stream</h1>
          <p style={delay(120)} className={`${type.lead} mt-6 max-w-2xl text-pretty motion-safe:animate-rise`}>
            Patients spend 98.8% of their week outside the clinic. Landing turns that time into reviewed home exercise
            you can bill for, without adding hours to your week.
          </p>
          <div
            data-header-cta
            style={delay(240)}
            className="mt-10 flex w-full max-w-sm flex-col gap-3 motion-safe:animate-rise sm:w-auto sm:max-w-none sm:flex-row"
          >
            <ButtonLink href={demoHref} variant="primary">Book a demo</ButtonLink>
            <ButtonLink href="/product" variant="secondary">See the product</ButtonLink>
          </div>
        </div>
        <figure style={delay(380)} className={`${container} relative mt-14 motion-safe:animate-arrive max-sm:mt-10 max-sm:px-6 sm:mt-18`}>
          <GradientFrame className="max-sm:rounded-xl max-sm:p-6">
            <ExpandableMedia
              media={{
                video: {
                  src: "/workspace/exercise-review-app-zoom.mp4",
                  phoneSrc: "/workspace/exercise-review-app-phone.mp4",
                  poster: "/workspace/exercise-review-app.jpg",
                },
              }}
              title="PT review"
              className="aspect-[1482/994] w-full max-w-5xl rounded-xl bg-white shadow-preview max-sm:overflow-hidden max-sm:rounded-[10px] max-sm:shadow-none"
            />
          </GradientFrame>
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

      <Sheet tone="white" round="top">
        <Awards />
      </Sheet>

      <div className={`${container} pb-16 lg:pb-20`}>
        <DarkCard
          title="Setting up your clinic."
          items={setupSteps}
          numbered
          action={{ label: "See how setup works", href: "/getting-started" }}
        />
      </div>
    </main>
  );
}
