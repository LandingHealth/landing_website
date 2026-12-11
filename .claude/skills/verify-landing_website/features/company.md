# Company

`/company` (title `Company | Landing`) is the about page, built in `components/sections/Company.tsx`. It has no team section and no story photos.

## Sub-features

- `company-hero` has the h1 "We’re building the between‑visit layer for physical therapy." and the `lead` goal line "Our goal is better outcomes from care that adjusts between visits, with less work for the people who deliver it.". The h1 uses a curly apostrophe and a non-breaking hyphen (U+2011), so match it by those characters. The hero has no rule and no figure.
- `company-principles` is a sky sheet with the h2 "Four ideas shape every part of Landing." in `lead` size over an `ol` of four ideas in h2 type, two columns from 768px and no rules: "Care continues between visits.", "The PT makes the clinical calls.", "Software takes the routine work." and "Measure what happens at home.". Each idea is a `[data-reveal]` element.
- `company-awards` is a white sheet with the "Awarded by" marquee from `components/sections/home/Awards.tsx`, the same one the home page shows. It renders the 14 logos four times, 56 images in all, and copies 2 to 4 are `aria-hidden`.
- `company-links` has two `sky-soft` rounded blocks. "Landing is hiring for remote roles." has a `See open roles` button to `/careers`, and "The Landing team answers questions by email." has an `Email the team` button to the contact mailto.
- The page ends at its last section, then the footer. It has no closing sheet (see the README).

## How to get to it (user POV)

- Choose `Company` in the footer. The header and the phone menu have no Company link.
- Old links to `/about` redirect here.

## Driving it with verify.mjs

Preconditions:

- `doctor: ready`.

- **Load proof.** Run `MSYS_NO_PATHCONV=1 node .claude/skills/verify-landing_website/scripts/verify.mjs --routes /company`. The award logos render in the marquee in `company-*-full.png`, and the `images` check is 0.
- **Awards.** With a server held on `<port>`, load `/company`, and assert that `main img` counts 56, that the first copy of the list holds 14 with distinct `alt` text, and that every one has a non-zero `naturalWidth`.

## Gotchas

- The logos load eagerly. Lazy loading left two of them blank in phone screenshots.
- Copy on this page reuses claims from the home page. Don't add numbers or claims that the site doesn't already make.
