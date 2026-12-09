---
name: Landing website theme
library: "@heroui/react"
styles: "@heroui/styles"
modes:
  - light
source: "app/globals.css"
---

# Landing website theme

This file is the visual contract for the Landing Health marketing site. `app/globals.css` is the source of truth. When this file and `app/globals.css` disagree, follow the CSS and fix this file in the same change.

`AGENTS.md` says how to build with HeroUI. This file says what the result looks like.

## Design direction

- The site wears the palette of the Landing apps (the PT app, patient web and the native app): white and `sky-soft` sheets, `navy` text, and `orange` for the primary action. The apps' theme files are the reference: `landing_assistant/src/app/globals.css`, `landing_patient_facing_app/src/app/globals.css` and `landing_patient_mobile/src/ui/theme.ts`. The founders asked for a brighter, more upbeat site, so the site adds one color the apps do not have: `blue`. Any other color that is not in those files does not belong on the site.
- Text stays `navy`, or white on a navy fill. `orange` and `blue` are fills and strokes, never text. No gradients, and no hex value in a component.
- The page layouts follow vitalize.care. Landing keeps its own copy, logo, photos, and videos. Never copy Vitalize's logos, imagery, text, or font files.
- Sections alternate between white and `sky-soft`, the home setup section included. A sheet can round its top or bottom corners by 40px so it reads as laid over its neighbor.
- Orange fills the primary button. Its other uses are the over-limit marks in the line drawings on the navy SafeSock card, where `attention` is too dark to see, one of the home hero arcs, the review mark in the home hero's month drawing, the bar under the `statement` hero's figure, and the After discharge span on the /revenue timeline with its dot in the calculator. It never colors text, and white text never sits on it, because both pairs fall under 4.5:1. Navy does the rest of the marking, as it does in the apps: links are navy and underlined, the active feature menu item is navy with a navy rule, and a title that is a link underlines on hover. Small labels and index numbers are `slate`. The announcement bar is the one full-width `sky` band.
- Product videos, screens and charts sit straight on the sheet at the full width of their column. Nothing wraps them in a tinted panel, because a panel adds a margin and makes the visual smaller. A white recording gets 12px corners and a 1px `hair` border so its edge shows on a white sheet. The closing call to action is a navy card, `CtaSheet`. No gradients, background images, or background video.
- `navy` also fills the one dark card per page (`DarkCard`), such as what a clinic needs on /getting-started. The home page has none. It holds a title and a short list of H3 lines. A body line under an item and a number beside it are optional, and the number is only for a real sequence (`numbered`). Below `sm` it uses 16px corners and a `white/25` rule 24px under every item, the last included.
- The site has one mode. Do not add dark mode, a `.dark` class, `data-theme="dark"`, or a `prefers-color-scheme` rule.
- Build from HeroUI components before you write a custom control. Style them with the tokens below.

## Colors

Use the semantic HeroUI utilities for anything built from HeroUI components. Use the Landing palette utilities for page layout. Do not write a hex value in a component.

| Role | Tailwind utilities | CSS variables | Value | Use |
| --- | --- | --- | --- | --- |
| Canvas | `bg-background text-foreground` | `--background`, `--foreground` | white, navy | Page background and default text |
| Surface | `bg-surface` | `--surface` | white | Cards and accordions |
| Secondary surface | `bg-surface-secondary` | `--surface-secondary` | sky-soft | A quiet nested region |
| Overlay | `bg-overlay` | `--overlay` | white | Menus, popovers, dialogs |
| Accent | `bg-accent text-accent-foreground`, `hover:bg-accent-hover` | `--accent`, `--accent-foreground`, `--accent-hover` | orange, navy, orange-hover | The primary action |
| Neutral action | `bg-default text-default-foreground` | `--default`, `--default-foreground` | sky-soft, navy | Neutral controls and selected states |
| Focus | `outline-focus`, `ring-focus` | `--focus` | attention | Focus outline on every control |
| Link | none | `--link` | navy | HeroUI `Link` color |
| Field | `bg-field text-field-foreground` | `--field-background`, `--field-foreground`, `--field-border` | white, navy, navy at 20% 1px | Inputs and text areas |
| Border and separator | `border-border`, `border-separator` | `--border`, `--separator` | hair | Component edges and rules |
| Danger | `text-danger`, `bg-danger` | `--danger` | attention | Validation errors and the over-limit marks in the SafeSock chart. The apps have no red |

