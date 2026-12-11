import type { Metadata } from "next";
import type { ReactNode } from "react";
import ButtonLink from "@/components/ButtonLink";
import DemoVideo, { DemoClip } from "@/components/sections/product/DemoVideo";
import CtaSheet from "@/components/ui/CtaSheet";
import DarkCard from "@/components/ui/DarkCard";
import SectionHeading from "@/components/ui/SectionHeading";
import Sheet from "@/components/ui/Sheet";
import { container, demoHref, ehrNames, type } from "@/lib/site";

export const metadata: Metadata = {
  title: "Getting started | Landing",
  description: "What your clinic needs to start on Landing, how setup works, and how Landing sits alongside your EHR.",
};

const before = [{ title: "Your PTs’ names and emails" }, { title: "Your patients’ details" }, { title: "A browser" }] as const;

const alongside = [
  { title: "Home Program Summary", body: "A summary of the prescribed home exercise program and the patient’s adherence across sessions." },
  { title: "Evaluation", body: "Your clinic measurements next to the camera readings." },
  { title: "Landing runs in the browser", body: "Patients record home exercise on a phone or a laptop. Your clinic installs no software and buys no new hardware." },
  { title: "Your workflow stays put", body: "Notes, billing, and scheduling stay in your clinic’s EHR." },
] as const;

type Step = { title: string; visual: ReactNode };

const steps: readonly Step[] = [
  {
    title: "We set up your clinic and PT accounts",
    visual: <DemoVideo name="clinicSetup" />,
  },
  {
    title: "Add a patient and assign exercises",
    visual: (
      <div className="mx-auto w-full max-w-lg">
        <DemoClip name="addPatients" />
      </div>
    ),
  },
  {
    title: "The first recording and the first review",
    visual: <DemoClip name="exerciseReview" />,
  },
];

export default function GettingStartedPage() {
  return (
    <main className="overflow-x-clip">
      <Sheet className="flex flex-col items-center text-center">
        <SectionHeading
          as="h1"
          align="center"
          title="Start using Landing at your clinic"
          lead="Setup takes three steps and about 15 minutes, and Landing does the first step for your clinic."
        />
        <div data-header-cta className="mt-10 flex justify-center">
          <ButtonLink href={demoHref} variant="primary">Book a setup demo</ButtonLink>
        </div>
      </Sheet>

      <div className={`${container} pb-16 lg:pb-20`}>
        <DarkCard title="What your clinic needs" items={before} />
      </div>

      <Sheet tone="sky" round="top">
        <SectionHeading
          align="center"
          title="Setup in three steps"
        />
        <ol className="mt-12 flex flex-col gap-16 lg:mt-16 lg:gap-20">
          {steps.map(({ title, visual }) => (
            <li key={title} className="grid items-center gap-6 lg:grid-cols-4 lg:gap-x-10">
              <h3 className={`${type.h3} text-center`}>{title}</h3>
              <div className="lg:col-span-3">{visual}</div>
            </li>
          ))}
        </ol>
      </Sheet>

      {/* The wider space under the navy card keeps it apart from the navy closing sheet. */}
      <Sheet round="top" bleed className={`${container} flex min-h-[calc(100svh-4.25rem)] flex-col pt-4 pb-12 sm:pt-6 sm:pb-16`}>
        <div className="grid flex-1 content-center items-center gap-4 rounded-3xl bg-navy px-5 py-5 text-white sm:gap-10 sm:p-12 lg:grid-cols-2 lg:gap-x-20 lg:p-16">
          <SectionHeading
            align="left"
            onDark
            title="Landing works alongside your EHR"
            lead={`Patient data moves seamlessly into your clinic’s existing EHR, so the EHR stays the system of record. Landing works with ${ehrNames.join(", ")} and more.`}
          />
          <ul className="divide-y divide-white/25">
            {alongside.map(({ title, body }) => (
              <li key={title} className="py-2.5 first:pt-0 last:pb-0 sm:py-7">
                <h3 className={`${type.h3} max-sm:!text-lg`}>{title}</h3>
                <p className={`${type.bodyOnDark} mt-0.5 max-sm:!text-sm max-sm:leading-[1.4] sm:mt-2`}>{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </Sheet>

      <CtaSheet />
    </main>
  );
}

