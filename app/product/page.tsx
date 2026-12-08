import type { Metadata } from "next";
import ButtonLink from "@/components/ButtonLink";
import { ProgressPreview } from "@/components/DashboardPreview";
import DemoVideo from "@/components/sections/product/DemoVideo";
import MovedSections from "@/components/sections/product/MovedSections";
import FeatureTour, { type Feature } from "@/components/ui/FeatureTour";
import GradientFrame from "@/components/ui/GradientFrame";
import NumberedRows from "@/components/ui/NumberedRows";
import SectionHeading from "@/components/ui/SectionHeading";
import Sheet from "@/components/ui/Sheet";
import { demoHref, type } from "@/lib/site";

export const metadata: Metadata = {
  title: "Product | Landing",
  description:
    "See how Landing works between visits. Patients record home exercise, PTs review flagged moments, and the next visit starts with a brief.",
};

const workflow = [
  { title: "At home", body: "Patients follow the exercise plan you assign and film each set." },
  { title: "In your review queue", body: "You see what Landing flagged, check it, and reply to the patient." },
  { title: "Before the visit", body: "Landing brings the patient’s sessions and history into one brief." },
] as const;

// Home links to these ids, so keep them stable.
const features: readonly Feature[] = [
  {
    id: "home-exercise",
    menuLabel: "Home exercise",
    title: "Home exercise patients can follow",
    capabilities: [
      "Sets, reps, rest, and your cue on every exercise.",
      "How to do it, common mistakes, and how to film, on each exercise.",
      "Patients can send a video they already have, or skip an exercise and say why.",
      "A pain and difficulty check-in before the session and a check-out after.",
    ],
    demo: <DemoVideo name="exerciseRecording" caption="The Landing patient app, recorded with test data." />,
  },
  {
    id: "pt-review",
    menuLabel: "PT review",
    title: "PT review that starts with the flags",
    capabilities: [
      "A queue sorted into flagged, unflagged, unassessable, and failed videos.",
      "Each flag jumps to its moment in the video and shows the measurement behind it.",
      "Mark each flag correct or incorrect, and add a flag Landing missed.",
      "Write a comment and send it to the patient, or keep it private.",
    ],
    demo: <DemoVideo name="exerciseReview" caption="The Landing PT app, recorded with test data." />,
  },
  {
    id: "progress",
    menuLabel: "Progress and follow-up",
    title: "Progress and follow-up before the next visit",
    capabilities: [
      "Session history grouped into upcoming, today, and past, with a status on each.",
      "A next visit brief for your review.",
      "Message threads with the patient between visits.",
      "Changes over time across sessions.",
    ],
    demo: (
      <GradientFrame size="md" className="flex-col">
        <ProgressPreview />
      </GradientFrame>
    ),
  },
];

export default function ProductPage() {
  return (
    <main className="overflow-x-clip">
      <MovedSections />
      <Sheet className="flex flex-col items-center text-center">
        <SectionHeading
          as="h1"
          align="center"
          title="From home exercise to the next visit"
        />
        <div data-header-cta className="mt-10 flex flex-wrap justify-center gap-3">
          <ButtonLink href={demoHref} variant="primary">Book a demo</ButtonLink>
          <ButtonLink href="/getting-started" variant="secondary">See how setup works</ButtonLink>
        </div>
        <NumberedRows items={workflow} heading="h2" className="mt-16 w-full lg:mt-20" />
      </Sheet>

      <Sheet tone="sky" round="top">
        <SectionHeading
          align="center"
          title="One loop between visits"
          className="mb-12 lg:mb-16"
        />
        <FeatureTour features={features} label="Product features" />
      </Sheet>

      <Sheet round="top">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <h2 className={type.h2}>Documentation</h2>
          <p className={`${type.lead} mt-4 max-w-2xl text-pretty`}>
            Landing exports a PDF evidence packet for each patient, ready to attach to the chart in your EHR.
          </p>
        </div>
      </Sheet>
    </main>
  );
}
