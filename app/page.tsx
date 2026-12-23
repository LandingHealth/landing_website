import RevenueCalculator from "@/components/RevenueCalculator";
import Awards from "@/components/sections/home/Awards";
import HeroReveal from "@/components/sections/home/HeroReveal";
import Setup from "@/components/sections/home/Setup";
import { DemoClip } from "@/components/sections/product/DemoVideo";
import CtaSheet from "@/components/ui/CtaSheet";
import LoopVideo from "@/components/ui/LoopVideo";
import RowFigure from "@/components/ui/RowFigure";
import SectionHeading from "@/components/ui/SectionHeading";
import Sheet from "@/components/ui/Sheet";
import { type Figure, bodyMeasures, bodySurface, meshLoop } from "@/lib/reading";
import { announcement, container, focusRing, type } from "@/lib/site";

// The review row copies the step rows on /getting-started: a heading and one line in the first quarter, the visual across the other three.
const row = "grid items-center gap-6 lg:grid-cols-4 lg:gap-x-10";
const textLink = `inline-block py-0.5 rounded-sm font-medium text-link underline-offset-4 hover:underline ${focusRing}`;

// The hero fills the first screen under the header (65px) and the announcement bar (40px), so the next sheet starts below the fold.
const heroHeight = announcement ? "min-h-[calc(100svh-105px)]" : "min-h-[calc(100svh-65px)]";

const sessionRows: readonly { title: string; figure?: Figure }[] = [
  { title: "The patient films each exercise at home on their phone" },
  { title: "Landing finds the body in each video", figure: bodySurface },
  { title: "Landing counts the reps and measures the joints", figure: bodyMeasures },
  { title: "Landing flags each possible mistake for the PT to review" },
];

export default function Home() {
  return (
    <main className="overflow-x-clip">
      <section className={`flex flex-col justify-center pt-12 pb-16 sm:pt-16 lg:py-12 ${heroHeight}`}>
        <div className={container}>
          <HeroReveal />
        </div>
      </section>

      <Sheet tone="tint" round="top">
        <SectionHeading align="center" title="How Landing analyzes a home exercise video." />
        <div className="mt-12 grid items-center gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-x-12">
          <figure className="lg:col-span-7">
            <LoopVideo {...meshLoop} className="block aspect-video h-auto w-full rounded-xl bg-black" />
            <figcaption className={`${type.caption} mt-3 text-slate`}>A test recording by Landing staff, not a patient.</figcaption>
          </figure>
          <div className="lg:col-span-5">
            <ul className="grid gap-y-10">
              {sessionRows.map(({ title, figure }) => (
                <li key={title} className="flex items-end justify-between gap-6">
                  <h3 className={`${type.h3} max-w-64 text-pretty`}>{title}</h3>
                  {figure && <RowFigure figure={figure} className="shrink-0 text-right" />}
                </li>
              ))}
            </ul>
            <p className="mt-10">
              <a href="/product#how-a-video-is-read" className={textLink}>
                See what Landing measures <span aria-hidden>→</span>
              </a>
            </p>
          </div>
        </div>
      </Sheet>

      <Sheet tone="white" round="top">
        <div className={row}>
          <div className="text-center">
            <h2 className={type.h3}>The PT’s review starts at Landing’s flags</h2>
            <p className={`${type.body} mx-auto mt-4 text-pretty`}>The PT jumps to each flagged rep and marks it correct or incorrect. The PT makes the final call.</p>
          </div>
          <div className="lg:col-span-3">
            <DemoClip name="exerciseReview" />
          </div>
        </div>
      </Sheet>

      {/* White under the white review sheet, so this sheet has no rounded top to show. */}
      <Sheet id="calculator" tone="white">
        <SectionHeading
          align="center"
          title="How Landing adds revenue to your clinic."
          lead="Your clinic gets paid for monitoring patients in recovery and for a monthly program after discharge."
        />
        <div className="mt-12 lg:mt-16">
          <RevenueCalculator />
        </div>
      </Sheet>

      <Setup />

      <Sheet tone="white" round="top" under="blue">
        <Awards />
      </Sheet>

      <CtaSheet />
    </main>
  );
}
