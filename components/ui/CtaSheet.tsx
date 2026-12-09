import ButtonLink from "@/components/ButtonLink";
import { CornerArcs } from "@/components/sections/home/HeroArcs";
import { container, demo, demoHref, type } from "@/lib/site";

// The closing call to action. Only the pages that sell (home, product, revenue and getting started) render it, last in <main>.
export default function CtaSheet() {
  return (
    <section data-closing className={`${container} bg-white py-4 sm:py-6`}>
      <div className="relative isolate overflow-hidden rounded-3xl bg-navy px-6 py-20 text-center text-white max-sm:rounded-2xl sm:px-12 lg:py-24">
        <CornerArcs id="cta-arc-top" band={false} className="pointer-events-none absolute top-0 left-0 -z-10 hidden size-40 sm:block lg:size-56" />
        <CornerArcs id="cta-arc-bottom" band={false} className="pointer-events-none absolute right-0 bottom-0 -z-10 hidden size-40 rotate-180 sm:block lg:size-56" />
        <div className="mx-auto flex max-w-3xl flex-col items-center">
          <h2 className={type.h2}>{demo.heading}</h2>
          {/* The attention outline is too dark to see on navy, so the focus ring turns white here. */}
          <ButtonLink href={demoHref} variant="primary" className="mt-8 focus-visible:!outline-white">Book a demo</ButtonLink>
        </div>
      </div>
    </section>
  );
}
