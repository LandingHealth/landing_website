import IndexNumber from "@/components/ui/IndexNumber";
import LoopVideo from "@/components/ui/LoopVideo";
import RowFigure from "@/components/ui/RowFigure";
import SectionHeading from "@/components/ui/SectionHeading";
import Sheet from "@/components/ui/Sheet";
import { library, meshLoop, readSteps } from "@/lib/reading";
import { type } from "@/lib/site";

// The six steps a home video goes through, beside the tracked body from one staff video. From lg the video stays in view
// while the steps scroll. The rows copy the getting-started list: a title, a sentence or two, and hairlines between.
export default function HowAVideoIsRead() {
  return (
    <Sheet round="top" id="how-a-video-is-read">
      <SectionHeading align="center" title="What happens to a video after the patient sends it" className="mb-12 lg:mb-16" />
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-x-16">
        <figure className="rounded-3xl bg-navy p-4 max-sm:rounded-2xl sm:p-6 lg:sticky lg:top-24 lg:self-start">
          <LoopVideo {...meshLoop} className="block aspect-video h-auto w-full rounded-xl" />
          <figcaption className={`${type.caption} mt-4 text-white/80`}>The tracked body from one home video. Staff demonstration.</figcaption>
        </figure>
        <div>
          <ol className="divide-y divide-hair">
            {readSteps.map(({ title, body, figure }, index) => (
              <li key={title} className="grid grid-cols-[1.5rem_minmax(0,1fr)] gap-x-4 py-7 first:pt-0 sm:grid-cols-[2rem_minmax(0,1fr)_auto] sm:gap-x-6">
                <span className="pt-1">
                  <IndexNumber index={index} />
                </span>
                <div>
                  <h3 className={type.h3}>{title}</h3>
                  <p className={`${type.body} mt-2 text-pretty`}>{body}</p>
                </div>
                {figure && <RowFigure figure={figure} className="col-start-2 mt-4 sm:col-start-3 sm:mt-0 sm:max-w-36 sm:text-right" />}
              </li>
            ))}
          </ol>
        </div>
      </div>
      {/* Full width under the steps, three across from sm and divided by hairlines. On phones the figures stack as rows. */}
      <div className="mt-6 border-t border-hair pt-10 lg:mt-10">
        <h3 className={type.h3}>The PT knowledge behind the checks.</h3>
        <dl className="mt-6 grid divide-hair max-sm:divide-y sm:grid-cols-3 sm:divide-x">
          {library.map(({ value, unit }) => (
            <div key={unit} className="flex flex-col-reverse justify-end py-4 first:pt-0 last:pb-0 sm:px-8 sm:py-0 sm:first:pl-0 sm:last:pr-0">
              <dt className={`${type.caption} mt-1.5 text-balance text-mute`}>{unit}</dt>
              <dd className={type.rowFigure}>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Sheet>
  );
}
