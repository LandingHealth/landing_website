# Clinic planning

`/resources/clinic-planning` is an old address. It redirects permanently (308) to `/revenue`, which redirects (307) to `/#calculator`, so a visitor lands on the revenue calculator on the home page after two hops. The calculator sits in the white `#calculator` sheet under the h2 "How Landing adds revenue to your clinic." and estimates a clinic's monthly and yearly revenue from three streams, using only the numbers the visitor enters. It is a Svelte island, `src/lib/components/revenue/RevenueCalculator.svelte`, which `components/RevenueCalculator.tsx` mounts.

## Sub-features

- `plan-totals` sits on top. The yearly total in `h1` size reads over "added revenue a year", and the monthly total reads over "a month in total". Both are number tickers. A visually hidden `aria-live="polite"` line reads "<monthly> a month, <yearly> a year", which is "$12,000 a month, $144,000 a year" at the defaults.
- `plan-strip` is the share bar, `ol[data-share-bar]`, with one `li[data-share]` per stream in row order: "In recovery" in `brand` blue, "After discharge" in `deep` blue and "Home monitoring" in black. Each span's width is that stream's share of the monthly total, so the bar moves when any number changes. The stream name sits above each span and "N% of revenue" under it, and both labels turn invisible, keeping their height, when the span is narrower than 6.75rem. A visually hidden line per span reads "<name>, N% of monthly revenue". The 4px rule under each row's result has its span's color.
- `plan-streams` is one ruled panel of three `section`s, each labelled by its h3: `#stream-recovery` "In recovery", `#stream-after-discharge` "After discharge" and `#stream-home-monitoring` "Home monitoring". Each row multiplies two inputs and shows its monthly result over "a month".
  - In recovery multiplies `Patients using Landing in recovery` (default 40, 1 to 500) by `Reimbursement per patient each month` (default $100, $0 to $300).
  - After discharge multiplies `Patients on your program after discharge` (default 40, 1 to 500) by `Monthly program fee per patient` (default $100, $25 to $1,000).
  - Home monitoring multiplies `Patients you monitor at home` (default 40, 1 to 500) by `RTM payment per patient each month` (default $100, $0 to $300).
- `plan-input` is `RangeField` (`src/lib/components/revenue/RangeField.svelte`). Each input is a text field with numeric input mode, named by the input's full label, with a short visible label under it and a range slider named `<label> slider`. Typing strips non-digits at once. The value clamps to the range as the visitor types, and the field shows the clamped value once it loses focus or Enter is pressed.
- `plan-note` is the caption under the panel. It says the figures are estimates before any costs, that the calculator uses only the numbers entered, and that the program fee is not Landing’s pricing.
- `plan-rates` is the closed `<details id="rtm-rates">` with the summary `What RTM pays per patient`. It holds three h4 rate groups with 2026 Medicare national averages: Setup (98975), Device supply (98985, 98977) and Treatment management (98979, 98980, 98981). Its `Use a typical month, $94` button sets `RTM payment per patient each month` to $94, and the button is disabled while that input already reads $94. A load with the `#rtm-rates` hash, or a hash change to it, opens the table.
- `plan-redirect` lives in `next.config.mjs`. `/resources/clinic-planning` redirects permanently (308) to `/revenue`, and `/revenue` redirects (307) to `/#calculator`.

## How to get to it (user POV)

- Scroll the home page past the hero. The calculator is the section right under it, and the hero holds no link to it.
- Choose `Resources` in the header, then the `Clinic planning` guide card, which links to `/#calculator`.
- Old links to `/revenue`, `/resources/clinic-planning` and `/product#revenue` land on `/#calculator`. A hash never reaches the server, so `components/sections/product/MovedSections.tsx` forwards `/product#revenue` once the page loads.

## Driving it with verify.mjs

Preconditions:

- `doctor: ready`.

- **Load proof.** Run `MSYS_NO_PATHCONV=1 node .claude/skills/verify-landing_website/scripts/verify.mjs --routes /`. The calculator shows in `home-*-full.png` with its default totals. The `site` check asserts the headings in `#calculator` and the `/revenue` redirect.
- **Redirects.** With a server held on `<port>`, run `curl -sI http://127.0.0.1:<port>/revenue`. It returns 307 with `location: /#calculator`. `curl -sI http://127.0.0.1:<port>/resources/clinic-planning` returns 308 with `location: /revenue`.
- **Slider updates the totals.** Run this at desktop size.

  ```js
  await page.goto(base + "/#calculator");
  const calculator = page.locator("#calculator");
  const slider = calculator.getByRole("slider", { name: "Patients using Landing in recovery slider" });
  await slider.waitFor();
  const live = calculator.locator("[aria-live='polite']");
  await live.filter({ hasText: "$12,000 a month, $144,000 a year" }).waitFor({ state: "attached" });
  await slider.focus();
  for (let i = 0; i < 10; i++) await page.keyboard.press("ArrowRight");
  await live.filter({ hasText: "$13,000 a month, $156,000 a year" }).waitFor({ state: "attached" });
  await page.screenshot({ path: "<evidence>/calculator-slider-after.png" });
  ```

  Ten steps take In recovery from 40 to 50 patients, so that row reads $5,000 and the totals rise by $1,000 a month.
- **Typed input updates a stream.** Fill the text field `Patients on your program after discharge` (`getByRole("textbox", { name: "Patients on your program after discharge", exact: true })`) with `60` and press Enter. The field shows `60`, and the live line reads "$14,000 a month, $168,000 a year".
- **Clamp.** Fill `Monthly program fee per patient` with `5` and blur. The field shows `$25`. Fill it with `5000` and blur. The field shows `$1,000`.
- **Rate table.** Load `base + "/#rtm-rates"` and wait for `#rtm-rates[open]`. The table shows the three h4 groups. Choose `Use a typical month, $94`. The live line reads "$11,760 a month, $141,120 a year", and the button turns disabled.

## Gotchas

- The calculator mounts client-side through `SvelteIsland`. A screenshot taken before it mounts shows the h2 and its lead with the pale blue session sheet right under them. Wait for a `slider` inside `#calculator` before you assert.
- The totals and results are number tickers that count up from 0 over 900ms the first time they come into view, and jump straight to the value under reduced motion. After that, a single change counts to the new value over 900ms. A change that arrives less than 100ms after the one before, as in a slider drag, shows the new value at once. A ticker that has not come into view reads `$0`, so assert on the `aria-live` line instead.
- Totals use tabular numbers. A font change that drops `tabular-nums` makes the numbers jitter as they update.
- Every input is the clinic's own estimate. The $25 fee floor is an input limit, not Landing pricing, and the note under the panel says so. Do not read it as a price claim.
- `/resources/clinic-planning` takes two hops. A check that stops at the first hop sees `/revenue`, which is itself a redirect.
