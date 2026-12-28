import type { Metadata } from "next";
import Sheet from "@/components/ui/Sheet";
import { Email, proseLink, RuledRows, TrustHero, TrustSection, type TrustRow } from "@/components/sections/trust/TrustPage";
import { type } from "@/lib/site";

export const metadata: Metadata = {
  title: "Patient terms | Landing",
  description: "The terms for patients who use the Landing app.",
};

type Part = { id: string; title: string; scope: string; rows: readonly TrustRow[] };

const parts: readonly Part[] = [
  {
    id: "care",
    title: "Your care",
    scope: "What Landing does, and what your physical therapist (PT) does.",
    rows: [
      {
        label: "Not for emergencies",
        body: "If you think you have a medical emergency, call 911 or your local emergency number now. Do not use Landing to get urgent help. Your PT may not see your videos, answers, or messages for hours or days.",
      },
      {
        label: "When to stop",
        body: "Stop an exercise and contact your PT or doctor if it causes new pain, pain that gets worse, numbness, dizziness, or shortness of breath.",
      },
      {
        label: "Your PT gives the medical advice",
        body: "Your PT sets your exercise plan and decides what feedback to give you. Landing is a tool that your clinic uses to deliver that care. Landing does not diagnose any condition and does not decide your treatment.",
      },
      {
        label: "Automated form checks",
        body: "Landing’s automated form checks measure your movement in your videos and flag possible mistakes for your PT. The checks can be wrong. Talk to your PT or doctor before you make a decision about your health.",
      },
    ],
  },
  {
    id: "account",
    title: "Your account",
    scope: "Invitations, passwords, and patients under 18.",
    rows: [
      {
        label: "By invitation",
        body: "Your clinic or surgeon invites you. You cannot sign up on your own.",
      },
      {
        label: "Your password",
        body: (
          <>
            Keep your password private. You are responsible for what happens under your account. Email <Email /> if you think someone else used it.
          </>
        ),
      },
      {
        label: "Closing your account",
        body: "Your clinic can close your account, for example when your care ends. You can delete your account in the app at any time.",
      },
      {
        label: "Patients under 18",
        body: "A patient under 18 may use Landing only with permission from a parent or legal guardian. The parent or guardian agrees to these terms and the privacy notice for the patient, and is responsible for the patient’s use of Landing.",
      },
    ],
  },
  {
    id: "use",
    title: "Using Landing",
    scope: "What you may do with Landing, your videos, and the cost.",
    rows: [
      {
        label: "Your own care only",
        body: (
          <div className="space-y-4">
            <p>You may use Landing only to follow the plan your clinic gave you. Do not:</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>Record other people without their permission.</li>
              <li>Upload videos that are not of your exercises.</li>
              <li>Try to get into another person’s account or into parts of Landing you are not allowed to use.</li>
              <li>Copy, change, or take apart the app, or use it to build a competing product.</li>
            </ul>
          </div>
        ),
      },
      {
        label: "Record safely",
        body: "Record in a safe place with enough room to move. Put your phone where it cannot fall.",
      },
      {
        label: "Your videos and information",
        body: (
          <>
            Your videos and answers belong to you and your clinic’s record of your care. You give Landing permission to store, process, and show them to your clinic, to run the form checks, and to provide the service. The{" "}
            <a href="/patient-privacy" className={proseLink}>
              patient privacy notice
            </a>{" "}
            explains how we handle your information.
          </>
        ),
      },
      {
        label: "Cost",
        body: "Landing is free for patients. Your clinic’s own billing for your care is between you, your clinic, and your insurer.",
      },
      {
        label: "Changes and availability",
        body: "We may change Landing or these terms. We work to keep Landing running, but it can be unavailable at times, and a video can fail to upload.",
      },
      {
        label: "Contact",
        body: (
          <>
            Email <Email />.
          </>
        ),
      },
    ],
  },
];

export default function PatientTermsPage() {
  return (
    <main>
      <TrustHero
        title="Patient terms"
        lead="These terms apply when you use the Landing app. Landing Health provides Landing to physical therapy clinics and surgeons. If you use Landing, you agree to these terms."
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
