# rea-portfolio

Next.js App Router portfolio built with TypeScript, React, and Tailwind CSS v4.

## Development

- Run `npm run dev` to start the Next.js development server. Next.js uses `PORT` when set and defaults to port 3000.
- Run `npm run build` to create a production build and `npm run start` to serve it.

## Project structure

- `src/app/layout.tsx` - Root layout and page metadata
- `src/app/page.tsx` - Portfolio route composition
- `src/app/globals.css` - Tailwind import, design tokens, and global base styles
- `src/components/portfolio/` - Profile header and focused page sections
- `public/` - Static assets

## Styling

Use Tailwind utility classes directly in JSX. Tailwind CSS v4 is loaded by `@tailwindcss/turbopack`, configured in `next.config.ts`; keep global font imports, theme tokens, and base element rules in `src/app/globals.css`.

## Code quality

- Use double quotes for strings containing apostrophes, or escape apostrophes in single-quoted strings.
- Close JSX tags and keep braces balanced.
- Export page and reusable components as default exports.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
