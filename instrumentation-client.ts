import posthog from "posthog-js";

const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
// The patient app opens these pages, and its App Store privacy label says the app collects no usage data.
const patientPages = ["/patient-privacy", "/patient-terms", "/support"];

if (key && !patientPages.includes(window.location.pathname)) {
  posthog.init(key, {
    api_host: "/ingest",
    ui_host: "https://us.posthog.com",
    defaults: "2026-08-30",
    person_profiles: "identified_only",
    disable_session_recording: true,
  });
}
