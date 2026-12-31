import type { Policy } from "@/components/sections/trust/PolicyPage";
import { PatientSupportEmail, proseLink } from "@/components/sections/trust/TrustPage";

export const patientPrivacy: Policy = {
  title: "Patient privacy policy",
  description: "What the Landing Health phone app collects from patients, who can see it, how long we keep it, and how to delete it.",
  lead: "This policy covers the Landing Health phone app. The app is for patients who have an invitation from their physical therapy clinic or surgeon. In this policy, “we” means Landing Health, Inc., “you” means the patient, and “PT” means physical therapist.",
  meta: "Effective December 31, 2026",
  parts: [
    {
      id: "app",
      title: "What the app does",
      scope: "What the app is for, and who can use it.",
      rows: [
        { label: "The app", body: "Your PT writes your exercise plan, and the app shows you the plan. You record videos of your exercises and send them to your PT. Your PT watches the videos and writes back to you." },
        { label: "Who can use it", body: "The app is only for patients who have an invitation from their clinic or surgeon. It is not a do-it-yourself exercise program, and there is no open sign-up." },
        { label: "Age", body: "Children under 13 may not use the app. If you are 13 to 17, a parent or legal guardian must agree to our terms before you can use it." },
        {
          label: "The patient website",
          body: (
            <>
              We also have a website for patients, which opens in a web browser. On that website, software can check exercise videos for common mistakes, and our staff can watch the videos. Videos that you send from the phone app do not go through those checks. Our company privacy policy explains the{" "}
              <a href="/privacy#automatic-checks" className={proseLink}>automatic checks on the patient website</a>.
            </>
          ),
        },
      ],
    },
    {
      id: "collected",
      title: "What we collect",
      scope: "The information that you, your clinic, and your phone give us.",
      rows: [
        { label: "Account details", body: "Your name, email address, date of birth, time zone, and clinic. Your clinic can add a medical record number." },
        { label: "Exercise videos", body: "The videos you record in the app. The app does not record sound." },
        { label: "Your plan and sessions", body: "Your injury, your exercise plan, and the time you start and finish each session. For each exercise, the sets, repetitions, time, and weight that you enter, or the reason you skipped it." },
        { label: "Your answers about your health", body: "Your ratings for pain, soreness, and difficulty. Your answers to health questionnaires, which can ask about pain and disability." },
        { label: "What your care team adds", body: "Documents, notes about your care, and body scans. A body scan is a set of body measurements, such as your weight, body fat, and posture. Your PT takes the scan at the clinic. The app does not take it. Your PT can also log a call with you, with the date, the length, and a note. We record when your PT reviews your videos and about how long each review takes." },
        { label: "Messages and notes", body: "Messages between you and your PT, and the notes you write about a session or an exercise. We record which messages and comments from your PT you have read." },
        { label: "Reports and blocks", body: "If you report a PT’s message or comment, we keep the report, the reason you choose, and any note you add. If you block a PT, we keep a record of the block." },
        { label: "Your agreement to our terms", body: "Before you use the app, we check whether you are 18 or older, 13 to 17, or under 13. We use the date of birth from your clinic, or we ask you. Where the law requires it, the app also asks your iPhone for your age range and uses it only to apply these age rules. We do not store the age range, and we do not share it except as the law requires. We keep a record of who agreed to our terms, which version they agreed to, and when. If you are under 18, the record holds the full name of the parent or guardian who agreed. It also says whether that person is your parent or your legal guardian." },
        { label: "Technical records", body: "When your phone contacts our servers, we record the time, your account ID, your IP address, the country of your internet connection, the kind of app or browser and device, and what the app asked for. An IP address is the number that identifies an internet connection." },
        { label: "Sign-in history", body: "Each time you sign in, we record the time, your IP address, the kind of device, and the city and country of your internet connection." },
        { label: "What stays on your phone", body: "A video that has not been sent yet stays on your phone. If you choose Sign out, the app deletes it. If the video is still there after 14 days, the app deletes it the next time you open the app. If you answer “Under 13”, your phone keeps that answer, so the app stays closed. If you choose Sign out, the app deletes the answer." },
        { label: "Your phone’s permissions", body: "The app asks to use your camera. It does not ask for your microphone, your contacts, your photos, or your phone’s location." },
      ],
    },
    {
      id: "use",
      title: "How we use it",
      scope: "What we do with your information, and what we do not do with it.",
      rows: [
        { label: "Your care", body: "We use your information to show your exercise plan, send your videos and messages to your PT, and show your progress to you and your PT. We use your time zone to know what day it is for you, so your sessions and questionnaires are due on the right day. Simple fixed rules point out high or rising pain, soreness, and difficulty scores to your PT or surgeon." },
        { label: "Videos from the phone app", body: "We send your video to your PT. No software checks how you move in it, and our staff do not review it. We do not use it to train artificial intelligence (AI) or any other software." },
        { label: "Virus scan and playback", body: "Amazon Web Services (AWS), the company that runs our servers, scans every video for viruses. AWS also makes a copy that plays on phones and computers, and saves one still picture from the video as a preview. These steps do not check how you exercise." },
        { label: "Word check", body: "Before a message or a video comment is sent, software compares it with a simple word list. If the software finds an insult, a slur, a threat, or sexual abuse, the message or comment is not sent. The word list is not AI." },
        { label: "Reports", body: "When you report a PT’s message or comment, our team gets an alert and uses the report to look into the problem." },
        { label: "Support and repairs", body: "We use your information to answer your support requests and to fix problems." },
        { label: "Security", body: "We use technical records and your sign-in history to protect your account, for example when someone else tries to sign in to it." },
        { label: "Billing", body: "You pay us nothing. Clinics pay us for the app. To bill a clinic, we list which of its patients were active each month. We also estimate what your clinic could bill for remote care each month, based on the days you finish a session. The person who runs your clinic’s Landing Health account sees the estimate in total and for each PT, without patient names." },
        { label: "No ads and no sale", body: "We do not sell your information or show ads. Neither we nor any other company uses information from the app to track you across other companies’ apps and websites for advertising." },
      ],
    },
    {
      id: "shared",
      title: "Who can see it",
      scope: "The people and companies that can reach your information.",
      rows: [
        { label: "PTs at your clinic", body: "Every PT at your clinic who has you as a patient in Landing Health can see your information. This includes a PT who treated you in the past. The PT who runs your clinic’s Landing Health account can see every patient at the clinic. Your PT can also share one item with another PT at your clinic, such as a video or your chat." },
        { label: "A PT you report or block", body: "We do not tell a PT that you reported them, and no PT can read your reports. A PT you block can still see your messages, your plan, and your videos. That PT learns that you blocked them." },
        {
          label: "Your surgeon",
          body: (
            <>
              A surgeon sees your information only after you approve the surgeon. The surgeon can then see your injury, progress, ratings, questionnaire scores, knee measurements, how often you skipped exercises and why, plan changes, care documents, and what your PT writes to the surgeon about you. The surgeon cannot open your videos or your messages with your PT. If you also use the patient website, the surgeon can see more. Our company privacy policy lists{" "}
              <a href="/privacy#patient-data" className={proseLink}>what a surgeon can see</a>.
            </>
          ),
        },
        { label: "Our staff", body: "Some of our staff can open patient information, including messages and reports. They do this to answer support requests, look into reports, and fix problems. Our staff tools cannot open a video that you send from the phone app. A few engineers who run our storage and database could still reach the file, for example to repair the system. We keep a record each time one of our staff opens your patient record in our staff tools." },
        { label: "Amazon Web Services", body: "AWS stores your information on servers in the United States and sends our account emails. AWS has signed a contract with us that requires AWS to protect health information. AWS gives your information the same or equal protection as this policy describes." },
        { label: "Google", body: "Google hosts our email. The app does not send your information to Google. If you email us, Google stores your message, so leave out details about your health. If a security check finds a problem with one of your files, our team gets an email alert. The alert can show ID numbers for you and the file, and what the check found, but not your name." },
        { label: "When the law requires it", body: "We share information if the law requires us to." },
      ],
    },
    {
      id: "kept",
      title: "How long we keep it",
      scope: "When we delete your information, and which records stay after that.",
      rows: [
        { label: "While you use the app", body: "We keep your information while your clinic uses Landing Health for your care, unless you delete your account first." },
        { label: "If you delete your account", body: "Open Account in the app and choose Delete account. We then delete your account, videos, messages, ratings, questionnaire answers, body scans, reports, and blocks from Landing. This usually takes several hours. Our backup copies are gone within 35 days after that." },
        { label: "If your clinic leaves Landing Health", body: "If your clinic leaves Landing Health, we return or delete your information as your clinic directs, within 30 days after your clinic tells us which. If your clinic does not tell us, we return the information to your clinic and delete our active copies within 30 days after its agreement with us ends. Our backup copies are gone within 35 days after that." },
        { label: "Technical records", body: "We delete our own records of requests to our servers within 13 months." },
        { label: "Sign-in history", body: "AWS keeps your sign-in history for 2 years." },
        { label: "Security log", body: "AWS also logs each sign-in, and each time a video or document is sent or opened. The log includes the IP address. We keep it for at least 6 years, even if you delete your account." },
        {
          label: "Other records that stay",
          body: (
            <div className="space-y-2">
              <p>We also keep these records after we delete your account. Where no time is given below, we keep the record only as long as we need it for security, billing, legal, or clinic record purposes.</p>
              <ul className="list-disc space-y-2 pl-5">
                <li>The record of who opened your information. We keep it for at least 6 years.</li>
                <li>Proof that you, or a parent or guardian, agreed to our terms. The proof has the version and the dates, but not the parent or guardian’s name.</li>
                <li>A log of actions on your account, such as when you approved a surgeon, reported a message, or blocked a PT. The log has dates, ID numbers, and the reason for a report. It does not have your note or the message.</li>
                <li>A record of each time we gave your information to someone outside your care, if that happened.</li>
                <li>A record of the deletion.</li>
                <li>A list of the months when we billed your clinic for you. The list shows an ID number, not your name.</li>
                <li>Text and files about you outside your own record that our staff or a PT added, such as a staff note, a task, or a support ticket. The text and files stay until a person removes them.</li>
                <li>An email that you sent us, or a security alert about one of your files. These emails stay in our mailbox at Google until we delete them.</li>
                <li>Your email address, usually for a few minutes and at most for about a day after the deletion, so we can send the email that confirms the deletion.</li>
              </ul>
            </div>
          ),
        },
        { label: "Your clinic’s records", body: "Your clinic keeps its own medical records. Deleting your Landing Health account does not delete them." },
      ],
    },
    {
      id: "choices",
      title: "Your choices",
      scope: "How to see, correct, or delete your information.",
      rows: [
        { label: "See or correct your information", body: <>Ask your clinic for a copy of your information, or for a correction. We hold your information for your clinic, so your clinic decides on these requests. If you email us at <PatientSupportEmail />, we pass your request to your clinic.</> },
        { label: "Stop recording", body: "You can turn off the app’s camera access in your phone’s settings at any time." },
        { label: "Withdraw your agreement", body: "To withdraw your agreement to our terms, delete your account in the app." },
        { label: "Parents and guardians", body: "If you are 13 to 17, your parent or legal guardian can make any request on this page for you, including a request to delete your account." },
      ],
    },
    {
      id: "contact",
      title: "Security, changes, and contact",
      scope: "How we protect your information, and how to reach us.",
      rows: [
        { label: "Security", body: "Your information is encrypted when the app sends it and when we store it. Encrypted means scrambled so that only someone with the key can read it." },
        { label: "Health privacy law", body: "A United States law called HIPAA sets privacy rules for health information. Those rules apply to us when we handle your information for your clinic or surgeon. Your clinic’s own privacy notice explains how the clinic uses your medical records." },
        { label: "Changes to this policy", body: "If we change this policy, we put the new version on this page with a new date. If a change is significant, we also tell you in the app. If you are 13 to 17, the app asks your parent or guardian to agree again." },
        { label: "Contact us", body: <>Landing Health, Inc. Email <PatientSupportEmail /> with any question about your privacy.</> },
      ],
    },
  ],
};
