import posthog from "posthog-js";
import { isUntrackedPage } from "@/lib/site";

const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
const onUntrackedPage = () => isUntrackedPage(window.location.pathname);

if (key && !onUntrackedPage()) {
  posthog.init(key, {
    api_host: "/ingest",
    ui_host: "https://us.posthog.com",
    defaults: "2026-08-30",
    person_profiles: "identified_only",
    disable_session_recording: true,
    before_send: (event) => (onUntrackedPage() ? null : event),
  });
}
