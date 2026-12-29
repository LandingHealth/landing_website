import type { Metadata } from "next";
import PolicyPage, { type PolicyPart } from "@/components/sections/trust/PolicyPage";
import { Email, proseLink } from "@/components/sections/trust/TrustPage";

export const metadata: Metadata = {
  title: "Patient terms of use | Landing",
  description: "The terms for patients who use the Landing app with their physical therapy clinic.",
};

const parts: readonly PolicyPart[] = [
  {
    id: "care",
    title: "Care and safety",
    scope: "What the Landing app does, and when a patient should stop exercising or call for help.",
    rows: [
      { label: "Medical advice", body: "The Landing app helps a patient follow the exercise plan from the patient’s physical therapist. Landing Health does not diagnose conditions, prescribe treatment, or replace a physical therapist or doctor." },
      { label: "When to stop", body: "Stop exercising after new or worse pain, numbness, dizziness, shortness of breath, or chest pain, and contact the physical therapist or a doctor." },
      { label: "Emergencies", body: "In an emergency, call 911. Nobody watches the app’s videos or messages for emergencies, and a physical therapist may take days to see a video or message." },
      { label: "Exercise demonstrations", body: "Demonstrations are general guides. The physical therapist’s instructions come first. Exercise in a clear space, and ask the physical therapist about any movement that feels unsafe." },
      { label: "Movement checks", body: "Automatic movement checks can miss a problem or report one that is not there. The physical therapist decides what a result means for the patient’s care." },
      { label: "Risk of exercise", body: "Exercise can cause soreness, falls, and injury. To the extent the law allows, a patient accepts the ordinary risks of exercise. These terms do not change the clinic’s responsibility for the patient’s care." },
    ],
  },
  {
    id: "account",
    title: "Using the app",
    scope: "Who can use the Landing app, and the rules for using it.",
    rows: [
      { label: "Accounts", body: "A patient gets an account by invitation from the clinic or a surgeon. Each patient keeps the sign-in details private and uses the app only for the patient’s own care." },
      { label: "Patients under 18", body: "A patient under 18 may use the app only when a parent or legal guardian agrees to these terms for the patient." },
      { label: "Videos and messages", body: "Record only the assigned exercises. Do not record other people without permission, send abusive messages, or upload anything unlawful." },
      { label: "Cost", body: "Landing Health does not charge patients for the app. Charges for care are between the patient, the clinic, and the patient’s insurer." },
      { label: "Ending an account", body: "A patient can delete the account in the app at any time. Landing Health may close an account that breaks these terms." },
    ],
  },
  {
    id: "legal",
    title: "Legal terms",
    scope: "The agreement between the patient and Landing Health, Inc.",
    rows: [
      { label: "The agreement", body: "A patient who uses the Landing app agrees to these terms with Landing Health, Inc., a Delaware corporation." },
      { label: "Privacy", body: <>The <a href="/patient-privacy" className={proseLink}>patient privacy policy</a> explains how Landing Health handles patient information.</> },
      { label: "Warranties", body: "Landing Health provides the app “as is” and “as available”. To the extent the law allows, Landing Health gives no implied warranties and does not promise that the app will always work or be free of errors." },
      { label: "Limits on liability", body: "To the extent the law allows, Landing Health is not liable for indirect, incidental, or consequential damages. These terms do not limit any right or liability that the law does not allow a contract to limit." },
      { label: "Governing law", body: "Delaware law governs these terms, except where the consumer law of the patient’s home state applies." },
      { label: "Changes", body: "Landing Health posts any change to these terms on this page with a new date." },
      { label: "Contact", body: <>Email <Email /> with a question about these terms.</> },
    ],
  },
];

export default function PatientTermsPage() {
  return (
    <PolicyPage
      title="Patient terms of use"
      lead="These terms cover patients who use the Landing app with their physical therapy clinic."
      meta="Effective December 28, 2026"
      parts={parts}
    />
  );
}