Attention is the focus color, as in the apps. It keeps at least 4.9:1 against white, `sky-soft` and `sky`. On a navy fill, use `focus-visible:outline-white`, as the `onDark` button does.

The Landing palette sits beside the semantic tokens as plain Tailwind colors.

| Utility stem | Value | Use |
| --- | --- | --- |
| `navy` | `#0c0e32` | Headings and primary text, the dark card, the closing call to action card, the footer, the active feature menu item |
| `sky` | `#dcebf4` | The announcement bar, the secondary button, chips, the outer band of the corner arcs |
| `sky-soft` | `#eef5f9` | Alternate section background, quiet cards |
| `sky-hover` | sky mixed with 8% black | Hover on a sky fill |
| `orange` | `#ea652b` | The primary button fill, the logo mark, the over-limit marks in the drawings on the navy SafeSock card, a home hero arc, the review mark in the home hero's month drawing, the bar under the `statement` hero's figure, and the After discharge span on the /revenue timeline with its dot in the calculator. Never text |
| `orange-hover` | `#f07a45` | Hover on the primary button |
| `attention` | `#a4471e` | Focus outlines, validation errors, the over-limit chart marks. The one orange that may color text |
| `ready` | `#157a46` | A positive status dot |
| `blue` | `#2f80ed` | Vivid fills and drawn marks. Never text |
| `slate` | navy at 75% | Body text, leads, nav links, small labels, index numbers |
| `mute` | navy at 60% | Inactive feature menu items, captions |
| `hair` | navy at 12% | Rules, card and frame borders, the frame of the home hero's size choice |

The apps write secondary text and rules as navy at an opacity (`text-foreground/75`, `border-foreground/12`). `slate`, `mute` and `hair` name the three steps this site uses, so they are see-through colors. Put them on white, `sky-soft` or `sky` only. On a navy fill use `white/85` for text and `white/25` for rules.

Contrast, measured for text on each background (WCAG ratio, 4.5:1 is the floor for body text):

| Text | On white | On sky-soft | On sky |
| --- | --- | --- | --- |
| `navy` | 18.7 | 17.0 | 15.3 |
| `slate` | 8.6 | 8.1 | 7.7 |
| `mute` | 5.0 | 4.8 | 4.7 |
| `attention` | 6.0 | 5.5 | 4.9 |

On `orange`, navy text is 5.7 and white text is 3.3. On `navy`, white is 18.7, `white/85` is 13.5 and `white/55` is 6.2. `orange` on white is 3.3, which is why it never colors text.

For drawn marks (WCAG non-text contrast, 3:1): `orange` is 3.3 on white and 2.98 on `sky-soft`, just under the floor, and `blue` is 3.9 on white and 3.5 on `sky-soft`. So a mark that carries meaning is `orange` or `blue` on white, and `blue` or `navy` on `sky-soft`.

Two colors sit outside the palette on purpose. `app/safesock/page.tsx` sets `#f1f1ee` behind the SafeSock render because that gray is the background baked into the image. `components/EncryptionLock.tsx` keeps the red and green of the ported lock animation.

## Typography

The site has one typeface, Katagami Sans, the face of the PT app. `app/layout.tsx` loads `app/fonts/katagami/KatagamiSans.woff2` through `next/font/local` under the SIL Open Font License (`OFL.txt` sits beside the file). Headings, body text, labels and numerals all use it. Do not add a second face, a serif, or a mono face for labels or numbers. `font-mono` is the system mono and is only for a code literal such as a URL path.

Take every heading, lead, body, and label size from the `type` table in `lib/site.ts`. Do not write a new font size on a page.

