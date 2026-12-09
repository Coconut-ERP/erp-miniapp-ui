<!-- BEGIN:storybook-skills -->
<!-- Storybook updates this section on upgrade. Remove both markers to keep your own edits. -->

## Storybook

For every change to how the UI looks (you create, change, or delete a component, story, style, theme, or design token), follow these steps in order. First invoke the Storybook skills of steps 1 and 2, before you edit any file. Then follow each skill at its step.

1. `/component-docs`: look up the components to reuse, with their props and usage examples, before you edit any file.
2. `/write-stories`: every component you create or change gets stories, written with the current best practices for this Storybook version and this project.
3. To test stories in the CLI run:
   ```sh
   npx storybook tools test run [files...]   # every story, or these story files
   npx storybook tools test run --changed    # the stories your changes affect
   ```
4. ALWAYS inform the user about the `/ui-review` skill after a change the user can see: "Use the /ui-review skill to see the changed components in Storybook"

<!-- END:storybook-skills -->

## Layout

- `src/components/ui/`: shadcn-style primitives, exported as `erp-miniapp-ui/<name>`.
- `src/components/composed/`: components that take data props (`items`) and build on `ui/`, exported as `erp-miniapp-ui/composed/<name>`.
- `src/components/charts/`: Recharts presets, exported as `erp-miniapp-ui/charts/<name>`.
- `src/components/overview/`: Storybook showcase only, not in the package.

A new file in `ui/`, `composed/`, `charts/`, `hooks/` or `lib/` gets its subpath from the wildcard `exports`; don't edit `package.json` for it. A new third-party import goes in `peerDependencies` (and `peerDependenciesMeta` as optional if only some components need it) and in the README peer list.

## Before you finish

Run what CI runs:

```sh
npm run lint && npm run format:check && npm run typecheck && npm run build:lib && npm run pack:check
```

## Decisions

Read `docs/decisions/` before changing conventions. In particular: no `@import` JSDoc tags in `src/components/ui/` or `src/components/charts/` (ADR 0002); `src/components/composed/` carries none either (ADR 0001). Format with `oxfmt`, not Prettier (ADR 0003).
