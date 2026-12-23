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

- The site is blue and white, built on one color, `brand` (`#0777ff`). Every other blue is that hue made darker or paler, and each has one job. Text is black. The closing sheet and the footer are `charcoal` (`#262626`). `red` (`#ff0033`) marks an error, and its one decorative use is the outer line of the arcs. The Landing apps still use their own navy, sky and orange palette, so don't copy a color from an app's theme file. No orange belongs on the site outside a recording of the real apps and the award logos, which keep their own colors.
- Text is `ink` (black), or white on a blue or charcoal fill. Links are blue. They use `action` through `text-link`, not `brand`, because `brand` on white is 4.12:1 and body text needs 4.5:1. For the same reason small white text sits on `action`, never on `brand`. No gradients, and no hex value in a component.
- The page layouts follow vitalize.care. Landing keeps its own copy, logo, photos, and videos. Never copy Vitalize's logos, imagery, text, or font files.
- Sections alternate between white and `tint`. Home and /product each have one solid blue section, `Sheet tone="blue"`: the setup section on home and "What Landing measures" on /product. That is the page's one loud moment, so never add a second. The one exception to the alternation is the home PT review row and the `#calculator` sheet, two white sheets in a row. A sheet can round its top or bottom corners by 40px so it reads as laid over its neighbor.
- `action` marks what a visitor can act on: the primary button, links, slider thumbs, focus outlines, and the rule or chip of the active feature menu item. `brand` marks what is Landing's or what is drawn: the logo mark, the inner line in the arcs, icons on the referral cards, and the In recovery span on the revenue calculator's share bar. A text link in a paragraph is underlined, a link that stands alone underlines on hover, and a title that is a link stays black and underlines on hover. Small labels and index numbers are `slate`. The announcement bar is the one full-width `tint-strong` band, and its link is black, because `action` on `tint-strong` is 4.24:1.
- Product videos, screens and charts sit straight on the sheet at the full width of their column. Nothing wraps them in a tinted panel, because a panel adds a margin and makes the visual smaller. A white recording gets 12px corners and a 1px `hair` border so its edge shows on a white sheet. The closing call to action is a `charcoal` sheet, `CtaSheet`. No gradients, background images, or background video.
- `BlueCard` is the large blue card, such as what a clinic needs on /getting-started and the terms on /careers. A page with a blue card has no blue section, and the home page has no card. It holds a title and a short list of H3 lines. A body line under an item and a number beside it are optional, and the number is only for a real sequence (`numbered`). Below `sm` it uses 16px corners and a `hair` rule 24px under every item, the last included.
- The site has one mode. Do not add dark mode, a `.dark` class, `data-theme="dark"`, or a `prefers-color-scheme` rule.
- Build from HeroUI components before you write a custom control. Style them with the tokens below.

## Colors

Use the semantic HeroUI utilities for anything built from HeroUI components. Use the Landing palette utilities for page layout. Do not write a hex value in a component.

| Role | Tailwind utilities | CSS variables | Value | Use |
| --- | --- | --- | --- | --- |
| Canvas | `bg-background text-foreground` | `--background`, `--foreground` | white, ink | Page background and default text |
| Surface | `bg-surface` | `--surface` | white | Cards and accordions |
| Secondary surface | `bg-surface-secondary` | `--surface-secondary` | tint | A quiet nested region |
| Overlay | `bg-overlay` | `--overlay` | white | Menus, popovers, dialogs |
| Accent | `bg-accent text-accent-foreground`, `hover:bg-accent-hover` | `--accent`, `--accent-foreground`, `--accent-hover` | action, white, action-hover | The primary action |
| Neutral action | `bg-default text-default-foreground` | `--default`, `--default-foreground` | tint, ink | Neutral controls and selected states |
| Focus | `outline-focus`, `ring-focus` | `--focus` | action, white on blue | Focus outline on every control |
| Link | `text-link` | `--link` | action, white on blue | Every text link and the HeroUI `Link` color |
| Field | `bg-field text-field-foreground` | `--field-background`, `--field-foreground`, `--field-border` | white, ink, ink at 20% 1px | Inputs and text areas |
| Border and separator | `border-border`, `border-separator` | `--border`, `--separator` | hair | Component edges and rules |
| Danger | `text-danger`, `bg-danger` | `--danger` | red | The border of an invalid field. The message under it uses `text-error`, because `red` is too light for small text |

