---
name: verify-landing_website
description: Prove a change to the Landing Health marketing site (Next.js, landing_website) the way a visitor sees it. Builds and starts the production server on a per-worktree port, visits every route at desktop and phone width, and captures full-page and first-screen screenshots plus console errors, page errors, failed requests, broken images, horizontal overflow, content stuck hidden by the reveal animation, and broken internal links. Use before calling any page, style, copy, or routing change done, and for before/after screenshots on a PR.
---

# Verify landing_website

The surface is the public marketing site, served by `pnpm build` then `pnpm start`. It has no auth, no database, and no seed data. A visitor reads pages, follows links, opens the phone menu, plays videos, and submits the careers application form. `scripts/verify.mjs` drives all of that. It sends the form to a stand-in sheet it runs on 127.0.0.1, never to the real one.

Run every command from the worktree root. Node 24 and pnpm 11 are on PATH. Playwright `1.57.0` is a devDependency and uses the chromium headless shell build 1200 already installed in `%LOCALAPPDATA%/ms-playwright`. If it is missing, run `pnpm exec playwright install chromium-headless-shell`.

## Launch

```sh
node .claude/skills/verify-landing_website/scripts/verify.mjs
```

That one command builds and launches the site, drives it, collects the evidence, and tears it down.

1. It derives a port in 3100-4899 from a hash of the worktree path, so parallel worktrees never collide. `--port N` overrides it. If the port is already taken, the script exits 2 and drives nothing, because another run may own that instance.
2. It runs `pnpm build`, unless you pass `--no-build`. Pass `--no-build` only when `.next` was built from the current tree. A stale build verifies old code. The build output goes to `build.log` in the evidence dir.
3. It starts `pnpm start -H 127.0.0.1 -p <port>` and logs to `server.log`. The server is ready when `GET /` answers with a status below 500, with a 90 second limit.
4. It drives every route and writes the report.
5. It stops the server it started by killing that pid's process tree (`taskkill /T` on Windows, the process group elsewhere). It does this on success, failure, and Ctrl-C alike.

Flags:

- `--routes /a,/b` checks only those routes. By default it checks every `app/**/page.tsx`. Route groups `(x)` are flattened, `_private` and `@slot` folders are skipped, and dynamic `[param]` routes are listed under `skippedDynamicRoutes` in the report because they need a concrete URL. Pass those through `--routes`.
- `--out DIR` sets the evidence dir.
- `--concurrency N` sets how many pages run at once. The default is 4.
- `--doctor` runs the read-only health check below.

In Git Bash, prefix any run that passes `--routes` with `MSYS_NO_PATHCONV=1`. Otherwise `/product` reaches node as `C:/Program Files/Git/product`. The script rejects such routes and exits 2.

## Doctor

```sh
node .claude/skills/verify-landing_website/scripts/verify.mjs --doctor
```

The doctor prints JSON with the worktree, HEAD, dirty flag, derived port, whether the port is in use (and the server header if so), the `.next/BUILD_ID`, whether `node_modules/playwright` exists, and the chromium version from a real launch. It ends with `doctor: ready` (exit 0) or `doctor: NOT ready` (exit 1). Run it first whenever a run fails before the summary table. A port in use with `x-powered-by=Next.js` usually means an earlier run of this worktree was killed hard. Stop that pid yourself after you confirm with `netstat -ano | grep :<port>` that it runs from this worktree.

## Drive

For each route at `desktop` (1440x900, DPR 1) and `mobile` (390x844, DPR 2, touch, mobile viewport), the script does the following:

1. Loads the page and waits for `load`.
2. Scrolls top to bottom in 60%-of-viewport steps. Each `[data-reveal]` element fades in through `components/Reveal.tsx` only after it intersects, and lazy images and videos load only when near the viewport.
3. Waits for network idle (8s cap) and every `img.complete` (10s cap), scrolls back to the top, and waits 1.5s for the staggered reveal transitions.
4. Captures `<slug>-<viewport>-viewport.png` (the first screen a visitor sees) and `<slug>-<viewport>-full.png`, with CSS animations frozen so before and after shots compare. The slug is `home` for `/`, `/resources/x` becomes `resources_x`, and a query joins with an underscore, so `/?tab=two` passed in `--routes` becomes `home_tab-two`.
5. Records these findings. Each one fails the run.

