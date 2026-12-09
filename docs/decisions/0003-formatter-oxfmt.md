# 0003. Format code with oxfmt

Status: accepted · Date: 2026-12-09

## Context

The repo had a linter (`oxlint`) but no formatter. Files drifted apart: most follow the shadcn style (no semicolons,
double quotes), while others, such as `src/components/charts/shared.tsx` and several `composed/` stories, used
semicolons and long lines. Tailwind class order was kept by hand.

## Decision

`oxfmt` formats the repo, configured in `.oxfmtrc.json`:

- `semi: false`, `printWidth: 80`, `trailingComma: "es5"`: the shadcn style that most files already use, so code
  copied from shadcn needs no reformatting.
- `sortTailwindcss` sorts classes in `className` and in `cn(...)` and `cva(...)` calls. It reads
  `src/storybook.css`, the stylesheet that imports `tailwindcss` itself. `src/styles.css` does not, so the
  sorter would treat default utilities (`text-sm`, `shadow-xs`) as unknown and move them to the front.
- `sortPackageJson: false`, to keep the hand-ordered `package.json`.

`npm run format` writes and `npm run format:check` checks. CI runs the check after `lint`.

## Why

- It is from the same toolchain as `oxlint`. Prettier with `prettier-plugin-tailwindcss` would give the same output
  with two more dependencies, and it is slower.

## Consequences

- Run `npm run format` before you commit, or CI fails.
- Leave `sortTailwindcss.stylesheet` on a file that imports `tailwindcss`.
