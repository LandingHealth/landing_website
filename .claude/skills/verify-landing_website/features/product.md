# Product

`/product` (title `Product | Landing`) explains the Landing loop between visits. It has the h1 "From home exercise to the next visit", the FeatureTour with a sticky menu and three features, "What Landing measures in each home video" with three figures, Documentation with a sample export, then the closing sheet (see the README).

## Sub-features

- `product-hero` renders the h1 and the `Book a demo` and `See how setup works` buttons. It has no lead and no ordered list, and `verify.mjs` fails the run if `<main>` holds an `ol`.
- `product-tour` is `components/ui/FeatureTour.tsx` on a pale blue sheet with no heading, a `<nav aria-label="Product features">` beside three `<article>` features. The nav links are `Home exercise`, `PT review`, and `Progress and follow-up`, and they target `#home-exercise`, `#pt-review`, and `#progress`. The `pt-review` title is "The PT’s review starts at Landing’s flags". Each feature has one sentence under its title: the patient rates pain and difficulty, the PT marks each flag and sends the patient a comment, and Landing writes a brief before each visit. No page on the site links to these ids now, but keep them stable for links from outside the site.
- `product-tour-active` marks the feature the visitor is reading. An `IntersectionObserver` with a thin band just above the viewport middle sets the active id. The matching nav link gets `aria-current="location"` and turns black with a blue rule, and the other links stay slate, or `mute` from 1024px. The articles themselves never dim.
- `product-tour-sticky` keeps the menu pinned while the tour scrolls. At 1024px and wider it is a left column that pins at `top-24`. Below that it is a horizontal pill row that pins at `top-16` under the header and scrolls sideways to keep the active pill in view.
- `product-demos` shows an expandable looping video in `home-exercise` (`Expand Patient app exercise recording video`) and `pt-review` (`Expand PT app exercise review video`). The `progress` feature shows the static `ProgressPreview` (`components/DashboardPreview.tsx`) instead.
- `product-how-read` is the white sheet `#how-a-video-is-read` (`components/sections/product/HowAVideoIsRead.tsx`, copy in `lib/reading.ts`) with the centered h2 "What Landing measures in each home video". From 1024px the mesh loop (`/workspace/mesh-loop.mp4`) sits straight on the sheet in 7 of 12 columns with the caption "The tracked body from one home video, recorded by Landing staff.", and the other 5 columns hold 18,439 "points on the body surface" over a `dl` of two figures: 43 "body measures" and 5,952 "exercises in Landing’s library". Each figure is the `dd` and sits above its one-line label. The two figures sit side by side on one line where the column is wide enough (1440px), and the second drops under the first in a narrower column. The section prints no example of a body measure, because the clip draws the knee and hip angles on the body, and no count of movement mistakes. The section has no steps and no numbered list, and the clip does not stick. Below 1024px the clip comes first.
- `product-documentation` is the pale blue sheet `#documentation` (`components/sections/product/Documentation.tsx`) in the getting-started row format. The left column has the h2 "Documentation", the sentence "Landing exports a Home Program Summary for each patient as a PDF, ready to attach to the chart in your clinic’s EHR.", six hairline lines on what the summary holds, and an `Open the sample PDF →` link. The other three columns show page 1 of the sample (`/samples/home-program-summary-1.webp`, alt "Page 1 of a sample Landing Home Program Summary") over page 2, which sits offset right and down behind it, and the caption "A sample summary with made-up patient data.". Both pages are 1240 x 1605 and served unoptimized, so `naturalWidth` is 1240. Page 1 is a link to `/samples/landing-home-program-summary-sample.pdf`, which the server returns as `application/pdf`. At 1280 page 1 is 640px wide.

## How to get to it (user POV)

- Choose `Product` in the header or phone menu.
- Choose `See the product` on the home hero.
- Choose `See what Landing measures` in the home session section, which opens `/product#how-a-video-is-read`.

## Driving it with verify.mjs

Preconditions:

- `doctor: ready`.

- **Load proof.** Run `MSYS_NO_PATHCONV=1 node .claude/skills/verify-landing_website/scripts/verify.mjs --routes /product`. `product-desktop-full.png` shows the menu column beside the first feature.
- **Menu follows the scroll.** With a server held on `<port>`, run this at desktop size (1440x900).

  ```js
  const active = () => page.evaluate(() => document.querySelector("nav[aria-label='Product features'] [aria-current='location']")?.textContent);
  await page.goto(base + "/product");
  await page.waitForFunction(() => document.querySelector("nav[aria-label='Product features'] [aria-current='location']")?.textContent === "Home exercise");
  for (const [id, name] of [["pt-review", "PT review"], ["progress", "Progress and follow-up"]]) {
    await page.evaluate((i) => document.getElementById(i).scrollIntoView({ block: "center" }), id);
    await page.waitForFunction((n) => document.querySelector("nav[aria-label='Product features'] [aria-current='location']")?.textContent === n, name);
  }
  await page.screenshot({ path: "<evidence>/product-tour-progress.png" });
  ```

  The active link follows the feature in the middle of the screen, and the shot shows `Progress and follow-up` as the one black link with a blue rule in the menu.
- **Menu click.** Choose `PT review` in the menu. Assert `location.hash === "#pt-review"`, that the link has `aria-current="location"`, and that `#pt-review` top is between 0 and 200px of the viewport top (below the sticky header).
- **Deep link.** Load `base + "/product#progress"` directly. The `Progress and follow-up` link is current after the scroll settles.
- **Mobile pill row.** At mobile size, scroll into the tour and read `getBoundingClientRect().top` of the `Product features` nav. It stays at 64px (`top-16`) while a feature scrolls beneath it.
- **Demo expand.** Click `Expand PT app exercise review video`, wait for `Close PT app exercise review video`, wait 800ms, assert the video is playing, screenshot, and press Escape.

## Gotchas

- The menu highlights by scroll position. Use `scrollIntoView({ block: "center" })`, not `scrollTo(bottom)`, when you assert on `progress`, because the last feature may never cross the viewport band when little page remains below it.
- `scroll-mt-32` (mobile) and `scroll-mt-24` (desktop) offset the anchors under the sticky header. A shot where the feature title hides under the header is a regression.
- A nav link sets the active id on click before the observer runs. A click assertion that passes does not prove the observer, so use the scroll recipe for that.
- There is no revenue block here any more. `components/sections/product/MovedSections.tsx` sends `/product#revenue` to `/#calculator` and `/product#security` to `/security` once the page loads. The revenue calculator lives at `/#calculator` on the home page.
- The videos autoplay muted and loop. Under reduced motion they do not start, and the poster shows.
