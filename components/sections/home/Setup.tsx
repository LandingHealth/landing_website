import SectionHeading from "@/components/ui/SectionHeading";
import Sheet from "@/components/ui/Sheet";
import { ehrNames, focusRing, type } from "@/lib/site";

const steps = ["Landing sets up your clinic", "Your clinic adds its patients", "PTs review home exercise videos"] as const;

// From sm the steps sit at equal thirds on one blue line that runs the full content width. On phones the line turns vertical, because three columns do not fit the step names.
export default function Setup() {
  return (
    <Sheet tone="sky" round="top">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-10">
        <SectionHeading align="left" title="Setting up your clinic." lead="Your clinic installs no software and buys no new hardware." />
        <p className="flex shrink-0 items-baseline gap-3">
          <span className={type.display}>15</span>
          <span className={type.lead}>minutes</span>
        </p>
      </div>

      <ol className="mt-12 flex flex-col gap-8 sm:grid sm:grid-cols-3 sm:gap-0 lg:mt-16">
        {steps.map((step, index) => (
          <li key={step} className="relative flex items-start gap-4 sm:flex-col sm:pr-8">
            <span aria-hidden className="relative z-10 mt-1.5 size-4 shrink-0 rounded-full bg-blue sm:mt-0" />
            <span
              aria-hidden
              className={`absolute top-3.5 -bottom-11.5 left-[7px] w-0.5 bg-blue sm:top-[7px] sm:right-0 sm:bottom-auto sm:left-2 sm:block sm:h-0.5 sm:w-auto ${index === steps.length - 1 ? "hidden" : ""}`}
            />
            <h3 className={type.h3}>{step}</h3>
          </li>
        ))}
      </ol>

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
