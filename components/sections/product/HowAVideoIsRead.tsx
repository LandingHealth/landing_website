import LoopVideo from "@/components/ui/LoopVideo";
import SectionHeading from "@/components/ui/SectionHeading";
import Sheet from "@/components/ui/Sheet";
import { bodySurface, measuredFigures, meshLoop } from "@/lib/reading";
import { type } from "@/lib/site";

// The tracked body from one staff video beside what Landing measures in it: one large figure over two smaller figures side by side.
// Each smaller figure sits above its one-line label, so the two figures share a line and so do the two labels.
// The section carries no steps and no rules. Home links to this id.
export default function HowAVideoIsRead() {
  return (
    <Sheet tone="blue" round="top" under="tint" id="how-a-video-is-read">
      <SectionHeading align="center" title="What Landing measures in each home video" className="mb-12 lg:mb-16" />
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-x-16">
        <figure className="lg:col-span-7">
          <LoopVideo {...meshLoop} className="block aspect-video h-auto w-full rounded-xl bg-black" />
          <figcaption className={`${type.caption} mt-3 text-slate`}>The tracked body from one home video, recorded by Landing staff.</figcaption>
        </figure>
        <div className="lg:col-span-5">
          <p>
            <span className={`${type.revealFigure} block`}>{bodySurface.value}</span>
            <span className={`${type.lead} mt-4 block`}>{bodySurface.unit}</span>
          </p>
          <dl className="mt-12 flex flex-wrap gap-x-10 gap-y-8">
            {measuredFigures.map(({ value, unit }) => (
              <div key={unit} className="flex flex-col-reverse gap-y-2">
                <dt className={type.body}>{unit}</dt>
                <dd className={type.rowFigure}>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Sheet>
  );
}
