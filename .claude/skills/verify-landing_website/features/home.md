# Home

The home page (`/`, title `Landing Health`) opens with the reveal hero. It shows a large dollar figure for a year of remote therapeutic monitoring (RTM) pay at a clinic of 100 patients, a `Book a demo` and a `See the product` button, a panel of staff footage with the tracked body, and a fine print line about the rate. Below the hero sit "How Landing reads a home session." on a sky sheet, the PT review row with its expandable video on white, "Setting up your clinic." on sky, the SafeSock row and the "Awarded by" logo marquee on one white sheet, then the closing card (see the README). The announcement bar and header sit above all of it (see the README's Shared chrome).

## Sub-features

- `home-hero` is `components/sections/home/HeroReveal.tsx`, which `app/page.tsx` renders through the preview switch described below. It keeps `[data-hero-reveal]`. It shares `components/sections/home/HeroFigure.tsx`:
  - The figure is `[data-hero-figure]` and equals patients x $94 x 12, where $94 is the 2026 Medicare rate for codes 98977 and 98980 (`rtmYear` in `lib/revenue.ts`). The patient count is `defaultPatients`, 100, so the figure reads `$112,800`.
  - The line under the figure is plain `lead` text, "from 100 patients reviewed at home". The hero holds no radio and no text input.
  - A second version of the line, `TypedFigure`, shows when `HeroReveal` gets `figure="typed"`. It reads "from [100] patients reviewed at home", where the box is a HeroUI number field named "Patients reviewed at home" that takes whole numbers from 1 to 750 (`maxPatients`). The figure follows each valid keystroke and counts to the new value in 400ms, or jumps under reduced motion. The arrow keys move the count by 10. An empty or invalid entry keeps the last valid count. A polite live region reads out the figure once the count has rested for 1 second.
  - Preview only: `app/page.tsx` renders the hero through `components/sections/home/HeroFigurePreview.tsx`, which picks the version from `?figure=fixed` or `?figure=typed`. The server and a link without the query render `fixed`, so a direct load of `/?figure=typed` shows `fixed` until the page hydrates. A pill fixed at the bottom right, the group "Hero figure preview" with the buttons `fixed` and `typed`, switches the query without a reload. Reverting the commit "chore: add a preview pill for the hero figure versions" removes all of it.
  - The fine print reads "2026 Medicare national average for remote therapeutic monitoring, codes 98977 and 98980. Before any costs. Your payer sets the rate." with a `Use your own numbers` link to `/revenue#calculator`.
  - The button row is `[data-header-cta]`, so the header's own button stays hidden while it is on screen.
- `home-hero-reveal` (`HeroReveal.tsx`, `RevealPanel.tsx`) puts the text in a left-aligned column and a 4:3 panel on the right from 1024px. The h1 reads "Turn home exercise into a new revenue stream". The panel is a `<canvas>` that draws a hidden muted loop, `/workspace/mesh-reveal.mp4`: raw footage left of a white divider, the same frames with the tracked body right of it. The divider handle is a `role="slider"` named "Show what Landing measures" (0 to 100, arrow keys move 5). It rests at 85, then moves once to 40 in 1.4s. Captions in the bottom corners read "Home video $0 today" and "Measured and reviewed $94 a month". The fine print under the panel starts with "Staff demonstration.". The hero has no corner arcs.
- `home-session` is the sky sheet "How Landing reads a home session.". From 1024px a muted loop of the tracked body (`/workspace/mesh-loop.mp4`, `components/ui/LoopVideo.tsx`) fills 7 of 12 columns with the caption "A test recording by Landing staff, not a patient.", and three hairline rows fill the rest: "Finds the body in each video" with 18,439 "points on the body surface", "Counts the reps and measures the joints" with 43 "body measures", and "Flags the moment for your review". A `See every step →` link to `/product#how-a-video-is-read` closes the rows. Below 1024px the clip sits on top. The clip plays only while on screen and never under reduced motion, where its poster shows.
- `home-review` is the white row with the h2 "PT review that starts with the flags" and the `PT app exercise review` clip (`DemoClip name="exerciseReview"` from `components/sections/product/DemoVideo.tsx`), `/workspace/exercise-review-app-zoom.mp4`, or `/workspace/exercise-review-app-phone.mp4` on phones. Its button is named `Expand PT app exercise review video`, and `Close PT app exercise review video` once open.
- `home-setup` is the sky "Setting up your clinic." section (`components/sections/home/Setup.tsx`): the h2 and a large "15 minutes" on one row, three h3 steps ("We set up your clinic", "You add your patients", "You start reviewing") on one blue line, "Landing works alongside your EHR" with Jane, WebPT, Prompt and Raintree, and a `See how setup works` link to `/getting-started`.
- `home-safesock` is the first row of the last white sheet: the h2 "SafeSock", the purpose and status sentences from `lib/safesock.ts`, a `See SafeSock →` link to `/safesock`, and the `safesock.hero` render with a `Concept render` caption.
- `home-awards` is the "Awarded by" marquee of 14 logos (`components/sections/home/Awards.tsx`, `components/Marquee.tsx`) under the SafeSock row. The list renders four times, and copies 2 to 4 are `aria-hidden`.
- `home-cta` is the closing card, last in `<main>` (see the README).
- `home-menu` is the phone menu popover below 1024px (the README's Shared chrome describes it).

## How to get to it (user POV)

- Open the site root, or choose `Landing Health home` in the header or footer from any page.

## Driving it with verify.mjs

Preconditions:

- `doctor: ready`.

- **Load proof.** Run `MSYS_NO_PATHCONV=1 node .claude/skills/verify-landing_website/scripts/verify.mjs --routes /`. The summary shows `/` clean at desktop and mobile, and `home-desktop-full.png` shows the sections above in order.
- **Hero figure.** `verify.mjs` already asserts `$112,800` on load, the line "from 100 patients reviewed at home", no radio and no text input in the hero, and the reveal canvas and slider on `/` (the `site` check). To drive it by hand with a server held on `<port>`, run this.

  ```js
  await page.goto(base + "/");
  const hero = page.locator("main [data-hero-reveal]");
  await hero.locator("[data-hero-figure]").filter({ hasText: "$112,800" }).waitFor();
  await hero.getByText("from 100 patients reviewed at home", { exact: true }).waitFor();
  await page.getByRole("link", { name: "Use your own numbers" }).click();
  await page.waitForURL(base + "/revenue#calculator");
  ```

  The figure reads `$112,800`, the line sits under it, and the link lands on the calculator just under the header.
- **Typed figure (preview only).** `verify.mjs` asserts that `/?figure=typed` holds one field named "Patients reviewed at home" in the hero and that typing 250 makes the figure read `$282,000` within 1.5s (the `site` check, with reduced motion). To drive it by hand with a server held on `<port>`, run this.

  ```js
  await page.goto(base + "/?figure=typed");
  const hero = page.locator("main [data-hero-reveal]");
  const field = hero.getByRole("textbox", { name: "Patients reviewed at home", exact: true });
  await field.fill("250");
  await hero.locator("[data-hero-figure]").filter({ hasText: "$282,000" }).waitFor({ timeout: 1500 });
  await field.press("ArrowUp");
  await hero.locator("[data-hero-figure]").filter({ hasText: "$293,280" }).waitFor({ timeout: 1500 });
  ```

  With motion on, the figure counts for 400ms before it settles. ArrowUp moves 250 to 260, $293,280.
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
- The marquee and the hero rise are CSS animations or play once. `verify.mjs` freezes animations for screenshots, so a mid-motion frame never shows up in a diff. If you change motion, check it by eye, and keep it per the Motion section of `DESIGN.md`.
- The marquee cuts logos at both edges by design. Under reduced motion it wraps into one centered list with the copies hidden.
- The PT review video autoplays muted, except under reduced motion. A black frame before the poster loads is normal.
- The menu popover fades in. A screenshot taken right after the links appear shows the hero text through a half-transparent panel. Wait 1s, and the panel is opaque.
- The reveal panel draws on a canvas, so its footage is not an image in the accessibility tree and a screenshot is the only way to see it. `verify.mjs` samples canvas pixels on both sides of the divider after 1.5s. The divider's automatic move runs once, so a screenshot within the first 2s catches it mid-move; wait 2.5s for the rest position at 40.
