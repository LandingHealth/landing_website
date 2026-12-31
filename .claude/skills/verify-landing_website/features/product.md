# Product

`/product` (title `Product | Landing`) walks through the patient app and then says what the PT does. It has the h1 "How patients and PTs use Landing", the FeatureTour with a sticky menu and five features, "What the PT does" on solid blue, "Patients join by invitation", and the closing sheet (see the README).

## Sub-features

- `product-hero` holds the h1, a lead, and the `Book a demo` and `See how setup works` buttons.
- `product-tour` is `components/ui/FeatureTour.tsx` on a pale blue sheet, a `<nav aria-label="Product features">` beside five `<article>` features. The nav links are `Today`, `Recording`, `Messages`, `Progress` and `Account`. They target `#home-exercise`, `#recording`, `#messages`, `#progress` and `#account`.
- `product-tour-active` marks the feature the visitor is reading. The matching nav link gets `aria-current="location"` and turns black with a blue rule. On a phone it turns into a blue chip.
- `product-tour-sticky` keeps the menu pinned while the tour scrolls, as a left column from 1024px and as a row of chips below that.
- `product-phones` shows one or two patient app screens in each feature. Below 640px a pair shows only its second screen.
- `product-pt` is the blue sheet `#pt-review`, "What the PT does", with three h3 lines and a picture of a patient's video open in the PT app.

## How to get to it (user POV)

- Choose `Product` in the header, footer or menu, or `See the product` on the home page.
- Old links to `/resources` and to its articles redirect here.

## Driving it with verify.mjs

Preconditions:

- `doctor: ready`.

- **Load proof.** Run `MSYS_NO_PATHCONV=1 node .claude/skills/verify-landing_website/scripts/verify.mjs --routes /product`.
- **Menu follows the scroll.** With a server held on `<port>`, run this at desktop size.

  ```js
  const current = "nav[aria-label='Product features'] [aria-current='location']";
  await page.goto(base + "/product");
  for (const [id, name] of [["home-exercise", "Today"], ["recording", "Recording"], ["messages", "Messages"], ["progress", "Progress"]]) {
    await page.evaluate((i) => document.getElementById(i).scrollIntoView({ block: "center" }), id);
    await page.waitForFunction(([s, n]) => document.querySelector(s)?.textContent === n, [current, name]);
  }
  await page.screenshot({ path: "<evidence>/product-tour-progress.png" });
  ```

- **Menu click.** Choose `Messages` in the menu. Assert `location.hash === "#messages"`, that the link has `aria-current="location"`, and that `#messages` sits below the sticky header.
- **Deep link.** Load `base + "/product#progress"`. The `Progress` link is current after the scroll settles.

## Gotchas

- The menu highlights by scroll position. Use `scrollIntoView({ block: "center" })` when you assert on a feature.
- `scroll-mt-32` on phones and `scroll-mt-24` on desktop keep a feature title out from under the sticky header.
- A nav link sets the active id on click before the observer runs, so a click does not prove the observer. Use the scroll recipe for that.
- `components/sections/product/MovedSections.tsx` sends `/product#security` to `/security` once the page loads. It needs a fresh load, because a hash change on an open page does not run it.
