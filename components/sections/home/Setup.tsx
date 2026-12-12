import SectionHeading from "@/components/ui/SectionHeading";
import Sheet from "@/components/ui/Sheet";
import { ehrNames, focusRing, type } from "@/lib/site";

const steps = ["Landing sets up your clinic", "Your clinic adds its patients", "PTs review home exercise videos"] as const;

// The three steps sit on one blue line that starts at step 1 and ends in an arrowhead at the 15 minutes figure, so the section
// reads as a timeline with a start and an end. From lg the line runs across. Below lg the line runs down, because the step names
// and the figure do not fit side by side. The steps sit at equal distances and carry no time of their own.
export default function Setup() {
  return (
    <Sheet tone="sky" round="top">
      <SectionHeading align="left" title="Setting up your clinic." lead="Your clinic installs no software and buys no new hardware." />

      <div data-setup-timeline className="mt-10 lg:mt-22 lg:grid lg:grid-cols-[1fr_auto]">
        <div className="relative pb-12 lg:pr-10 lg:pb-0 xl:pr-16">
          <span
            aria-hidden
            data-setup-line
            className="absolute top-3.5 bottom-2 left-3.25 w-0.5 bg-blue lg:top-3.25 lg:right-6 lg:bottom-auto lg:left-3.5 lg:h-0.5 lg:w-auto"
          />
          <span
            aria-hidden
            data-setup-arrow
            className="absolute bottom-2 left-3.5 size-3 -translate-x-1/2 rotate-45 border-r-2 border-b-2 border-blue lg:top-3.5 lg:right-6 lg:bottom-auto lg:left-auto lg:translate-x-0 lg:-translate-y-1/2 lg:border-t-2 lg:border-b-0"
          />
          <ol className="flex flex-col gap-7 lg:grid lg:grid-cols-3 lg:gap-0">
            {steps.map((step, index) => (
              <li key={step} className="flex items-start gap-4 lg:block">
                <span
                  aria-hidden
                  className={`relative grid size-7 shrink-0 place-items-center rounded-full bg-sky-soft leading-none font-medium text-navy tabular-nums ring-2 ring-blue ring-inset ${type.small}`}
                >
                  {index + 1}
                </span>
                <h3 className={`${type.h3} lg:mt-5 lg:max-w-50`}>{step}</h3>
              </li>
            ))}
          </ol>
        </div>
        {/* From lg the figure's box is as tall as a step's ring, so the line meets the 15 at mid height at every display size. */}
        <p className="mt-3 flex lg:mt-0 lg:h-7 lg:items-center">
          <span data-setup-figure className="flex items-baseline gap-3 whitespace-nowrap">
            <span className={type.display}>15</span>
            {/* "to start" hangs under "minutes" so the figure stays one line tall and narrow enough for the steps at lg. */}
            <span className={`${type.lead} relative`}>
              minutes
              <span className="absolute top-full left-0">to start</span>
            </span>
          </span>
        </p>
      </div>

      <div className="mt-12 flex flex-col gap-6 border-t border-hair pt-6 sm:flex-row sm:items-baseline sm:justify-between lg:mt-16">
        <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
          <p className={type.lead}>Landing works alongside your clinic’s EHR</p>
          <ul className={`${type.lead} flex flex-wrap gap-x-5 gap-y-1 font-medium`}>
            {ehrNames.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </div>
        <a href="/getting-started" className={`shrink-0 rounded-sm font-medium text-navy underline-offset-4 hover:underline ${focusRing}`}>
          See how setup works <span aria-hidden>→</span>
        </a>
      </div>
    </Sheet>
  );
}
