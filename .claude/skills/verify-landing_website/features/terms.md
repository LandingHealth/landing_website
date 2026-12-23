# Text message terms

`/terms` (title `Text message terms | Landing`) holds the terms for the optional text reminders to patients. AWS and the US carriers read this page when they review the toll-free number, so it must agree with the "Text messages" row on `/privacy` and with the opt-in screen in the patient app.

## Sub-features

- `terms-jump` is `<nav aria-label="On this page">` with three numbered links to `#program`, `#choice` and `#limits`.
- `terms-parts` renders the three sections with ruled `<dl>` rows, 4, 4 and 3 of them.

## How to get to it (user POV)

- Choose `text message terms` in the patient part of `/privacy`. The footer has no link, because an eighth page link stands alone on a row at 390px.

## Driving it with verify.mjs

- **Load proof.** Run `node .claude/skills/verify-landing_website/scripts/verify.mjs --routes /terms`.
- **Row count.** Assert `page.locator("dl > div").count()` is 11.

## Gotchas

- The carriers look for the program name, the message frequency, "Message and data rates may apply", STOP, HELP, the carrier liability line, a contact and the privacy link. Keep all of them when the wording changes.
