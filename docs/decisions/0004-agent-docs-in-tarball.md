# 0004. Ship agent docs in the tarball

Status: accepted · Date: 2026-12-09

## Context

Agents in consumer apps only had the JSDoc in the `.d.ts` files, or a network ref to the hosted Storybook.

## Decision

`scripts/build-agent-docs.mjs` generates the docs at pack time from the Storybook manifest into `dist/docs`: an
`llms.txt` index and one page per component. The idea comes from the Next.js bundled docs
(https://nextjs.org/docs/app/guides/ai-agents). The README has an `AGENTS.md` block, wrapped in markers, for consumers
to paste.

## Why

- No server to host, and it works offline.
- The docs match the installed version.
- No hand-written docs to drift from the code.

## Consequences

- `npm pack` also builds Storybook, so it is slower.
- The script reads Storybook's internal layout. Recheck it after a Storybook upgrade.
- Component descriptions and stories are now consumer docs, so write them for that reader.
- The examples are typechecked against `dist` at pack time (a failing example fails the build), so a story must compile as a standalone client component: no `args`, no module-level helpers or data in `render` (Storybook only inlines `args`), and no test tooling imports (`storybook/test`, vitest: the build fails). `fn()` / `fn(impl)` spies become plain handlers. Imports outside the package and its peers (e.g. `zod`) get an install note on the page.
- `hooks/` and `lib/` exports each need a JSDoc line: `llms.txt` shows it, and the build fails without it.
- `dist/docs/setup.md` is hand-written in `docs/agent/setup.md`; the script only inserts the token table generated from `src/styles.css` and typechecks its `tsx` blocks.
