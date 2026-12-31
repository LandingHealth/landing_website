import type { ReactNode } from "react";
import ButtonLink from "@/components/ButtonLink";
import EncryptionLock from "@/components/EncryptionLock";
import IngestionToAws from "@/components/IngestionToAws";
import LoadingDots from "@/components/LoadingDots";
import NetworkFeed from "@/components/NetworkFeed";
import { proseLink } from "@/components/sections/trust/TrustPage";
import SectionHeading from "@/components/ui/SectionHeading";
import Sheet from "@/components/ui/Sheet";
import { contactEmail, contactHref, container, type } from "@/lib/site";

type Item = { label: string; body: ReactNode };
type Topic = { id: string; title: string; art?: ReactNode; items: readonly Item[] };

const topics: readonly Topic[] = [
  {
    id: "storage",
    title: "Data storage",
    art: <NetworkFeed />,
    items: [
      {
        label: "Where data lives",
        body: "On Amazon Web Services, in one region, US East (Northern Virginia). Backups stay in the same region.",
      },
      {
        label: "What is stored",
        body: "Patient records sit in an Amazon Aurora database. Home exercise videos and patient documents sit in Amazon S3.",
      },
      {
        label: "Private network",
        body: "The database sits in a private network with no route to or from the internet, and it accepts connections only from Landing’s backend.",
      },
      {
        label: "File storage",
        body: "Video and document storage is closed to public access. Uploads and downloads go through short-lived signed links.",
      },
      {
        label: "Scanning and playback",
        body: "Amazon GuardDuty scans every uploaded patient document and home exercise video for malware. Download links stay blocked until the scan comes back clean. AWS Elemental MediaConvert then makes a copy of each video that plays on phones and computers, and saves one still picture from it.",
      },
    ],
  },
  {
    id: "access",
    title: "Access controls",
    art: <LoadingDots />,
    items: [
      {
        label: "Sign-in",
        body: "Every sign-in goes through Amazon Cognito. Passwords need at least 12 characters. Two-step verification with an authenticator app is available. Landing reviewers and Landing staff with admin access must use it.",
      },
      { label: "Clinic staff", body: "Staff join by invitation only. There is no open sign-up for clinic accounts." },
      {
        label: "Patients",
        body: "Patients are added by their PT or by a surgeon, and get an email with a temporary password at the address on their record. Landing links an account to a patient only through that invited email. A surgeon sees nothing from a patient’s record until the patient approves the surgeon.",
      },
      {
        label: "Roles",
        body: "Landing’s backend checks a person’s role on every request for patient data. A PT sees the patients linked to that PT, including past patients, and single items that another PT at the clinic shares. The PT who runs the clinic’s Landing account sees every patient at the clinic. A surgeon the patient approves can see the patient’s progress but cannot open home exercise videos. The backend rejects sign-in tokens issued to a different Landing app.",
      },
      {
        label: "Landing staff",
        body: (
          <>
            Landing staff with admin access can open patient records, and videos sent from the patient website, to give support or fix a problem. The staff tools cannot open videos sent from the phone app. Landing reviewers can open videos that patients send from the patient website, as the{" "}
            <a href="/privacy#automatic-checks" className={proseLink}>privacy policy</a> explains. Landing keeps a record each time a staff member opens a patient’s record or video in the staff tools.
          </>
        ),
      },
    ],
  },
  {
    id: "encryption",
    title: "Encryption",
    art: <EncryptionLock />,
    items: [
      { label: "In storage", body: "Patient records, videos, and documents are encrypted in storage." },
      {
        label: "Connections into Landing",
        body: "Browsers and apps connect to Landing over HTTPS. File storage refuses requests that don’t use HTTPS.",
      },
      { label: "Database connections", body: "The database refuses any connection that isn’t encrypted." },
    ],
  },
  {
    id: "retention",
    title: "Retention and deletion",
    items: [
      {
        label: "Backups",
        body: "The database is backed up automatically, with 35 days of history. Deletion protection keeps the database from being removed by mistake.",
      },
      {
        label: "File versions",
        body: "Storage keeps earlier versions of each video and document for 35 days, unless a deletion request removes the earlier versions sooner.",
      },
      {
        label: "When your clinic leaves",
        body: "When the agreement with Landing ends, we return or delete your clinic’s data as your clinic directs, within 30 days after your clinic tells us which. If your clinic gives no instruction, we return the data and delete the active copies within 30 days after the agreement ends. Backups age out after that.",
      },
      {
        label: "Audit log",
        body: "AWS CloudTrail records every upload, download, and deletion of a patient document or home exercise video, and Landing keeps those records for at least six years. CloudTrail can show whether a record was changed after it was written.",
      },
    ],
  },
  {
    id: "agreements",
    title: "Agreements",
    art: <IngestionToAws video={{ src: "/security/ingestion.mp4", poster: "/security/ingestion.jpg" }} />,
    items: [
      {
        label: "AWS",
        body: "Landing has a Business Associate Agreement with AWS that covers Landing’s AWS accounts. It is an agreement between Landing and AWS, not between AWS and your clinic.",
      },
      { label: "Your clinic", body: "For the agreement Landing signs with your clinic, ask us during your security review." },
    ],
  },
  {
    id: "report",
    title: "Report a security problem",
    items: [
      {
        label: "Where to report",
        body: (
          <>
            Landing receives reports of security problems by email at{" "}
            <a href={contactHref} className={proseLink}>
              {contactEmail}
            </a>
            .
          </>
        ),
      },
      {
        label: "What to include",
        body: "A useful security report names the affected page or app, the steps that show the problem, and the date the problem appeared.",
      },
      {
        label: "What to leave out",
        body: "Security reports should leave out patient names, patient videos, and any other patient information.",
      },
    ],
  },
];

