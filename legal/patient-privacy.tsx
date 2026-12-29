import type { Policy } from "@/components/sections/trust/PolicyPage";
import { Email, proseLink } from "@/components/sections/trust/TrustPage";

export const patientPrivacy: Policy = {
  title: "Patient privacy policy",
  description: "What the Landing phone app collects from patients, who can see it, how long Landing keeps it, and how to delete it.",
  lead: "This policy covers the Landing phone app. Landing Health, Inc. makes the app for physical therapy clinics and their patients. In this policy, “we” means Landing Health, Inc., “you” means the patient, and “PT” means physical therapist.",
  meta: "Updated December 29, 2026",
  parts: [
    {
      id: "app",
      title: "What the app does",
      scope: "What the app is for, and who can use it.",
      rows: [
        { label: "The app", body: "Your PT writes your exercise plan, and the app shows you the plan. You record videos of your exercises and send them to your PT. Your PT watches the videos and writes back to you." },
        { label: "Who can use it", body: "You need an invitation from your physical therapy clinic or your surgeon. There is no open sign-up." },
        {
          label: "The patient website",
          body: (
            <>
              Landing also has a patient website, which you open in a web browser. We handle videos from the patient website in a different way. Our software can check those videos, and our staff can review them. Our company privacy policy explains the{" "}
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
        { label: "Account details", body: "Your name, email address, date of birth, language, time zone, and clinic. Your clinic can add a medical record number." },
        { label: "Exercise videos", body: "The videos you record in the app. The app does not record sound." },
        { label: "Health information", body: "Your injury, your exercise plan, the exercises you finish, and the time you start and finish each session. Your ratings for pain, soreness, and difficulty. Your answers to health questionnaires. Documents that your care team adds." },
        { label: "Messages and notes", body: "Messages between you and your PT, notes you add to a video, and which messages have been read." },
        { label: "Your agreement to our terms", body: "Before you use the app, we check whether you are 18 or older. We use the date of birth from your clinic, or we ask you. We keep a record of who agreed to our terms, which version they agreed to, and when. If you are under 18, the record holds the full name of the parent or guardian who agreed. It also says whether that person is your parent or your legal guardian." },
        { label: "Technical records", body: "When your phone contacts our servers, we record the time, your account ID, your IP address, and what the app asked for. An IP address is the number that identifies an internet connection." },
        { label: "What stays on your phone", body: "A video that has not been sent yet stays on your phone. The app deletes it after 14 days, or when you sign out." },
        { label: "Your phone’s permissions", body: "The app asks to use your camera. It does not ask for your microphone, your location, your contacts, or your photos." },
      ],
    },
    {
      id: "use",
      title: "How we use it",
      scope: "What we do with your information, and what we do not do with it.",
      rows: [
        { label: "Your care", body: "We use your information to show your exercise plan, send your videos and messages to your PT, and show your progress to you and your PT." },
        { label: "Videos from the phone app", body: "We send the video to your PT. No software checks how you move in the video. Our staff do not review the video before your PT sees it. We do not use the video to train computer models." },
        { label: "Virus scan and playback", body: "Amazon Web Services (AWS) scans every video for viruses. It also makes a copy that plays on phones and computers, and saves one still picture from the video. These steps do not check how you exercise." },
        { label: "Support and repairs", body: "Our staff may open your information, such as your messages and your plan, to answer a support request or fix a problem. Our staff tools cannot open a video that you send from the phone app. The engineers who run our storage and database still could." },
        { label: "Security and billing", body: "We use technical records to protect accounts. Clinics pay us for the app, so we count the patients who are active at each clinic. You pay us nothing." },
        { label: "No ads and no sale", body: "We do not sell your information, show ads, or track you across other companies’ apps and websites." },
      ],
    },
    {
      id: "shared",
      title: "Who can see it",
      scope: "Every group of people, and the one hosting company, that can reach your information.",
      rows: [
        { label: "PTs at your clinic", body: "Your PTs can see your information, including a PT who has moved you to a list of past patients. The PT who owns your clinic’s account can see every patient at the clinic. Your PT can also share one item with another PT at your clinic, such as a video or your chat." },
        { label: "Your surgeon", body: "A surgeon sees your information only after you approve the surgeon. The surgeon can then see your injury, progress, ratings, questionnaire scores, plan changes, care documents, and what your PT writes to the surgeon about you. If you also send videos from the patient website, the surgeon can see movement measurements from those videos and exercise mistakes that your PT confirmed. The surgeon cannot open your videos." },
        { label: "Our staff", body: "Some of our staff can open patient information, including messages, for support and repairs. Our staff tools cannot open a video that you send from the phone app. The engineers who run our storage and database still could. We keep a record each time one of our staff opens your patient record in our staff tools." },
        { label: "Amazon Web Services", body: "AWS stores your information on servers in the United States and sends our account emails. AWS has signed a contract with us, called a Business Associate Agreement, that requires AWS to protect health information." },
        { label: "When the law requires it", body: "We share information if the law requires us to." },
      ],
    },
    {
      id: "kept",
      title: "How long we keep it",
      scope: "When we delete your information, and which records stay after that.",
      rows: [
        { label: "While you use Landing", body: "We keep your information while your clinic uses Landing for your care, unless you delete your account first." },
        { label: "If you delete your account", body: "Open Account in the app and choose Delete account. We then delete your account, videos, messages, ratings, and questionnaire answers. This usually takes several hours. Our backup copies are gone within 35 days after that." },
        { label: "If your clinic leaves Landing", body: "We delete your information within 30 days. Our backup copies are gone within 35 days after that." },
        { label: "Technical records", body: "We delete records of requests to our servers, including IP addresses, within 13 months." },
        { label: "Records that stay", body: "Some records stay after we delete your account. We keep the record of who opened your information for at least 6 years. We keep proof that you, or a parent or guardian, agreed to our terms, with the version and the dates but without the parent or guardian’s name. We also keep a record of the deletion, and the patient counts behind your clinic’s bills." },
        { label: "Your clinic’s records", body: "Your clinic keeps its own medical records. Deleting your Landing account does not delete them." },
      ],
    },
    {
      id: "choices",
      title: "Your choices",
      scope: "How to see, correct, or delete your information, and the rules for patients under 18.",
      rows: [
        { label: "See or correct your information", body: <>Ask your clinic for a copy of your information, or for a correction. If you email us at <Email />, we pass your request to your clinic.</> },
        { label: "Stop recording", body: "You can turn off the app’s camera access in your phone’s settings at any time." },
        { label: "Withdraw your agreement", body: "To withdraw your agreement to our terms, delete your account in the app." },
        { label: "Patients under 18", body: "If you are under 18, a parent or legal guardian must agree to our terms before you can use the app. Your parent or guardian can make any request on this page for you, including a request to delete your account." },
      ],
    },
    {
      id: "contact",
      title: "Security, changes, and contact",
      scope: "How we protect your information, and how to reach us.",
      rows: [
        { label: "Security", body: "Your information is encrypted when the app sends it and when we store it. Encrypted means scrambled so that only someone with the key can read it." },
        { label: "Health privacy law", body: "We handle your information for your clinic or surgeon under HIPAA, the United States health privacy law. Your clinic’s own privacy notice explains how the clinic uses your medical records." },
        { label: "Changes to this policy", body: "If we change this policy, we put the new version on this page with a new date." },
        { label: "Contact us", body: <>Landing Health, Inc. Email <Email /> with any question about your privacy.</> },
      ],
    },
  ],
};
