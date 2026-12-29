import type { Policy } from "@/components/sections/trust/PolicyPage";
import { Email, proseLink } from "@/components/sections/trust/TrustPage";

export const support: Policy = {
  title: "Patient support",
  description: "Help for patients with signing in, recording exercises, sending videos, messages, and deleting an account in the Landing app.",
  lead: "Help with the Landing app, for patients of physical therapy clinics.",
  parts: [
    {
      id: "contact",
      title: "Contact",
      scope: "Who to contact about the app, about your care, and in an emergency.",
      rows: [
        { label: "Help with the app", body: <>Email <Email />. Tell us what went wrong, but leave out details about your health.</> },
        { label: "Questions about your care", body: "Contact your physical therapist (PT) or your clinic about an exercise, pain, or your plan." },
        { label: "Emergencies", body: "Call 911. Do not use the app or email in an emergency." },
      ],
    },
    {
      id: "help",
      title: "Common questions",
      scope: "Signing in, recording an exercise, and sending a video.",
      rows: [
        { label: "How do I get an account?", body: "Your PT or your surgeon invites you, and we email you a temporary password. If you have no invitation, ask your clinic to send one." },
        { label: "I cannot sign in", body: "Use the email address that received the invitation. If you forgot your password, choose the forgotten password link on the sign-in page." },
        { label: "The camera does not open", body: "Open your iPhone’s Settings, choose Landing, and turn on Camera." },
        { label: "My video has not been sent", body: "Connect your phone to the internet and open the app. The app sends saved videos on its own. If a video shows Try again, choose it. Your phone deletes an unsent video after 14 days, or when you sign out." },
        { label: "How do I report a message?", body: <>Choose Report under the message in the app. You can also email <Email /> with the name of the person who sent the message and the date it was sent.</> },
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
