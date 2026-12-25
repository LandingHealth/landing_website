# Getting started

`/getting-started` (title `Getting started | Landing`) explains how a clinic starts on Landing. The h1 is "Start using Landing at your clinic", with the lead "Setup takes three steps and about 15 minutes, and Landing does the first step for your clinic.". The page has one `Book a setup demo` button, a blue "What your clinic needs" card, "Setup in three steps" with a demo video per step, a blue "Landing works alongside your EHR" block, then the closing sheet (see the README).

## Sub-features

- `gs-before` is the blue card with three unnumbered items: "Your PTs’ names and emails", "Your patients’ details" and "A browser".
- `gs-steps` is the pale blue sheet "Setup in three steps". Its `ol` holds three h3 steps with no numbers shown, each with its video across the other three quarters from 1024px. "We set up your clinic and PT accounts" shows the clinic-setup video (`Expand Adding a clinic site video`), "Add a patient and assign exercises" shows the add-patient video at up to 512px wide (`Expand Adding a new patient video`), and "The first recording and the first review" shows the PT review video (`Expand PT app exercise review video`). The heading and the lead name the step count as written text in `app/getting-started/page.tsx`, so a change to the steps needs a change to both.
- `gs-ehr` is the blue block "Landing works alongside your EHR" with the lead "Patient data moves seamlessly into your clinic’s existing EHR, so the EHR stays the system of record. Landing works with Jane, WebPT, Prompt, Raintree and more." Four items follow: "Home Program Summary", "Evaluation", "Landing runs in the browser" and "Your workflow stays put". The block has 48px of white under it (64px from 640px), so it stays apart from the charcoal closing sheet.
- `gs-cta` is the closing sheet, last in `<main>` (see the README).

There is no AWS ingestion diagram on this page any more.

## How to get to it (user POV)

- Choose `Getting Started` in the header, footer, or phone menu.
- Follow `See how setup works` on `/product` or the home page, or the `Getting started` guide on `/resources`.
- Old links to `/integration` redirect here.

## Driving it with verify.mjs

Preconditions:

- `doctor: ready`.

- **Load proof.** Run `MSYS_NO_PATHCONV=1 node .claude/skills/verify-landing_website/scripts/verify.mjs --routes /getting-started`. `getting-started-mobile-full.png` shows the steps stacked without horizontal scroll, and the `overflow` check is 0.
- **Videos.** With a server held on `<port>`, assert that the page has three `button[aria-label^='Expand ']` buttons. Click `Expand Adding a new patient video`, wait for the matching `Close` button, wait 800ms, assert the video is playing, screenshot, and press Escape.

## Gotchas

- The step videos are 1440x460, 740x970 and 2236x1500. Each sits in a `rounded-xl` box with a 1px `hair` border on white and no gradient frame. A video shows no picture until its poster loads, so expect an empty box in any screenshot taken before `verify.mjs` finished scrolling.
- Each step holds one video, so no step lays videos side by side.
- The EHR lead says patient data moves into your clinic’s EHR and names Jane, WebPT, Prompt and Raintree from `ehrNames` in `lib/site.ts`. The page says nothing about pricing or pilots. Do not add a claim about EHR connections or pricing that the site does not already make.
