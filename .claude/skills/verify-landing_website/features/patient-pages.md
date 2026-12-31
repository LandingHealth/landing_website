# Patient pages

`/patient-privacy`, `/patient-terms` and `/support` are the pages that the Landing phone app opens from its Account menu. They speak to the patient as "you". Their words live in `legal/patient-privacy.tsx`, `legal/patient-terms.tsx` and `legal/support.tsx`, and `components/sections/trust/PolicyPage.tsx` lays them out.

## Sub-features

- `patient-privacy` has the h1 "Patient privacy policy", a date, seven jump links and 48 rows.
- `patient-terms` has the h1 "Patient terms of use", a date, four jump links and 23 rows.
- `support` has the h1 "Patient support", three jump links and 13 rows.
- `patient-no-analytics` is `instrumentation-client.ts`, which does not start PostHog when one of the three pages, or `/privacy`, is the first page loaded. The list is `isUntrackedPage` in `lib/site.ts`.
- `patient-no-offers` is `patientPages` in `lib/site.ts`. The three pages show no announcement bar and no `Book a demo` button. The phone menu's `Contact` button and every address in the text use `patientSupportEmail`.

## How to get to it (user POV)

- In the phone app, open Account and choose Privacy policy, Terms or Support.
- On the site, choose `Support` or `Patient Privacy` in the footer. Support links to the terms.

## Driving it with verify.mjs

Preconditions:

- `doctor: ready`.

- **Load proof.** Run `MSYS_NO_PATHCONV=1 node .claude/skills/verify-landing_website/scripts/verify.mjs --routes /patient-privacy,/patient-terms,/support`.
- **Row counts.** With a server held on `<port>`, assert `page.locator("dl > div").count()` is 48, 23 and 13.
- **No offers.** On each page, assert that no visible text matches `/earn \$500|Book a demo/`, at desktop size and with the phone menu open. Then choose `Product` in the menu and check that the bar comes back.

## Gotchas

- The phone app holds these three addresses in `src/config.ts` of landing_patient_mobile. A route that moves breaks the links in every installed copy of the app.
- Each sentence states how the phone app and its server work. Before you change a sentence, find the code that makes it true. When the app changes, read the pages again.
- A founder approves the words before they are published. Do not reword them as part of a visual change.