The focus outline keeps at least 4.2:1 against white, `tint` and `tint-strong`. On the charcoal closing sheet and footer, use `focus-visible:outline-white`.

`blue-fill` in `app/globals.css` makes a blue surface. It fills with `action` and turns `ink`, `slate`, `mute`, `hair`, `brand`, `--link` and `--focus` white inside it, so a component placed on blue needs no second set of classes. Text on blue is solid white, because white at 85% on `action` is 4.09:1. Don't put a `ButtonLink` or a white card inside `blue-fill`.

The Landing palette sits beside the semantic tokens as plain Tailwind colors.

| Utility stem | Value | Use |
| --- | --- | --- |
| `brand` | `#0777ff` | The logo mark, arcs, icons, the first data series. Never small text, never under small white text |
| `action` | `#0169e5` | The primary button, links, focus, slider thumbs, blue sections and cards |
| `action-hover` | `#0059c4` | Hover on the primary button |
| `deep` | `#00449a` | The pressed primary button, the second data series |
| `tint` | `#f2f7fe` | Alternate section background, quiet cards |
| `tint-strong` | `#e0ecfe` | The announcement bar, the secondary button, chips |
| `tint-hover` | tint-strong mixed with 10% action | Hover on a `tint-strong` fill |
| `ink` | `#000000` | Headings and primary text, the third data series |
| `charcoal` | `#262626` | The closing sheet and the footer |
| `red` | `#ff0033` | The border of an invalid field, the Overdue chip, the outer line of the arcs. Never small text |
| `error` | `#d50129` | Error message text, a darker step of `red` |
| `ready` | `#157a46` | A positive status dot |
| `slate` | ink at 75% | Body text, leads, nav links, small labels, index numbers |
| `mute` | ink at 60% | Inactive feature menu items, captions |
| `hair` | ink at 12% | Rules, card and frame borders |

The blues share one OKLCH hue, 258.3. `action` is dark enough for small white text and for links on `tint`. Before you add a step, check that none of these does the job.

`slate`, `mute` and `hair` are see-through colors. Put them on white, `tint` or `tint-strong`. Inside `blue-fill` they turn white by themselves. On `charcoal` use white, or `white/55` for the copyright line.

Contrast, measured for text on each background (WCAG ratio, 4.5:1 is the floor for body text):

| Text | On white | On tint | On tint-strong |
| --- | --- | --- | --- |
| `ink` | 21.0 | 19.5 | 17.6 |
| `slate` | 10.4 | 9.9 | 9.4 |
| `mute` | 5.7 | 5.6 | 5.5 |
| `action` | 5.1 | 4.7 | 4.2, not allowed |
| `brand` | 4.1, not allowed | 3.8, not allowed | 3.5, not allowed |
| `error` | 5.4 | 5.0 | 4.6 |
| `red` | 4.0, not allowed | 3.7, not allowed | 3.3, not allowed |

White text is 5.1 on `action`, 6.5 on `action-hover`, 9.2 on `deep` and 4.1 on `brand`. On `charcoal`, white is 15.1 and `white/55` is 5.6. The white captions on the home hero sit on `ink` at 80%, which is 12.6 even over a white pixel of the video.

For drawn marks (WCAG non-text contrast, 3:1): `brand` is 4.1 on white, 3.8 on `tint` and 3.7 on `charcoal`, and `red` is 4.0 on white and 3.8 on `charcoal`. The primary button's fill is 2.99 on `charcoal`, so its white label, at 5.1, is what marks it there. A field's border is 1.6 on white, under 3:1, so a field always has a visible label above it.