| Check | Fails when |
| --- | --- |
| `status` | The document response is 400 or above, or missing |
| `console` | Any `console.error`, including the browser's own "Failed to load resource" |
| `pageErrors` | An uncaught exception, or a harness error such as a navigation timeout |
| `requests` | A same-origin response is 400 or above, or a same-origin request fails for a reason other than `ERR_ABORTED` |
| `images` | An `<img>` has `complete && naturalWidth === 0` |
| `overflow` | `documentElement.scrollWidth > clientWidth`. The finding names the five widest elements past the edge |
| `unrevealed` | A `[data-reveal]` element still lacks `data-revealed` after the full scroll, so a visitor never sees it |
| `retiredColors` | A color the site no longer uses shows up: `sun`, `peach`, or one from the old navy, sky and orange palette (`navy`, `sky`, `sky-soft`, `sky-hover`, `orange`, `orange-hover`, `attention`, `blue`). It fails when the `--color-*` variable is still defined, a class names it, or any element computes it as its text, background, border, outline, fill, stroke, underline or shadow color. The finding lists up to 10 elements. It reads the page's elements only, so it can't see a color inside an image or a video |
| `payerClaims` | The page's text, title, meta tags, alt text or labels name Medicare, Medicaid, RTM, remote therapeutic monitoring, CPT, reimbursement or one of the 989xx monitoring codes. It reads closed `<details>` too. It does not read text inside pictures, videos or PDFs |

It then checks the site-wide claims once, at desktop size with reduced motion, except the reveal hero and the calculator drag, which run with motion on. Each one fails the run as a `site` finding.

| Check | Fails when |
| --- | --- |
| Header nav | The `Primary navigation` links are not exactly Product, Getting Started and Resources, in that order and to their own routes |
| Footer links | The footer has a link to `/safesock`, `/company` or `/revenue` |
| Removed pages | `GET /safesock` or `GET /company`, with redirects not followed, answers anything other than 307 with a `location` that resolves to `/` |
| Revenue redirect | `GET /revenue`, with redirects not followed, answers anything other than 307 with a `location` that ends in `/#calculator` |
| Home hero | The hero section on `/` ends above the bottom of the 1440 × 900 window, the hero holds a radio or any input, the hero does not hold exactly one `p` that reads `HERO_LEAD` ("Patients film their home exercises on their phone. Landing measures each video for the PT’s review."), the hero's left column does not hold exactly two links or holds a link whose href contains `calculator`, or in a 1440, 1024 or 390px wide window the h1's spans do not sit at three distinct tops or a span is 1.5 times the h1's font size tall or taller, which means it wrapped |
| Home calculator | The first top-level `section` after the hero section does not hold the h2 "How Landing analyzes a home exercise video.", `#calculator` is not the top-level `section` right after the one that holds the h2 "The PT’s review starts at Landing’s flags", the last top-level `section` before `[data-closing]` holds no h2 "Awarded by", `#stream-after-discharge` does not show in `#calculator` within 10s, or the headings in `#calculator` are not, in order, the h2 "How Landing adds revenue to your clinic.", and the h3 After discharge (`CALCULATOR_HEADINGS`), `#calculator` does not hold two sliders, its totals do not open on "$4,000 a month, $48,000 a year", or they do not read "$40,000 a month, $480,000 a year" once the second slider (the program fee) is at its maximum |
| Calculator drag | On `/` at 1440px with motion on, the mouse presses the second calculator slider (the program fee, 25 to 1,000) at its left end, waits 400ms, and drags to its right end in 60 moves over one second. Before the button is released, the monthly total is still the default, or the yearly and monthly numbers on the page differ from the totals in the screen reader line. A number that restarts its count on every move falls behind the slider and fails |
| Header edges | On `/` at 1440px, while the header's Book a demo button is hidden, the logo's distance from the left edge differs from the distance between the last primary link's text and the right edge |
| Header logo size | On `/` at 1440px, the header logo's mark is not 24px tall or its wordmark is not 17px tall |
| Setup timeline | On `/` at 1440, 1024, 390 or 320px, `[data-setup-timeline]` is missing or doubled, does not hold three steps with rings numbered 1, 2, 3, a line, an arrowhead and a figure, the line runs down at 1024px or wider or across below 1024px, a ring's middle sits more than 1px off the line, the line starts more than 1px from the middle of the first ring, the arrowhead ends more than 40px before the 15 minutes figure or past its start, the line passes more than 2px from the middle of the digits, a step name wraps past two lines, or the page scrolls sideways |
| Reveal hero | The hero on `/` does not have exactly one `role="slider"`, or once the divider rests, a screenshot of its canvas is blank or the mean colour of a band just left of the divider matches the band just right of it (no channel more than 4 apart) |
| Product figures | On `/product`, the first `span` in a `p` in `#how-a-video-is-read` does not read 18,439 (`SURFACE_FIGURE`), the `dd` figures in its `dl` are not 43 and 5,952 (`MEASURED_FIGURES`), the two figures or the two labels do not share a top and a height at 1440px, or `<main>` holds an `ol` |
| Review video | The `PT app exercise review` video on `/` or `/product` does not report `videoWidth` 2236 once its metadata loads |
| Sample export | On `/product`, `#documentation` does not show two page images each loaded with `naturalWidth` over 1000, or its PDF link does not answer 200 with `application/pdf` |
| Closing sheet | `[data-closing]` is missing, doubled, or not the last child of `<main>` on `/`, `/product` or `/getting-started`, the charcoal sheet inside it does not end exactly on the footer's top edge on one of those pages, or `[data-closing]` renders on `/resources` or `/careers` |
| Footer and join | At 1440, 1024, 768 or 390px on `/`, `/product`, `/getting-started`, `/resources` or `/careers`: the footer has a top border, the page links take more than one row at 1024px or wider, one page link sits alone on a row, or the page scrolls sideways. On the three pages with the closing sheet: the charcoal sheet and the footer differ in background color, or either one holds an `svg` |
| Resource guides | On `/resources` at 1440, 1024, 390 or 320px: `[data-guides]` is missing or doubled, its links are not Getting started, Security, Clinic planning and Clinic flyer (PDF) in that order with the hrefs in `GUIDES`, a link other than the flyer downloads, a row has a fill or rounded corners, a row lacks the 1px rule above it or the list lacks the 1px rule under it, a row is under 36px tall or does not span the list, two rows share a line, the list does not fill the right half of the grid beside the heading at 1024px or wider, the list does not sit under the heading at the full content width below 1024px, or the page scrolls sideways |
| Careers form | On `/careers` at 1440px, with made-up answers and a stand-in for the application sheet: a second send after a refused one does not carry the resume, a cleared resume still shows its name or is sent, a 6 MB resume does not show "Please keep your resume under 4 MB.", a send with the connection cut does not show "We couldn’t send your application. Please try again.", or a typed answer is gone after any of these failed sends |

