# 0001. Composed component layer

Status: accepted · Date: 2026-12-08 · Amended by [0005](0005-responsive-overlays.md): primitives may gain opt-in props

## Context

Most of `src/components/ui/` are shadcn-style primitives: using one means nesting several parts (Select needs its
options declared twice, every form control repeats the `Field` + `FieldLabel` shell). Charts already have two layers:
the frozen primitive `ui/chart.tsx` and data-driven presets in `charts/*`. New apps will use `erp-miniapp-ui` with
react-hook-form + zod, and agents generate `items={[...]}` props more reliably than deep JSX trees.

## Decision

Add `src/components/composed/`, a layer of data-driven components built only from primitives, imported as
`erp-miniapp-ui/composed/<name>`, with stories titled `Composed/<Name>`. Primitives stay unchanged and remain the escape hatch.

## Conventions

- Export names must not clash with any `ui/` or `charts/` export (`scripts/fix-manifest-imports.mjs` throws on
  duplicates), including case-only clashes (`MenubarView`, not `MenuBar` next to ui `Menubar`). Form controls are
  named `<X>Field`; non-form views that wrap one primitive are named `<Primitive>View` (`TabsView`, `AccordionView`,
  `ToggleGroupView`, `MenubarView`); others get a descriptive name (`ConfirmDialog`, `PageNav`).
- Lists go in `items`, each `{ value, label, disabled? }` (`ComposedItem` in `composed/shared.tsx`), matching Base UI.
  No `options`/`data` (charts keep `data`).
- Controlled props follow Base UI: `value` / `defaultValue` / `onValueChange`, `open` / `onOpenChange`. No `onChange`.
- `FormField` takes react-hook-form `control` + `name`, renders the control through a render prop and shows the error
  from `fieldState` in `FieldError`. Other `*Field` controls do not depend on react-hook-form: they take
  `value` / `onValueChange` / `invalid` so they also work outside forms.
- `react-hook-form` is an optional peer, like `recharts`. `zod` and `@hookform/resolvers` are devDependencies for
  stories only; the library never imports them.
- Escape hatches: `className` goes to the root element, a render prop for items where customizing makes sense,
  `children` for free slots. Components without a root element of their own (`ActionMenu`, `ConfirmDialog`,
  `CommandMenu` in dialog mode) put `className` on the popup.
- Composed components add no styles of their own, except the layout inside a bottom sheet they compose, such as its
  rows and heading; the look of the sheet itself stays in `ui/` ([0005](0005-responsive-overlays.md)). Every prop has a
  one-line JSDoc; the source carries no `@import` JSDoc tag (`scripts/fix-manifest-imports.mjs` sets the subpath
  imports in the built docs).
- Shared public types live in `composed/shared.tsx` (types only); `cn` is imported from `"cn"`, as in `ui/`.
- Runtime helpers shared by components (hooks, menu rendering, the page window) live in `composed/internal/`. They
  are not public API: package.json maps `./composed/internal/*` to `null`, tsdown emits them only because the
  entries import them, and the manifest script scans top-level `composed/*.tsx` only.
- There is no unit-test project; pure helpers are tested from a hidden story's play function (the `PageWindow`
  story in `page-nav.stories.tsx` covers `getPageWindow`).

## Consequences

- One more subpath export (`./composed/*`), tsdown entry and manifest-rewrite folder to keep in sync.
- Two ways to build the same UI; primitives stay documented as the way to customize beyond what props allow.
- Adding react-hook-form as a peer is cost-free for apps that don't import `composed/form-field`.
