# erp-miniapp-ui

React 19 components built on Base UI and Tailwind v4, shadcn-style, with per-component subpath imports (`erp-miniapp-ui/button`) and charts on Recharts.
Composed components (`erp-miniapp-ui/composed/<name>`) sit on top of these primitives and take data props such as `items` instead of markup.

Storybook: https://coconut-erp.github.io/erp-miniapp-ui

Internal library (UNLICENSED).

## Using the library

### Install

The package is not on a registry: each version is a tarball attached to its GitHub Release.

```sh
npm i https://github.com/Coconut-ERP/erp-miniapp-ui/releases/download/vX.Y.Z/erp-miniapp-ui.tgz
```

Then the peers:

```sh
# required
npm install react react-dom @base-ui/react class-variance-authority cn lucide-react tailwindcss tw-animate-css
# optional, only for the components that use them
npm install recharts               # chart, charts/*
npm install shiki                  # lib/highlighter, hooks/use-highlighted-code
npm install react-day-picker       # calendar, composed/date-picker-field, composed/date-range-picker-field
npm install embla-carousel-react   # carousel
npm install cmdk                   # command, composed/command-menu
npm install input-otp              # input-otp
npm install react-resizable-panels # resizable
npm install @shadcn/react          # message-scroller, questionnaire, composed/questionnaire-form
npm install react-hook-form        # composed/form-field
```

### CSS setup (Tailwind v4)

The package ships Tailwind class names, not compiled CSS. In your app's main CSS file:

```css
@import "tailwindcss";
@import "tw-animate-css";
@import "erp-miniapp-ui/styles.css";
@source "../node_modules/erp-miniapp-ui/dist";
```

- In Next.js App Router, in `src/app/globals.css` the path is `@source "../../node_modules/erp-miniapp-ui/dist";`.
- Adjust the `@source` path so it points from this CSS file to `node_modules/erp-miniapp-ui/dist`. To ship only the classes you use, list component files instead, e.g. `@source "../node_modules/erp-miniapp-ui/dist/components/ui/button.js";` (components that use other components need those files listed too).
- `styles.css` already includes `shadcn/tailwind.css`; don't import it again.
- `styles.css` sets `--sheet-max-height` to `85dvh`: how tall a bottom sheet gets on screens below 768px. Override it in your CSS after the import, or use `sheetHeight` on one component.
- `styles.css` sets `--font-sans` to `"Inter Variable"`: load that font yourself (e.g. `@fontsource-variable/inter`) or override `--font-sans`. It also adds `@layer base` rules for `*`, `html` and `body` that apply to your whole app.

### Import

There is no root barrel: import each component from its own subpath.

```tsx
import { Button } from "erp-miniapp-ui/button"
import { BarChart } from "erp-miniapp-ui/charts/bar-chart"
import { SelectField } from "erp-miniapp-ui/composed/select-field"
import { useIsMobile } from "erp-miniapp-ui/hooks/use-mobile"
import { cn } from "erp-miniapp-ui/lib/utils"
```

Client components keep their `"use client"` directive, so they work in React Server Component apps.

### Docs for AI agents

The package ships docs for agents in `node_modules/erp-miniapp-ui/dist/docs/`: `llms.txt` is an index (with an `@doc-version` line) that links one page per component under `components/`, each with its imports and usage examples. Props are documented as JSDoc in the `.d.ts` files the pages link to. The docs match the installed version.

Paste this block into your app's `AGENTS.md` (or `CLAUDE.md`):

```md
<!-- BEGIN:erp-miniapp-ui-agent-rules -->

## erp-miniapp-ui

Before writing UI with `erp-miniapp-ui`, read `node_modules/erp-miniapp-ui/dist/docs/llms.txt` (resolve
`node_modules` from this file's directory; in a monorepo it may sit in the app package) and open the matching page.
These docs match the installed version; prefer them over memory. Prefer `composed/` components when the UI is driven
by data (`items`). Import from subpaths only (`erp-miniapp-ui/<name>`); there is no root import. Setup (CSS `@source`,
providers, theme) is in `node_modules/erp-miniapp-ui/dist/docs/setup.md`; peers are in `node_modules/erp-miniapp-ui/README.md`.

<!-- END:erp-miniapp-ui-agent-rules -->
```

If your app has Storybook 11, you can also read the hosted Storybook (`"storybook".url` in package.json), whose components manifest has props, usage examples and `erp-miniapp-ui/<component>` import paths. Add a ref in `.storybook/main.ts` (`npx storybook tools docs` and the agent skills read `refs` only):

```ts
refs: {
  "erp-miniapp-ui": { title: "Mozyfin UI", url: "https://coconut-erp.github.io/erp-miniapp-ui" },
},
```

```sh
npx storybook tools docs list
npx storybook tools docs show --id ui-button --storybookId erp-miniapp-ui
```

## Development

| Script                         | Purpose                                                                |
| ------------------------------ | ---------------------------------------------------------------------- |
| `npm run storybook`            | Storybook dev server on port 6006                                      |
| `npm run build-storybook`      | Build the static Storybook                                             |
| `npm run typecheck`            | `tsc -b`                                                               |
| `npm run lint`                 | `oxlint`                                                               |
| `npm run format[:check]`       | `oxfmt`                                                                |
| `npm run build:lib`            | Build `dist` with tsdown and assemble `dist/styles.css`                |
| `npm run pack:check`           | `publint` on the packed tarball (run `build:lib` first)                |
| `npm pack`                     | Build `dist`, the Storybook and `dist/docs` (via `prepack`), then pack |
| `npx storybook tools test run` | Story tests                                                            |

`tsc` is TypeScript 7 (`@typescript/native`). Tools that `require("typescript")` (Storybook docgen, tsdown dts) get TypeScript 6 via the `typescript` alias.

### Releasing

1. In `CHANGELOG.md`, move the `[Unreleased]` entries under a new `## [X.Y.Z] - YYYY-MM-DD` heading and commit. The Release workflow stops without it and uses it as the release notes.
2. `npm version X.Y.Z` on a clean working tree (bumps `package.json` and `package-lock.json`, commits, and creates the `vX.Y.Z` tag).
3. `git push --follow-tags`.
4. The Release workflow runs CI, checks the tag matches `package.json`, and creates a GitHub Release with `erp-miniapp-ui.tgz` attached (tags containing `-` are marked prerelease).

Storybook deploys to gh-pages on every push to `main` (`/main/`) and `release/*` (`/<name>/`).
