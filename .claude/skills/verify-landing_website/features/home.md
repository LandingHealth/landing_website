# Home

The home page (`/`, title `Landing Health`) opens with the h1 "Turn home exercise into a new revenue stream", a large dollar figure that reads `$48,000` with "added a year", a patients slider, and a `Book a demo` and a `See the product` button. Below it sit "Patients spend 98.8% of their week outside the clinic." with a 168-hour grid and the expandable PT review video, "How Landing reads a home session." on a sky sheet, the peach "Setting up your clinic." section, an "Awarded by" logo marquee, then the shared closing call-out on sun (see the README). The announcement bar and header sit above all of it (see the README's Shared chrome).

## Sub-features

- `home-hero` renders the h1, the revenue figure (`components/sections/home/HeroRevenue.tsx`), the two buttons, and the `HeroArcs` backdrop. The figure is `[data-hero-figure]` and equals patients x $100 x 12. The slider is a native range named `Patients using Landing in recovery`, 40 by default, so the figure reads `$48,000` on load and `$96,000` at 80. `HeroArcs` shows at 1280px and wider only.
- `home-week` is the week grid (`components/sections/home/WeekGrid.tsx`): 168 cells, 2 navy clinic hours and 166 orange home hours. It is `aria-hidden`, and its legend reads "2 hours in your clinic" and "166 hours at home". The orange cells fill as a wave when the grid scrolls into view, and are static under reduced motion.
- `home-video` is the week section's `ExpandableMedia` (`components/ExpandableMedia.tsx`) of `/workspace/exercise-review.mp4`. Its button is named `Expand PT review video`, and `Close PT review video` once open.
- `home-product` renders three `<article>` cards, each labelled by `home-exercise-title`, `pt-review-title`, or `progress-title`. Each has an app screenshot (`ScreenCrop`), a body, and a link named `See home exercise`, `See PT review`, or `See progress and follow-up`. The links target `/product#home-exercise`, `/product#pt-review`, and `/product#progress`.
- `home-awards` is the "Awarded by" marquee of 14 logos (`components/sections/home/Awards.tsx`, `components/Marquee.tsx`). The list renders four times, and copies 2 to 4 are `aria-hidden`.
- `home-setup` is the peach "Setting up your clinic." section (`components/sections/home/Setup.tsx`) with a large 15 minutes, three steps on a drawn line, the EHR names, and a `See how setup works` link to `/getting-started`.
- `home-cta` is the shared closing call-out (see the README).
- `home-menu` is the phone menu popover below 1024px (the README's Shared chrome describes it).

## How to get to it (user POV)

- Open the site root, or choose `Landing Health home` in the header or footer from any page.

## Driving it with verify.mjs

Preconditions:

- `doctor: ready`.

- **Load proof.** Run `MSYS_NO_PATHCONV=1 node .claude/skills/verify-landing_website/scripts/verify.mjs --routes /`. The summary shows `/` clean at desktop and mobile, and `home-desktop-full.png` shows the sections above in order.
- **Product links.** With a server held on `<port>`, run this.

  ```js
  await page.goto(base + "/");
  const links = await page.locator("article[aria-labelledby$='-title'] a[href^='/product#']").evaluateAll((as) => as.map((a) => a.getAttribute("href")));
  if (links.join() !== "/product#home-exercise,/product#pt-review,/product#progress") throw new Error(`product links: ${links}`);
  await page.getByRole("link", { name: "See PT review" }).click();
  await page.waitForURL(base + "/product#pt-review");
  ```

  The URL lands on `/product#pt-review`. The product feature file covers the menu state that follows.
- **Hero video expand.** Click `Expand PT review video`, wait for `Close PT review video`, wait 800ms, then screenshot. Assert `!document.querySelector("video").paused`. Press Escape and wait for `Expand PT review video`.
- **Phone menu.** With a server held on `<port>`, run this snippet at mobile size.

  ```js
  await page.goto(base + "/");
  await page.getByRole("button", { name: "Menu" }).click();
  const nav = page.getByRole("navigation", { name: "Phone navigation" });
  await nav.waitFor();
  for (const name of ["Product", "Revenue", "Getting Started", "Resources", "Company"]) await nav.getByRole("link", { name }).waitFor();
  await page.waitForTimeout(1000);
  await page.screenshot({ path: "<evidence>/home-menu-open.png" });
  await nav.getByRole("link", { name: "Product" }).click();
  await page.waitForURL(base + "/product");
  ```

  The popover lists six links, and choosing Product lands on `/product`.

## Gotchas

- Nothing on the page says "Jump to", "NetworkFeed", or "The Workflow" any more. A recipe that looks for them is stale.
- The marquee and the hero rise are CSS animations. `verify.mjs` freezes animations for screenshots, so a mid-motion frame never shows up in a diff. If you change motion, check it by eye in a headed browser, and keep it per the Motion section of `DESIGN.md`.
- The marquee cuts logos at both edges by design. Under reduced motion it wraps into one centered list with the copies hidden.
- The hero video autoplays muted, except under reduced motion. A black frame before the poster loads is normal.
- The menu popover fades in. A screenshot taken right after the links appear shows the hero text through a half-transparent panel. Wait 1s, and the panel is opaque.
