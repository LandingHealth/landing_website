import type { Metadata } from "next";
import ButtonLink from "@/components/ButtonLink";
import MovedSections from "@/components/sections/product/MovedSections";
import AppWindow from "@/components/ui/AppWindow";
import CtaSheet from "@/components/ui/CtaSheet";
import FeatureTour, { type Feature } from "@/components/ui/FeatureTour";
import { PhoneScreen } from "@/components/ui/PhoneFrame";
import SectionHeading from "@/components/ui/SectionHeading";
import Sheet from "@/components/ui/Sheet";
import { type Screen, screens } from "@/lib/app-screens";
import { demoHref, type } from "@/lib/site";

export const metadata: Metadata = {
  title: "Product | Landing",
  description: "How patients follow their exercise plan, send videos and message their PT in Landing, and how the PT builds the plan, watches the videos and writes back.",
};

// On a phone there is room for one screen, so the first of a pair shows only from sm.
function Phones({ pair: [first, second] }: { pair: readonly [Screen, Screen?] }) {
  return (
    <div className="flex justify-center gap-10 rounded-3xl bg-white px-6 py-10 sm:py-12 lg:gap-16">
      <PhoneScreen screen={first} className={`w-full max-w-[17rem] ${second ? "max-sm:hidden" : ""}`} />
      {second && <PhoneScreen screen={second} className="w-full max-w-[17rem]" />}
    </div>
  );
}

const features: readonly Feature[] = [
  {
    id: "home-exercise",
    menuLabel: "Today",
    title: "Today shows the patient’s plan",
    body: "Each exercise lists its sets, reps and rest, with a note from the PT.",
    demo: <Phones pair={[screens.today, screens.exercise]} />,
  },
  {
    id: "recording",
    menuLabel: "Recording",
    title: "The patient films a set and sends it",
    body: "The app shows where to put the phone and counts down three seconds. It records no sound, and it sends nothing until the patient stops the recording.",
    demo: <Phones pair={[screens.guide, screens.recording]} />,
  },
  {
    id: "messages",
    menuLabel: "Messages",
    title: "The patient and the PT write to each other",
    body: "Patients ask questions in the chat and read the PT’s notes under each video. Messages are not for emergencies, and the app says so.",
    demo: <Phones pair={[screens.messages, screens.feedback]} />,
  },
  {
    id: "progress",
    menuLabel: "Progress",
    title: "Progress lists every session",
    body: "Patients see the sessions they finished, the sessions they missed, and the sessions coming up.",
    demo: <Phones pair={[screens.progress]} />,
  },
  {
    id: "account",
    menuLabel: "Account",
    title: "Patients control their account",
    body: "From the Account menu, patients sign out, read the privacy policy, get support, or delete their account.",
    demo: <Phones pair={[screens.account]} />,
  },
];

const ptWork = [
  { title: "Build the plan", body: "Pick exercises, set the sets, reps and rest, and add instructions. Choose which exercises need a video." },
  { title: "Watch the videos", body: "Open a patient’s video in the web browser and add notes at the moments that matter." },
  { title: "Write back", body: "Send the patient a message and attach the video, the session or the exercise it is about." },
] as const;

export default function ProductPage() {
  return (
    <main className="overflow-x-clip">
      <MovedSections />
      <Sheet className="flex flex-col items-center text-center">
        <SectionHeading
          as="h1"
          align="center"
          title="How patients and PTs use Landing"
          lead="Patients use Landing on a phone. PTs use Landing in a web browser."
        />
        <div data-header-cta className="mt-10 flex flex-wrap justify-center gap-3">
          <ButtonLink href={demoHref} variant="primary">Book a demo</ButtonLink>
          <ButtonLink href="/getting-started" variant="secondary">See how setup works</ButtonLink>
        </div>
      </Sheet>

      <Sheet tone="tint" round="top">
        <FeatureTour features={features} label="Product features" />
      </Sheet>

      <Sheet id="pt-review" tone="blue" round="top" under="tint">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-x-20">
          <div>
            <h2 className={type.h2}>What the PT does</h2>
            <ul className="mt-8 divide-y divide-hair border-t border-hair">
              {ptWork.map(({ title, body }) => (
                <li key={title} className="py-6">
                  <h3 className={type.h3}>{title}</h3>
                  <p className={`${type.body} mt-2`}>{body}</p>
                </li>
              ))}
            </ul>
          </div>
          <AppWindow screen={screens.ptWatch} sizes="(max-width: 1023px) 92vw, 600px" className="mx-auto w-full max-w-xl" />
        </div>
      </Sheet>

      <Sheet round="top" under="blue">
        <SectionHeading
          align="center"
          title="Patients join by invitation"
          lead="The clinic adds the patient, and Landing emails the patient a temporary password. Patients pay nothing for Landing."
        />
      </Sheet>

      <CtaSheet />
    </main>
  );
}
