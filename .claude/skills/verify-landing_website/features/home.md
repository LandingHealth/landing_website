# Home

The home page (`/`, title `Landing Health`) opens with the h1 "Turn home exercise into a new revenue stream", a large dollar figure that reads `$48,000` with "added a year", a patients slider, and a `Book a demo` and a `See the product` button. Below it sit "Patients spend 98.8% of their week outside the clinic." with a 168-hour grid and the expandable PT review video, "How Landing reads a home session." on a sky sheet, the peach "Setting up your clinic." section, an "Awarded by" logo marquee, then the shared closing call-out on sun (see the README). The announcement bar and header sit above all of it (see the README's Shared chrome).

## Sub-features

- `home-hero` renders the h1, the revenue figure (`components/sections/home/HeroRevenue.tsx`), the two buttons, and the `HeroArcs` backdrop. The figure is `[data-hero-figure]` and equals patients x $100 x 12. The slider is a native range (`.hero-range`) named `Patients using Landing in recovery`, 40 by default, so the figure reads `$48,000` on load and `$96,000` at 80. Two lines follow the slider: "{n} patients × $100 reimbursed per patient each month", then "Before any costs. An estimate, not a forecast." with a `Use your own numbers` link to `/revenue#calculator`. `HeroArcs` shows at 1280px and wider only.
- `home-week` is the week grid (`components/sections/home/WeekGrid.tsx`) under the h2 "Patients spend 98.8% of their week outside the clinic.". It has 168 cells, 2 navy clinic hours and 166 orange home hours. From 640px each row is a day, labelled Mon to Sun, and the navy cells sit on Tue and Thu at 10. On phones the rows hold 12 cells with no labels, and the first two cells are navy. The grid is `aria-hidden`, and its legend reads "2 hours in your clinic" and "166 hours at home". The orange cells fill as a wave when the grid scrolls into view, and are static under reduced motion.
- `home-video` is the week section's `ExpandableMedia` (`components/ExpandableMedia.tsx`) of `/workspace/exercise-review-app-zoom.mp4`, or `/workspace/exercise-review-app-phone.mp4` on phones. Its button is named `Expand PT review video`, and `Close PT review video` once open.
- `home-session` is the sky sheet "How Landing reads a home session." (`components/sections/home/SessionDrawing.tsx`). A test recording plays with a knee line drawn over it, three step captions sit under it, and a `Pause` or `Play` button follows the caption when motion is allowed. A `See the product` link to `/product` closes the sheet.
- `home-setup` is the peach "Setting up your clinic." section (`components/sections/home/Setup.tsx`): the h2 and a large "15 minutes" on one row, three h3 steps ("We set up your clinic", "You add your patients", "You start reviewing") on one blue line, "Landing works alongside your EHR" with Jane, WebPT, Prompt and Raintree, and a `See how setup works` link to `/getting-started`.
- `home-awards` is the "Awarded by" marquee of 14 logos (`components/sections/home/Awards.tsx`, `components/Marquee.tsx`) on a white sheet. The list renders four times, and copies 2 to 4 are `aria-hidden`.
- `home-cta` is the shared closing call-out on sun (see the README).
- `home-menu` is the phone menu popover below 1024px (the README's Shared chrome describes it).

## How to get to it (user POV)

- Open the site root, or choose `Landing Health home` in the header or footer from any page.

## Driving it with verify.mjs

Preconditions:

- `doctor: ready`.

- **Load proof.** Run `MSYS_NO_PATHCONV=1 node .claude/skills/verify-landing_website/scripts/verify.mjs --routes /`. The summary shows `/` clean at desktop and mobile, and `home-desktop-full.png` shows the sections above in order.
- **Hero slider.** `verify.mjs` already asserts `$48,000` on load and `$96,000` at 80 (the `site` check). To drive it by hand with a server held on `<port>`, run this.

  ```js
  await page.goto(base + "/");
  const slider = page.getByRole("slider", { name: "Patients using Landing in recovery" });
  await slider.focus();
  for (let i = 0; i < 40; i++) await page.keyboard.press("ArrowRight");
  await page.locator("[data-hero-figure]").filter({ hasText: "$96,000" }).waitFor();
  await page.getByRole("link", { name: "Use your own numbers" }).click();
  await page.waitForURL(base + "/revenue#calculator");
  ```

  The figure reads `$96,000`, the first line under the slider starts with "80 patients", and the link lands on the calculator just under the header.
- **Video expand.** Click `Expand PT review video`, wait for `Close PT review video`, wait 800ms, then screenshot. Assert `!document.querySelector("video").paused`. Press Escape and wait for `Expand PT review video`.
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

  The popover lists five links, and choosing Product lands on `/product`.

## Gotchas

- Nothing on the page says "Jump to", "NetworkFeed", or "The Workflow" any more. A recipe that looks for them is stale.
- The marquee and the hero rise are CSS animations. `verify.mjs` freezes animations for screenshots, so a mid-motion frame never shows up in a diff. If you change motion, check it by eye in a headed browser, and keep it per the Motion section of `DESIGN.md`.
- The marquee cuts logos at both edges by design. Under reduced motion it wraps into one centered list with the copies hidden.
- The PT review video autoplays muted, except under reduced motion. A black frame before the poster loads is normal.
- The menu popover fades in. A screenshot taken right after the links appear shows the hero text through a half-transparent panel. Wait 1s, and the panel is opaque.
