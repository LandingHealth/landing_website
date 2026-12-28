import type { Metadata } from "next";
import Sheet from "@/components/ui/Sheet";
import { Email, RuledRows, TrustHero, TrustSection, type TrustRow } from "@/components/sections/trust/TrustPage";
import { type } from "@/lib/site";

export const metadata: Metadata = {
  title: "Patient privacy notice | Landing",
  description: "What the Landing app collects about patients, what Landing does with it, who sees it, and how to delete it.",
};

const list = "list-disc space-y-2 pl-5";

type Part = { id: string; title: string; scope: string; rows: readonly TrustRow[] };

const parts: readonly Part[] = [
  {
    id: "collect",
    title: "What Landing collects and why",
    scope: "The information in your account, and what Landing does with it.",
    rows: [
      {
        label: "How HIPAA applies",
        body: "If a physical therapy clinic invited you, that clinic is your health care provider. Under HIPAA, the clinic is the covered entity that is responsible for your health information. Landing handles your information for the clinic as its business associate, under a business associate agreement. The clinic’s Notice of Privacy Practices explains your HIPAA rights, such as your right to see and correct your record. If a surgeon invited you and you have no physical therapy clinic on Landing, no clinic agreement covers your information. We still protect it in the ways this notice describes. Email us with questions about your information.",
      },
      {
        label: "What we collect",
        body: (
          <ul className={list}>
            <li>Your email address, your name, your account ID, your clinic, and your physical therapist (PT).</li>
            <li>The videos you record of your exercises. Videos you record in the app have no sound.</li>
            <li>Body positions and rep timing that our software measures from your videos.</li>
            <li>Pain, soreness, and difficulty scores, questionnaire answers, notes, why you skipped an exercise, and the injury your plan is for.</li>
            <li>The exercise results you enter and the sessions you finished.</li>
            <li>Comments on your videos, messages, and links between you and a PT or a surgeon.</li>
            <li>Records and documents your clinic adds.</li>
            <li>When you signed in, when a video uploaded, and error records that help us fix problems.</li>
          </ul>
        ),
      },
      {
        label: "How we use it",
        body: (
          <ul className={list}>
            <li>To show you the exercise plan your PT made, and save what you did.</li>
            <li>To send your videos, answers, and results to your PT.</li>
            <li>To run automated form checks on your videos.</li>
            <li>To keep your account secure, stop misuse, and fix problems.</li>
            <li>To send you email about your account, such as your invitation.</li>
          </ul>
        ),
      },
      {
        label: "What we don’t do",
        body: "We do not sell your information. We do not use it for advertising or marketing. We do not share it with data brokers. The app does not use advertising or analytics tools from other companies.",
      },
      {
        label: "Automated form checks",
        body: "After you send a video, our software measures your body position and flags possible form mistakes. It uses a computer vision model, SAM 3D Body, made by Meta. The software runs on Landing’s own servers at Amazon Web Services, and your video does not go to Meta. A Landing reviewer checks each flag before your PT sees it, and your PT decides what feedback to give you. In an evaluation, your PT can see the measurements and the video before that review. The form check does not diagnose you, and it does not replace your PT.",
      },
      {
        label: "Training our models",
        body: "Landing uses a patient’s videos to train its models only when a permission is recorded for that patient. The app does not ask you for that permission today.",
      },
    ],
  },
  {
    id: "access",
    title: "Who sees it and how long we keep it",
    scope: "The people and companies with access, and what happens to deleted information.",
    rows: [
      {
        label: "Your clinic",
        body: "Your PT sees your videos, answers, and results, because they are part of your care.",
      },
      {
        label: "Your surgeon",
        body: "A surgeon sees nothing from your record until you approve the surgeon. Surgeons cannot open your exercise videos.",
      },
      {
        label: "Landing staff",
        body: "Reviewers see your name and your exercise videos when they check form-check results. Landing staff with admin access can see clinic data.",
      },
      {
        label: "Service providers",
        body: "Amazon Web Services stores and processes patient data in the United States, under a business associate agreement with Landing.",
      },
      {
        label: "When the law requires it",
        body: "We may disclose information if a law, court order, or government agency requires it, and only as HIPAA allows.",
      },
      {
        label: "How we protect it",
        body: "We encrypt your information when it is stored and when it travels between your device and our servers. Videos you have not sent yet stay on your device. The app deletes them when you sign out. If the app signs you out on its own, it keeps them for a limited time so that you can still send them.",
      },
      {
        label: "How long we keep it",
        body: "We keep your information while you use Landing for your care, until you or your clinic delete your account. After a deletion, backups expire within 35 days. Service logs, which hold account IDs and technical events, expire within 13 months. We keep records of who opened your information, and a record of the deletion, for at least 6 years.",
      },
    ],
  },
  {
    id: "choices",
    title: "Your choices",
    scope: "Deleting your account, getting a copy, and contacting us.",
    rows: [
      {
        label: "Delete your account",
        body: "Choose Delete account in the app, or ask your clinic. If you have no clinic on Landing, you can also email us. We then stop new sign-ins and delete your account, your videos, your movement data, your answers, and your progress from our live systems. It takes at least 4 hours. Notes and messages that Landing staff wrote are not part of this automatic deletion. Your clinic may keep its own record of your care outside Landing, as the law requires.",
      },
      {
        label: "Get a copy or a correction",
        body: "Ask your clinic. If you have no clinic on Landing, email us.",
      },
      {
        label: "Camera",
        body: "You can turn off camera access in your browser or phone settings. You can still see your plan and your PT’s feedback without it.",
      },
      {
        label: "Patients under 18",
        body: "Patients under 18 can use Landing only with a parent or legal guardian’s permission.",
      },
      {
        label: "Contact",
        body: (
          <>
            Email <Email />. For your HIPAA rights, you can also contact your clinic.
          </>
        ),
      },
    ],
  },
];

export default function PatientPrivacyPage() {
  return (
    <main>
      <TrustHero
        title="Patient privacy notice"
        lead="This notice explains what the Landing app collects about you, what we do with it, who else sees it, and how you can delete it. If you have a clinic, read it alongside your clinic’s own privacy notice."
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
