# Home

The home page (`/`, title `Landing Health`) opens with the reveal hero. It shows the h1, a two-sentence lead, a `Book a demo` and a `See the product` button, and a panel of staff footage with the tracked body. Right under the hero sits "How Landing analyzes a home exercise video." on a pale blue sheet, then the PT review row with its expandable video on white, then the white sheet `#calculator`, which holds the h2 "How Landing adds revenue to your clinic." and the revenue calculator. Then come "Setting up your clinic." on solid blue, a white sheet that holds only the "Awarded by" logo marquee, and the closing sheet (see the README). The announcement bar and header sit above all of it (see the README's Shared chrome).

## Sub-features

- `home-hero` is `components/sections/home/HeroReveal.tsx`, which `app/page.tsx` renders directly. It keeps `[data-hero-reveal]`. The hero holds no dollar figure, no `[data-hero-figure]` element, no radio, no input and no link to the calculator, and the reveal divider is its one control. Its left column holds three things, in order:
  - The h1 "Turn home exercise into a new revenue stream" in the `hero` style from the `type` table in `lib/site.ts`. The h1 holds three block spans, "Turn home exercise", "into a new" and "revenue stream", so the headline sits on three lines at every width.
  - A two-sentence lead in `lead` type, 24px under the h1 and at most 576px wide: "Patients film their home exercises on their phone. Landing measures each video, and Medicare pays your clinic each month for the PT’s review."
  - The button row with `Book a demo` and `See the product`, 32px under the lead. These two buttons are the only links in the column. The row is `[data-header-cta]`, so the header's own button stays hidden while the row is on screen.
- `home-hero-reveal` (`HeroReveal.tsx`, `RevealPanel.tsx`) puts the text in a left-aligned column and a 4:3 panel on the right from 1024px. The hero section fills the first screen under the header and the announcement bar, so the next sheet starts below the window's bottom edge at 1280 × 800 and larger. The h1 reads "Turn home exercise into a new revenue stream". The panel is a `<canvas>` that draws, through WebGL, a hidden muted loop, `/workspace/mesh-reveal.mp4`: raw footage left of a white divider, the same frames with the tracked body right of it. The divider handle is a `role="slider"` named "Show what Landing measures" (0 to 100, arrow keys move 5). It rests at 85, then moves once to 40 in 1.4s. Its two captions read "Home video today" over "pays $0" and "Measured and reviewed home video" over "pays $94 per patient each month". Both sit in the bottom corners from 640px, and below 640px the first one sits in the top left corner. The panel has no caption line under it. The panel's right caption gives the $94 amount, and the codes and the payer note sit in the calculator's rate table, further down the page. The hero has no corner arcs.
- `home-calculator` is the white sheet `#calculator`, right under the PT review row. It has no rounded top, because the review row above it is white too. It opens on the centered h2 "How Landing adds revenue to your clinic." with the lead "Your clinic gets paid for monitoring patients in recovery and for a monthly program after discharge." The revenue calculator sits under it (`components/RevenueCalculator.tsx`, which mounts `src/lib/components/revenue/RevenueCalculator.svelte` through `SvelteIsland`). The calculator shows a yearly and a monthly total, a share bar, three streams with h3 names (In recovery, After discharge, Home monitoring) and two number fields each, a note on the estimates, and the closed `What RTM pays per patient` rate table (`#rtm-rates`) with h4 rate groups. The [clinic planning](./clinic-planning.md) feature file holds its details and recipes. The page has no SafeSock row.
- `home-session` is the pale blue sheet "How Landing analyzes a home exercise video.". From 1024px a muted loop of the tracked body (`/workspace/mesh-loop.mp4`, `components/ui/LoopVideo.tsx`) fills 7 of 12 columns with the caption "A test recording by Landing staff, not a patient.", and four h3 rows 40px apart with no hairlines fill the rest: "The patient films each exercise at home on their phone" with no figure, "Landing finds the body in each video" with 18,439 "points on the body surface", "Landing counts the reps and measures the joints" with 43 "body measures", and "Landing flags each possible mistake for the PT to review". A `See what Landing measures →` link to `/product#how-a-video-is-read` sits under the rows. Below 1024px the clip sits on top. The clip plays only while on screen and never under reduced motion, where its poster shows.
- `home-review` is the white row with the h2 "The PT’s review starts at Landing’s flags", the line "The PT jumps to each flagged rep and marks it correct or incorrect. The PT makes the final call." under it, and the `PT app exercise review` clip (`DemoClip name="exerciseReview"` from `components/sections/product/DemoVideo.tsx`), `/workspace/exercise-review-app-zoom.mp4`, or `/workspace/exercise-review-app-phone.mp4` on phones. Its button is named `Expand PT app exercise review video`, and `Close PT app exercise review video` once open.
- `home-setup` is the solid blue "Setting up your clinic." section (`components/sections/home/Setup.tsx`): the h2 with the lead "Your clinic installs no software and buys no new hardware." then a timeline (`[data-setup-timeline]`) of three h3 steps ("Landing sets up your clinic", "Your clinic adds its patients", "PTs review home exercise videos"), each with a numbered ring on one white line that ends in an arrowhead at a large "15 minutes to start", with "to start" under "minutes". The line runs across from 1024px and down below 1024px. Under the timeline sits "Landing works alongside your clinic’s EHR" with Jane, WebPT, Prompt and Raintree, and a `See how setup works` link to `/getting-started`.
- `home-awards` is the "Awarded by" marquee of 14 logos (`components/sections/home/Awards.tsx`, `components/Marquee.tsx`). It is alone in a white rounded sheet after setup, the last section before the closing sheet. Its "Awarded by" heading is an h2. The list renders four times, and copies 2 to 4 are `aria-hidden`.
- `home-cta` is the closing sheet, last in `<main>` (see the README).
- `home-menu` is the phone menu popover below 1024px (the README's Shared chrome describes it).

## How to get to it (user POV)

- Open the site root, or choose `Landing Health home` in the header or footer from any page.
- Old links to `/revenue` and `/resources/clinic-planning` redirect to `/#calculator`.

## Driving it with verify.mjs

Preconditions:

- `doctor: ready`.

- **Load proof.** Run `MSYS_NO_PATHCONV=1 node .claude/skills/verify-landing_website/scripts/verify.mjs --routes /`. The summary shows `/` clean at desktop and mobile, and `home-desktop-full.png` shows the sections above in order.
- **Hero.** `verify.mjs` already asserts a hero section that ends at or below the bottom of the 1440 × 900 window, an h1 on three lines at 1440, 1024 and 390px wide, no `[data-hero-figure]` element, no radio and no input in the hero, one `p` with the lead, exactly two links in the left column and none to the calculator, and the reveal canvas and divider on `/` (the `site` check).
- **Calculator.** `verify.mjs` already asserts that `<main>` holds no `See SafeSock` link, that the first section after the hero holds the session h2, that `#calculator` is the section right after the PT review row, that the last section before the closing sheet holds the h2 "Awarded by", that the calculator mounts within 10s, and that the headings in `#calculator` run in order from the h2 "How Landing adds revenue to your clinic." through the h3 stream names to the h4 rate groups (the `site` check). To check the anchor by hand with a server held on `<port>`, run this at desktop size.

  ```js
  await page.goto(base + "/#calculator");
  await page.waitForTimeout(1000);
  const top = await page.locator("#calculator").evaluate((el) => Math.round(el.getBoundingClientRect().top));
  await page.screenshot({ path: "<evidence>/home-calculator-anchor.png" });
  ```

  The calculator sheet starts just under the sticky header, so `top` reads about 65. Old `/revenue` links land here too. The [clinic planning](./clinic-planning.md) file holds the recipes that drive the inputs, the totals and the rate table.
- **Video expand.** Click `Expand PT app exercise review video`, wait for `Close PT app exercise review video`, wait 800ms, then screenshot. Assert that the expanded video is playing. Press Escape and wait for `Expand PT app exercise review video`.
- **Phone menu.** With a server held on `<port>`, run this snippet at mobile size.

  ```js
  await page.goto(base + "/");
  await page.getByRole("button", { name: "Menu" }).click();
  const nav = page.getByRole("navigation", { name: "Phone navigation" });
  await nav.waitFor();
  for (const name of ["Product", "Getting Started", "Resources"]) await nav.getByRole("link", { name }).waitFor();
  await page.waitForTimeout(1000);
  await page.screenshot({ path: "<evidence>/home-menu-open.png" });
  await nav.getByRole("link", { name: "Product" }).click();
  await page.waitForURL(base + "/product");
  ```

  The menu lists three links, and choosing Product lands on `/product`.

## Gotchas

- The hero's only dollar amounts are the $0 and $94 in the panel's two labels. The hero has no patient slider, and the page has no week grid. Every `input[type="range"]` on `/` belongs to the calculator in `#calculator`. A recipe that looks for `[data-hero-figure]`, or for a slider in the hero other than the reveal divider, is stale.
- The calculator mounts client-side through `SvelteIsland`, so until it loads `#calculator` shows only its h2 and its lead. Wait for `#stream-recovery` before you assert on the calculator.
- The marquee and the hero rise are CSS animations or play once. `verify.mjs` freezes animations for screenshots, so a mid-motion frame never shows up in a diff. If you change motion, check it by eye, and keep it per the Motion section of `DESIGN.md`.
- The marquee cuts logos at both edges by design. Under reduced motion it stays one row that the visitor scrolls sideways, with the copies hidden.
- The PT review video autoplays muted, except under reduced motion. A black frame before the poster loads is normal.
- The menu popover fades in. A screenshot taken right after the links appear shows the hero text through a half-transparent panel. Wait 1s, and the panel is opaque.
- The reveal panel draws on a canvas, so its footage is not an image in the accessibility tree and a screenshot is the only way to see it. `verify.mjs` waits for the divider to rest, takes a screenshot of the canvas and compares a band of pixels on each side of the divider. The divider's automatic move runs once, so a screenshot within the first 2s catches it mid-move; wait 2.5s for the rest position at 40.
