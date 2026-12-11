# Home

The home page (`/`, title `Landing Health`) opens with the reveal hero. It shows the h1, a `Book a demo` and a `See the product` button, a line on the Medicare rate with a link to the revenue calculator, and a panel of staff footage with the tracked body. Below the hero sit "How Landing analyzes a home exercise video." on a sky sheet, the PT review row with its expandable video on white, "Setting up your clinic." on sky, then one white sheet, `#calculator`, that holds the h2 "How Landing adds revenue to your clinic.", the revenue calculator and the "Awarded by" logo marquee, then the closing card (see the README). The announcement bar and header sit above all of it (see the README's Shared chrome).

## Sub-features

- `home-hero` is `components/sections/home/HeroReveal.tsx`, which `app/page.tsx` renders directly. It keeps `[data-hero-reveal]`. Its left column holds three things:
  - The h1 "Turn home exercise into a new revenue stream" in the `hero` style from the `type` table in `lib/site.ts`. The h1 holds three block spans, "Turn home exercise", "into a new" and "revenue stream", so the headline sits on three lines at every width.
  - The button row with `Book a demo` and `See the product`. The row is `[data-header-cta]`, so the header's own button stays hidden while the row is on screen.
  - The source line in `caption` type, "Medicare pays a 2026 national average of $94 per patient each month.", with an `Open the revenue calculator` link to `/#calculator` on its own line under it. The $94 is `typicalRtmMonth` in `lib/revenue.ts`, the 2026 Medicare rate for codes 98977 and 98980.
  - The hero holds no dollar figure, no `[data-hero-figure]` element, no radio and no input. The reveal divider is its one control.
- `home-hero-reveal` (`HeroReveal.tsx`, `RevealPanel.tsx`) puts the text in a left-aligned column and a 4:3 panel on the right from 1024px. The hero section fills the first screen under the header and the announcement bar, so the next sheet starts below the window's bottom edge at 1280 × 800 and larger. The h1 reads "Turn home exercise into a new revenue stream". The panel is a `<canvas>` that draws, through WebGL, a hidden muted loop, `/workspace/mesh-reveal.mp4`: raw footage left of a white divider, the same frames with the tracked body right of it. The divider handle is a `role="slider"` named "Show what Landing measures" (0 to 100, arrow keys move 5). It rests at 85, then moves once to 40 in 1.4s. Its two captions read "Home video today" over "pays $0" and "Measured and reviewed home video" over "pays $94 per patient each month". Both sit in the bottom corners from 640px, and below 640px the first one sits in the top left corner. The one caption line under the panel reads "Landing staff recorded this video.", and the line that names the Medicare rate sits under the buttons in the left column. The hero has no corner arcs.
- `home-session` is the sky sheet "How Landing analyzes a home exercise video.". From 1024px a muted loop of the tracked body (`/workspace/mesh-loop.mp4`, `components/ui/LoopVideo.tsx`) fills 7 of 12 columns with the caption "A test recording by Landing staff, not a patient.", and three h3 rows 40px apart with no hairlines fill the rest: "Landing finds the body in each video" with 18,439 "points on the body surface", "Landing counts the reps and measures the joints" with 43 "body measures", and "Landing flags each possible mistake for the PT to review". A `See what Landing measures →` link to `/product#how-a-video-is-read` sits under the rows. Below 1024px the clip sits on top. The clip plays only while on screen and never under reduced motion, where its poster shows.
- `home-review` is the white row with the h2 "The PT’s review starts at Landing’s flags" and the `PT app exercise review` clip (`DemoClip name="exerciseReview"` from `components/sections/product/DemoVideo.tsx`), `/workspace/exercise-review-app-zoom.mp4`, or `/workspace/exercise-review-app-phone.mp4` on phones. Its button is named `Expand PT app exercise review video`, and `Close PT app exercise review video` once open.
- `home-setup` is the sky "Setting up your clinic." section (`components/sections/home/Setup.tsx`): the h2 with the lead "The clinic installs no software and buys no new hardware." and a large "15 minutes" on one row, three h3 steps ("Landing sets up the clinic", "The clinic adds its patients", "PTs review home exercise videos") on one blue line, "Landing works alongside the clinic’s EHR" with Jane, WebPT, Prompt and Raintree, and a `See how setup works` link to `/getting-started`.
- `home-calculator` is the white sheet `#calculator` after setup. It opens on the centered h2 "How Landing adds revenue to your clinic." with the lead "A clinic gets paid for monitoring patients in recovery and for a monthly program after discharge." The revenue calculator sits under it (`components/RevenueCalculator.tsx`, which mounts `src/lib/components/revenue/RevenueCalculator.svelte` through `SvelteIsland`). The calculator shows a yearly and a monthly total, a phase strip, three streams with h3 names (In recovery, After discharge, Home monitoring) and two number fields each, a note on the estimates, and the closed `What RTM pays per patient` rate table (`#rtm-rates`) with h4 rate groups. The [clinic planning](./clinic-planning.md) feature file holds its details and recipes. The page has no SafeSock row, and the footer is the way to `/safesock`.
- `home-awards` is the "Awarded by" marquee of 14 logos (`components/sections/home/Awards.tsx`, `components/Marquee.tsx`) under the calculator, in the same sheet. Its "Awarded by" heading is an h2. The list renders four times, and copies 2 to 4 are `aria-hidden`.
- `home-cta` is the closing card, last in `<main>` (see the README).
- `home-menu` is the phone menu popover below 1024px (the README's Shared chrome describes it).

## How to get to it (user POV)

- Open the site root, or choose `Landing Health home` in the header or footer from any page.
- Old links to `/revenue` and `/resources/clinic-planning` redirect to `/#calculator`.

## Driving it with verify.mjs

Preconditions:

- `doctor: ready`.

- **Load proof.** Run `MSYS_NO_PATHCONV=1 node .claude/skills/verify-landing_website/scripts/verify.mjs --routes /`. The summary shows `/` clean at desktop and mobile, and `home-desktop-full.png` shows the sections above in order.
- **Hero.** `verify.mjs` already asserts a hero section that ends at or below the bottom of the 1440 × 900 window, an h1 on three lines at 1440, 1024 and 390px wide, no `[data-hero-figure]` element, no radio and no input in the hero, one `Open the revenue calculator` link to `/#calculator`, and the reveal canvas and divider on `/` (the `site` check). To follow the link by hand with a server held on `<port>`, run this at desktop size.

  ```js
  await page.goto(base + "/");
  await page.getByRole("link", { name: "Open the revenue calculator" }).click();
  await page.waitForURL(base + "/#calculator");
  await page.waitForTimeout(1000);
  const top = await page.locator("#calculator").evaluate((el) => Math.round(el.getBoundingClientRect().top));
  await page.screenshot({ path: "<evidence>/home-calculator-link.png" });
  ```

  The link scrolls the same page to the calculator sheet, which starts just under the sticky header, so `top` reads about 65.
- **Calculator.** `verify.mjs` already asserts that `<main>` holds no `See SafeSock` link, that the calculator mounts within 10s, and that the headings in `#calculator` run in order from the h2 "How Landing adds revenue to your clinic." through the h3 stream names and the h4 rate groups to the h2 "Awarded by" (the `site` check). The [clinic planning](./clinic-planning.md) file holds the recipes that drive the inputs, the totals and the rate table.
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

- The hero holds no dollar figure and no patient slider, and the page has no week grid. Every `input[type="range"]` on `/` belongs to the calculator in `#calculator`. A recipe that looks for `[data-hero-figure]`, or for a slider in the hero other than the reveal divider, is stale.
- The calculator mounts client-side through `SvelteIsland`, so until it loads `#calculator` shows only its h2, its lead and the marquee. Wait for `#stream-recovery` before you assert on the calculator.
- The marquee and the hero rise are CSS animations or play once. `verify.mjs` freezes animations for screenshots, so a mid-motion frame never shows up in a diff. If you change motion, check it by eye, and keep it per the Motion section of `DESIGN.md`.
- The marquee cuts logos at both edges by design. Under reduced motion it stays one row that the visitor scrolls sideways, with the copies hidden.
- The PT review video autoplays muted, except under reduced motion. A black frame before the poster loads is normal.
- The menu popover fades in. A screenshot taken right after the links appear shows the hero text through a half-transparent panel. Wait 1s, and the panel is opaque.
- The reveal panel draws on a canvas, so its footage is not an image in the accessibility tree and a screenshot is the only way to see it. `verify.mjs` waits for the divider to rest, takes a screenshot of the canvas and compares a band of pixels on each side of the divider. The divider's automatic move runs once, so a screenshot within the first 2s catches it mid-move; wait 2.5s for the rest position at 40.
