import Image from "next/image";
import Awards from "@/components/sections/home/Awards";
import HeroArcs from "@/components/sections/home/HeroArcs";
import HeroSwitch from "@/components/sections/home/HeroSwitch";
import SessionDrawing from "@/components/sections/home/SessionDrawing";
import Setup from "@/components/sections/home/Setup";
import { DemoClip } from "@/components/sections/product/DemoVideo";
import CtaSheet from "@/components/ui/CtaSheet";
import SectionHeading from "@/components/ui/SectionHeading";
import Sheet from "@/components/ui/Sheet";
import { safesock } from "@/lib/safesock";
import { container, focusRing, type } from "@/lib/site";

// The review and SafeSock rows copy the step rows on /getting-started: a heading in the first quarter, the visual across the other three.
const row = "grid items-center gap-6 lg:grid-cols-4 lg:gap-x-10";
const textLink = `rounded-sm font-medium text-navy underline-offset-4 hover:underline ${focusRing}`;

export default function Home() {
  return (
    <main className="overflow-x-clip">
      <section className="relative pt-12 pb-16 sm:pt-16 lg:pb-20">
        <HeroArcs />
        <div className={`${container} relative`}>
          <HeroSwitch />
        </div>
      </section>

      <Sheet tone="sky" round="top">
        <SectionHeading align="center" title="How Landing reads a home session." />
        <SessionDrawing />
        <p className="mt-8 text-center">
          <a href="/product" className={textLink}>
            See the product <span aria-hidden>→</span>
          </a>
        </p>
      </Sheet>

      <Sheet tone="white" round="top">
        <div className={row}>
          <h2 className={`${type.h3} text-center`}>PT review that starts with the flags</h2>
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
                Concept render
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
