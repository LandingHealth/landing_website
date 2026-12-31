import posthog from "posthog-js";
import { patientPages } from "@/lib/site";

const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
const onPatientPage = () => patientPages.includes(window.location.pathname.replace(/\/+$/, ""));

if (key && !onPatientPage()) {
  posthog.init(key, {
    api_host: "/ingest",
    ui_host: "https://us.posthog.com",
    defaults: "2026-08-30",
    person_profiles: "identified_only",
    disable_session_recording: true,
    before_send: (event) => (onPatientPage() ? null : event),
  });
}
