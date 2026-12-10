# Home

The home page (`/`, title `Landing Health`) opens with the reveal hero. It shows a large dollar figure for a year of remote therapeutic monitoring (RTM) pay at a clinic of 100 patients, a `Book a demo` and a `See the product` button, a panel of staff footage with the tracked body, and a fine print line about the rate. Below the hero sit "How Landing analyzes a home exercise video." on a sky sheet, the PT review row with its expandable video on white, "Setting up your clinic." on sky, the SafeSock row and the "Awarded by" logo marquee on one white sheet, then the closing card (see the README). The announcement bar and header sit above all of it (see the README's Shared chrome).

## Sub-features

- `home-hero` is `components/sections/home/HeroReveal.tsx`, which `app/page.tsx` renders directly. It keeps `[data-hero-reveal]`. Its figure is `components/sections/home/HeroFigure.tsx`, a client component:
  - The figure is `[data-hero-figure]` and equals patients x $94 x 12, where $94 is the 2026 Medicare rate for codes 98977 and 98980 (`rtmYear` in `lib/revenue.ts`). The patient count starts at 100, so the figure reads `$112,800` on load.
  - The line under the figure is plain `lead` text, "from reviewing 100 patients’ home exercise". Under the line sits one HeroUI slider, an `input[type="range"]` named "Patients whose home exercise the clinic reviews", that sets the count from 10 to 500 in steps of 10 and changes the figure and the line as it moves. The slider is a thin navy line with a white round knob, and it stays at one height in the page while the figure and the count change length. The hero holds no radio and no text input.
  - The fine print reads "The figure uses the 2026 Medicare national average for remote therapeutic monitoring, codes 98977 and 98980, before any costs. Each payer sets its own rate." with an `Open the revenue calculator` link to `/revenue#calculator`.
  - The button row is `[data-header-cta]`, so the header's own button stays hidden while it is on screen.
- `home-hero-reveal` (`HeroReveal.tsx`, `RevealPanel.tsx`) puts the text in a left-aligned column and a 4:3 panel on the right from 1024px. The hero section fills the first screen under the header and the announcement bar, so the next sheet starts below the window's bottom edge at 1280 × 800 and larger. The h1 reads "Turn home exercise into a new revenue stream". The panel is a `<canvas>` that draws, through WebGL, a hidden muted loop, `/workspace/mesh-reveal.mp4`: raw footage left of a white divider, the same frames with the tracked body right of it. The divider handle is a `role="slider"` named "Show what Landing measures" (0 to 100, arrow keys move 5). It rests at 85, then moves once to 40 in 1.4s. Its two captions read "Home video today" over "pays $0" and "Measured and reviewed home video" over "pays $94 per patient each month". Both sit in the bottom corners from 640px, and below 640px the first one sits in the top left corner. The one caption line under the panel reads "Landing staff recorded this video.", and the line that names the Medicare rate sits under the buttons in the left column. The hero has no corner arcs.
- `home-session` is the sky sheet "How Landing analyzes a home exercise video.". From 1024px a muted loop of the tracked body (`/workspace/mesh-loop.mp4`, `components/ui/LoopVideo.tsx`) fills 7 of 12 columns with the caption "A test recording by Landing staff, not a patient.", and three h3 rows 40px apart with no hairlines fill the rest: "Landing finds the body in each video" with 18,439 "points on the body surface", "Landing counts the reps and measures the joints" with 43 "body measures", and "Landing flags each possible mistake for the PT to review". A `See what Landing measures →` link to `/product#how-a-video-is-read` sits under the rows. Below 1024px the clip sits on top. The clip plays only while on screen and never under reduced motion, where its poster shows.
- `home-review` is the white row with the h2 "The PT’s review starts at Landing’s flags" and the `PT app exercise review` clip (`DemoClip name="exerciseReview"` from `components/sections/product/DemoVideo.tsx`), `/workspace/exercise-review-app-zoom.mp4`, or `/workspace/exercise-review-app-phone.mp4` on phones. Its button is named `Expand PT app exercise review video`, and `Close PT app exercise review video` once open.
- `home-setup` is the sky "Setting up your clinic." section (`components/sections/home/Setup.tsx`): the h2 with the lead "The clinic installs no software and buys no new hardware." and a large "15 minutes" on one row, three h3 steps ("Landing sets up the clinic", "The clinic adds its patients", "PTs review home exercise videos") on one blue line, "Landing works alongside the clinic’s EHR" with Jane, WebPT, Prompt and Raintree, and a `See how setup works` link to `/getting-started`.
- `home-safesock` is the first row of the last white sheet: the h2 "SafeSock", the purpose and status sentences from `lib/safesock.ts`, a `See SafeSock →` link to `/safesock`, and the `safesock.hero` render with a `Concept render of SafeSock` caption.
- `home-awards` is the "Awarded by" marquee of 14 logos (`components/sections/home/Awards.tsx`, `components/Marquee.tsx`) under the SafeSock row. The list renders four times, and copies 2 to 4 are `aria-hidden`.
- `home-cta` is the closing card, last in `<main>` (see the README).
- `home-menu` is the phone menu popover below 1024px (the README's Shared chrome describes it).

## How to get to it (user POV)

- Open the site root, or choose `Landing Health home` in the header or footer from any page.

## Driving it with verify.mjs

Preconditions:

- `doctor: ready`.

- **Load proof.** Run `MSYS_NO_PATHCONV=1 node .claude/skills/verify-landing_website/scripts/verify.mjs --routes /`. The summary shows `/` clean at desktop and mobile, and `home-desktop-full.png` shows the sections above in order.
- **Hero figure.** `verify.mjs` already asserts `$112,800` on load, the line "from reviewing 100 patients’ home exercise" exactly once, no radio and no text input in the hero, one patient slider that changes the figure and the line on ArrowRight, Home and End and stays at one height in the page in a 1024px window, a hero section that ends at or below the bottom of the 1440 × 900 window, and the reveal canvas and divider on `/` (the `site` check). To drive it by hand with a server held on `<port>`, run this.

  ```js
  await page.goto(base + "/");
  const hero = page.locator("main [data-hero-reveal]");
  await hero.locator("[data-hero-figure]").filter({ hasText: "$112,800" }).waitFor();
  await hero.getByText("from reviewing 100 patients’ home exercise", { exact: true }).waitFor();
  await hero.locator('input[type="range"]').focus();
  await page.keyboard.press("End");
  await hero.locator("[data-hero-figure]").filter({ hasText: "$564,000" }).waitFor();
  await page.getByRole("link", { name: "Open the revenue calculator" }).click();
  await page.waitForURL(base + "/revenue#calculator");
  ```

  The figure reads `$112,800` on load and `$564,000` at 500 patients, the line sits under it, and the link lands on the calculator just under the header.
- **Video expand.** Click `Expand PT app exercise review video`, wait for `Close PT app exercise review video`, wait 800ms, then screenshot. Assert that the expanded video is playing. Press Escape and wait for `Expand PT app exercise review video`.
- **Phone menu.** With a server held on `<port>`, run this snippet at mobile size.

  ```js
  await page.goto(base + "/");
  await page.getByRole("button", { name: "Menu" }).click();
  const nav = page.getByRole("navigation", { name: "Phone navigation" });
  await nav.waitFor();
  for (const name of ["Product", "Revenue", "Getting Started", "Resources", "SafeSock"]) await nav.getByRole("link", { name }).waitFor();
  await page.waitForTimeout(1000);
  await page.screenshot({ path: "<evidence>/home-menu-open.png" });
  await nav.getByRole("link", { name: "Product" }).click();
  await page.waitForURL(base + "/product");
  ```

  The popover lists five links, and choosing Product lands on `/product`.

## Gotchas

- Nothing on the page has a patients slider, a week grid, or the words "added a year" any more. A recipe that looks for them is stale.
- The marquee and the hero rise are CSS animations or play once. `verify.mjs` freezes animations for screenshots, so a mid-motion frame never shows up in a diff. If you change motion, check it by eye, and keep it per the Motion section of `DESIGN.md`.
- The marquee cuts logos at both edges by design. Under reduced motion it stays one row that the visitor scrolls sideways, with the copies hidden.
- The PT review video autoplays muted, except under reduced motion. A black frame before the poster loads is normal.
- The menu popover fades in. A screenshot taken right after the links appear shows the hero text through a half-transparent panel. Wait 1s, and the panel is opaque.
- The reveal panel draws on a canvas, so its footage is not an image in the accessibility tree and a screenshot is the only way to see it. `verify.mjs` waits for the divider to rest, takes a screenshot of the canvas and compares a band of pixels on each side of the divider. The divider's automatic move runs once, so a screenshot within the first 2s catches it mid-move; wait 2.5s for the rest position at 40.
