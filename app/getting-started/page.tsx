import type { Metadata } from "next";
import ButtonLink from "@/components/ButtonLink";
import AppWindow from "@/components/ui/AppWindow";
import BlueCard from "@/components/ui/BlueCard";
import CtaSheet from "@/components/ui/CtaSheet";
import SectionHeading from "@/components/ui/SectionHeading";
import Sheet from "@/components/ui/Sheet";
import { ptScreens } from "@/lib/app-screens";
import { container, demoHref, flyerHref, focusRing, type } from "@/lib/site";

export const metadata: Metadata = {
  title: "Getting started | Landing",
  description: "What your clinic needs to start on Landing, how setup works, and what stays in your EHR.",
};

const before = [{ title: "Your PTs’ names and emails" }, { title: "Your patients’ details" }, { title: "A web browser" }] as const;

const alongside = [
  { title: "Nothing to install at the clinic", body: "PTs open Landing in a web browser. Patients use their own phone or laptop. Your clinic buys no new hardware." },
  { title: "Your records stay in your EHR", body: "Notes, billing and scheduling stay where your clinic keeps them today." },
  { title: "Plans, videos and messages are in Landing", body: "Your PTs open a patient in Landing to see the exercise plan, the videos and the chat." },
] as const;

const steps = [
  { title: "We set up your clinic, and your PTs can sign in", windows: ptScreens.signIn },
  { title: "Your clinic adds a patient, and Landing emails the invitation", windows: ptScreens.newPatient },
  { title: "The PT assigns the first exercises", windows: ptScreens.plan },
] as const;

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
        <BlueCard title="What your clinic needs" items={before} />
      </div>

      <Sheet tone="tint" round="top">
        <SectionHeading
          align="center"
          title="Setup in three steps"
        />
        <ol className="mt-12 flex flex-col gap-16 lg:mt-16 lg:gap-20">
          {steps.map(({ title, windows }) => (
            <li key={title} className="grid items-center gap-6 lg:grid-cols-4 lg:gap-x-10">
              <h3 className={`${type.h3} text-center text-balance`}>{title}</h3>
              <AppWindow {...windows} sizes="(max-width: 1023px) 92vw, 930px" className="mx-auto w-full max-w-4xl lg:col-span-3" />
            </li>
          ))}
        </ol>
      </Sheet>

      <Sheet round="top">
        <BlueCard title="Landing works alongside your EHR" items={alongside} />
        <p className="mt-10 text-center">
          <a href={flyerHref} className={`rounded-sm font-medium text-link underline-offset-4 hover:underline ${focusRing}`}>
            Download the clinic flyer (PDF)
          </a>
        </p>
      </Sheet>

      <CtaSheet />
    </main>
  );
}
