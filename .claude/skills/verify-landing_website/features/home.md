# Home

The home page (`/`, title `Landing Health`) opens with the hero, which shows the h1, a lead, two buttons, and a picture of the patient app beside the PT app. Below it sit "What patients do in Landing" on pale blue, "What PTs do in Landing" on white, "Setting up your clinic" on solid blue, the "Awarded by" logos on white, and the closing sheet. The announcement bar and header sit above all of it (see the README's Shared chrome).

## Sub-features

- `home-hero` is `components/sections/home/Hero.tsx`, marked `[data-hero]`. The left column holds the h1 "Stay with your patients between visits" on three lines, the lead, and the `Book a demo` and `See the product` buttons. The button row is `[data-header-cta]`, so the header's own button stays hidden while the row is on screen.
- `home-hero-loop` is the picture on the right. A phone frame plays `/app/patient-app.mp4`, an 18 second loop of the patient app. Behind it the PT app shows the same video, and the PT's message sits in front at the bottom right. The caption says that Landing staff recorded it with sample data.
- `home-patients` is three phones in a list, each under an h3 and one sentence: "See today’s exercises", "Film a set and send it", and "Read what the PT says". From 768px the three phones sit side by side and their tops line up.
- `home-pts` is two rows, "The PT builds the plan" and "The PT watches the video and writes back", each with a picture of the PT app. Below 640px `AppWindow` swaps in a picture captured in a narrow window.
- `home-setup` is `components/sections/home/Setup.tsx`, a timeline (`[data-setup-timeline]`) of three h3 steps on one line that ends at a large "15 minutes to start". The line runs across from 1024px and down below 1024px. Under it, one sentence says the clinic keeps its notes, billing and scheduling in its own EHR, beside a `See how setup works` link to `/getting-started`.
- `home-awards` is the "Awarded by" marquee (`components/sections/home/Awards.tsx`, `components/Marquee.tsx`). The list renders four times, and copies 2 to 4 are `aria-hidden`.
- `home-cta` is the closing sheet, last in `<main>` (see the README).
- `home-menu` is the menu below 1024px (see the README's Shared chrome).

## How to get to it (user POV)

- Open the site root, or choose `Landing Health home` in the header from any page.
- Old links to `/safesock`, `/company`, `/about` and `/devices` redirect here.

## Driving it with verify.mjs

Preconditions:

- `doctor: ready`.

- **Load proof.** Run `MSYS_NO_PATHCONV=1 node .claude/skills/verify-landing_website/scripts/verify.mjs --routes /`. `home-desktop-full.png` shows the sections above in order. The `site` check covers the hero, the order of the sections, the hero loop, and the timeline.
- **Phone menu.** With a server held on `<port>`, run this snippet at mobile size.

  ```js
  await page.goto(base + "/");
  await page.getByRole("button", { name: "Menu" }).click();
  const nav = page.getByRole("navigation", { name: "Phone navigation" });
  await nav.waitFor();
  for (const name of ["Product", "Getting Started", "Security"]) await nav.getByRole("link", { name }).waitFor();
  await page.waitForTimeout(1000);
  await page.screenshot({ path: "<evidence>/home-menu-open.png" });
  await nav.getByRole("link", { name: "Product" }).click();
  await page.waitForURL(base + "/product");
  ```

  The menu lists three links, and choosing Product lands on `/product`.

## Gotchas

- The app pictures use sample data and Landing staff. When an app screen changes, capture it again and update `lib/app-screens.ts`.
- The hero loop starts on its poster, so a screenshot taken at once shows the Today screen. Under reduced motion it stays there.
- `verify.mjs` freezes animations for screenshots, so a frame in the middle of a motion never shows up in a diff. If you change motion, check it by eye, and keep it within the Motion section of `DESIGN.md`.
- The marquee cuts logos at both edges by design. Under reduced motion it stays one row that the visitor scrolls sideways, with the copies hidden.
- The menu fades in. Wait 1s before a screenshot.
