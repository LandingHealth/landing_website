import type { Policy, PolicyPart } from "@/components/sections/trust/PolicyPage";
import { Email, proseLink } from "@/components/sections/trust/TrustPage";
import { type } from "@/lib/site";

const list = "list-disc space-y-2 pl-5";

const website: PolicyPart = {
  id: "website",
  title: "This website",
  scope: "What this marketing website collects when you visit it, apply for a job, or book a demo.",
  rows: [
    {
      label: "No accounts",
      body: "This website has no sign-in and no accounts. You can read every page without telling us who you are.",
    },
    {
      label: "Hosting",
      body: "Vercel hosts this website.",
    },
    {
      label: "Analytics",
      body: (
        <div className="space-y-4">
          <p>
            This website uses PostHog to measure which pages visitors open, what visitors click, how fast pages load, and which errors occur. Session recording is turned off.
          </p>
          <p>
            A visitor’s browser sends the analytics data to <code className={`${type.small} font-mono`}>/ingest</code> on this website’s own address, and the website passes the data to PostHog’s US servers. PostHog keeps an anonymous identifier in a cookie and in local storage in the visitor’s browser to tell repeat visits apart. This website does not send PostHog a visitor’s name or email.
          </p>
          <p>
            PostHog does not start when a patient opens the <a href="/patient-privacy" className={proseLink}>patient privacy policy</a>, the <a href="/patient-terms" className={proseLink}>patient terms</a>, the <a href="/support" className={proseLink}>support page</a>, or this policy from the Landing Health phone app.
          </p>
        </div>
      ),
    },
    {
      label: "Job applications",
      body: (
        <>
          The careers form asks for your full name, your email address, what interests you about Landing, your availability, and optionally your resume. When you send it, the site adds your answers and the time you sent them as a row in a Google Sheet the Landing team uses to review applications. A resume you upload is saved to a Google Drive folder that only the team can open, and the row links to it. To have your application deleted, email <Email />.
        </>
      ),
    },
    {
      label: "Booking a demo",
      body: "Book a demo opens our scheduling page on Calendly, a separate service. What you enter there goes to Calendly, and Calendly’s own privacy policy applies to it.",
    },
  ],
};

const patientData: PolicyPart = {
  id: "patient-data",
  title: "Patient and clinic data in Landing",
  scope: "The patient records, exercise videos, documents, and messages that clinics and patients store in Landing.",
  rows: [
    {
      label: "The phone app and the patient website",
      body: (
        <>
          Patients use Landing in one of two ways. The Landing Health phone app has its own <a href="/patient-privacy" className={proseLink}>patient privacy policy</a>. The patient website opens in a web browser and shows each patient a consent page before the patient records. The next part of this policy covers the automatic checks on the patient website.
        </>
      ),
    },
    {
      label: "Where it is stored",
      body: "On Amazon Web Services (AWS) in the US East (Northern Virginia) region, under Landing’s Business Associate Agreement with AWS.",
    },
    {
      label: "Virus scan and playback",
      body: "AWS scans every video for viruses. It also makes a copy that plays on phones and computers, and saves one still picture from the video.",
    },
    {
      label: "Encryption",
      body: "Patient records, videos, and documents are encrypted in storage. Browsers and apps connect to Landing over HTTPS.",
    },
    {
      label: "Who can see it",
      body: (
        <ul className={list}>
          <li>A physical therapist (PT) sees the patients linked to that PT, including past patients, and single items that another PT at the clinic shares. The PT who runs the clinic’s Landing account sees every patient at the clinic.</li>
          <li>
            A surgeon sees nothing until the patient approves the surgeon. The surgeon then sees the patient’s injury, progress, ratings of pain, soreness and difficulty, questionnaire scores, skipped exercises and the reasons, plan changes, surgeon reports, referrals, knee movement measurements, exercise mistakes the PT confirmed, and the messages and notes PTs write for surgeons. A surgeon cannot open exercise videos.
          </li>
          <li>Landing staff with admin access can open patient records, and videos sent from the patient website, to give support or fix a problem. Landing’s staff tools cannot open videos sent from the phone app. A few engineers who run the storage and database could still reach those files, for example to repair the system. Landing keeps a record each time a staff member opens a patient’s record or video in the staff tools.</li>
          <li>Landing reviewers can open videos from the patient website, as the next part explains.</li>
        </ul>
      ),
    },
    {
      label: "Text messages",
      body: (
        <>
          Landing Health does not send text reminders to patients yet. When the reminders start, a patient can choose on the patient website to give Landing Health a mobile number for them. Landing Health will use the number only to send the reminders, through AWS and the patient’s mobile carrier. Landing Health does not share mobile numbers, text message opt-in data, or consent with third parties or affiliates for marketing or promotional purposes. See the{" "}
          <a href="/terms" className={proseLink}>
            text message terms
          </a>
          .
        </>
      ),
    },
    {
      label: "Deleting data",
      body: (
        <>
          A patient can delete an account from Account in the phone app or on the patient website. To ask Landing to delete other patient or clinic data, email <Email />. Backup copies and earlier file versions are gone within 35 days after a deletion.
        </>
      ),
    },
    {
      label: "Service providers",
      body: "Landing signs a Business Associate Agreement with your clinic. Schedule 1 of that agreement names Amazon Web Services (AWS), which runs Landing’s servers and stores patient data for Landing. Google hosts Landing’s email. If an email to Landing contains patient information, Google stores that email.",
    },
    {
      label: "When a clinic leaves",
      body: (
        <>
          When a clinic’s agreement with Landing ends, Landing returns or deletes the clinic’s data as the clinic directs, within 30 days after the clinic tells Landing which. If the clinic gives no instruction, Landing returns the data and deletes the active copies within 30 days after the agreement ends. The{" "}
          <a href="/security#retention" className={proseLink}>
            Security page
          </a>{" "}
          says how long backups last.
        </>
      ),
    },
  ],
};

