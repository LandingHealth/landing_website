import type { Policy } from "@/components/sections/trust/PolicyPage";
import { PatientSupportEmail, proseLink } from "@/components/sections/trust/TrustPage";
import { patientSupportPhone } from "@/lib/site";

export const support: Policy = {
  title: "Patient support",
  description: "Help for patients with signing in, recording exercises, sending videos, messages, and deleting an account in the Landing Health app.",
  lead: "Help with the Landing Health phone app. The app is for patients who have an invitation from their physical therapy clinic or surgeon.",
  parts: [
    {
      id: "contact",
      title: "Contact",
      scope: "Who to contact about the app, about your care, and in an emergency.",
      rows: [
        { label: "Help with the app", body: <>Email <PatientSupportEmail /> or call <a href={patientSupportPhone.href} className={proseLink}>{patientSupportPhone.label}</a>. Tell us what went wrong, but leave out details about your health.</> },
        { label: "Questions about your care", body: "Contact your physical therapist (PT) or your clinic about an exercise, pain, or your plan." },
        { label: "Emergencies", body: "Call 911. Do not use the app, email, or our support number in an emergency." },
      ],
    },
    {
      id: "help",
      title: "Common questions",
      scope: "Who can use the app, signing in, sending a video, and reporting or blocking a PT.",
      rows: [
        { label: "Who can use the app?", body: "The app is only for patients who have an invitation from their clinic or surgeon. It is not a do-it-yourself exercise program. Children under 13 may not use the app. If you are 13 to 17, a parent or legal guardian must agree to our terms before you can use it." },
        { label: "How do I get an account?", body: "Your PT or your surgeon invites you, and we email you a temporary password. If you have no invitation, ask your clinic to send one." },
        { label: "I cannot sign in", body: "Use the email address that received the invitation. If you forgot your password, choose the forgotten password link on the sign-in page." },
        { label: "The camera does not open", body: "Open your iPhone’s Settings, choose Landing Health, and turn on Camera." },
        { label: "My video has not been sent", body: "Connect your phone to the internet and open the app. The app sends saved videos on its own. If a video shows Try again, choose it. The app deletes an unsent video if you choose Sign out. It also deletes a video that is still unsent after 14 days, the next time you open the app." },
        { label: "My message has not been sent", body: "Before a message is sent, software compares it with a simple word list. If the software finds an insult, a slur, a threat, or sexual abuse, the message is not sent. Change the words and try again." },
        { label: "How do I report a PT?", body: <>In a chat, choose Report under the PT’s message. For a comment on a video, choose Report under the comment. Then choose a reason, and add a note if you want to. Your report goes to our team, and we do not tell the PT. You can also email <PatientSupportEmail />. Leave out details about your health.</> },
        { label: "How do I block a PT?", body: "Choose Block in the app. New messages, reactions, and comments from that PT stop. Older messages stay, and you can undo the block. The PT can still see your messages, your plan, and your videos, and learns that you blocked them. If you block a PT, call your clinic about your care. In an emergency, call 911." },
      ],
    },
    {
      id: "account",
      title: "Your account and privacy",
      scope: "How to delete your account, and where to read our policies.",
      rows: [
        { label: "How do I delete my account?", body: "Open Account in the app and choose Delete account. You cannot undo the deletion. Your clinic keeps its own medical records." },
        {
          label: "Our policies",
          body: (
            <>
              Read the <a href="/patient-privacy" className={proseLink}>patient privacy policy</a> and the <a href="/patient-terms" className={proseLink}>patient terms of use</a>.
            </>
          ),
        },
      ],
    },
  ],
};