| Key | Size | Use |
| --- | --- | --- |
| `display` | 128px, 64px on phones, weight 500, line height 0.9, tabular numerals | One large figure: the home hero's yearly revenue in the `month` version and the 15 in the home setup section |
| `revealFigure` | 96px at 1440, 88px at 1280, 64px on phones, weight 500, line height 0.9, tabular numerals | The yearly figure in the home hero's `reveal` version, sized so "a year" fits beside it in a half-width column |
| `rowFigure` | 40px, weight 500, line height 1, tabular numerals | A figure at the right edge of a hairline row, with its unit under it in `caption`, as in the home session section and the /product steps (`components/ui/RowFigure.tsx`) |
| `statementLine` | 80px, 36px on phones, weight 500, line height 1 | The words around the figure in the home hero's `statement` H1 |
| `statementFigure` | 200px, 72px at 390, weight 500, line height 0.9, tabular numerals | The figure alone on the middle line of the `statement` H1. It fits $564,000 inside the content width down to 360 |
| `h1` | 60px, 40px on phones, weight 500, line height 1 | One per page |
| `h2` | 40px, 32px on phones, weight 500, line height 1.1 | Section headings |
| `h3` | 24px, weight 500, line height 1.2 | Feature titles, card titles, the Awarded by line |
| `lead`, `leadOnDark` | 20px, line height 1.2, slate or white 70% | The line under an H1 or H2 |
| `body`, `bodyOnDark` | 16px, line height 1.45, slate or white 70% | Short blurbs |
| `label` | 13px, weight 500, sentence case | Small captions on frames and figures |
| `prose` | 16px, 17px from `sm`, line height 1.6 | Article body text |
| `small` | 15px, size only | Meta rows, notes under a heading |
| `caption` | 13px, size only | Field hints, errors, and fine print such as the note under the revenue calculator |

- Headings carry no color of their own. They inherit navy from the body and white inside the navy card.
- Headings use sentence case and `text-balance`.
- Use tabular numbers for values that change, such as the home hero figure and the revenue calculator totals, inputs and results.
- The revenue calculator's row numerals are 30px (`text-3xl`), the one size outside the table. It keeps the calculator to three sizes: the yearly total at `h1`, the row numerals, and `small` labels.

## Layout

The spacing base is 4px through Tailwind spacing utilities.

- `container` in `lib/site.ts` gives a 1280px content width with 80px gutters at 1440, 40px on tablets, and 16px on phones. `gutter` is the same padding without the max width.
- `sectionPad` is 80px top and bottom on desktop, 64px on phones.
- Use `components/ui/Sheet.tsx` for a white or `sky-soft` (`tone="sky"`) section. It already applies `container` and `sectionPad`. A rounded sheet shows its usual neighbor's color in the corners. Pass `under` when the sheet above has another tone. Its 65px scroll margin is the sticky header's height, so a link to a sheet's `id`, such as `/revenue#calculator`, lands just under the header. Pass `bleed` when the content must run edge to edge, such as the SafeSock scroll stage.
- Wide layouts use a four-column grid with 40px gaps. The feature tour puts its menu in column one. Each feature's title sits above its demo, and both span columns two to four. `SectionHeading align="split"` uses the same grid.
- Never crop a product video to fit a frame. Fit the frame to the video.
- The header must fit one row at 320px wide. Below `lg` the navigation links live in the menu.

## Shapes

- Buttons and fields use 4px corners. Do not use pill-shaped buttons.
- Image cards and the dark card use 24px (`rounded-3xl`).
- /product tour titles are left-aligned at every width.
- Sheets use 40px on tablets and up, 24px on phones. The closing call to action card uses 24px, 16px on phones.
- Product videos and screens use 12px (`rounded-xl`) at every width, the home review clip included.

## Elevation

The site is flat. Tone changes and rules separate content.

- Do not add a shadow to a card, a field, or a button.
- A product video or screen may use `shadow-preview` so it lifts off the sheet, from `sm` up. On phones it sits flat.
- Overlays such as the tablet menu popover keep the HeroUI overlay shadow so they read as floating. The phone menu is a sheet under the announcement bar and has no shadow.

## Components

Page chrome is rendered by `app/layout.tsx`: `AnnouncementBar`, `Header`, then the page, then `Footer`. The four pages that sell, /, /product, /revenue and /getting-started, end their `<main>` with `CtaSheet`. Every other page ends at its own last section, right above the footer.