Two series that touch need lightness between them, not only hue. On the share bar `brand` against `deep` is 2.2:1 and `deep` against `ink` is 2.3:1, and both stay near 2.2 or above in grayscale and in simulated protanopia, deuteranopia and tritanopia. The names above the bar and the tick at each start carry the rest.

Two colors sit outside the palette on purpose. `components/EncryptionLock.tsx` keeps the red and green of the ported lock animation.

## Typography

The site has one typeface, Katagami Sans, the face of the PT app. `app/layout.tsx` loads `app/fonts/katagami/KatagamiSans.woff2` through `next/font/local` under the SIL Open Font License (`OFL.txt` sits beside the file). Headings, body text, labels and numerals all use it. Do not add a second face, a serif, or a mono face for labels or numbers. `font-mono` is the system mono and is only for a code literal such as a URL path.

Take every heading, lead, body, and label size from the `type` table in `lib/site.ts`. Do not write a new font size on a page.

| Key | Size | Use |
| --- | --- | --- |
| `display` | 128px, 64px on phones, weight 500, line height 0.9, tabular numerals | One large figure: the 15 in the home setup section |
| `revealFigure` | 96px at 1440, 88px at 1280, 64px on phones, weight 500, line height 0.9, tabular numerals | The 18,439 figure on /product |
| `rowFigure` | 40px, weight 500, line height 1, tabular numerals | A figure in a list row. In the home session section it sits at the right edge of a row with its unit under it in `caption` (`components/ui/RowFigure.tsx`). On /product, in the rows under the 18,439 figure, it sits left of its `body` label from `sm` and above it on phones |
| `hero` | 66px at 1440 and wider, 57px at 1280, 44px at 1024, 60px from 600 to 1023, 39px at 390, weight 500, line height 0.98 | The home hero H1. Its three block spans hold "Turn home exercise", "into a new" and "revenue stream", so the headline sits on three lines at every width |
| `h1` | 60px, 40px on phones, weight 500, line height 1 | One per page, except the home hero H1, which uses `hero` |
| `h2` | 40px, 32px on phones, weight 500, line height 1.1 | Section headings |
| `h3` | 24px, weight 500, line height 1.2 | Feature titles, card titles, the Awarded by line |
| `lead` | 20px, line height 1.2, slate | The line under an H1 or H2 |
| `body` | 16px, line height 1.45, slate | Short blurbs |
| `label` | 13px, weight 500, sentence case | Small captions on frames and figures |
| `prose` | 16px, 17px from `sm`, line height 1.6 | Article body text |
| `small` | 15px, size only | Meta rows, notes under a heading, the number in a home setup step's ring |
| `caption` | 13px, size only | Field hints, errors, and fine print such as the note under the revenue calculator |

- Headings carry no color of their own. They inherit black from the body and white inside `blue-fill`.
- Headings use sentence case and `text-balance`.
- Use tabular numbers for values that change, such as the revenue calculator totals, inputs and results.
- The revenue calculator's row numerals are 30px (`text-3xl`), the one size outside the table. It keeps the calculator to three sizes: the yearly total at `h1`, the row numerals, and `small` labels.

## Layout

The spacing base is 4px through Tailwind spacing utilities.

- `container` in `lib/site.ts` gives a 1280px content width with 80px gutters at 1440, 40px on tablets, and 16px on phones. `gutter` is the same padding without the max width.
- `sectionPad` is 80px top and bottom on desktop, 64px on phones.
- Use `components/ui/Sheet.tsx` for a white, `tint` or blue section (`tone="white"`, `"tint"`, `"blue"`). It already applies `container` and `sectionPad`. A rounded sheet shows its usual neighbor's color in the corners. Pass `under` when the sheet above has another tone. Its 65px scroll margin is the sticky header's height, so a link to a sheet's `id`, such as `/#calculator`, lands just under the header. Pass `bleed` when the content must run edge to edge.
- Wide layouts use a four-column grid with 40px gaps. The feature tour puts its menu in column one. Each feature's title and one-sentence body sit above its demo, and all three span columns two to four. `SectionHeading align="split"` uses the same grid.
- Never crop a product video to fit a frame. Fit the frame to the video.
- The header must fit one row at 320px wide. Below `lg` the navigation links live in the menu.

