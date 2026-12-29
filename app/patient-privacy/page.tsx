import type { Metadata } from "next";
import PolicyPage, { type PolicyPart } from "@/components/sections/trust/PolicyPage";
import { Email } from "@/components/sections/trust/TrustPage";

export const metadata: Metadata = {
  title: "Patient privacy policy | Landing",
  description: "What the Landing patient app collects, how Landing Health uses patient data, who can see it, and how a patient deletes it.",
};

const parts: readonly PolicyPart[] = [
  {
    id: "collected",
    title: "What the app collects",
    scope: "The information a patient or the patient’s clinic adds to the Landing app.",
    rows: [
      { label: "Account details", body: "The patient’s name, email address, date of birth, medical record number, language, and clinic. The clinic or a surgeon adds a patient by invitation." },
      { label: "Exercise videos", body: "Video of the exercises a patient records in the app. The app does not record sound." },
      { label: "Movement measurements", body: "Body positions, repetition counts, and possible form mistakes that software finds in a patient’s exercise videos." },
      { label: "Health information", body: "The injury, exercise plan, completed exercises, pain, soreness, and difficulty ratings, questionnaire answers, and care documents from the clinic." },
      { label: "Messages and notes", body: "Messages between a patient and the patient’s physical therapist, and notes a patient adds to an exercise." },
      { label: "Technical records", body: "Sign-in records, IP addresses, the phone’s time zone, and records of requests to Landing Health’s servers." },
    ],
  },
  {
    id: "use",
    title: "How the information is used",
    scope: "The reasons Landing Health uses patient information.",
    rows: [
      { label: "Care", body: "Landing Health uses patient information to show the exercise plan, send videos and answers to the physical therapist, and show the patient’s progress." },
      { label: "Movement checks", body: "Software measures movement in videos of some exercises to help the physical therapist review the videos. Landing Health staff check a possible form mistake before the physical therapist sees the mistake." },
      { label: "Support, security, and billing", body: "Landing Health uses patient information to answer support requests, fix problems, protect accounts, and count the active patients a clinic pays for." },
      { label: "No ads and no sale", body: "Landing Health does not sell patient information, show ads in the app, or track patients across other companies’ apps and websites. No other company tracks patients in the app." },
    ],
  },
  {
    id: "shared",
    title: "Who can see the information",
    scope: "The people and the hosting company that handle patient information.",
    rows: [
      { label: "The care team", body: "The physical therapists who treat the patient at the clinic see the patient’s information. The clinic can ask Landing Health for the patient’s records." },
      { label: "Surgeons", body: "A surgeon the patient approves can see the patient’s injury, progress, ratings, questionnaire scores, movement measurements, plan changes, care documents, and form mistakes the physical therapist confirmed. A surgeon cannot open home exercise videos." },
      { label: "Landing Health staff", body: "Landing Health staff who check exercise videos, answer support requests, or keep the service working can see patient information, including videos and messages." },
      { label: "Hosting company", body: "A cloud hosting company stores and processes patient information for Landing Health. A written agreement under HIPAA requires the hosting company to give the information the same protection." },
      { label: "Legal requests", body: "Landing Health shares patient information when the law requires Landing Health to share the information." },
    ],
  },
  {
    id: "choices",
    title: "Patient choices",
    scope: "How a patient sees, corrects, or deletes information.",
    rows: [
      { label: "Deleting an account", body: "A patient opens Account in the app and chooses Delete account. The deletion erases the account, videos, messages, ratings, and questionnaire answers, and usually takes several hours. Backup and export copies are gone within 35 days after the deletion. The clinic keeps its own medical records." },
      { label: "Seeing or correcting information", body: <>A patient can ask the clinic for a copy of the patient’s information or for a correction. Landing Health sends the clinic any request that arrives at <Email />.</> },
      { label: "Withdrawing permission", body: "A patient can turn off camera access in the phone’s settings to stop recording and can delete the account at any time." },
      { label: "Patients under 18", body: "A parent or legal guardian can make any of these requests for a patient under 18." },
    ],
  },
  {
    id: "protection",
    title: "Storage, changes, and contact",
    scope: "How Landing Health protects patient information, and how to reach Landing Health.",
    rows: [
      { label: "Health privacy law", body: "Landing Health handles patient information for the patient’s clinic or surgeon under the federal health privacy law (HIPAA). The clinic’s own privacy notice explains how the clinic uses medical records." },
      { label: "Security", body: "Patient information is encrypted when the app sends the information and when Landing Health stores the information in the United States." },
      { label: "How long information is kept", body: "Landing Health keeps patient information until the patient deletes the account, the clinic asks for deletion, or the clinic stops using Landing. Request records are kept for 13 months. Security and billing records stay after an account is deleted." },
      { label: "Changes", body: "Landing Health posts any change to this policy on this page with a new date." },
      { label: "Contact", body: <>Landing Health, Inc. Email <Email /> with a privacy question.</> },
    ],
  },
];

export default function PatientPrivacyPage() {
  return (
    <PolicyPage
      title="Patient privacy policy"
      lead="This policy covers the Landing app that physical therapy clinics give their patients."
      meta="Effective December 28, 2026"
      parts={parts}
    />
  );
}