It then gathers every same-origin `<a href>` from all pages, drops the `#fragment`, and fetches each one once. It follows same-origin redirects. A link passes when its final status is below 400. A redirect off-site passes and is noted.

For interaction beyond page load (the phone menu, video expand, the product feature menu, the application form, the revenue calculator on the home page), use the recipes in [features/](features/README.md). Each recipe is a short Playwright snippet run against the same port while you hold a server up with `pnpm start -p <port>`.

## Evidence

Evidence goes to `<checkout parent>/.verify-evidence/<worktree dir name>/<ISO timestamp>/`. For this machine, that is `C:/Users/ebatt/landinghealth/.verify-evidence/<worktree>/<timestamp>/`. It is outside every worktree, so removing a worktree keeps it. The dir holds the following:

- `report.json` has the worktree, HEAD SHA, dirty flag, base URL, viewports, routes, skipped dynamic routes, the failure count, `ok`, one entry per route and viewport with every finding and screenshot name, and one entry per link with status, final URL, and source routes.
- There are four PNGs per route.
- `build.log` and `server.log` complete the set.

The console shows a table of route by viewport with a finding count per check, then each broken link, then each `FAIL` line, then the evidence path, then `PASS` or `FAIL: N finding(s)`. The exit code is 0 when everything is clean, 1 when there are findings, and 2 when the harness itself failed (port taken, build failed, server never ready, or a bad flag).

Proof standards:

- Open the PNGs for every route you changed and look at them at both widths. A clean report proves the absence of errors, not that the page looks right.
- For a redesign or a page change, compare against the baseline. `C:/Users/ebatt/landinghealth/.verify-evidence/baseline-main/` holds origin/main at `ded6b45` (2026-11-25), with the same file names. Put matching before and after shots in the PR.
- Prove interactions with their own recipe from `features/`, capturing the action and the resulting state. A load-only screenshot does not prove a menu opens or a form validates.
- `report.json` records `dirty: true` when the tree had uncommitted changes. That is expected mid-change, so record which commit or diff the run covers.

## Cleanup

The script kills only the process tree it spawned, and it does so on every exit path. Nothing else needs cleanup. `.next` is the normal build output and is gitignored. Never delete the evidence dir. After a run, `netstat -ano | grep :<port>` should show no listener. If one remains, the run was killed with SIGKILL. Kill that one pid tree with `taskkill /pid <pid> /T /F`, never by process name, because other worktrees run `node` too.

## Helpers

- `scripts/verify.mjs` is the whole harness, as described above. Run `node .claude/skills/verify-landing_website/scripts/verify.mjs --help` for the flags.
- [features/README.md](features/README.md) indexes the per-route recipes.
