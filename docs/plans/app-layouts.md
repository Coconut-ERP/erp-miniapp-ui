Status: done · Updated: 2026-12-09 · ID: lay
Model: opus (user) · Commit: none · Branch: feat/app-layouts (from main) · Push: no · Frozen: src/components/ui/** (primitives stay unchanged) · Data: none · Browser: Storybook via preview_start "storybook" (lead owns it)
Next: user review in Storybook (port 6007); commit when the user asks

# App layouts: AppSidebar, AppShell, SectionDialog

## Goal

Three data-driven layout components in `src/components/composed/`, built only from existing `ui/` primitives, each with
stories (`Composed/<Name>`) that pass `vitest --project storybook`. Together they give an ERP app its frame: a sidebar
nav from `items`, a page shell with header + breadcrumb, and a dialog split into sections by a side nav.

## Out of scope

- Any change to `src/components/ui/` (Frozen). If a primitive is missing something, report it instead of editing.
- File tree, calendar sidebar, Notion-style popover, dropdown submenus, right detail panel, list–detail (sidebar-06/09/10/11/12/14/15).
- Login/signup blocks, dashboard-01 showcase.
- New dependencies.

## Decisions

1. **Name for item 3: `SectionDialog`** (not `SettingsDialog`). The component is generic: a dialog whose body is a left
   nav of sections and the panel of the selected one, so "Settings" names one use, not the thing. `SidebarDialog` was
   rejected because `Sidebar*` names read as parts of `ui/sidebar`. Simpler alternative: `NavDialog`.
2. **`AppSidebar` keeps header/footer as slots** (`header`, `footer`: ReactNode) instead of built-in team switcher and
   user menu props. Stories show a team switcher and a user menu built from `DropdownMenu` + `Avatar`. Why: those menus
   differ per app; a slot is less API. Alternative: `teams` / `user` props later if every app ends up copying the story.
3. **Nav item shape** follows ADR 0001: `{ value, label, href?, icon?, badge?, disabled?, items? }` in `groups[].items`;
   `items` on an item makes a collapsible submenu (one level). Current page via `activeValue`; client routing via
   `renderLink` (same pattern as `BreadcrumbNav`). Pass-through `variant`, `collapsible`, `side` to `Sidebar`.
4. **`AppShell` takes the sidebar as a slot** (`sidebar: ReactNode`, usually an `<AppSidebar />`), plus `breadcrumb`
   (BreadcrumbNav items), `actions` (header right side), `stickyHeader`, `children` (page body). It wraps
   `SidebarProvider` + `SidebarInset` and forwards `defaultOpen` / `open` / `onOpenChange`. Why a slot: the two stay
   usable on their own; no prop-forwarding of every sidebar option.
5. **`SectionDialog`**: `items: { value, label, icon?, content }`, `value` / `defaultValue` / `onValueChange`, `open` /
   `onOpenChange`, `title`, `description?`, `trigger?`. Below `md` the side nav becomes a compact select/top nav so it
   works in a mini-app on phones (derived: shadcn sidebar-13 just hides the nav).
6. Shared nav types go in `composed/shared.tsx` only if two components use them; otherwise they stay in their file.

7. **Collapse trigger (user, 2026-12-09)**: desktop trigger lives in AppSidebar (header row when expanded, above the
   footer when collapsed to icons); AppSidebar defaults to `collapsible="icon"`. AppShell header: always on mobile with a
   hamburger (`triggerPosition` start/end); on desktop only when `breadcrumb` or `actions` is passed, without trigger.

## Acceptance criteria

- `erp-miniapp-ui/composed/app-sidebar`, `/app-shell`, `/section-dialog` resolve after `npm run build:lib` (wildcard export, no package.json edit).
- Each component: one-line JSDoc per prop, no `@import` tag (matches existing composed/ files), no own styles beyond layout classes the primitives need, no name clash with ui/charts exports.
- Stories per component cover default + the variants in the Decisions (AppSidebar: grouped, submenu, icon-collapse, inset/floating, active item, header/footer slots; AppShell: default, sticky header, mobile; SectionDialog: closed→open, switch section, controlled, mobile), each with a play function where there is interaction.
- AppSidebar on mobile opens as a Sheet (behaviour of the primitive, checked in a story).
- `npm run lint && npm run format:check && npm run typecheck && npm run build:lib && npm run pack:check` passes.
- `npx vitest run --project storybook src/components/composed/{app-sidebar,app-shell,section-dialog}.stories.tsx` passes.
- README composed section lists the three if it lists composed components.

## Tasks

| ID    | Task                                                                                                               | Type | Model | Scope                                                | Verify                                  | Status |
| ----- | ------------------------------------------------------------------------------------------------------------------ | ---- | ----- | ---------------------------------------------------- | --------------------------------------- | ------ |
| lay-1 | AppSidebar + stories                                                                                               | ui   | opus  | composed/app-sidebar.tsx, .stories.tsx, (shared.tsx) | vitest story file, lint, typecheck      | done   |
| lay-2 | AppShell + stories (uses AppSidebar in stories)                                                                    | ui   | opus  | composed/app-shell.tsx, .stories.tsx                 | vitest story file, lint, typecheck      | done   |
| lay-3 | SectionDialog + stories                                                                                            | ui   | opus  | composed/section-dialog.tsx, .stories.tsx            | vitest story file, lint, typecheck      | done   |
| lay-4 | QC review of full diff + CI commands, README line                                                                  | qa   | opus  | read-only; README.md by lead                         | CI command chain, browser check by lead | done   |
| lay-5 | QC fixes (mobile close, submenu sync, tabs a11y, breadcrumb link)                                                  | ui   | opus  | the 6 new composed files                             | vitest 3 files, lint, typecheck         | done   |
| lay-6 | Trigger in sidebar on desktop; AppShell header on mobile, or desktop only with breadcrumb/actions; triggerPosition | ui   | opus  | app-shell, app-sidebar + stories                     | vitest 2 files, lint, typecheck         | done   |
| lay-7 | Second review fixes (inset+right, offcanvas reopen, collapsible none, a11y, plays, empty breadcrumb, ADR 0001)     | ui   | opus  | 6 composed files + ADR 0001                          | vitest 3 files, lint, typecheck         | done   |