## Shapes

- Buttons and fields use 4px corners. Do not use pill-shaped buttons.
- Image cards and the blue card use 24px (`rounded-3xl`).
- /product tour titles are left-aligned at every width.
- Sheets use 40px on tablets and up, 24px on phones. The closing sheet rounds only its top corners, with the same radii.
- Product videos and screens use 12px (`rounded-xl`) at every width, the home review clip included.

## Elevation

The site is flat. Tone changes and rules separate content.

- Do not add a shadow to a card, a field, or a button.
- A product video or screen may use `shadow-preview` so it lifts off the sheet, from `sm` up. On phones it sits flat.
- Overlays such as the tablet menu popover keep the HeroUI overlay shadow so they read as floating. The phone menu is a sheet under the announcement bar and has no shadow.

## Components

Page chrome is rendered by `app/layout.tsx`: `AnnouncementBar`, `Header`, then the page, then `Footer`. The three pages that sell, /, /product and /getting-started, end their `<main>` with `CtaSheet`. Every other page ends at its own last section, right above the footer.

- **Announcement bar.** `components/AnnouncementBar.tsx` reads the single `announcement` entry in `lib/site.ts`. Set it to `null` to hide the bar.
- **Header.** The logo is the `brand` blue mark alone, 24px tall with no tile or background, beside the black wordmark. The wordmark is 17px tall and moves down by 9% of its height, which puts the middle of its capitals on the middle of the mark. The logo sits on the left and `navigation` (Product, Getting Started, Resources) on the right, each 24px from the window's edge from `sm`. A primary Book a demo button opens at the right end once the page's own Book a demo button scrolls out of view, 40px after the last link's text, and closes together with that space. Below `lg`, the links move into the HeroUI Popover menu from `sm`, and into the phone menu below `sm`.
- **Phone menu.** Below `sm` the menu is a HeroUI `Drawer` (placement top) that starts at the header's top edge, so the announcement bar stays visible while it is on screen, and fills the rest of the screen, following vitalize.care. Its first row repeats the closed header with a close icon in place of the menu icon. Below it a 20px-padded column holds the links (8px padding, 4px apart, so the labels sit 39px apart and start 28px from the edge) and, pinned to the bottom with 8px padding and 12px between them, full-width 39px Contact and Book a demo buttons. The drawer keeps focus inside, closes on Escape and returns focus to the trigger, locks page scroll, and the trigger carries `aria-expanded`.
- **Closing call to action.** `components/ui/CtaSheet.tsx`. The section, `section[data-closing]`, takes the tone of the sheet above it and holds a charcoal sheet as wide as the page. The tone is white by default and `tint` on /product, through `above="tint"`, the component's one prop. The charcoal sheet rounds its top corners by 24px, 40px from `sm`, the same radii as `Sheet`, so the tone above shows in the corners. The charcoal sheet ends flush on the charcoal footer with 0px between them and no line, so the closing sheet and the footer read as one charcoal block. Inside `container`, the charcoal sheet holds a centered white H2, at most `max-w-3xl` wide, and the `primary` Book a demo button, whose focus outline turns white on charcoal. From `sm` the thin corner arcs sit clipped inside the charcoal sheet's top left corner, 160px square and 224px from `lg`. From `sm` a half circle of the same arcs, `JoinArcs`, sits on the right edge and crosses the join. The charcoal sheet and the footer each render the same half circle at the same place and clip their own part. The circle's middle sits on the join, with an outer radius of 117.5px. From `lg` the middle sits 64px above the join and the outer radius is 211.5px, so the circle ends 12.5px above the footer's bottom edge. The arcs are still. The padding is 80px top and bottom, 112px from `lg`, so the section is 384px tall at 1440 and 373px at 390. The heading comes from `demo` in `lib/site.ts`, so the three pages close on the same text.
- **Footer.** Solid `charcoal` under the page's last section, with no top border. `footerLinks` in `lib/site.ts` holds its two rows. The first row is the site pages. The second row is the copyright line at `white/55`, then Email and LinkedIn. From `lg` the page links sit in one row like the header links, the footer is 160px tall, and 240px of right padding keeps the row clear of the half circle. Below `lg` the nav is at most 448px wide, so the page links wrap into rows of four and three, or three and four on a phone, and no link sits alone on a row. Links in a row are 28px apart, 20px below `sm`. On a page that ends in the closing sheet the footer shows the lower part of the half circle from `sm` (see Closing call to action). Edge-to-edge padding like the header.
- **Section primitives.** `components/ui/` holds `SectionHeading`, `Sheet`, `BlueCard`, `FeatureTour`, `IndexNumber`, and `BackLink`. Build page sections from these before you write new layout.
- **Index number.** `IndexNumber` is a plain slate numeral (`1`, not `01`). `BlueCard` shows it beside each item of a `numbered` list, and `components/sections/trust/TrustPage.tsx` shows it in the jump links and beside each section title. Number a list only when its order matters.
- **Home session section.** On the `tint` sheet right after the hero, "How Landing analyzes a home exercise video." From `lg` the mesh clip (`public/workspace/mesh-loop.mp4`, 16:9, rounded, no frame) takes 7 of 12 columns, and the other 5 hold four rows 40px apart with no hairlines. The first row, with no figure, says the patient films each exercise at home on their phone. Each row is an `h3`, and two rows carry a `rowFigure` at the right edge, 18,439 points on the body surface and 43 body measures. A "See what Landing measures" link to `/product#how-a-video-is-read` sits 40px under the rows. The caption under the clip says it is a test recording by Landing staff, not a patient. Below `lg` the clip sits on top. The clip plays only while on screen and shows its poster under reduced motion (`components/ui/LoopVideo.tsx`).
- **How a video is read.** `components/sections/product/HowAVideoIsRead.tsx` is the blue sheet on /product between the feature tour and Documentation, with id `how-a-video-is-read`. Its centered h2 reads "What Landing measures in each home video". From `lg` the mesh clip (16:9, rounded, no frame) takes 7 of 12 columns with a caption under it, and the other 5 hold one large figure over two smaller figures. The figure is 18,439 in `revealFigure`, with "points on the body surface" in `lead` under it. The smaller figures are a `dl` built from `measuredFigures` in `lib/reading.ts`, 43 body measures and 5,952 exercises in Landing’s library. Each is a `rowFigure` above a one-line `body` label, so no figure sits beside a label of a different height. The two sit side by side with a 40px gap, and the second wraps under the first when the column is too narrow. Keep each label to one short line with no example in it, because the clip already draws two measures on the body. The section has no steps, no numbered list and no rules, and the clip does not stick. Below `lg` the clip comes first. Every figure in `lib/reading.ts` is checked against the analysis code. Do not add accuracy, speed, model, vendor or hardware claims.
- **Sample export.** `components/sections/product/Documentation.tsx` is the `tint` Documentation sheet on /product, in the getting-started row format. The first column holds the heading at `h3` size, one `body` sentence, a hairline list of what the Home Program Summary holds and a text link to the sample PDF. The other three columns show page 1 of the sample, 640px wide from 1280, over page 2, which sits offset right and down behind it. Each page is the white render with a 1px `ink/20` border and a small radius, no shadow and no frame. Page 1 links to the PDF instead of opening the lightbox, because the lightbox fits a tall page to the screen height and would show it smaller than it already is. The pages are served unoptimized at 1240px so the small print stays sharp.
- **Corner arcs.** `CornerArcs` in `components/sections/home/HeroArcs.tsx` draws quarter circles around a corner. From the outside in: a 3px `red` line, a 2px dashed `white/75` line with a goniometer scale on its outer side (a fine tick every 5 degrees and a longer one every 15, in `white/50`), and a 2px `brand` line. The closing sheet's top left corner shows one quarter. `JoinArcs` in the same file stacks two quarters into the left half of a circle for the join of the closing sheet and the footer. No other place shows them.
- **Article list.** On /resources, below `sm`, each article is a vitalize.care blog row: no cover, the title on one line (truncated), the author and date in `mute` under them, and a 1px `hair` rule 30px below. From `sm` the articles stay cards with covers.
- **Guide list.** On /resources the four guides are a list of plain links, not cards. Each row is one link in the `h3` style, with the guide's name on the left and an arrow on the right (`→` for a page, `↓` for the PDF), a 1px `hair` rule above it, and a 1px `hair` rule under the last row. A row has no fill, no rounded corners and no second line such as "Open guide". From `lg` the heading sits in the left half of the four-column grid and the list fills the right half. Below `lg` the list sits under the left-aligned heading at the full content width.
- **Back link.** `BackLink` is the small link above a page title that returns to its parent, such as Resources.
- **Feature tour.** `FeatureTour` is the sticky feature menu. It takes a list of features, each with a title, one optional `body` sentence and a `demo` node, and no bullet list. On /product each body carries a fact no other page states: the patient's pain and difficulty rating, the PT's comment to the patient, and the brief Landing writes before each visit. The feature crossing the middle of the viewport is active. Its menu item turns black with an `action` rule and carries `aria-current="location"`. On phones the menu is a sticky row of chips, and the active chip is white on `action`.
- **Buttons.** A call to action that navigates is a link, so use `components/ButtonLink.tsx`, which carries the press ripple. Variants are `primary` (white on `action`) and `secondary` (black on `tint-strong`). Use the HeroUI `Button` for an action inside a form or a control.
- **Forms.** Use HeroUI `Form`, `TextField`, `Label`, `Description`, `Input`, `TextArea`, and `FieldError`. Labels sit above the field. Show a validation message under the field it belongs to. Show a pending state on the submit button while the request runs.
- **Home hero.** `components/sections/home/HeroReveal.tsx` is the one home hero, the version first called `reveal`, and `app/page.tsx` renders it directly. It has no corner arcs. The hero section in `app/page.tsx` is at least as tall as the window less the header (65px) and the announcement bar (40px, when `announcement` is set) and centers its content in that height, so the next sheet starts below the first screen. From `lg` two columns, 64px apart and 80px apart from `xl`. The left column, left-aligned, holds the H1 in `hero` on three lines, two sentences in `lead` 24px under it and at most 576px wide, "Patients film their home exercises on their phone. Landing measures each video, and Medicare pays your clinic each month for the PT’s review.", and the two buttons 32px under the lead. The column holds no figure, no input and no link to the calculator. The right column holds the reveal panel (`RevealPanel.tsx`) and nothing under it. The image carries no other caption. The panel's right caption gives the $94 amount, and the codes and the payer note sit in the calculator's rate table, further down the page. The panel is a 4:3 `rounded-xl` box with no frame and no shadow. A `<canvas>` draws one hidden, muted, looping video, `public/workspace/mesh-reveal.mp4`, which packs a staff take side by side: raw footage in the left 1200px, the same frames with the tracked body in the right 1200px, each half 1200 × 900. This pack has no angle tags, because the divider would cut them in half. The canvas draws through WebGL at the device pixel ratio (`revealRenderer.ts`). Each decoded video frame goes into one texture once, on `requestVideoFrameCallback` where the browser has it and on `requestAnimationFrame` otherwise, and a shader shows the raw half left of the divider and the measured half right of it. A browser without WebGL gets the same picture from a 2D canvas. A drag paints once per animation frame and runs no React render. The paint moves the line and the handle through the panel's `--split` property. The divider is a 2px white line with a 44px white round handle carrying two `ink` chevrons. Its focus outline sits inside the white handle, so it reads over any frame of the video. The handle is a `role="slider"` named "Show what Landing measures", 0 to 100, and the arrow keys move it 5 points; Home and End go to the ends. A drag that starts anywhere on the panel moves it, and a tap puts it where the finger lifts; the panel keeps vertical scrolling on touch. Two `label` captions sit on `ink` at 80%, two lines each at every width. The left one reads "Home video today" over "pays $0", and the right one reads "Measured and reviewed home video" over "pays $94 per patient each month". From `sm` both sit in the bottom corners. Below `sm` the left one sits in the top left corner, because the two do not fit side by side on a phone. The left one fades out when the divider is under 22 and the right one when it is over 78. The video loads metadata only and plays only while the panel is in view; until its first frame the canvas draws the poster. Below `lg` the text comes first and the panel follows at full width.
- **Home page order.** The hero, the session section on `tint`, the PT review row on white, the white `#calculator` sheet with the revenue calculator under a centered h2, the blue setup section, a white rounded sheet that holds only Awarded by, then the closing sheet. The product comes before the money, so a first-time visitor learns what Landing does before what it earns. The `#calculator` sheet has no rounded top, because the review row above it is white too. The review row copies a step row on /getting-started: a `h3`-sized heading with one `body` line under it, "The PT jumps to each flagged rep and marks it correct or incorrect. The PT makes the final call.", both centered in the first quarter, and the visual across the other three quarters. Below `lg` the heading stacks above the visual. The heading is an `h2` element, since it opens its own section.
- **Home setup.** `components/sections/home/Setup.tsx` is the blue sheet on the home page. The heading and its one lead line sit at the top left. The lead reads "Your clinic installs no software and buys no new hardware.", the one place the home page says so. Under the heading the three steps form a timeline (`[data-setup-timeline]`). One 2px white line starts at the middle of the first step and ends in an arrowhead that points at a `display` 15 with "minutes" beside the 15 and "to start" hanging under "minutes", so the figure stays one line tall and narrow. Each step is a 28px ring with a 2px white edge, an `action` fill and its number in `small`, centered on the line, with the step name in `h3` at most two lines long. The steps sit at equal distances and carry no time of their own, because the site states one time, about 15 minutes for the whole setup. From `lg` the line runs across, the step names sit under their rings and the line passes the middle of the digits. Below `lg` the line runs down, each step name sits beside its ring, and the figure sits under the arrowhead. The EHR names follow as plain text, from `ehrNames` in `lib/site.ts`, which /getting-started also reads.
- **Revenue calculator.** `src/lib/components/revenue/RevenueCalculator.svelte` is a Svelte island on the home page, in the white `#calculator` sheet under the PT review row. It sits 48px (64px from `lg`) under the sheet's centered h2, "How Landing adds revenue to your clinic.", and its lead, and it is the last thing in the sheet. The yearly and monthly totals sit on top. Under the totals sits the share bar, `ol[data-share-bar]`, with one span per stream (`li[data-share]`) in row order: In recovery in `brand`, After discharge in `deep` and Home monitoring in `ink`. Each span's width is that stream's share of the monthly total, so the bar moves when any number changes. Each span is 6px tall with an `ink` 2px tick at its start. The stream name sits above the span in `small` semibold (13px below `sm`), and "N% of revenue" sits under it in `label` `slate`. Both labels turn invisible and keep their height when the span is narrower than 6.75rem, through a container query. The labels and the spans are `aria-hidden`, and a screen reader line per span reads "<name>, N% of monthly revenue". The bar does not show time, has no arrowhead and no tick names, and reads left to right at every width. Under the bar is one ruled panel with one equation row per stream: the stream name as an `h3` with no dot, a one-line description with no indent, two underlined number fields that each have a 36px slider, and that stream's monthly result. A 4px rule in the stream's color (`brand`, `deep` or `ink`) sits under the result and ties the row to its span. There are no cards and no box per input. The RTM code table sits in a closed native `<details id="rtm-rates">`, because the React accordion is not available inside Svelte. Its rate groups, Setup, Device supply and Treatment management, are `h4` headings. A load with the `#rtm-rates` hash, or a hash change to it, opens the table.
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
| Reveal divider move | Home hero, `reveal`. Once, the first time half the panel is in view: the divider rests at 85 for 600ms, then moves to 40 in 1.4s on an ease-in-out cubic curve. Any drag, tap or key press on the divider stops it, and it never runs again. Under reduced motion the video does not play, the canvas shows the poster, and the divider sits at 50 with no move | `components/sections/home/RevealPanel.tsx`, `components/sections/home/revealRenderer.ts` |
| Logo marquee | Home, Awarded by. The logos keep their own colors. Under reduced motion it stops and stays one row the visitor swipes | `components/Marquee.tsx` |
| Loop clips in view | The mesh clip in the home session section and on /product plays only while on screen and pauses off screen. Under reduced motion it shows the poster and never plays | `components/ui/LoopVideo.tsx` |
| Share bar | Home calculator. Each span's width follows its stream's share of the monthly total. A single change, such as a typed number or the "Use a typical month" button, moves the width in a 300ms ease-out transition on flex-grow. While changes arrive less than 100ms apart, as in a slider drag or a held arrow key, each change sets the width with no animation, so the bar keeps up with the slider. Under reduced motion the width changes at once | `src/lib/components/revenue/RevenueCalculator.svelte` |

