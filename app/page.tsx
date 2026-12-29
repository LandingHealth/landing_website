import Awards from "@/components/sections/home/Awards";
import Hero from "@/components/sections/home/Hero";
import Setup from "@/components/sections/home/Setup";
import AppWindow from "@/components/ui/AppWindow";
import CtaSheet from "@/components/ui/CtaSheet";
import { PhoneScreen } from "@/components/ui/PhoneFrame";
import SectionHeading from "@/components/ui/SectionHeading";
import Sheet from "@/components/ui/Sheet";
import { ptScreens, screens } from "@/lib/app-screens";
import { announcement, container, type } from "@/lib/site";

// The PT rows copy the step rows on /getting-started: a heading and one line in the first quarter, the visual across the other three.
const row = "grid items-center gap-6 lg:grid-cols-4 lg:gap-x-10";
const windowSizes = "(max-width: 1023px) 92vw, 930px";

// The hero fills the first screen under the header (65px) and the announcement bar (40px), so the next sheet starts below the fold.
const heroHeight = announcement ? "min-h-[calc(100svh-105px)]" : "min-h-[calc(100svh-65px)]";

const patientSteps = [
  { title: "See today’s exercises", body: "Each plan lists the exercises, the sets and reps, and a note from the PT.", screen: screens.today },
  { title: "Film a set and send it", body: "The patient props up the phone and records the set. Nothing is sent until the recording stops.", screen: screens.recording },
  { title: "Read what the PT says", body: "The PT’s notes sit under the video, next to the moment each note is about.", screen: screens.feedback },
];

const ptSteps = [
  { title: "The PT builds the plan", body: "The PT picks the exercises, the sets and the reps, and chooses which exercises need a video.", windows: ptScreens.plan },
  { title: "The PT watches the video and writes back", body: "The PT can attach the video to a message, so the patient knows which set the message is about.", windows: ptScreens.chat },
];

export default function Home() {
  return (
    <main className="overflow-x-clip">
      <section className={`flex flex-col justify-center pt-12 pb-16 sm:pt-16 lg:py-12 ${heroHeight}`}>
        <div className={container}>
          <Hero />
        </div>
      </section>

      <Sheet tone="tint" round="top">
        <SectionHeading align="center" title="What patients do in Landing" />
        <ul className="mt-12 grid gap-14 md:grid-cols-3 md:gap-x-8 md:gap-y-0 lg:mt-16 lg:gap-x-12">
          {patientSteps.map(({ title, body, screen }) => (
            <li key={title} className="flex flex-col items-center text-center md:row-span-3 md:grid md:grid-rows-subgrid md:content-start md:items-start md:justify-items-center">
              <h3 className={type.h3}>{title}</h3>
              <p className={`${type.body} mt-3 max-w-xs text-pretty`}>{body}</p>
              <PhoneScreen screen={screen} className="mt-8 w-full max-w-[17rem]" />
            </li>
          ))}
        </ul>
      </Sheet>

      <Sheet tone="white" round="top">
        <SectionHeading align="center" title="What PTs do in Landing" />
        <ul className="mt-12 flex flex-col gap-16 lg:mt-16 lg:gap-20">
          {ptSteps.map(({ title, body, windows }) => (
            <li key={title} className={row}>
              <div className="text-center">
                <h3 className={`${type.h3} text-balance`}>{title}</h3>
                <p className={`${type.body} mx-auto mt-4 text-pretty`}>{body}</p>
              </div>
              <AppWindow {...windows} sizes={windowSizes} className="mx-auto w-full max-w-4xl lg:col-span-3" />
            </li>
          ))}
        </ul>
      </Sheet>

      <Setup />

      <Sheet tone="white" round="top" under="blue">
        <Awards />
      </Sheet>

      <CtaSheet />
    </main>
  );
}
