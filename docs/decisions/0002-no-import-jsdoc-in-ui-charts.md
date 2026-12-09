# 0002. No `@import` JSDoc tags in `ui/` and `charts/`

Status: accepted · Date: 2026-12-09

## Context

Storybook 11 does not know per-component import paths. Without help, its agent docs show
`import { Button } from 'erp-miniapp-ui'`, which does not resolve, because the package has no root export (only `./*`,
`./charts/*`, `./composed/*`). Two fixes exist:

1. A JSDoc `@import` tag on every exported component. Storybook reads it from the component source. Bare re-exports
   (`const Select = SelectPrimitive.Root`) must become wrapper functions to carry it.
2. `scripts/fix-manifest-imports.mjs`, which runs after `build-storybook` and rewrites every import in the built docs
   to its subpath (`erp-miniapp-ui/button`, `erp-miniapp-ui/charts/bar-chart`).

A review run (uirv-6) added option 1 to `ui/` and `charts/`: 375 tags and 5 wrapper functions (`Select`, `Combobox`,
`ChartTooltip`, `ChartLegend`, `DirectionProvider`). It was removed again (uirv-10).

## Decision

`src/components/ui/*` and `src/components/charts/*` carry **no** `@import` tags. Bare re-exports stay aliases. The
built docs get correct paths from `scripts/fix-manifest-imports.mjs` alone.

`src/components/composed/*` carries none either (ADR 0001, amended): the same script fixes its paths.

## Why

- The built Storybook, which consuming apps and their agents read, is already correct through the script.
- The tags only help a local `storybook dev` inside this repo. That does not justify 375 lines that go stale when a
  file is renamed, or wrapper functions that exist only to hold a comment.

## Consequences

- A local dev server's agent docs still show `from 'erp-miniapp-ui'` for `ui/` and `charts/`. Agents in this repo use the
  file path from the story's `importPath` instead, or run `build-storybook`.
- Do not re-add the tags to fix that warning. A new export only needs a unique name (the script throws on duplicates).
