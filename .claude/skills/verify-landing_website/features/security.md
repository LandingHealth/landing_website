# Security

`/security` (title `Security | Landing`) has the h1 "How Landing protects patient data", a lead, six topics as rows of white cards, and "Start your security review" with an `Email us` button.

## Sub-features

- `sec-topics` renders the six sections `#storage`, `#access`, `#encryption`, `#retention`, `#agreements` and `#report` with 5, 5, 3, 4, 2 and 3 text cards. Storage, access, encryption and agreements each have one more card, which holds a picture. Every row is full from 1024px.
- `sec-report` is `#report`, the "Report a security problem" topic after `#agreements`. `public/.well-known/security.txt` links to it, so keep the id.
- `sec-reviews` is `#reviews`, with a sentence and an `Email us` button that opens the contact mailto.
- The page ends at its last section, then the footer. It has no closing sheet (see the README).

## How to get to it (user POV)

- Choose `Security` in the header, footer or menu.

## Driving it with verify.mjs

Preconditions:

- `doctor: ready`.

- **Load proof.** Run `MSYS_NO_PATHCONV=1 node .claude/skills/verify-landing_website/scripts/verify.mjs --routes /security`.
- **Cards.** With a server held on `<port>`, assert that `page.locator("#storage h3").count()` is 5 and that the first one reads "Where data lives". Load `base + "/security#report"` and assert that the section sits under the sticky header.

## Gotchas

- The page states what is in place and what is not, such as "Our policy is to delete your clinic’s data". Do not soften or extend those claims in a style change.
