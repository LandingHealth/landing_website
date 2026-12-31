import type { Metadata } from "next";
import PolicyPage, { type PolicyPart } from "@/components/sections/trust/PolicyPage";
import { Email, proseLink } from "@/components/sections/trust/TrustPage";

export const metadata: Metadata = {
  title: "Patient support | Landing",
  description: "Help for patients with signing in, recording exercises, sending videos, and deleting an account in the Landing app.",
};

const parts: readonly PolicyPart[] = [
  {
    id: "contact",
    title: "Contact",
    scope: "Who to contact about the app, about care, and in an emergency.",
    rows: [
      { label: "The app", body: <>Email <Email /> with a question or a problem. Leave health details out of the email.</> },
      { label: "Care", body: "Contact the physical therapist or the clinic with a question about an exercise, pain, or a care plan." },
      { label: "Emergencies", body: "In an emergency, call 911." },
    ],
  },
  {
    id: "help",
    title: "Common questions",
    scope: "Signing in, recording an exercise, and sending a video.",
    rows: [
      { label: "Getting an account", body: "A physical therapist or surgeon invites each patient, and Landing Health emails a temporary password. A patient without an invitation should ask the clinic to send one." },
      { label: "Signing in", body: "Use the email address that received the invitation. Choose the forgotten password link on the sign-in page to set a new password." },
      { label: "The camera does not open", body: "Open the iPhone’s Settings, choose Landing, and turn on Camera." },
      { label: "A video has not been sent", body: "Connect the phone to the internet and open the Landing app. The app sends saved recordings on its own. Choose Try again on any video that shows the button. The phone deletes an unsent recording after 14 days or when the patient signs out from the Account menu." },
    ],
  },
  {
    id: "account",
    title: "Account and privacy",
    scope: "Deleting an account, and reading the privacy policy and terms.",
    rows: [
      { label: "Deleting an account", body: "Open Account in the Landing app and choose Delete account. The deletion is permanent." },
      {
        label: "Policies",
        body: (
          <>
            Read the <a href="/patient-privacy" className={proseLink}>patient privacy policy</a> and the <a href="/patient-terms" className={proseLink}>patient terms of use</a>.
          </>
        ),
      },
    ],
  },
];

export default function SupportPage() {
  return <PolicyPage title="Patient support" lead="Help with the Landing app for patients of physical therapy clinics." parts={parts} />;
}