Rules for new motion:

- Motion explains a state change, such as a panel that opens or a menu item that becomes active. Do not add motion as decoration.
- Use the HeroUI component's own animation before you write keyframes.
- Use `--ease-out-soft` for custom transitions, and keep them under 400ms for controls.
- Every animation stops or shortens under `prefers-reduced-motion: reduce`. Use `motion-reduce:transition-none` on custom transitions.
- HeroUI sets `view-transition-name: none` on the root. `app/globals.css` restores the default so the media expand transition keeps its cross-fade. Do not remove that rule.
- The line reveal mask takes its color from `--reveal-mask`. A `tint` or blue `Sheet` sets it, so its rules reveal cleanly.

## Interaction

- Every interactive element shows a 2px focus outline with a 2px offset on keyboard focus. Use `focusRing` from `lib/site.ts`. On charcoal, use a white outline. Inside `blue-fill` it turns white by itself.
- Style HeroUI states with the React Aria data attributes, such as `data-hovered`, `data-pressed`, `data-focus-visible`, `data-disabled`, and `data-invalid`.
- Navigation links are slate and turn black on hover. The current page is black and carries `aria-current="page"`.
- Disabled controls use the HeroUI default opacity of 0.5.
- Touch targets are at least 36px tall. Icon-only buttons have an accessible name.

## Do

- Start a section from `components/ui/` and the `type` table.
- Keep the first paint useful without JavaScript. Text, links, and the first feature in the tour render on the server.
- Add screenshots of every changed view to the pull request, before and after.

## Don't

- Don't hardcode a color, radius, shadow, or font size that a token or the `type` table already names.
- Don't put a second blue section on a page, or a blue section on a page with a blue card. /getting-started is the one page with two blue blocks, its two cards, and white and `tint` keep them a screen apart. The last one has 48px of white under it (64px from `sm`), so it stays apart from the charcoal closing sheet.
- Don't put an all-caps kicker above a heading or a "Step 01" style label above a step title.
- Don't stack text styles. Under a heading a block gets one line of text in one style and at most one button. A status note joins that line instead of sitting under it in a smaller, lighter style.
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
