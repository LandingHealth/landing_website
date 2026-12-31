import type { Policy } from "@/components/sections/trust/PolicyPage";
import { PatientSupportEmail, proseLink } from "@/components/sections/trust/TrustPage";

export const patientTerms: Policy = {
  title: "Patient terms of use",
  description: "The terms for patients who use the Landing Health phone app with their physical therapy clinic.",
  lead: "These terms cover the Landing Health phone app. The app is for patients who have an invitation from their physical therapy clinic or surgeon. In these terms, “we” means Landing Health, Inc., “you” means the patient, and “PT” means physical therapist.",
  meta: "Updated December 31, 2026",
  parts: [
    {
      id: "app",
      title: "Who can use the app",
      scope: "What the app is for, and who can use it.",
      rows: [
        { label: "What the app does", body: "The app shows the exercise plan from your PT, sends your exercise videos to your PT, and lets the two of you write to each other." },
        { label: "Who can use it", body: "The app is only for patients who have an invitation from their clinic or surgeon. It is not a do-it-yourself exercise program." },
        { label: "Age", body: "Children under 13 may not use the app. If you are 13 to 17, a parent or legal guardian must agree to these terms for you before you can use it." },
      ],
    },
    {
      id: "care",
      title: "Your care and safety",
      scope: "What to do in an emergency, when to stop exercising, and who gives you medical advice.",
      rows: [
        { label: "Emergencies", body: "Do not use the app in an emergency. Call 911. Nobody watches videos or messages for emergencies, and your PT may take days to see them." },
        { label: "When to stop", body: "Stop exercising if you have new or worse pain, numbness, dizziness, shortness of breath, or chest pain. Then contact your PT or doctor." },
        { label: "Medical advice", body: "Your medical advice comes from your PT and your doctor. We do not diagnose conditions or prescribe treatment, and the app does not replace your PT or your doctor." },
        { label: "Demonstrations", body: "The exercise demonstrations in the app are general, so a demonstration may not fit your body or your injury. If a demonstration differs from what your PT told you, follow your PT. Exercise in a clear space, and ask your PT about any movement that feels unsafe." },
        { label: "Risk of exercise", body: "Exercise can cause soreness, falls, and injury. As far as the law allows, you accept the ordinary risks of exercise. These terms do not change your clinic’s responsibility for your care." },
      ],
    },
    {
      id: "account",
      title: "Using the app",
      scope: "Your account, your videos, our rule against abuse, how to report or block a PT, and cost.",
      rows: [
        { label: "Your account", body: "Keep your password private, and use the app only for your own care." },
        { label: "Videos", body: "Record only the exercises in your plan. Do not record other people without their permission." },
        { label: "No abuse", body: "We have no tolerance for abusive or objectionable content. Do not send messages or videos that are abusive, threatening, sexual, or against the law. We act on each report within 24 hours. We take down a PT’s message or comment that breaks this rule and end the access of a PT who sends it. We can also close the account of a patient who sends such content." },
        { label: "Reporting a PT", body: <>You can report a chat message or a video comment from a PT. Choose Report on the message or comment, choose a reason, and add a note if you want to. Your report goes to our team, and we do not tell the PT. You can also email <PatientSupportEmail />.</> },
        { label: "Blocking a PT", body: "You can block a PT in the app, and you can undo the block. New messages, reactions, and comments from that PT stop. Older messages stay, and you can still open them. The PT can still see your messages, your plan, and your videos, and learns that you blocked them. If you block a PT, call your clinic about your care. In an emergency, call 911." },
        { label: "Word check", body: "Before a message or a video comment is sent, software compares it with a simple word list. If the software finds an insult, a slur, a threat, or sexual abuse, the message or comment is not sent. The person who wrote it can change the words and try again." },
        { label: "Cost", body: "You pay us nothing for the app. Bills for your care are between you, your clinic, and your insurer." },
        { label: "Ending your account", body: "You can delete your account in the app at any time. We may close an account that breaks these terms." },
      ],
    },
    {
      id: "legal",
      title: "Legal terms",
      scope: "The agreement between you and Landing Health, Inc.",
      rows: [
        { label: "The agreement", body: "When you agree to these terms in the app, you make an agreement with Landing Health, Inc., a Delaware corporation." },
        { label: "Privacy", body: <>The <a href="/patient-privacy" className={proseLink}>patient privacy policy</a> explains what we collect, who can see it, and how to delete it.</> },
        { label: "No warranties", body: "We provide the app “as is” and “as available”. As far as the law allows, we give no implied warranties. We do not promise that the app will always work or be free of errors." },
        { label: "Limits on liability", body: "As far as the law allows, we are not liable for indirect, incidental, or consequential damages. These terms do not take away any right, or limit any liability, that the law does not let a contract change." },
        { label: "Which law applies", body: "Delaware law applies to these terms, except where the consumer law of your home state requires otherwise." },
        { label: "Changes to these terms", body: "If we change these terms, we put the new version on this page with a new date. If a change is significant, we also tell you in the app. If you are 13 to 17, the app asks your parent or guardian to agree again." },
        { label: "Contact us", body: <>Landing Health, Inc. Email <PatientSupportEmail /> with any question about these terms.</> },
      ],
    },
  ],
};