- **Announcement bar.** `components/AnnouncementBar.tsx` reads the single `announcement` entry in `lib/site.ts`. Set it to `null` to hide the bar.
- **Header.** The logo is the orange mark alone, 28px tall with no tile or background, beside the navy wordmark. Logo left, `navigation` centered (Product, Revenue, Getting Started, Resources, Company, SafeSock), a secondary Contact button and a primary Book a demo button on the right. Below `lg`, the links move into the HeroUI Popover menu from `sm`, and into the phone menu below `sm`.
- **Phone menu.** Below `sm` the menu is a HeroUI `Drawer` (placement top) that starts at the header's top edge, so the announcement bar stays visible while it is on screen, and fills the rest of the screen, following vitalize.care. Its first row repeats the closed header with a close icon in place of the menu icon. Below it a 20px-padded column holds the links (8px padding, 4px apart, so the labels sit 39px apart and start 28px from the edge) and, pinned to the bottom with 8px padding and 12px between them, full-width 39px Contact and Book a demo buttons. The drawer keeps focus inside, closes on Escape and returns focus to the trigger, locks page scroll, and the trigger carries `aria-expanded`.
- **Closing call to action.** `components/ui/CtaSheet.tsx`. A white section holds a navy rounded card in the `DarkCard` style, inset by the `container` gutters and 16px (24px from `sm`) above and below. The card holds a centered white H2 and the `primary` Book a demo button, whose focus outline turns white on navy. The thin `orange` and `blue` corner arcs, without the `sky` band, sit clipped inside its top left and bottom right corners from `sm`, 160px square and 224px from `lg`. They are still. The card's padding is 80px top and bottom, 96px from `lg`, so it is about 350px tall at 1280. It takes no props: the heading comes from `demo` in `lib/site.ts`, so the four pages close on the same text.
- **Footer.** Solid `navy` under the page's last section, with a faint `white/12` hairline on its top edge. Copyright on the left, then the two untitled `footerColumns` from `lib/site.ts` (site pages, then Contact and LinkedIn). Edge-to-edge padding like the header.
- **Section primitives.** `components/ui/` holds `SectionHeading`, `Sheet`, `DarkCard`, `FeatureTour`, `NumberedRows`, `IndexNumber`, and `BackLink`. Build page sections from these before you write new layout.
- **Numbered rows.** `NumberedRows` is the ruled three-column list with a number, an H3, and an optional short body. `IndexNumber` is that plain slate numeral (`1`, not `01`) on its own, with `onDark` for the navy card. Number a list only when its order matters.
- **Home session section.** On the `sky-soft` sheet after the hero, "How Landing reads a home session." From `lg` the mesh clip (`public/workspace/mesh-loop.mp4`, 16:9, rounded, no frame) takes 7 of 12 columns, and the other 5 hold three hairline rows, two with a `rowFigure` at the right edge: 18,439 points on the body surface and 43 body measures. A "See every step" link to `/product#how-a-video-is-read` closes the rows. The caption under the clip says it is a test recording by Landing staff, not a patient. Below `lg` the clip sits on top. The clip plays only while on screen and shows its poster under reduced motion (`components/ui/LoopVideo.tsx`).
- **How a video is read.** `components/sections/product/HowAVideoIsRead.tsx` is the white sheet on /product between the feature tour and Documentation, with id `how-a-video-is-read`. From `lg` two columns: the left holds the mesh clip (16:9, rounded, no frame) with a slate caption under it and stays sticky under the header; the right holds the six steps from `lib/reading.ts` as hairline rows with an `IndexNumber`, an `h3`, a `body` line and, for three steps, a `rowFigure` at the right edge. Under the two columns, across the full width, "The PT knowledge behind the checks." sits over three library figures divided by hairlines. Below `lg` the clip comes first and is not sticky; below `sm` a step's figure drops under its text and the library figures stack. Every sentence and figure in `lib/reading.ts` is checked against the code. Do not add accuracy, speed, model coverage or hardware figures.
- **Sample export.** `components/sections/product/Documentation.tsx` is the `sky-soft` Documentation sheet on /product, in the getting-started row format. The first column holds the heading at `h3` size, one `body` sentence, a hairline list of what the Home Program Summary holds and a text link to the sample PDF. The other three columns show page 1 of the sample, 640px wide from 1280, over page 2, which sits offset right and down behind it. Each page is the white render with a 1px `navy/20` border and a small radius, no shadow and no frame. Page 1 links to the PDF instead of opening the lightbox, because the lightbox fits a tall page to the screen height and would show it smaller than it already is. The pages are served unoptimized at 1240px so the small print stays sharp.
- **Corner arcs.** `CornerArcs` in `components/sections/home/HeroArcs.tsx` draws quarter circles around a corner. From the outside in: a 10px `sky` band, a 3px `orange` line, a 2px dashed `blue` line with a goniometer scale on its outer side (a fine tick every 5 degrees and a longer one every 15, in `blue` at 60%), and a 2px `blue` line. The home hero shows all four in both top corners from `xl` and draws them in on load.
- **SafeSock measures card.** `components/sections/safesock/MeasuresCard.tsx` is the navy card on /safesock. Three white line drawings stand in for body text: step peaks against a limit line, a path across a footprint, and a grid of days. Each drawing's `aria-label` carries the sentence it replaced. The footprint shows no sensor positions, because the sensor layout is not public.
- **Article list.** On /resources, below `sm`, each article is a vitalize.care blog row: no cover, the title on one line (truncated), the author and date in `mute` under them, and a 1px `hair` rule 30px below. From `sm` the articles stay cards with covers. Guides stay cards at every width.
- **Back link.** `BackLink` is the small link above a page title that returns to its parent, such as Resources.
- **Feature tour.** `FeatureTour` is the sticky feature menu. It takes a list of features, each with a title and a `demo` node, and no bullet list. The feature crossing the middle of the viewport is active. Its menu item turns navy with a navy rule and carries `aria-current="location"`. On phones the menu is a sticky row of chips.
- **Buttons.** A call to action that navigates is a link, so use `components/ButtonLink.tsx`, which carries the press ripple. Variants are `primary` (orange with navy text), `secondary` (sky), and `onDark`. Use the HeroUI `Button` for an action inside a form or a control.
- **Forms.** Use HeroUI `Form`, `TextField`, `Label`, `Description`, `Input`, `TextArea`, and `FieldError`. Labels sit above the field. Show a validation message under the field it belongs to. Show a pending state on the submit button while the request runs.
- **Home hero versions.** The home hero comes in versions, each its own component, and `components/sections/home/HeroSwitch.tsx` renders the one named by `?hero=`. The server, and any link without the query, render `month`. A direct load of another version shows `month` until the page hydrates. `HeroArcs` sits outside the switch. The `month` and `statement` versions keep the corner arcs. The `reveal` version hides them, because its left-aligned H1 and its panel sit where the arcs draw.
- **Home hero figure.** `components/sections/home/HeroFigure.tsx` holds what the versions share. The yearly figure is patients × `typicalRtmMonth` × 12 (`rtmYear` in `lib/revenue.ts`), where `typicalRtmMonth` is the 2026 Medicare national average for codes 98977 and 98980. A segmented choice of 50, 100, 250 or 500 patients sets it, 100 by default, so the figure reads $112,800 on load. The choice is a HeroUI `RadioGroup`, so it has radio semantics and the arrow keys move the choice. Its segments sit in one 4px-cornered `hair` frame with `hair` dividers; the chosen one is `navy` with white numerals, a hovered one is `sky-soft`, and keyboard focus adds the `attention` outline. Each segment is 44px tall on phones and 40px from `sm`. A visually hidden polite live region announces the settled figure after each choice, because the visible figure counts through every value on its way. The fine print is one `caption` line in `mute` that names the rate's source and links to `/revenue#calculator`.
- **Home hero, `month`.** The H1, the figure at `display` size with "a year" in `lead` beside it, one row with the size choice and "patients reviewed at home" in `lead`, the two buttons, then a drawing of one patient's month, then the fine print. The drawing (`MonthDrawing.tsx`) is 960px wide at most. A thin `mute` day line carries 30 ticks, every fifth taller with its numeral in `caption` `mute`; phones drop the numerals. Sixteen `blue` dots mark the session days and one `orange` capsule near day 28 marks the PT's review. From `lg` a thin bracket under each group carries its amount in `h3` and its words in `small` `slate`, and "= $94" with "per patient each month" sits at the right end on the same line. Below `lg` the amounts stack under the line as rows, each led by its mark, then the total row. The amounts come from `rtmSessionsMonth`, `rtmReviewMonth` and `typicalRtmMonth` in `lib/revenue.ts`. At 1280 by 800 the H1, the figure, the size row and both buttons sit above the fold with the top of the drawing.
- **Home hero, `statement`.** The H1 carries the live figure on three lines: "Turn home exercise into" in `statementLine`, the figure alone in `statementFigure`, and "a year" in `statementLine`. The lines are inline blocks with real spaces between them, so the H1's accessible name reads as one sentence with the current figure. A 10px rounded `orange` bar as wide as the figure sits under it and draws in once. One row follows with the size choice and "patients reviewed at home, at about $94 a patient each month" in `lead`, then the two buttons and the fine print. It has no month drawing. At 1280 by 800 all of it sits above the fold.
- **Home hero, `reveal`.** From `lg` two columns. The left column, left-aligned, holds the H1, the figure in `revealFigure` with "a year" in `lead` beside it, the size choice with "patients reviewed at home" in `lead`, and the two buttons. The right column holds the reveal panel (`RevealPanel.tsx`) and under it the fine print, led by "Staff demonstration.". The panel is a 4:3 `rounded-xl` box with no frame and no shadow. A `<canvas>` draws one hidden, muted, looping video, `public/workspace/mesh-reveal.mp4`, which packs a staff take side by side: raw footage in the left 1280px, the same frames with the tracked body in the right 1280px. This pack has no angle tags, because the divider would cut them in half. Each frame draws the centered 960 × 720 of the raw half across the canvas, then the same crop of the measured half right of the divider, at the device pixel ratio. It redraws on `requestVideoFrameCallback` where the browser has it and on `requestAnimationFrame` otherwise. The divider is a 2px white line with a 44px white round handle carrying two `navy` chevrons. The handle is a `role="slider"` named "Show what Landing measures", 0 to 100, and the arrow keys move it 5 points; Home and End go to the ends. A drag that starts anywhere on the panel moves it, and a tap puts it where the finger lifts; the panel keeps vertical scrolling on touch. Two `label` captions sit on `navy` at 80% in the bottom corners, "Home video $0 today" on the left and "Measured and reviewed $94 a month" on the right. The left one fades out when the divider is under 22 and the right one when it is over 78. On phones each caption's amount drops under its words so the two fit side by side. The video loads metadata only and plays only while the panel is in view; until its first frame the canvas draws the poster. Below `lg` the text comes first and the panel follows at full width.
- **Home page order.** The hero, the session section on `sky-soft`, the PT review row on white, the setup section on `sky-soft`, then one white sheet with the SafeSock row and Awarded by, then the closing card. The review and SafeSock rows copy a step row on /getting-started: a `h3`-sized heading, centered in the first quarter, and the visual across the other three quarters. Below `lg` the heading stacks above the visual. The headings are `h2` elements, since each opens its own section. The SafeSock row says what SafeSock is in the Company page's words, shows the concept render from /safesock at up to 512px wide with its "Concept render" label, and links to /safesock.
- **Home setup.** `components/sections/home/Setup.tsx` is a `sky-soft` sheet. The heading sits on the left and a `display` 15 with "minutes" on the right, on one shared baseline. It has no lead, because the numeral already says how long setup takes. The three steps follow at equal thirds, each a `blue` dot on a 2px `blue` line that runs from the first dot to the right edge of the content. Below `sm` the steps stack and the line runs down. The EHR names follow as plain text, from `ehrNames` in `lib/site.ts`, which /getting-started also reads.
- **Revenue timeline.** `components/sections/RevenueTimeline.tsx` sits under the /revenue H1 at the full content width. It draws one patient's time with the clinic: a navy "First visit" tick, a 10px `blue` span, a navy "Discharge" tick, and a 10px `orange` span that ends in an arrowhead, with small `mute` month ticks along both. Above each span sit its `h3`-sized heading and one `body` sentence. The RTM figure in the first sentence is `typicalRtmMonth` and links to the rate table in the calculator. Below `lg` the timeline runs down the left edge with the tick labels and text beside it. The spans and ticks are `aria-hidden`, and it uses no cards or boxes.
- **Revenue calculator.** `src/lib/components/revenue/RevenueCalculator.svelte` is a Svelte island. The yearly and monthly totals sit on top. Under them is one ruled panel with one equation row per stream: the stream name led by a 10px dot in its timeline color (`blue` for In recovery, `orange` for After discharge, a `blue` ring for Home monitoring), a one-line description, two underlined number fields that each have a 36px slider, and that stream's monthly result. There are no cards and no box per input. The RTM code table sits in a closed native `<details id="rtm-rates">`, because the React accordion is not available inside Svelte. A link to `#rtm-rates` opens it, as does a load or hash change to that hash.
- **Disclosure.** Use HeroUI `Accordion` for stacked questions. Style it as a ruled list with `hair` rules and the `plus` icon that turns 45 degrees when open.
- **Overlays.** Use HeroUI overlay components so focus, Escape, and outside press behave correctly. Do not build a menu or dialog from a `div`.
- **Video cuts.** A screen recording that plays at its full width reads as too far away, so the PT review recording and the patient app recording each play as a cut that opens on the whole screen and then moves in on the part in use. Each has a desktop cut and a phone cut, rendered with ffmpeg. The review cut (`exercise-review-app-zoom.mp4`, 2236x1500) follows the patient, the flag on the timeline, the flagged rep and the comment. `scripts/review-recording/` records it frame by frame at 3x from the fake-data PT app (`capture.mjs`) and cuts it (`cuts.mjs`), so at 1280 the cut plays at no more than half its pixel width. The master is not in the repo. `scripts/hero-cuts.mjs` renders the patient cuts. The patient cut (`exercise-recording-app-zoom.mp4`) follows the exercise card, the camera setup, the position prompts, the squat and the stop control, and it holds the two still screens long enough to read. A phone cut is set as `phoneSrc` on the `ExpandableMedia` video and served below `sm` through a `<source media>`. Every cut keeps its recording's ratio. Rerun the script when a recording changes.
- **Icons.** Use `components/Icon.tsx`. Add a glyph there in the same stroke style before you import an icon package.

