import type { Metadata } from "next";
import Sheet from "@/components/ui/Sheet";
import { proseLink, RuledRows, TrustHero, TrustSection, type TrustRow } from "@/components/sections/trust/TrustPage";
import { contactEmail, contactHref, type } from "@/lib/site";

export const metadata: Metadata = {
  title: "Text message terms | Landing",
  description: "The terms for text message reminders from Landing Health: who gets them, how often, what they cost, and how to stop them.",
};

const Email = () => (
  <a href={contactHref} className={proseLink}>
    {contactEmail}
  </a>
);

type Part = { id: string; title: string; scope: string; rows: readonly TrustRow[] };

const program: Part = {
  id: "program",
  title: "The reminders",
  scope: "What Landing Health texts to patients, and how often.",
  rows: [
    {
      label: "Program name",
      body: "Landing Health text reminders.",
    },
    {
      label: "What the texts say",
      body: "A text reminds a patient that today’s home exercise session is unfinished or that a form is due. A text never names an exercise, a condition, or a result. Landing Health does not send marketing by text.",
    },
    {
      label: "Message frequency",
      body: "Up to one reminder a day, plus one text that confirms sign-up.",
    },
    {
      label: "Cost",
      body: "Landing Health does not charge for text reminders. Message and data rates may apply, depending on the patient’s mobile plan.",
    },
  ],
};

const choice: Part = {
  id: "choice",
  title: "Starting and stopping",
  scope: "Text reminders are optional, and stay off until the patient turns them on.",
  rows: [
    {
      label: "Starting",
      body: "A patient starts text reminders by entering a mobile number and turning on Text reminders in the Landing app. Care at the clinic and use of the Landing app do not depend on text reminders.",
    },
    {
      label: "Stopping",
      body: "Reply STOP to any text, or turn off Text reminders in the Landing app. After a STOP reply, one last text confirms that the reminders have stopped.",
    },
    {
      label: "Starting again",
      body: "After a STOP reply, text START to the same number, then turn on Text reminders in the Landing app.",
    },
    {
      label: "Help",
      body: (
        <>
          Reply HELP to any text, or email <Email />.
        </>
      ),
    },
  ],
};

const limits: Part = {
  id: "limits",
  title: "Delivery and privacy",
  scope: "What Landing Health cannot promise about a text, and how a mobile number is used.",
  rows: [
    {
      label: "Delivery",
      body: "Text reminders work with US mobile numbers. Mobile carriers are not liable for delayed or undelivered messages. A missed text does not change a patient’s exercise plan.",
    },
    {
      label: "Emergencies",
      body: "Nobody reads replies to text reminders. In an emergency, call 911. For a question about care, contact the clinic.",
    },
    {
      label: "Privacy",
      body: (
        <>
          Landing Health does not share mobile numbers or text message consent with third parties for marketing or promotional purposes. The{" "}
          <a href="/privacy#patient-data" className={proseLink}>
            privacy policy
          </a>{" "}
          explains how Landing Health handles patient data.
        </>
      ),
    },
  ],
};

const parts: readonly Part[] = [program, choice, limits];

export default function TermsPage() {
  return (
    <main>
      <TrustHero
        title="Text message terms"
        lead="These terms cover the optional text reminders Landing Health sends to physical therapy patients who sign up for them in the Landing app."
        meta="Updated December 23, 2026"
        jumpLinks={parts.map(({ id, title, scope }) => ({ id, label: title, note: scope }))}
      />
      <Sheet tone="tint" round="both">
        {parts.map(({ id, title, scope, rows }, index) => (
          <TrustSection
            key={id}
            id={id}
            index={index}
            title={title}
            aside={<p className={`${type.small} mt-3 max-w-sm leading-[1.4] text-slate`}>{scope}</p>}
          >
            <RuledRows rows={rows} />
          </TrustSection>
        ))}
      </Sheet>
    </main>
  );
}
