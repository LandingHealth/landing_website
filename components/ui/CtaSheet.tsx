import ButtonLink from "@/components/ButtonLink";
import { CornerArcs, JoinArcs } from "@/components/sections/home/HeroArcs";
import { container, demo, demoHref, type } from "@/lib/site";

const tones = { white: "bg-white", tint: "bg-tint" } as const;

// The closing call to action. Only the pages that sell (home, product and getting started) render it, last in <main>.
// The charcoal sheet is as wide as the page and ends on the charcoal footer with no line between, and a half circle of arcs crosses the
// join on the right edge, so the two read as one block. `above` is the tone of the sheet above, which shows in the rounded top
// corners.
export default function CtaSheet({ above = "white" }: { above?: keyof typeof tones }) {
  return (
    <section data-closing className={tones[above]}>
      <div className="relative isolate overflow-hidden rounded-t-3xl bg-charcoal text-center text-white sm:rounded-t-[2.5rem]">
        <CornerArcs className="pointer-events-none absolute top-0 left-0 -z-10 hidden size-40 sm:block lg:size-56" />
        <JoinArcs part="sheet" />
        <div className={`${container} flex flex-col items-center py-20 lg:py-28`}>
          <h2 className={`${type.h2} max-w-3xl`}>{demo.heading}</h2>
          {/* A blue ring around a blue button is hard to see on charcoal, so the focus ring turns white here. */}
          <ButtonLink href={demoHref} variant="primary" className="mt-8 focus-visible:!outline-white">
            Book a demo
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
