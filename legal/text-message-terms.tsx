import type { Policy, PolicyPart } from "@/components/sections/trust/PolicyPage";
import { Email, proseLink } from "@/components/sections/trust/TrustPage";

const program: PolicyPart = {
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
      body: "Up to one reminder a day, plus one text each time a patient turns reminders on or changes the mobile number.",
    },
    {
      label: "Cost",
      body: "Landing Health does not charge for text reminders. Message and data rates may apply, depending on the patient’s mobile plan.",
    },
  ],
};

const choice: PolicyPart = {
  id: "choice",
  title: "Starting and stopping",
  scope: "Text reminders are optional, and stay off until the patient turns them on.",
  rows: [
    {
      label: "Starting",
      body: "A patient starts text reminders by entering a mobile number and turning on Text reminders on the Landing patient website. Care at the clinic and use of Landing do not depend on text reminders.",
    },
    {
      label: "Stopping",
      body: "Reply STOP to any text, or turn off Text reminders on the patient website. After a STOP reply, one last text confirms that the reminders have stopped.",
    },
    {
      label: "Starting again",
      body: "After a STOP reply, text START to the same number, then turn on Text reminders on the patient website.",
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

const limits: PolicyPart = {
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

export const textMessageTerms: Policy = {
  title: "Text message terms",
  description: "The terms for text message reminders from Landing Health: who gets them, how often, what they cost, and how to stop them.",
  lead: "Landing Health does not send text reminders to patients yet. These terms apply when the reminders start. They cover the optional text reminders Landing Health sends to physical therapy patients who sign up for them on the Landing patient website.",
  meta: "Updated December 29, 2026",
  parts: [program, choice, limits],
};
