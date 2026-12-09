# erp-miniapp-ui

React 19 components built on Base UI and Tailwind v4, shadcn-style, with per-component subpath imports (`erp-miniapp-ui/button`) and charts on Recharts.
Composed components (`erp-miniapp-ui/composed/<name>`) sit on top of these primitives and take data props such as `items` instead of markup.

Storybook: https://coconut-erp.github.io/erp-miniapp-ui/main/

Internal library (UNLICENSED).

## Using the library

### Install

The package is not on a registry: each version is a tarball attached to its GitHub Release.

```sh
npm i https://github.com/Coconut-ERP/erp-miniapp-ui/releases/download/vX.Y.Z/erp-miniapp-ui-X.Y.Z.tgz
```

Then the peers:

```sh
# required
npm install react react-dom @base-ui/react class-variance-authority cn lucide-react tailwindcss tw-animate-css
# optional, only for the components that use them
npm install recharts               # chart, charts/*
npm install shiki                  # lib/highlighter, hooks/use-highlighted-code
npm install react-day-picker       # calendar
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

- Adjust the `@source` path so it points from this CSS file to `node_modules/erp-miniapp-ui/dist`. To ship only the classes you use, list component files instead, e.g. `@source "../node_modules/erp-miniapp-ui/dist/components/ui/button.js";` (components that use other components need those files listed too).
- `styles.css` already includes `shadcn/tailwind.css`; don't import it again.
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

### Component docs for your agents (Storybook)

The published Storybook (`"storybook".url` in package.json) serves a components manifest with props, usage examples and `erp-miniapp-ui/<component>` import paths. If your app has Storybook 11, add a ref in `.storybook/main.ts` (`npx storybook tools docs` and the agent skills read `refs` only):

```ts
refs: {
  "erp-miniapp-ui": { title: "Mozyfin UI", url: "https://coconut-erp.github.io/erp-miniapp-ui/main/" },
},
```

```sh
npx storybook tools docs list
npx storybook tools docs show --id ui-button --storybookId erp-miniapp-ui
```

## Development

| Script                         | Purpose                                                 |
| ------------------------------ | ------------------------------------------------------- |
| `npm run storybook`            | Storybook dev server on port 6006                       |
| `npm run build-storybook`      | Build the static Storybook                              |
| `npm run typecheck`            | `tsc -b`                                                |
| `npm run lint`                 | `oxlint`                                                |
| `npm run format[:check]`       | `oxfmt`                                                 |
| `npm run build:lib`            | Build `dist` with tsdown and assemble `dist/styles.css` |
| `npm run pack:check`           | `publint` on the packed tarball (run `build:lib` first) |
| `npm pack`                     | Build (via `prepack`) and pack the tarball              |
| `npx storybook tools test run` | Story tests                                             |

`tsc` is TypeScript 7 (`@typescript/native`). Tools that `require("typescript")` (Storybook docgen, tsdown dts) get TypeScript 6 via the `typescript` alias.

### Releasing

1. `npm version X.Y.Z` on a clean working tree (bumps `package.json` and `package-lock.json`, commits, and creates the `vX.Y.Z` tag).
2. `git push --follow-tags`.
3. The Release workflow runs CI, checks the tag matches `package.json`, and creates a GitHub Release with `erp-miniapp-ui-X.Y.Z.tgz` attached (tags containing `-` are marked prerelease).

Storybook deploys to gh-pages on every push to `main` (`/main/`) and `release/*` (`/<name>/`).
