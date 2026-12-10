import type { CSSProperties, ReactNode } from "react";
import { formatDollars, typicalRtmMonth } from "@/lib/revenue";
import { focusRing, type } from "@/lib/site";

type Phase = {
  title: string;
  start: string;
  body: ReactNode;
  span: string;
  months: readonly number[];
  arrow?: boolean;
};

const phases: readonly Phase[] = [
  {
    title: "In recovery",
    start: "First visit",
    body: (
      <>
        Where a patient qualifies, the PT’s review of that patient’s home exercise is paid as remote therapeutic monitoring, about{" "}
        <a href="#rtm-rates" className={`rounded-sm font-medium text-navy underline underline-offset-4 ${focusRing}`}>
          {formatDollars(typicalRtmMonth)}
        </a>{" "}
        per patient each month.
      </>
    ),
    span: "bg-blue",
    months: [1 / 3, 2 / 3],
  },
  {
    title: "After discharge",
    start: "Discharge",
    body: "Patients stay on the clinic’s monthly home exercise program. The clinic sets the fee.",
    span: "bg-orange",
    months: [0.2, 0.4, 0.6, 0.8],
    arrow: true,
  },
];

// One patient's time with the clinic, left to right from lg and top to bottom below it. Each phase is a grid: the text, then the
// track, then the tick label from lg; below lg the track runs down the first column beside the tick label and the text.
// The spans, ticks and arrowhead are aria-hidden: the two headings and their sentences carry the meaning.
export default function RevenueTimeline() {
  return (
    <ol className="w-full text-left lg:flex">
      {phases.map(({ title, start, body, span, months, arrow }, index) => (
        <li
          key={title}
          className={`grid grid-cols-[1.5rem_minmax(0,1fr)] grid-rows-[auto_auto_2.5rem] gap-x-4 lg:grid-cols-1 lg:grid-rows-[1fr_auto_auto] lg:gap-x-0 ${index === 0 ? "lg:basis-[45%]" : "lg:flex-1"}`}
        >
          <div className="col-start-2 row-start-2 pt-2 lg:col-start-1 lg:row-start-1 lg:pt-0 lg:pr-10 lg:pb-8">
            <h2 className={type.h3}>{title}</h2>
            <p className={`${type.body} mt-2 max-w-md text-pretty`}>{body}</p>
          </div>

          <div aria-hidden className="relative col-start-1 row-span-3 row-start-1 lg:row-span-1 lg:row-start-2 lg:h-8">
            <span className="absolute top-0 left-0 h-0.5 w-6 bg-navy lg:h-8 lg:w-0.5" />
            <span
              className={`absolute ${span} top-0 left-1/2 w-2.5 -translate-x-1/2 lg:top-1/2 lg:left-0 lg:h-2.5 lg:w-auto lg:translate-x-0 lg:-translate-y-1/2 ${arrow ? "bottom-4 lg:right-4 lg:bottom-auto" : "bottom-0 lg:right-0 lg:bottom-auto"}`}
            />
            {months.map((at) => (
              <span
                key={at}
                style={{ "--at": `${at * 100}%` } as CSSProperties}
                className="absolute top-(--at) left-[calc(50%+0.5rem)] h-px w-2 bg-mute lg:top-[calc(50%+0.5rem)] lg:left-(--at) lg:h-2 lg:w-px"
              />
            ))}
            {arrow && (
              <svg viewBox="0 0 16 20" className="absolute bottom-0 left-1/2 h-5 w-4 -translate-x-1/2 rotate-90 fill-orange lg:top-1/2 lg:right-0 lg:bottom-auto lg:left-auto lg:translate-x-0 lg:-translate-y-1/2 lg:rotate-0">
                <path d="M0 0 16 10 0 20Z" />
              </svg>
            )}
          </div>

          <p className={`${type.label} col-start-2 row-start-1 -mt-2 text-slate lg:col-start-1 lg:row-start-3 lg:mt-3`}>{start}</p>
        </li>
      ))}
    </ol>
  );
}
