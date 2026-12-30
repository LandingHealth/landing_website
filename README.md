# Landing website

This is the marketing site for Landing Health. It uses the Next.js App Router, TypeScript, Tailwind CSS, HeroUI v3, and pnpm. `DESIGN.md` describes the theme, and `AGENTS.md` tells coding agents how to build with it. Landing is the company. SafeSock is the sensor sleeve it is designing for recovery. The navigation links to the Product, SafeSock, Getting Started, Resources, and Company pages, and the footer links to Security, Privacy, Careers, and Referral.

The dashboard preview and the SafeSock demo video use sample data. Neither shows live patient data.

## Svelte animations

`components/SvelteIsland.tsx` mounts Svelte 5 components inside React. The revenue calculator uses it, through `components/RevenueCalculator.tsx`, and is hidden for now, so no page renders it. Svelte, Motion SV, and the Svelte webpack loader are installed.

Run `pnpm check:svelte` to check Svelte components.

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
