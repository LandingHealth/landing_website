export type Screen = { src: string; width: number; height: number; alt: string };

const phone = (name: string, alt: string): Screen => ({ src: `/app/${name}.webp`, width: 780, height: 1688, alt });

const signIn = "The sign-in page that PTs open in a web browser.";
const newPatient = "The New patient form, filled in with a name, an email address, an injury and a recovery date.";
const plan = "The PT’s plan builder. It lists exercises with their sets, reps, and rest, and a Video required checkbox for each one.";
const chat = "The PT’s chat with a patient. The PT writes about the patient’s first set and attaches the video.";

// Captured from the real apps with sample data. The person in the videos is a Landing staff member.
export const screens = {
  today: phone("today", "The Today screen. It shows a knee strength plan with three exercises, the PT’s instructions, and a note from the PT."),
  exercise: phone("exercise", "One exercise in the plan, a curtsy lunge, with 3 sets, 10 reps, 60 seconds of rest, and a note from the PT."),
  guide: phone("guide", "The camera setup screen. It tells the patient to prop the phone at waist height and stand far enough back to be in view."),
  recording: phone("recording", "The app recording a patient during a curtsy lunge, with a timer and a Stop recording button."),
  messages: phone("messages", "The Messages screen, with a chat between a patient and a PT about the patient’s video."),
  feedback: phone("feedback", "The patient’s video with two notes from the PT under it, one of them about a moment in the video."),
  progress: phone("progress", "The Progress screen, with sessions to finish, sessions coming up, and completed sessions."),
  account: phone("account", "The Account menu, with buttons to sign out, delete the account, read the privacy policy and terms, and get support."),
  ptWatch: { src: "/app/pt-watch.webp", width: 1276, height: 1362, alt: "A patient’s curtsy lunge video open in the PT’s web browser." },
  ptReply: { src: "/app/pt-reply.webp", width: 1080, height: 294, alt: "The PT’s message to the patient: I watched your first set. Your balance looks much better. On the left, keep your knee over your toes as you come up." },
} as const satisfies Record<string, Screen>;

// The PT app at two window widths. AppWindow shows the narrow one on phones.
export const ptScreens = {
  signIn: { screen: { src: "/app/pt-sign-in.webp", width: 2360, height: 1400, alt: signIn }, phone: { src: "/app/pt-sign-in-phone.webp", width: 1040, height: 1400, alt: signIn } },
  newPatient: { screen: { src: "/app/pt-new-patient.webp", width: 2282, height: 1024, alt: newPatient }, phone: { src: "/app/pt-new-patient-phone.webp", width: 1040, height: 1120, alt: newPatient } },
  plan: { screen: { src: "/app/pt-plan.webp", width: 2282, height: 1824, alt: plan }, phone: { src: "/app/pt-plan-phone.webp", width: 1040, height: 1876, alt: plan } },
  chat: { screen: { src: "/app/pt-chat.webp", width: 1604, height: 1572, alt: chat }, phone: { src: "/app/pt-chat-phone.webp", width: 936, height: 1084, alt: chat } },
} as const satisfies Record<string, { screen: Screen; phone: Screen }>;