const automaticChecks: PolicyPart = {
  id: "automatic-checks",
  title: "Automatic checks on the patient website",
  scope: "How software and Landing staff check the videos that patients send from the patient website.",
  rows: [
    {
      label: "Which videos",
      body: "This part covers videos that patients send from the Landing patient website, which opens in a web browser. Landing does not run these checks on videos sent from the phone app, and does not use videos sent from the phone app to train models.",
    },
    {
      label: "What the software does",
      body: "For some exercises, computer models find the patient’s body position in the video, measure the movement, count the repetitions, and look for common exercise mistakes. This is a form of artificial intelligence (AI).",
    },
    {
      label: "Which models",
      body: "Three models made by other organizations find the person, the camera angle, and the body position in the video. They are RTMDet, MoGe‑2, and SAM 3D Body. Exercise models made by Landing then look for mistakes. All of these models run on Landing’s own servers at AWS, and Landing does not send patient videos to outside AI companies. While a patient sets up the camera, a small position model also runs inside the patient’s own browser to help place the camera.",
    },
    {
      label: "Staff review",
      body: "A Landing reviewer checks each video from the patient website, and each possible mistake in it, before the PT sees the video. The PT sees the measurements from an evaluation video at once.",
    },
    {
      label: "What the results mean",
      body: "The checks can miss a mistake or report one that is not there. The PT decides what a result means for the patient’s care.",
    },
    {
      label: "Turning the checks off",
      body: "The checks are optional. A patient can turn them off in Account on the patient website. The PT can still watch the videos.",
    },
    {
      label: "Training the models",
      body: "Landing uses a patient’s videos to improve its models only if the patient is 18 or older and gives separate permission. The setting for that permission is not available to patients yet.",
    },
  ],
};