// Four cells sit in one row on wide screens; otherwise three per row, centered so a short last row reads as intended.
const cellWidth = (count: number) =>
  `w-full rounded-3xl bg-white md:w-[calc((100%-1rem)/2)] ${count === 4 ? "lg:w-[calc((100%-3rem)/4)]" : "lg:w-[calc((100%-2rem)/3)]"}`;

export default function SecuritySection() {
  return (
    <>
      <section className={`${container} pt-16 pb-16 sm:pt-24 lg:pt-28 lg:pb-20`}>
        <SectionHeading
          as="h1"
          align="center"
          title="How Landing protects patient data"
          lead="The controls on this page run in Landing’s production environment, the live system for clinics and patients."
        />
      </section>

      <Sheet tone="tint" round="top" className="flex flex-col gap-20 lg:gap-28">
        {topics.map(({ id, title, art, items }) => {
          const cell = cellWidth(items.length + (art ? 1 : 0));
          return (
            <section key={id} id={id} aria-labelledby={`${id}-title`} className="scroll-mt-24">
              <div className="text-center">
                <h2 id={`${id}-title`} className={type.h2}>{title}</h2>
              </div>
              <div className="mt-10 flex flex-wrap justify-center gap-4">
                {art && (
                  <div aria-hidden className={`${cell} flex h-40 items-center justify-center overflow-hidden p-3 sm:h-56 md:h-auto md:min-h-56`}>
                    {art}
                  </div>
                )}
                {items.map(({ label, body }) => (
                  <div key={label} className={`${cell} p-6 sm:p-8`}>
                    <h3 className={type.h3}>{label}</h3>
                    <p className={`${type.body} mt-3`}>{body}</p>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </Sheet>

      <Sheet round="top" id="reviews" className="flex flex-col items-center">
        <SectionHeading
          title="Start your security review"
          lead="Our founders handle security questionnaires and reviews directly. Email us to start one, and send your questionnaire along."
        />
        <ButtonLink href={contactHref} variant="primary" className="mt-8">Email us</ButtonLink>
      </Sheet>
    </>
  );
}