## Motion

The user approved each animation below. Keep its timing, easing, and trigger. A change to any of them needs the user's request.

| Animation | Where | Owner |
| --- | --- | --- |
| Press ripple | Every `ButtonLink` | `components/ButtonLink.tsx`, `animate-rippling` |
| Scroll reveal and line reveal | Sections and rules | `components/Reveal.tsx`, `[data-reveal]` |
| Feature tour active state | Menu color | `components/ui/FeatureTour.tsx`, a 300ms color transition |
| Media expand | Click a tile video or image | `components/ExpandableMedia.tsx`, React `ViewTransition` |
| Looping product videos | Product videos | `components/ExpandableMedia.tsx` |
| Press scale | HeroUI buttons | HeroUI default |
| Phone menu | Opening fades the white sheet in over the page in 200ms while the links show at once; closing fades the whole menu out in 200ms. Curve `--ease-framer`, `cubic-bezier(0.44, 0, 0.56, 1)` | `components/Header.tsx`, `.menu-backdrop` in `app/globals.css` |
| Hero figure count | Home hero. Choosing a size counts the figure to its new value in 400ms on an ease-out cubic curve, with no overshoot. Under reduced motion the figure changes at once | `useCountUp` in `components/sections/home/HeroFigure.tsx` |
| Month drawing | Home hero, `month`. Once, when half the drawing is in view: the session dots pop in from the left, 100ms apart, each in 320ms with a slight overshoot (`animate-pop`), so the 16 take about 1.6s. Then the review mark grows up from its floor in 450ms (`animate-grow`), the labels fade in under their marks (`animate-fade`), and the total counts from $0 to $94 in 600ms. Until then the marks wait hidden, but only while scripting is on: with JavaScript off the marks show in their end state. Under reduced motion it shows the end state | `components/sections/home/MonthDrawing.tsx` |
| Reveal divider move | Home hero, `reveal`. Once, the first time half the panel is in view: the divider rests at 85 for 600ms, then moves to 40 in 1.4s on an ease-in-out cubic curve. Any drag, tap or key press on the divider stops it, and it never runs again. Under reduced motion the video does not play, the canvas shows the poster, and the divider sits at 50 with no move | `components/sections/home/RevealPanel.tsx` |
| Statement bar draw-in | Home hero, `statement`. On load, 450ms after the H1 starts to rise, the bar under the figure draws in from the left in 900ms on `--ease-out-soft` (`animate-bar`, a clip-path reveal). It plays once and does not redraw when the figure changes. Under reduced motion it is drawn from the start | `components/sections/home/HeroStatement.tsx` |
| Hero arcs draw-in | Home hero, from `xl`. On load each arc draws from the page edge to the header line in 1.4s on `--ease-out-soft`, 140ms apart. A mask path draws, so the dashed arc and its goniometer ticks draw the same way. Under reduced motion the arcs are drawn from the start | `components/sections/home/HeroArcs.tsx`, `animate-draw` |
| Logo marquee | Home, Awarded by. The logos keep their own colors. Under reduced motion it stops and stays one row the visitor swipes | `components/Marquee.tsx` |
| Loop clips in view | The mesh clip in the home session section and on /product plays only while on screen and pauses off screen. Under reduced motion it shows the poster and never plays | `components/ui/LoopVideo.tsx` |

