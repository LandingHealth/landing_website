import LoopVideo from "@/components/ui/LoopVideo";
import SectionHeading from "@/components/ui/SectionHeading";
import Sheet from "@/components/ui/Sheet";
import { bodySurface, measuredRows, meshLoop } from "@/lib/reading";
import { type } from "@/lib/site";

// The tracked body from one staff video beside what Landing measures in it: one large figure, then three short rows.
// The section carries no steps and no rules. Home links to this id.
export default function HowAVideoIsRead() {
  return (
    <Sheet round="top" id="how-a-video-is-read">
      <SectionHeading align="center" title="What Landing measures in each home video" className="mb-12 lg:mb-16" />
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-x-16">
        <figure className="lg:col-span-7">
          <LoopVideo {...meshLoop} className="block aspect-video h-auto w-full rounded-xl bg-navy" />
          <figcaption className={`${type.caption} mt-3 text-slate`}>The tracked body from one home video, recorded by Landing staff.</figcaption>
        </figure>
        <div className="lg:col-span-5">
          <p>
            <span className={`${type.revealFigure} block`}>{bodySurface.value}</span>
            <span className={`${type.lead} mt-4 block`}>{bodySurface.unit}</span>
          </p>
          <dl className="mt-12 grid gap-y-6">
            {measuredRows.map(({ value, unit }) => (
              <div key={unit} className="flex flex-col-reverse gap-y-1 sm:grid sm:grid-cols-[9rem_minmax(0,1fr)] sm:items-baseline sm:gap-x-6">
                <dt className={`${type.body} text-pretty sm:col-start-2 sm:row-start-1`}>{unit}</dt>
                <dd className={`${type.rowFigure} sm:col-start-1 sm:row-start-1`}>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Sheet>
  );
}