const google: PolicyPart = {
  id: "google",
  title: "Google connections in the admin dashboard",
  scope: "Data Landing gets from your Google account when you connect Google Calendar or Google Drive to the Landing admin dashboard.",
  updated: "Updated December 31, 2026",
  rows: [
    {
      label: "About this part",
      body: "People who use the Landing admin dashboard can connect their Google Calendar to it and add files from Google Drive to tasks and notes. The production dashboard does not offer the Google Calendar connection or Google Drive files yet. This part covers only the data Landing gets from your Google account through the admin dashboard.",
    },
    {
      label: "What Landing reads from Google",
      body: (
        <ul className={list}>
          <li>Your Google account’s email address and account ID, so Landing knows which account is connected.</li>
          <li>
            Events on your primary Google calendar. Google’s permission covers every calendar you own, but Landing reads only your primary calendar. Landing shows these events on your Landing calendar, and only you see them there. Landing doesn’t store these events. It reads them from Google when you open the calendar.
          </li>
          <li>
            Google Drive files you pick. Landing can open only the files you choose in Google’s file picker, not the rest of your Drive.
          </li>
        </ul>
      ),
    },
    {
      label: "What Landing adds to Google",
      body: (
        <div className="space-y-4">
          <p>
            When you connect, Landing copies every event you own on the Landing calendar into your primary Google calendar, past events included. It leaves out rejected events. While your Google connection works, Landing keeps the copies up to date. It sends each event’s title, its dates and times, and its status, which is tentative while the event is pending and confirmed once it’s approved. It also tags each copy so it can find it later. Landing never adds another person’s events, and it removes an event from Google when the event is rejected or deleted in Landing.
          </p>
          <p>
            Landing reads back the events it added so it can keep them in sync. If you delete one of them in Google, Landing adds it back. If you change its title, times, or status in Google, Landing overwrites your change the next time the event changes in Landing. To change or remove an event, change it in Landing.
          </p>
          <p>
            Event titles go to Google exactly as you type them, so keep patient names out of them. The connections to Google Calendar and Google Drive don’t send clinic, therapist, or patient records to Google.
          </p>
        </div>
      ),
    },
    {
      label: "How Landing uses Drive files",
      body: (
        <div className="space-y-4">
          <p>
            On a task, the file you pick becomes the task’s link. Landing saves the link and doesn’t change who can open the file in Drive.
          </p>
          <p>
            On a note, your browser downloads the file you pick and attaches a copy to the note, the same way it attaches a file from your computer. Google Docs, Sheets, and Slides are saved as PDFs. Landing scans each copy for malware.
          </p>
          <p>The permission Google gives for Drive stays in your browser. Landing’s servers never receive it.</p>
        </div>
      ),
    },
    {
      label: "Where Landing keeps your data",
      body: (
        <div className="space-y-4">
          <p>
            Landing stores your connection details in its database. They are your Google email address and account ID, the token Google issues when you connect, the permissions you granted, the connection’s status, the time you connected, and the time its status last changed. Landing encrypts the token before it stores it. Copies of Drive files are stored with the note’s other attachments.
          </p>
          <p>Landing’s database and file storage run on Amazon Web Services in the US East (Northern Virginia) region.</p>
        </div>
      ),
    },
    {
      label: "Who can see it",
      body: (
        <div className="space-y-4">
          <ul className={list}>
            <li>Only you see your Google Calendar events in Landing.</li>
            <li>Anyone you share your Google calendar with can see the events Landing adds to it.</li>
            <li>
              Anyone who can open a note in Landing can see the Drive files attached to it. Anyone who can open a task can see its Drive link, and the link opens the file only for people Drive already allows.
            </li>
          </ul>
          <p>Landing doesn’t sell Google user data, use it for ads, or use it to train AI models.</p>
        </div>
      ),
    },
    {
      label: "How long Landing keeps it",
      body: (
        <div className="space-y-4">
          <p>Landing keeps your connection details until it finishes disconnecting Google, as the next section explains.</p>
          <p>
            A copy of a Drive file stays on its note until someone removes it, and a task keeps its Drive link until someone changes it. Disconnecting Google doesn’t remove either one.
          </p>
          <p>Deleted data can stay in Landing’s database backups for up to 35 days, and earlier versions of files can stay in storage for up to 35 days.</p>
        </div>
      ),
    },
    {
      label: "Disconnect and delete your data",
      body: (
        <div className="space-y-4">
          <p>
            To disconnect, open the Calendar page in the Landing admin dashboard and click Disconnect. The dashboard shows Google as disconnected right away, and Landing finishes in the background. It deletes the events it added to your calendar, revokes its access with Google, and then deletes your connection details. If Landing can’t reach Google, or Google refuses to delete the events, Landing keeps trying for 24 hours after you disconnect. After that, it revokes its access anyway and leaves the remaining events in your calendar. Your connection details stay in Landing’s database until the revoke goes through, and Landing retries the revoke until then. Ending your admin access works the same way.
          </p>
          <p>
            Landing can’t reach your calendar after you remove its access from your Google Account, as Google’s help page on{" "}
            <a href="https://support.google.com/accounts/answer/13533235" className={proseLink}>
              managing third-party access
            </a>{" "}
            explains. While Google lists Landing’s app as in testing, Google also ends Landing’s access 7 days after you connect. In both cases the dashboard asks you to reconnect, and the events Landing added stay in your calendar. To have Landing remove them, reconnect and then disconnect, or delete them in Google. If you connect a different Google account, Landing deletes the events it added to the first account, if it can still reach that calendar, and revokes its access there.
          </p>
          <p>
            To delete a copy of a Drive file, remove it from the note. Landing then deletes the file, but it keeps a record of the file’s name and who removed it. To remove a Drive link, edit the task. A recurring task copies its link into each new occurrence, so remove the link from each occurrence that has it.
          </p>
          <p>
            For privacy questions, or to ask Landing to delete any other data it holds from your Google account, email <Email />.
          </p>
        </div>
      ),
    },
    {
      label: "Google’s user data policy",
      body: (
        <>
          {"Landing's use and transfer to any other app of information received from Google APIs will adhere to the "}
          <a href="https://developers.google.com/terms/api-services-user-data-policy" className={proseLink}>
            Google API Services User Data Policy
          </a>
          {", including the Limited Use requirements."}
        </>
      ),
    },
  ],
};

export const privacy: Policy = {
  title: "Privacy policy",
  description: "How Landing Health handles data from this website, patient and clinic data in Landing, automatic checks on the patient website, and Google connections in the admin dashboard.",
  lead: "Landing Health, Inc. runs this website, the Landing Health phone app, and the Landing websites for physical therapy clinics and their patients. Each part of this policy says what it covers.",
  meta: "Updated December 31, 2026",
  parts: [
    website,
    patientData,
    automaticChecks,
    google,
    {
      id: "contact",
      title: "Contact",
      scope: "Who to ask about this policy or your data.",
      rows: [{ label: "Email", body: <>Landing Health, Inc. Email <Email /> with a question about any part of this policy, or with a request about your data.</> }],
    },
  ],
};