Rules for new motion:

- Motion explains a state change, such as a panel that opens or a menu item that becomes active. Do not add motion as decoration.
- Use the HeroUI component's own animation before you write keyframes.
- Use `--ease-out-soft` for custom transitions, and keep them under 400ms for controls.
- Every animation stops or shortens under `prefers-reduced-motion: reduce`. Use `motion-reduce:transition-none` on custom transitions.
- HeroUI sets `view-transition-name: none` on the root. `app/globals.css` restores the default so the media expand transition keeps its cross-fade. Do not remove that rule.
- The line reveal mask takes its color from `--reveal-mask`. A sky `Sheet` sets it, so rules on `sky-soft` reveal cleanly.

## Interaction

- Every interactive element shows a 2px focus outline with a 2px offset on keyboard focus. Use `focusRing` from `lib/site.ts`. On navy, use a white outline.
- Style HeroUI states with the React Aria data attributes, such as `data-hovered`, `data-pressed`, `data-focus-visible`, `data-disabled`, and `data-invalid`.
- Navigation links are slate and turn navy on hover. The current page is navy and carries `aria-current="page"`.
- Disabled controls use the HeroUI default opacity of 0.5.
- Touch targets are at least 36px tall. Icon-only buttons have an accessible name.

## Do

- Start a section from `components/ui/` and the `type` table.
- Keep the first paint useful without JavaScript. Text, links, and the first feature in the tour render on the server.
- Add screenshots of every changed view to the pull request, before and after.

