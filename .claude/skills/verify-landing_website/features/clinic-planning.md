# Clinic planning

The revenue calculator is hidden for now, so no page shows it. Its code stays in the repo: `components/RevenueCalculator.tsx`, `src/lib/components/revenue/` and `lib/revenue.ts`. A revert of the commit that hid it brings back the calculator, its links, its checks in `verify.mjs` and the recipes in this file.

`/resources/clinic-planning` is an old address. It redirects permanently (308) to `/revenue`, which redirects (307) to `/`, so a visitor lands on the home page after two hops.

## How to get to it (user POV)

- No link on the site leads to it.
- Old links to `/revenue` and `/resources/clinic-planning` land on `/`. An old link to `/product#revenue` stays on `/product`.

## Driving it with verify.mjs

Preconditions:

- `doctor: ready`.

- **Hidden.** Run `MSYS_NO_PATHCONV=1 node .claude/skills/verify-landing_website/scripts/verify.mjs --routes /`. The `site` check fails if the calculator shows on `/`, or if `/revenue` does not redirect (307) to `/`.
- **Redirects.** With a server held on `<port>`, run `curl -sI http://127.0.0.1:<port>/revenue`. It returns 307 with `location: /`. `curl -sI http://127.0.0.1:<port>/resources/clinic-planning` returns 308 with `location: /revenue`.

## Gotchas

- `/resources/clinic-planning` takes two hops. A check that stops at the first hop sees `/revenue`, which is itself a redirect.
