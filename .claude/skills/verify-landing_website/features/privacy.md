# Privacy

`/privacy` (title `Privacy policy | Landing`) is a long static policy with the h1 "Privacy policy" and the line "Updated January 1, 2027". It has five parts, each with its own scope line. An "On this page" nav of five jump links sits under the hero. The words live in `legal/privacy.tsx`.

## Sub-features

- `privacy-jump` is `<nav aria-label="On this page">` (`components/sections/trust/TrustPage.tsx`) with five numbered links, each showing a label and a scope note. They target `#website`, `#patient-data`, `#automatic-checks`, `#google` and `#contact`.
- `privacy-parts` renders the five sections as `<section id=... aria-labelledby=...>`. Each has a number, an h2, its scope line, and a ruled `<dl>` of 5, 9, 7, 9 and 1 rows. The Google part also shows "Updated December 31, 2026".
- `privacy-checks` is `#automatic-checks`, the one place on the site that describes the software and the staff review for videos from the patient website. `/patient-privacy` and `/security` link to it, so keep the id.
- The page ends at its last section, then the footer. It has no closing sheet (see the README).
- `privacy-no-analytics` is `isUntrackedPage` in `lib/site.ts`. PostHog does not start when `/privacy` is the first page loaded.

## How to get to it (user POV)

- Choose `Privacy` in the footer.
- Choose a jump link under the hero, or load `/privacy#google` directly.

## Driving it with verify.mjs

Preconditions:

- `doctor: ready`.

- **Load proof.** Run `MSYS_NO_PATHCONV=1 node .claude/skills/verify-landing_website/scripts/verify.mjs --routes /privacy`. `privacy-mobile-full.png` shows long URLs wrapping inside the 390px column, and `overflow` is 0.
- **Jump links.** With a server held on `<port>`, run this at desktop size.

  ```js
  await page.goto(base + "/privacy");
  const nav = page.getByRole("navigation", { name: "On this page" });
  for (const [name, id] of [["This website", "website"], ["Patient and clinic data in Landing", "patient-data"], ["Automatic checks on the patient website", "automatic-checks"], ["Google connections in the admin dashboard", "google"]]) {
    await nav.getByRole("link", { name: new RegExp("^\\d*\\s*" + name) }).click();
    await page.waitForFunction((i) => location.hash === "#" + i, id);
    await page.waitForTimeout(600);
    const top = await page.evaluate((i) => document.getElementById(i).getBoundingClientRect().top, id);
    if (top < 0 || top > 160) throw new Error(`#${id} top is ${top}`);
    await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  }
  ```

  Each link ends with its section just under the sticky header (`scroll-mt-24`).
- **Row counts.** Assert `page.locator("dl > div").count()` is 31 across the five parts.

## Gotchas

- The jump link's accessible name starts with its number and ends with its scope note, so match by regex, not by exact name.
- On this page, long unbroken URLs and email addresses are the usual cause of horizontal overflow at 390px.
- The page text is legal copy. Do not change its wording as part of a visual change. Its date lines are part of that copy.
- `data-scroll-behavior="smooth"` is set on `<html>`, so a jump scrolls over several frames. Wait before you read positions.
