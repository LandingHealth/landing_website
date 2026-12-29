# Getting started

`/getting-started` (title `Getting started | Landing`) explains how a clinic starts on Landing. The h1 is "Start using Landing at your clinic". The page has one `Book a setup demo` button, a blue "What your clinic needs" card, "Setup in three steps" with a picture of the PT app for each step, a blue "Landing works alongside your EHR" card, a link to the clinic flyer, and the closing sheet (see the README).

## Sub-features

- `gs-needs` is the blue card with "Your PTs’ names and emails", "Your patients’ details" and "A web browser".
- `gs-steps` is the pale blue sheet "Setup in three steps". Its `ol` holds three h3 steps with no numbers shown, each beside a picture from `ptScreens` in `lib/app-screens.ts`: the sign-in page, the New patient form, and the plan builder. Below 640px each picture is the narrow capture.
- `gs-ehr` is the blue card "Landing works alongside your EHR" with three items.
- `gs-flyer` is the `Download the clinic flyer (PDF)` link to `/landing-clinic-flyer.pdf`. `flyer/export.sh` prints that file from `flyer/clinic-flyer.html`.

## How to get to it (user POV)

- Choose `Getting Started` in the header, footer or menu.
- Choose `See how setup works` on the home page or on `/product`.
- Old links to `/integration`, `/revenue` and `/resources/clinic-planning` redirect here.

## Driving it with verify.mjs

Preconditions:

- `doctor: ready`.

- **Load proof.** Run `MSYS_NO_PATHCONV=1 node .claude/skills/verify-landing_website/scripts/verify.mjs --routes /getting-started`.
- **Flyer.** With a server held on `<port>`, choose the flyer link and wait for a `download` event. The suggested filename is `landing-clinic-flyer.pdf`. Open the PDF and read it after every change to the flyer.

## Gotchas

- "Three steps" and "about 15 minutes" also appear on the home page and on the flyer. Change all three together.
- The page names no EHR product and does not say that Landing sends data to an EHR. Do not add either without a feature that does it.
