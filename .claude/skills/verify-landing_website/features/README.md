# landing_website verification map

This directory is the maintained source for verifying what a visitor sees on the Landing Health marketing site. Read this index, run `scripts/verify.mjs` for the load-level checks, then use the matching feature file for anything a visitor does beyond loading a page.

## Baseline preconditions

- Work from a worktree root with `node_modules` installed (`pnpm install`).
- `node .claude/skills/verify-landing_website/scripts/verify.mjs --doctor` prints `doctor: ready`. Its `port` value is this worktree's port, written `<port>` below.
- Never drive a server that this worktree did not start. Other worktrees run their own on other ports.

## Driving conventions

- Load-level proof for every route comes from one `verify.mjs` run. Feature files add only the interactions it does not do.
- For an interaction recipe, build once (`pnpm build`), then hold a server with `pnpm start -p <port>` in the background, run the snippet, and stop that server pid tree when done. Save each snippet as a Node ESM file under the scratchpad and run it with `node <file>.mjs` from the worktree root so `playwright` resolves.
- Every snippet starts the same way:

  ```js
  import { chromium } from "playwright";
  const base = "http://127.0.0.1:<port>";
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  ```

  Use `{ viewport: { width: 1440, height: 900 } }` for desktop. End with `await browser.close()`.
- Prefer roles and accessible names (`page.getByRole("button", { name: "Menu" })`) over CSS classes. The classes are Tailwind utilities and change with every restyle.
- The app writes curly apostrophes in copy (`Neil’s`, `couldn’t`). Match those names with a regex.
- Write recipe screenshots into the same evidence dir as the `verify.mjs` run they go with.

## Proof and skip reporting

- A route is proven at both widths only when `verify.mjs` reports it clean and you have looked at its PNGs.
- An interaction is proven by a screenshot before and after the action, plus an assertion on the resulting state.
- Report a recipe you could not run with the command you tried and the unmet precondition. Do not report it as verified by a different path.

## Feature entry contract

Each feature file starts with an H1 and one paragraph on what the visitor sees. It then has exactly four H2s in this order: `Sub-features`, `How to get to it (user POV)`, `Driving it with verify.mjs`, and `Gotchas`.

## Shared chrome

Every page shares the announcement bar, header and footer from `app/layout.tsx`. The three pages that sell also end on the closing sheet. The components are below.

- **Announcement bar** (`components/AnnouncementBar.tsx`) is a blue strip above the header, 40px tall, and not sticky. It reads "New article: <title>" with a `Read more →` link. The text and target come from `announcement` in `lib/site.ts`, which names the first entry of `resources` in `lib/resources.ts`. Setting `announcement` to `null` removes the bar.
- **Header** (`components/Header.tsx`) is sticky with a bottom hairline. It has a home link named `Landing Health home` on the left, then on the right a `Primary navigation` nav at 1024px and wider (Product, Getting Started, Resources) and a `Book a demo` button that opens Calendly. On `/`, `/product`, `/getting-started` and `/safesock` the header button is hidden and inert while the hero's own button row (`data-header-cta`) is on screen, and slides in once you scroll past it. Below 1024px the nav collapses into an icon button named `Menu`. It opens a popover dialog named `Menu` that holds `Phone navigation` with the three links. SafeSock and Company have no header tab, and the footer links to both. The home feature file holds the menu recipe.
- **Footer** (`components/Footer.tsx`) is navy with a hairline on top: `© <year> Landing Health` on the left and a `Footer` nav of two untitled columns. The first has Product, Getting Started, Resources, Company, Careers, Referral, Security, Privacy, and SafeSock; the second has Contact (mailto) and LinkedIn.
- **Closing sheet** (`components/ui/CtaSheet.tsx`, `[data-closing]`) renders last in `<main>` on `/`, `/product` and `/getting-started` only. Every other page ends at its own last section, then the footer. It is a navy sheet as wide as the page with rounded top corners, on a section in the tone of the sheet above (white, or sky on `/product`). The navy sheet ends flush on the navy footer, and the footer's top hairline is the only divider, so the two read as one navy block. The navy sheet holds the h2 "Monitor home exercise and get paid for the monitoring in one system" in white and one orange `Book a demo` button (to Calendly). From 640px, thin blue and orange arcs sit clipped inside its top left and bottom right corners. The `site` check in `verify.mjs` asserts where it renders.

## Features

- [Home](./home.md) covers `/`, the hero, the `#calculator` sheet, the session section, the PT review row, setup, the award marquee, and the phone menu.
- [Product](./product.md) covers `/product` and the FeatureTour sticky menu (`#home-exercise`, `#pt-review`, `#progress`).
- [SafeSock](./safesock.md) covers `/safesock`.
- [Getting started](./getting-started.md) covers `/getting-started` and the three setup steps.
- [Clinic planning](./clinic-planning.md) covers the revenue calculator at `/#calculator` on the home page, and the `/revenue` and `/resources/clinic-planning` redirects to it.
- [Resources and articles](./resources-articles.md) covers `/resources`, the flyer PDF, and the six article pages.
- [Company](./company.md) covers `/company`: mission, four ideas, awards, careers and contact.
- [Security](./security.md) covers `/security`, its jump links, and the five topic lists.
- [Careers](./careers.md) covers `/careers`, the open roles, and the application form at `#apply`.
- [Privacy](./privacy.md) covers `/privacy` and its three jump links.
- [Referral](./referral.md) covers `/referral`.

## Redirects

`next.config.mjs` redirects `/apply` to `/careers#apply` (307), `/schedule` to Calendly (307), `/revenue` to `/#calculator` (307), and, permanently (308), `/resources/clinic-planning` to `/revenue`, `/devices` to `/safesock`, `/integration` to `/getting-started`, `/about` to `/company`, and `/team` to `/careers`. `verify.mjs` checks only links that pages render. After you touch the redirects, run `curl -sI http://127.0.0.1:<port>/about` for each one and read the status and `location` header.

## Scripts

- `scripts/verify.mjs` is the load-level harness the SKILL.md describes.
