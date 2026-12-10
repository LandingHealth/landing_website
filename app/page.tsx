import Image from "next/image";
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
import { safesock } from "@/lib/safesock";
import { announcement, container, focusRing, type } from "@/lib/site";

// The review and SafeSock rows copy the step rows on /getting-started: a heading in the first quarter, the visual across the other three.
const row = "grid items-center gap-6 lg:grid-cols-4 lg:gap-x-10";
const textLink = `rounded-sm font-medium text-navy underline-offset-4 hover:underline ${focusRing}`;

// The hero fills the first screen under the header (65px) and the announcement bar (40px), so the next sheet starts below the fold.
const heroHeight = announcement ? "min-h-[calc(100svh-105px)]" : "min-h-[calc(100svh-65px)]";

const sessionRows: readonly { title: string; figure?: Figure }[] = [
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

      <Sheet tone="sky" round="top">
        <SectionHeading align="center" title="How Landing analyzes a home exercise video." />
        <div className="mt-12 grid items-center gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-x-12">
          <figure className="lg:col-span-7">
            <LoopVideo {...meshLoop} className="block aspect-video h-auto w-full rounded-xl bg-navy" />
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
          <h2 className={`${type.h3} text-center`}>The PT’s review starts at Landing’s flags</h2>
          <div className="lg:col-span-3">
            <DemoClip name="exerciseReview" />
          </div>
        </div>
      </Sheet>

      <Setup />

      <Sheet tone="white" round="top">
        <div className={row}>
          <div className="flex flex-col items-center text-center">
            <h2 className={type.h3}>SafeSock</h2>
            <p className={`${type.body} mt-3 max-w-md text-pretty`}>
              {safesock.purpose} {safesock.status}
            </p>
            <p className="mt-4">
              <a href="/safesock" className={textLink}>
                See SafeSock <span aria-hidden>→</span>
              </a>
            </p>
          </div>
          <div className="lg:col-span-3">
            <figure className="relative mx-auto w-full max-w-lg overflow-hidden rounded-3xl">
              <Image
                src={safesock.hero.src}
                alt={safesock.hero.alt}
                width={safesock.hero.width}
                height={safesock.hero.height}
                sizes="(min-width: 1024px) 512px, 100vw"
                className="w-full"
              />
              <figcaption className={`${type.label} absolute right-4 bottom-4 text-mute sm:right-5 sm:bottom-5`}>
                Concept render of SafeSock
              </figcaption>
            </figure>
          </div>
        </div>
        <div className="mt-16 lg:mt-20">
          <Awards />
        </div>
      </Sheet>

      <CtaSheet />
    </main>
  );
}
