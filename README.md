# Landing website

This is the marketing site for Landing Health. It uses the Next.js App Router, TypeScript, Tailwind CSS, HeroUI v3, and pnpm. `DESIGN.md` describes the theme, and `AGENTS.md` tells coding agents how to build with it.

- Every picture of the product is a capture of the real apps with sample data, and no picture shows a patient. `lib/app-screens.ts` lists them.
- `legal/` holds the words of the policies, the terms, and the support page, one file for each page.
- `flyer/export.sh` prints `flyer/clinic-flyer.html` to `public/landing-clinic-flyer.pdf`. The site does not publish the flyer, so do not commit that file.
- `RESTORE.md` says where the earlier site is kept and how to bring it back.

## Run locally

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

To verify or serve the production build:

```bash
pnpm build
pnpm start
```
