# Home

The home page (`/`, title `Landing Health`) opens with one of three hero versions. Each shows a large dollar figure for a year of remote therapeutic monitoring (RTM) pay at a clinic size the visitor chooses, a `Book a demo` and a `See the product` button, and a fine print line about the rate. Below the hero sit "How Landing reads a home session." on a sky sheet, the PT review row with its expandable video on white, "Setting up your clinic." on sky, the SafeSock row and the "Awarded by" logo marquee on one white sheet, then the closing card (see the README). The announcement bar and header sit above all of it (see the README's Shared chrome).

## Sub-features

- `home-hero` is `components/sections/home/HeroSwitch.tsx`. It renders the `month` version, unless the URL has `?hero=statement` or `?hero=reveal`, in which case it swaps in that version after hydration. A direct load of `/?hero=statement` or `/?hero=reveal` therefore shows `month` for a moment first. All versions share `components/sections/home/HeroFigure.tsx`:
  - The figure is `[data-hero-figure]` and equals patients x $94 x 12, where $94 is the 2026 Medicare rate for codes 98977 and 98980 (`rtmYear` in `lib/revenue.ts`).
  - The size choice is a HeroUI radio group of 50, 100, 250 and 500, labelled by "patients reviewed at home". 100 is checked on load, so the figure reads `$112,800`. Choosing 250 makes it count to `$282,000`.
  - A visually hidden live region announces the settled figure once per choice, for example "250 patients reviewed at home: $282,000 a year".
  - The fine print reads "2026 Medicare national average for remote therapeutic monitoring, codes 98977 and 98980. Before any costs. Your payer sets the rate." with a `Use your own numbers` link to `/revenue#calculator`.
  - The button row is `[data-header-cta]`, so the header's own button stays hidden while it is on screen.
- `home-hero-month` (`HeroMonth.tsx`) is the default. The h1 reads "Turn home exercise into a new revenue stream", the figure sits under it with "a year", then the size choice, the buttons, and the month drawing (`MonthDrawing.tsx`). The drawing is a strip of a month's home sessions with your review marked on it, summed as $40 for "16 days of home sessions" plus $54 for "20 minutes of your review" to $94 "per patient each month". At 1024px and wider the sums sit under the strip; below that they form a list under it. The drawing waits (`figure[data-phase="wait"]`) until half of it is on screen, then plays once. `HeroArcs` sits behind the hero at 1280px and wider.
- `home-hero-statement` (`HeroStatement.tsx`) puts the figure inside the h1, which reads "Turn home exercise into $112,800 a year" on three lines. An orange bar draws in under the figure, and the size choice sits in the sentence "{choice} patients reviewed at home, at about $94 a patient each month".
- `home-hero-reveal` (`HeroReveal.tsx`, `RevealPanel.tsx`) puts the text in a left-aligned column and a 4:3 panel on the right from 1024px. The h1 is the month version's. The panel is a `<canvas>` that draws a hidden muted loop, `/workspace/mesh-reveal.mp4`: raw footage left of a white divider, the same frames with the tracked body right of it. The divider handle is a `role="slider"` named "Show what Landing measures" (0 to 100, arrow keys move 5). It rests at 85, then moves once to 40 in 1.4s. Captions in the bottom corners read "Home video $0 today" and "Measured and reviewed $94 a month". The fine print under the panel starts with "Staff demonstration.". The corner arcs are hidden in this version.
- `home-preview-pill` (`HeroPreviewPill.tsx`) is a fixed group named `Hero version preview` at the bottom right corner, with one button per version (`month`, `statement`, `reveal`). The active one has `aria-pressed="true"`. A click changes the query with `history.replaceState` and swaps the hero without a reload. It is for the owner's review only, and its commit is reverted before the pull request.
- `home-session` is the sky sheet "How Landing reads a home session.". From 1024px a muted loop of the tracked body (`/workspace/mesh-loop.mp4`, `components/ui/LoopVideo.tsx`) fills 7 of 12 columns with the caption "A test recording by Landing staff, not a patient.", and three hairline rows fill the rest: "Finds the body in each video" with 18,439 "points on the body surface", "Counts the reps and measures the joints" with 43 "body measures", and "Flags the moment for your review". A `See every step →` link to `/product#how-a-video-is-read` closes the rows. Below 1024px the clip sits on top. The clip plays only while on screen and never under reduced motion, where its poster shows.
- `home-review` is the white row with the h2 "PT review that starts with the flags" and the `PT app exercise review` clip (`DemoClip name="exerciseReview"` from `components/sections/product/DemoVideo.tsx`), `/workspace/exercise-review-app-zoom.mp4`, or `/workspace/exercise-review-app-phone.mp4` on phones. Its button is named `Expand PT app exercise review video`, and `Close PT app exercise review video` once open.
- `home-setup` is the sky "Setting up your clinic." section (`components/sections/home/Setup.tsx`): the h2 and a large "15 minutes" on one row, three h3 steps ("We set up your clinic", "You add your patients", "You start reviewing") on one blue line, "Landing works alongside your EHR" with Jane, WebPT, Prompt and Raintree, and a `See how setup works` link to `/getting-started`.
- `home-safesock` is the first row of the last white sheet: the h2 "SafeSock", the purpose and status sentences from `lib/safesock.ts`, a `See SafeSock →` link to `/safesock`, and the `safesock.hero` render with a `Concept render` caption.
- `home-awards` is the "Awarded by" marquee of 14 logos (`components/sections/home/Awards.tsx`, `components/Marquee.tsx`) under the SafeSock row. The list renders four times, and copies 2 to 4 are `aria-hidden`.
- `home-cta` is the closing card, last in `<main>` (see the README).
- `home-menu` is the phone menu popover below 1024px (the README's Shared chrome describes it).

## How to get to it (user POV)

- Open the site root, or choose `Landing Health home` in the header or footer from any page.
- Open `/?hero=statement` or `/?hero=reveal` for the other versions, or use the preview pill.

## Driving it with verify.mjs

Preconditions:

- `doctor: ready`.

- **Load proof.** Run `MSYS_NO_PATHCONV=1 node .claude/skills/verify-landing_website/scripts/verify.mjs --routes /,/?hero=statement,/?hero=reveal`. The summary shows all three routes clean at desktop and mobile, and `home-desktop-full.png` shows the sections above in order.
- **Hero figure.** `verify.mjs` already asserts `$112,800` on load, `$282,000` once 250 is chosen, and the statement h1 (the `site` check). To drive it by hand with a server held on `<port>`, run this.

  ```js
  await page.goto(base + "/");
  const figure = page.locator("[data-hero-figure]");
  await figure.filter({ hasText: "$112,800" }).waitFor();
  await page.getByRole("radio", { name: "100" }).focus();
  await page.keyboard.press("ArrowRight");
  await figure.filter({ hasText: "$282,000" }).waitFor();
  await page.getByRole("link", { name: "Use your own numbers" }).click();
  await page.waitForURL(base + "/revenue#calculator");
  ```

  The figure counts to `$282,000`, the 250 radio is checked, and the link lands on the calculator just under the header.
- **Preview pill.** Click the `statement` button in `Hero version preview`. The URL gains `?hero=statement` without a reload, the button has `aria-pressed="true"`, and the h1 reads "Turn home exercise into $112,800 a year".
- **Video expand.** Click `Expand PT app exercise review video`, wait for `Close PT app exercise review video`, wait 800ms, then screenshot. Assert that the expanded video is playing. Press Escape and wait for `Expand PT app exercise review video`.
- **Phone menu.** With a server held on `<port>`, run this snippet at mobile size.

  ```js
  await page.goto(base + "/");
  await page.getByRole("button", { name: "Menu" }).click();
  const nav = page.getByRole("navigation", { name: "Phone navigation" });
  await nav.waitFor();
  for (const name of ["Product", "Revenue", "Getting Started", "Resources", "Company", "SafeSock"]) await nav.getByRole("link", { name }).waitFor();
  await page.waitForTimeout(1000);
  await page.screenshot({ path: "<evidence>/home-menu-open.png" });
  await nav.getByRole("link", { name: "Product" }).click();
  await page.waitForURL(base + "/product");
  ```

  The popover lists six links, and choosing Product lands on `/product`.

## Gotchas

- Nothing on the page has a patients slider, a week grid, or the words "added a year" any more. A recipe that looks for them is stale.
- The figure counts up through every value on its way, so wait for the final text instead of reading it right after a choice.
- The marquee, the hero rise, the statement bar and the month drawing are CSS animations or play once. `verify.mjs` freezes animations for screenshots, so a mid-motion frame never shows up in a diff. If you change motion, check it by eye, and keep it per the Motion section of `DESIGN.md`.
- The marquee cuts logos at both edges by design. Under reduced motion it wraps into one centered list with the copies hidden.
- The PT review video autoplays muted, except under reduced motion. A black frame before the poster loads is normal.
- The menu popover fades in. A screenshot taken right after the links appear shows the hero text through a half-transparent panel. Wait 1s, and the panel is opaque.
- The reveal panel draws on a canvas, so its footage is not an image in the accessibility tree and a screenshot is the only way to see it. `verify.mjs` samples canvas pixels on both sides of the divider after 1.5s. The divider's automatic move runs once, so a screenshot within the first 2s catches it mid-move; wait 2.5s for the rest position at 40.
- The preview pill sits in the bottom right corner of the viewport, clear of the centered hero text. It is preview-only.
