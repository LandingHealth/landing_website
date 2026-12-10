# SafeSock

`/safesock` (title `SafeSock | Landing`) presents SafeSock, a sensor sleeve that is still in development. The page has three parts: the hero, a `sky-soft` sheet on the problem and what SafeSock is designed to measure, and the white `#workflow` sheet with the loading chart and the pressure map. The page has no status card and no closing card, so the footer follows the `#workflow` sheet (see the README).

## Sub-features

- `safesock-hero` is a two-column section from `lg`. The left column is centered and holds the h1 "SafeSock", one lead line (`safesock.purpose` and `safesock.status` from `lib/safesock.ts`: "SafeSock is a sensor sleeve designed to show how much weight a patient puts on an injured leg between visits. SafeSock is in development with Landing’s engineering partners.") and one primary button, `Talk about SafeSock`, which opens Calendly (`demoHref`). The button row carries `data-header-cta`, so the header's `Book a demo` stays hidden while the button shows. The right column is `public/safesock/render-white.jpg` (`safesock.hero`) on a `#f1f1ee` rounded figure with a `Concept render of SafeSock` label in the bottom right corner.
- `safesock-why` is the `sky-soft` sheet. It holds the centered heading "The limit is set in the clinic. The loading happens at home.", the problem line "Clinics have no measure of the load between visits. SafeSock is designed to record the load from every step." and the navy measures card (`components/sections/safesock/MeasuresCard.tsx`). The card's h2 is "What SafeSock is designed to measure." Three drawings stand in for body text, each with its sentence as the `aria-label` and an h3 under it: step peaks against a limit line ("The load on each step."), a sideways sole with a pressure heatmap ("Pressure under the foot."), and a grid of days ("Day by day."). The heatmap has a key under it: three solid blocks (blue, sky, orange) and the caption "Pressure, lower to higher". The three drawings sit in one row from `md`, and their h3s start on the same line.
- `safesock-workflow` is the white `#workflow` sheet. The heading is "How SafeSock would help a PT review loading." Under it, `LoadingChart` shows three figures ("of body weight is this week’s limit, set by the PT", "of body weight on the heaviest step today", "days with a step over the limit"), a plot labelled "Heaviest step each day, as % of body weight" that the left and right arrow keys step through day by day, a legend ("Heaviest step each day", "The PT’s limit", "Day over the limit", "Planned") and a screen-reader table.
- `safesock-pressure-map` closes the `#workflow` sheet (`components/sections/safesock/PressureMap.tsx`). From `lg` a navy rounded panel with an upright sole heatmap and the same key sits on the left. On the right are the h3 "Where pressure concentrates under the foot.", one sentence, a HeroUI slider labelled `Moment in the step` (0 to 100, marks Heel strike, Mid stance and Push off), the label "Share of pressure at this moment" over four rows (Heel, Midfoot, Ball of the foot, Toes, each with a bar and a percent) and the caption "Sample data. SafeSock is in development." Below `lg` the panel comes first. The slider starts at 50. The region with the highest share has an orange bar and the other bars are blue. The sole's `aria-label` reads "Sample pressure under the foot at <moment>. The <region> takes the highest share, <n>% of the pressure."

## How to get to it (user POV)

- Choose `SafeSock` in the header, footer, or phone menu.
- Old links to `/devices` redirect here.

## Driving it with verify.mjs

Preconditions:

- `doctor: ready`.
- A production server is held on `<port>` (`pnpm build`, then `pnpm start -p <port>`).

- **Load proof.** Run `MSYS_NO_PATHCONV=1 node .claude/skills/verify-landing_website/scripts/verify.mjs --routes /safesock`.
- **Look at it.** Screenshot `/safesock` at 1440x900 and 390x844 and confirm the sleeve render shows with its `Concept render of SafeSock` label, the measures card shows the sole heatmap with its key, and the page has no horizontal overflow.
- **Pressure map.** Scroll the navy panel into view and wait 3.5 seconds. The slider (`[role=slider]` named `Moment in the step`) should rest at 50 (`aria-valuetext` reads `50%`) with the rows at Heel 33%, Midfoot 21%, Ball of the foot 37%, Toes 9%. Focus the slider and press `Home`: the rows read 80%, 12%, 8%, 0%. Press `End`: the rows read 0%, 5%, 60%, 35%. The four percents add up to 100 at every slider value.
- **Reduced motion.** With `prefers-reduced-motion: reduce`, the slider stays at 50 when the panel scrolls into view.

## Gotchas

- The pressure map plays a first-view move once, when half the navy panel is in view: the slider goes from 50 to 0, then to 100, then back to 50, in about 3 seconds. Read the rows only after the move ends, or after a key press on the slider, which stops the move.
- The first-view move does not run under reduced motion.
- The sole heatmap shows no sensor positions, because the sensor layout is not public. A drawing with sensor dots on it is a regression.
- The expandable video from the old page is gone. `Expand SafeSock video` no longer exists.
