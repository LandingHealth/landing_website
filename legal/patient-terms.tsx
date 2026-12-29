import type { Policy } from "@/components/sections/trust/PolicyPage";
import { Email, proseLink } from "@/components/sections/trust/TrustPage";

export const patientTerms: Policy = {
  title: "Patient terms of use",
  description: "The terms for patients who use the Landing phone app with their physical therapy clinic.",
  lead: "These terms cover the Landing phone app. In these terms, “we” means Landing Health, Inc., “you” means the patient, and “PT” means physical therapist.",
  meta: "Updated December 29, 2026",
  parts: [
    {
      id: "care",
      title: "Your care and safety",
      scope: "What the app is for, when to stop exercising, and what to do in an emergency.",
      rows: [
        { label: "What the app does", body: "The app shows the exercise plan from your PT, sends your exercise videos to your PT, and lets the two of you write to each other." },
        { label: "Medical advice", body: "Your medical advice comes from your PT and your doctor. We do not diagnose conditions or prescribe treatment, and the app does not replace your PT or your doctor." },
        { label: "Emergencies", body: "Do not use the app in an emergency. Call 911. Nobody watches videos or messages for emergencies, and your PT may take days to see them." },
        { label: "When to stop", body: "Stop exercising if you have new or worse pain, numbness, dizziness, shortness of breath, or chest pain. Then contact your PT or doctor." },
        { label: "Demonstrations", body: "The exercise demonstrations in the app are general guides, and they may contain mistakes. Follow your PT’s instructions first. Exercise in a clear space, and ask your PT about any movement that feels unsafe." },
        { label: "Risk of exercise", body: "Exercise can cause soreness, falls, and injury. As far as the law allows, you accept the ordinary risks of exercise. These terms do not change your clinic’s responsibility for your care." },
      ],
    },
    {
      id: "account",
      title: "Using the app",
      scope: "Who can use the app, and the rules for videos and messages.",
      rows: [
        { label: "Your account", body: "You get an account by invitation from your clinic or your surgeon. Keep your password private, and use the app only for your own care." },
        { label: "Patients under 18", body: "If you are under 18, a parent or legal guardian must agree to these terms for you before you can use the app." },
        { label: "Videos", body: "Record only the exercises in your plan. Do not record other people without their permission." },
        { label: "Messages", body: "Do not send messages or videos that are abusive, threatening, sexual, or against the law." },
        { label: "Reporting a message", body: <>To report a message, choose Report under the message in the app, or email <Email />. Your report goes to our staff, not to your PT. We may close the account of a person who breaks these terms.</> },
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
        { label: "Changes to these terms", body: "If we change these terms, we put the new version on this page with a new date." },
        { label: "Contact us", body: <>Landing Health, Inc. Email <Email /> with any question about these terms.</> },
      ],
    },
  ],
};