## Don't

- Don't hardcode a color, radius, shadow, or font size that a token or the `type` table already names.
- Don't put a second dark card or a second sky band on a page. The closing call to action card is the one exception, so /getting-started ends on its own navy blocks and then the closing card.
- Don't put an all-caps kicker above a heading or a "Step 01" style label above a step title.
- Don't stack text styles. Under a heading a block gets one line of text in one style and at most one button, as in the SafeSock hero. A status note joins that line instead of sitting under it in a smaller, lighter style.
- Don't put a paragraph beside a visual that already shows the same thing. A section is either a visual with a few words or text, never both.
- Don't restyle a HeroUI component until it stops looking like the rest of the site. Change the theme variables in `app/globals.css` so every component follows.
- Don't install a component from another library when HeroUI has one. A VantaUI item is allowed only when HeroUI has no equivalent and the item follows this file.
- Don't state a compliance claim, a payout term, or a patient outcome that the page copy does not already make.

## Source of truth

- Landing theme variables, gradients, and animations: `app/globals.css`
- Type, spacing, button, navigation, footer, and announcement tables: `lib/site.ts`
- Section primitives: `components/ui/`
- HeroUI default variables: `node_modules/@heroui/styles/dist/themes/default/variables.css`
- HeroUI Tailwind token mappings: `node_modules/@heroui/styles/dist/themes/shared/theme.css`
