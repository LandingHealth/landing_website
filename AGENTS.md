<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Landing website

This is the Landing Health marketing site. It uses the Next.js App Router, React 19, Tailwind CSS v4, and HeroUI v3 (`@heroui/react`, `@heroui/styles`).

- Follow [DESIGN.md](./DESIGN.md) for all visual and interaction decisions. Use its tokens instead of hardcoded values.
- Build controls from HeroUI components (`@heroui/react` v3).
- The theme lives in `app/globals.css`. If you change a theme variable there, update `DESIGN.md` in the same change.
- `.mcp.json` connects the VantaUI MCP server, a read-only component catalog. Search it only when HeroUI has no fitting component, and adapt what you take to `DESIGN.md`.
- Keep every animation listed in the Motion section of `DESIGN.md` unchanged unless the user asks.
- Check a change on `pnpm build` and `pnpm start`, then run `pnpm typecheck` and `pnpm lint`.
- A pull request that changes a page includes before and after screenshots.
