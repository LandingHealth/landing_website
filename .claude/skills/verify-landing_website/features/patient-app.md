# Patient app pages

`/patient-privacy`, `/patient-terms` and `/support` are the pages that the Landing patient phone app opens from its sign-in screen and account menu. The App Store listing links to `/patient-privacy` and `/support`, so an error page here can fail an App Store review.

## Sub-features

- `patient-jump` is `<nav aria-label="On this page">` with a numbered link for each part. `/patient-privacy` has 5, and `/patient-terms` and `/support` have 3 each.
- `patient-parts` renders the parts with ruled `<dl>` rows from `components/sections/trust/PolicyPage.tsx`.
- `patient-no-analytics` means that a direct visit to one of these pages never starts PostHog (`instrumentation-client.ts`).

## How to get to it (user POV)

- Open Account in the patient app and choose Privacy, Terms or Support.
- Choose `patient privacy policy` in the patient part of `/privacy`.

## Driving it with verify.mjs

- **Load proof.** Run `node .claude/skills/verify-landing_website/scripts/verify.mjs --routes /patient-privacy,/patient-terms,/support`.
- **No analytics.** Build with `NEXT_PUBLIC_POSTHOG_KEY` set, open `/support`, and assert that no request goes to `/ingest`. Open `/privacy` and assert that one does.

## Gotchas

- Every statement about data must match the patient app, landing_backend and the App Store privacy label. Change them together.
- The phone app holds these three addresses, so a rename needs a redirect.
