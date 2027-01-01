# Changelog

All notable changes to `erp-miniapp-ui` (named `@erp/miniapp-ui` before 1.0) are documented here.

Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).
Versioning follows [Semantic Versioning](https://semver.org/).

## [Unreleased]

## [1.0.0-rc.4] - 2027-01-01

### Added

- `.light` class in `styles.css`: an element with it inside `.dark` gets the light tokens. Add `bg-background text-foreground` to that element. Only tokens switch; `dark:` classes still apply inside it.

### Changed

- If your app overrides tokens in `:root` and has a `.light` class on an element other than `<html>`, write the override for `:root, .light`; otherwise that element gets the default tokens.

## [1.0.0-rc.3] - 2026-12-31

### Added

- `composed/responsive-dialog`: `ResponsiveDialog`, a centered dialog from 768px up and a swipeable bottom sheet below. Typed text is kept when the screen size changes.
- `composed/date-picker-field`: `DatePickerField`, one day picked from a calendar in a popover, or in a bottom sheet below 768px. The value is a `"YYYY-MM-DD"` string. The calendar heading has month and year menus (the phone's own below 768px); years run from 100 back to 10 ahead, or follow `min` and `max`, and include the selected day. Needs the optional peer `react-day-picker`.
- `composed/date-range-picker-field`: `DateRangePickerField`, a period picked the same way, with up to two months in the popover and one in the sheet. The value is `{ from, to }`, two `"YYYY-MM-DD"` strings, or `null`; `onValueChange` runs once both days are picked. `fromName` and `toName` submit them with a native form. Needs the optional peer `react-day-picker`.
- `SectionDialog` `closeLabel` (its X button) and `backLabel` (the button back to the section list below 768px), to translate them.
- `ComboboxField` and `MultiSelect`: `sheetHeight`, `searchLabel`, `clearLabel` and `closeLabel` for their bottom sheet, and `doneLabel` for `MultiSelect`.
- `MultiSelect` `removeLabel`: accessible name of the button that removes a chip, to translate it.
- `SelectField`, `ComboboxField`, `MultiSelect`, `DatePickerField`, `DateRangePickerField` and `ActionMenu` `sheetTitle`: heading of the mobile sheet. Without it a field takes `label`, then the label of `FormField`, then `placeholder`, then, if it has a search box, `searchLabel`.
- `SelectField`, `DatePickerField`, `DateRangePickerField`, `ActionMenu` and `ResponsiveDialog` `sheetHeight`: fixed height of the mobile sheet, `"full"` or a CSS height such as `"60dvh"`.
- Every mobile sheet has an X button, named by `closeLabel`. It shows at `sheetHeight="full"`; below that it is there for screen readers and keyboard focus (`MultiSelect` shows Done instead).
- `--sheet-max-height` in `styles.css` (85dvh): how tall a mobile sheet gets without `sheetHeight`. Override it in your own CSS to change every sheet.
- `SelectContent` and `DropdownMenuContent` `mobile="sheet"` with `sheetTitle`, `sheetHeight` and `closeLabel`, `DrawerContent` `desktop="dialog"` with `sheetHeight`, and `DrawerVirtualKeyboardProvider`. Without these props the primitives look as before.

### Changed

- **`SelectField` and `ActionMenu` open as a bottom sheet below 768px**, closed by a swipe down, a tap outside or a pick, also in a narrow desktop window or iframe. No code change is needed; from 768px up they look as before. A width in `ActionMenu` `className` now applies from 768px up only. To keep the dropdown on small screens, use the `Select` or `DropdownMenu` primitives.
- **`ComboboxField` and `MultiSelect` open as a bottom sheet below 768px**, with a search box, the list and, when a value is set, a Clear button. No code change is needed; from 768px up they look as before. On a small screen the field itself is read-only, so a test that types into it must open the sheet and type into its search box.
- **`SectionDialog` is a full-height bottom sheet below 768px**, closed by a swipe down or its X, and instead of a section menu it shows a list of the sections, then the picked one with a back button, so labels that are not text show as they are. Passing `value` or `defaultValue` opens it in that section. It changes from dialog to sheet at 768px, where the side nav already changed, instead of 640px. If your app sizes it through `className` with `sm:max-w-*` or an unprefixed `h-*`, write `md:max-w-*` or `md:h-*`.
- While a field's sheet is open, `onBlur` is not called; closing puts focus back on the field, so `onBlur` runs when the user leaves it.
- `SelectField`: the text of the field is 16px below 768px, like the text inputs.
- The swipe handle of `Drawer` has more contrast.
- `Drawer` and the mobile sheets open and close without sliding when the user asks for reduced motion.

### Fixed

- `SelectField` no longer calls `onBlur` when its list opens, which showed errors too early in a form with `mode: "onBlur"`.
- `Select` popup: no browser outline when the pointer leaves an item.

## [1.0.0-rc.2] - 2026-12-10

### Added

- Agent docs: `dist/docs/setup.md` (CSS for Vite and Next, providers, theme tokens), first in `llms.txt`; component pages that need an optional peer say which (`npm install <pkg>`).
- Agent docs: `llms.txt` describes each `hooks/` and `lib/` export (from new JSDoc) and names its optional peer (`shiki`).
- Agent docs: a page whose examples import a package that is not a dependency (e.g. `zod` in FormField) says so with an install line.

### Fixed

- Agent docs (`dist/docs`): examples now compile as written. Each page's Import block starts with `"use client";` and lists only the imports the examples use (react, lucide-react, recharts included), `args` and `fn()` / `fn(impl)` spies are removed from the snippets (no `storybook/test` import), and the Props line no longer claims JSDoc where the `.d.ts` has none. The build typechecks every example.

## [1.0.0-rc.1] - 2026-12-09

### Added

- Docs for AI agents in `dist/docs` (`llms.txt` plus one page per component), and an `AGENTS.md` block to paste in the README.

## [1.0.0-rc.0] - 2026-12-09

Rewrite of the library on Base UI and the current shadcn components. **No API compatibility with 0.x**: apps on `@erp/miniapp-ui` keep working on their pinned tarball and must migrate their imports to move to 1.0.

### Breaking

- Package renamed `@erp/miniapp-ui` → `erp-miniapp-ui`.
- ESM only (no CJS) and no root barrel: import each module from its subpath — `erp-miniapp-ui/<name>`, `erp-miniapp-ui/composed/<name>`, `erp-miniapp-ui/charts/<name>`, `erp-miniapp-ui/hooks/<name>`, `erp-miniapp-ui/lib/<name>`. `erp-miniapp-ui/cn` is now `erp-miniapp-ui/lib/utils`.
- `erp-miniapp-ui/styles.css` keeps its name but is rebuilt on the shadcn theme and now includes `shadcn/tailwind.css`. The app must also `@import "tw-animate-css"` (0.x shipped its own animation utilities) and load the `Inter Variable` font or override `--font-sans`. `@import "tailwindcss"` and `@source` on the package's `dist` stay as before (see README).
- Primitives move from Radix (`radix-ui`) to Base UI (`@base-ui/react`); component props follow Base UI and the current shadcn API.
- Dependencies are now peers: required `react`, `react-dom`, `@base-ui/react`, `class-variance-authority`, `cn`, `lucide-react`, `tailwindcss`, `tw-animate-css`; optional `recharts`, `shiki`, `react-day-picker` (v10), `embla-carousel-react`, `cmdk`, `input-otp`, `react-resizable-panels`, `@shadcn/react`, `react-hook-form`. `@tanstack/react-table` is no longer used.

### Added

- `ui/`: `attachment`, `bubble`, `button-group`, `carousel`, `chart`, `code-block`, `combobox`, `command`, `context-menu`, `direction`, `input-group`, `input-otp`, `item`, `kbd`, `marker`, `menubar`, `message`, `message-scroller`, `native-select`, `navigation-menu`, `questionnaire`, `resizable`, `toast`, `trace`.
- `composed/`, components that take data props (`items`) instead of markup: `accordion-view`, `action-menu`, `breadcrumb-nav`, `combobox-field`, `command-menu`, `confirm-dialog`, `context-action-menu`, `form-field`, `menubar-view`, `multi-select`, `page-nav`, `questionnaire-form`, `radio-group-field`, `select-field`, `tabs-view`, `toggle-group-view`.
- `composed/` layouts: `app-sidebar` (grouped navigation with submenus, badges, icon-rail collapse and a built-in collapse trigger), `app-shell` (page frame with `SidebarProvider`, a mobile menu header and optional `breadcrumb` / `actions`), `section-dialog` (dialog with a section list, such as settings; a select on mobile).
- `charts/`: `area-chart`, `pie-chart`, `radar-chart`, `radial-chart`; `bar-chart` and `line-chart` rewritten on `ui/chart`.
- `hooks/use-highlighted-code` and `lib/highlighter` (Shiki).

### Removed

- `patterns/`: `AppSidebar` and `Layout` (replaced by `composed/app-sidebar` and `composed/app-shell`, with a new API), `Combobox`, `ConfirmDialog`, `DataTable`, `DatePicker` (and the range, month, year and week pickers), `SearchField`, `SortableList`, the state components. Use `composed/` or build them from `ui/`.
- `Toaster` (Sonner) → `toast`. `DonutChart` → `charts/pie-chart`.
- 0.10.x behaviour not carried over: Vietnamese `Calendar` default locale and Monday week start (pass `locale`), `Table` `division` / `density` / `stickyHeader` / `stickyFooter` / `stickyHorizontalScrollbar`, `Combobox` list virtualization, thin global scrollbars, and the 0.10.3 motion tokens.
- The Next.js docs site, `llms.txt` and the docs shipped in the package; component docs are in Storybook.

## [0.10.4] - 2026-11-12

### Changed

- `Calendar` and every date picker now render in Vietnamese by default — no setup in the consuming app. The calendar caption reads "Tháng 11, 2026", the weekday row is `T2 … CN`, and navigation / dropdown labels are Vietnamese. Pass `locale` (from `react-day-picker/locale`) to `Calendar` for another language.
- **Behavior change:** the calendar week now starts on Monday (Vietnamese locale default). Pass `weekStartsOn={0}` to `Calendar` for a Sunday-first week.
- **Behavior change:** `DatePicker` and `DateRangePicker` default `displayFormat` is now `dd/MM/yyyy` (was `PPP` / `LLL dd, y`), formatted with the Vietnamese locale. `MonthPicker` shows "Tháng 3/2026" and a `Thg 1 … Thg 12` grid.
- Default placeholders are Vietnamese: "Chọn ngày", "Chọn khoảng ngày", "Chọn tháng", "Chọn năm" (`WeekPicker` already used "Chọn tuần"). Month / year navigation aria-labels are Vietnamese too.

## [0.10.3] - 2026-11-12

### Fixed

- `Combobox` mounted every option, so a list of a few thousand (e.g. all staff of a workshop) froze low-end phones for seconds on open and on each keystroke. Lists longer than 100 options are now virtualized — only the options near the visible window are in the DOM. No API change; arrow keys scroll the highlighted option into view.
- Overlay enter/exit animations (Dialog, AlertDialog, Sheet, Drawer, Popover, HoverCard, Tooltip, DropdownMenu, Select) and the Accordion expand/collapse never ran, because the `animate-in` / `fade-*` / `zoom-*` / `slide-*` / `accordion-*` utilities were never defined. `styles.css` now ships them, with no new dependency.
- The Tooltip enter animation never fired: Radix sets `data-state="delayed-open"` / `"instant-open"`, never `"open"`. Tooltips now animate only on the first, delayed open; moving to a neighbouring tooltip shows it instantly.

### Changed

- Motion tokens: stronger `ease-out` / `ease-in-out` curves, a new `ease-drawer` (iOS sheet curve), and a 150ms strong ease-out default for every `transition-*` utility. `prefers-reduced-motion` keeps the fades but turns off slide and scale.
- Button: presses scale to 0.97 instead of shifting down 1px, and the transition now lists exact properties instead of `transition-all`.
- Dialog / AlertDialog: open in 200ms and close in 150ms (was 100ms). Sheet / Drawer: `ease-drawer`, open in 400ms and close in 200ms. Tooltip: 125ms. DropdownMenu now scales from its trigger.
- Replaced `transition-all` on Tabs, Badge, Accordion, and Progress, and `ease-linear` on Sidebar.
- Collapsible content now animates its height, including AppSidebar submenus (their focus ring is now inset so it isn't clipped). Checkbox and Radio indicators pop in. Popover, HoverCard, and DropdownMenu slide 8px in from the side they open on. Toggle gets the press scale. Input, Textarea, and Select focus rings fade in instead of snapping. Spinners rotate in 0.75s.

## [0.10.2] - 2026-11-05

### Changed

- Native scrollbars are now thin (default on; opt out with `<html data-scrollbar="native">`) with a transparent track and a subtle thumb that only appears while hovering/scrolling the area (Linear-style) in every consuming mini app, via a global rule in `styles.css`. No more white track on tables and scrolling pages.

## [0.10.1] - 2026-10-22

### Fixed

- `Table` / `DataTable` `stickyHeader` (or `stickyFooter`) together with `stickyHorizontalScrollbar` showed no vertical scrollbar: the table container scrolls both ways, and hiding its native horizontal bar for the proxy (`scrollbar-width: none`) hid the vertical one too. The wheel still scrolled, but there was no bar to drag. When the container owns vertical scrolling it now keeps its native scrollbars (the horizontal one already sits at the visible bottom) and renders no proxy bar; the proxy is only used when the page scrolls

## [0.10.0] - 2026-10-22

### Added

- `Table` / `DataTable` `division` (`"lines"` default | `"zebra"` | `"cards"` | `"plain"`) — row separators. Zebra drops the borders, stripes every other row and hovers in primary; cards turn each row into a rounded card with a 4px gap on a muted backdrop; plain drops separators. Pinned cells repaint stripe, hover and card surface opaquely. `DataTable` stripes by position in the row model, so stripes hold through sorting and `virtualize`; with bare `Table`, set the new `TableRow` `striped` on every other body row
- `Table` / `DataTable` `stickyFooter` — keeps `<tfoot>` (totals) at the bottom of the scroll area on an opaque surface; the table container owns vertical scrolling, as with `stickyHeader`
- `Table` / `DataTable` `density` (`"compact"` 32px | `"default"` 40px rows, Carbon) on headers and cells. Omitted keeps today's padding-sized rows. `DataTable` `virtualize.estimateRowHeight` defaults to `33` / `41` to match
- Exported types `TableDivision`, `TableDensity`

### Changed

- `TableRow` `state` (`warning` / `error` / `selected`) always wins over the zebra stripe: a flagged or selected row drops the stripe, and the zebra hover skips it, so the row and its pinned cells show the state colour only
- `Table` `stickyHeader` / `stickyHorizontalScrollbar` no longer throw where `ResizeObserver` is missing (jsdom)

## [0.9.0] - 2026-10-18

### Changed

- `DataTable` `virtualize` — scrolling a virtualized table no longer re-renders every visible row on each range change: rows are memoised, so only the rows entering the viewport mount. The first-row offset is measured on mount and when the header / viewport resizes or the row count changes, instead of after every render (which forced a layout of the whole table while scrolling)

### Added

- `DataTable` `virtualize.columnThreshold` (default `40`) — with `columnSizingFeature`, tables with more unpinned columns than this render only the unpinned columns near the container's visible width (plus 3 either side) in body rows; the rest collapse into `colSpan` spacer cells, so the fixed layout stays aligned. Pinned columns, header and footer render in full

## [0.8.1] - 2026-10-18

### Fixed

- `DataTable` `virtualize` — server rendering a table above the threshold threw `ReferenceError: Element is not defined` (Next.js SSR). The viewport check no longer touches `Element` / `Window` before the browser has found the viewport. Covered by a Node-environment test

## [0.8.0] - 2026-10-18

### Added

- `DataTable` `virtualize` (`true` or `{ threshold, estimateRowHeight, overscan }`) — above `threshold` rows (default `100`) only the rows near the viewport are rendered, with spacer rows for the rest, so tables of thousands of rows paint and scroll smoothly. The viewport is the nearest scrolling ancestor, else the window; rows are measured as they render. Server HTML carries the first 30 rows. Smaller tables render every row as before
- `DataTable` `apiRef` → `DataTableApi.scrollToRow(rowId, { align })` — scrolls to a row by its `getRowId` id, rendered or not (works without `virtualize` too)
- Exported types `DataTableApi`, `DataTableVirtualize`
- `@tanstack/react-virtual` `^3.14.21` as a dependency (used only by `DataTable` `virtualize`)

## [0.7.1] - 2026-10-18

### Fixed

- `DataTable` — dragging a column's resize handle no longer re-renders every body cell on each pointer move. The body is memoised and skipped while a drag is in progress (it renders once more on release to pick up fresh `getRowProps` / `getCellProps`), and pinned body/footer cells read their offset from a CSS variable on `<table>` (`--data-table-pin-<index>`) instead of an inline number. On wide tables (hundreds of rows × columns) the drag used to lag seconds behind the pointer

### Added

- `TableHead` `onResizeStart` / `onResizeEnd` — fire when a pointer drag of the resize handle begins and ends (keyboard steps don't fire them)

## [0.7.0] - 2026-10-16

### Added

- `DataTable` pattern — renders a TanStack Table v9 instance (`useTable` from `@tanstack/react-table`) with the `Table` primitives and picks up the registered features: sortable headers (`rowSortingFeature`), fixed layout + resize handles (`columnSizingFeature` / `columnResizingFeature`), sticky columns with computed offsets (`columnPinningFeature`), selected-row tint (`rowSelectionFeature`), footers, `empty` row, `getRowProps`, `resizeLabel`. Per-column `numeric` / `truncate` / `fallback` / class names via `columnDef.meta` (`DataTableColumnMeta`). See ADR-004
- `@tanstack/react-table` `^9.2.4` as an **optional** peer dependency — only apps that use `DataTable` install it; the package has no runtime import of it
- `DataTable` `getCellProps` / `getHeaderProps` / `getFooterProps` — per-cell props (backgrounds, `id`, `title`…; `className` merges last); with grouped columns an ungrouped leaf header spans the header rows (`rowSpan`) instead of leaving empty placeholder cells; footer levels with nothing to show are skipped; header and footer rows don't take the row hover tint
- Exported types `DataTableProps`, `DataTableColumnMeta`, `DataTableRowProps`, `DataTableCellProps`, `DataTableHeadProps` (all accept `data-*` attributes)
- `TableHead` `resizable` — drag handle on the header's right edge (`role="separator"`, keyboard ←/→, Shift for 50px steps). Width is uncontrolled (`defaultWidth`) or controlled (`width` + `onWidthChange`), clamped by `minWidth` (default `48`) / `maxWidth`
- `Table` `layout` (`"auto"` | `"fixed"`) — `"fixed"` sizes columns from header widths and clips overflowing cell text with an ellipsis, so resized columns can shrink below their content
- `TableHead` `resizeLabel` — accessible name of the resize handle (e.g. Vietnamese copy)

### Fixed

- Pinned `TableHead` / `TableCell` repaint the row tint (hover, `selected`, `warning`, `error`) and the sorted-header tint as opaque token mixes, so pinned columns no longer stay white on tinted rows or show scrolled content through a sorted header

All additions are opt-in; existing tables render unchanged.

## [0.6.1] - 2026-09-26

### Changed

- `TableHead` — the header of the sorted column (`sortable` with a `sortDirection`) is tinted `bg-primary/10`, so the active sort reads at a glance, not only by its icon

## [0.6.0] - 2026-09-25

### Added

- `TableHead` `sortable` / `sortDirection` / `onSortChange` — header becomes a button with a direction icon and `aria-sort`. Controlled: the library keeps no sort state, so sorting can be server-side
- `TableHead` / `TableCell` `numeric` — right-aligns (cells also use tabular figures)
- `TableHead` / `TableCell` `pinned` (`"left"` | `"right"`) + `pinOffset` — freeze a column while scrolling horizontally
- `TableCell` `fallback` — renders a placeholder (e.g. `"—"`) for `null` / `undefined` / `""`; a real `0` still renders
- `TableCell` `truncate` — single-line clip with the full text as `title`
- `TableRow` `state` (`"warning"` | `"error"` | `"selected"`) — semantic-token row tint
- Exported types `TableHeadProps`, `TableCellProps`, `TableRowProps`, `TableRowState`, `TableSortDirection`

All additions are opt-in; existing tables render unchanged.

## [0.5.0] - 2026-09-24

> **Note on `v0.4.1`.** The `v0.4.1` tag was cut by mistake _after_ `0.5.0`: it only lowered
> `package.json` back to `0.4.1` and shipped the full 0.5.0 source (collapsible `AppSidebar`
> included). There is no separate 0.4.1 feature set — treat that tag as 0.5.0 and prefer the
> `v0.5.0` release.

### Added

- `AppSidebar` collapse toggle — the header now renders a desktop collapse button that shrinks the sidebar to an icon-only rail (labels become `sr-only`, submenus close, icons keep a `title` tooltip). New props: `collapsible` (default `true`), `collapsed`, `defaultCollapsed`, `onCollapsedChange`; the root exposes `data-collapsed`

## [0.4.0] - 2026-09-21

### Added

- `WeekPicker` / `WeekPickerProps` — ISO week period picker (Popover + Calendar). Clicking any day selects its whole Monday→Sunday week; the value is a `"YYYY-Www"` string (e.g. `"2026-W12"`) and the trigger reads `Tuần 12, 16/03–22/03/2026`. Controlled/uncontrolled and `fromYear`/`toYear` behave as in `MonthPicker`
- `vitest` + `@testing-library/react` test setup and an `npm test` script, covering `WeekPicker` value formatting/parsing, week selection, week-year boundaries, and controlled/uncontrolled state

## [0.3.9] - 2026-09-20

### Changed

- `StatisticCard` now places its label above the metric value, renders hints as text-only, and shows the existing optional `icon` beside its trend percentage.

## [0.3.8] - 2026-09-17

### Fixed

- `Switch` (and `Checkbox`, `RadioGroup`, `Field`, `Tabs`, `Slider`, `Separator`, `ScrollArea`, and every dialog/menu/popover overlay) never reflected their Radix state visually — e.g. toggling a `Switch` fired `onCheckedChange` but the track stayed grey and the thumb never slid. Tailwind's bare `data-*:` shorthand compiles to an attribute-presence selector (`[data-checked]`), while Radix renders `data-state="checked"`, so the rules could not match. `styles.css` now declares `data-checked`, `data-unchecked`, `data-open`, `data-closed`, `data-active`, `data-vertical`, and `data-horizontal` as `@custom-variant`s targeting the attributes Radix actually emits

## [0.3.7] - 2026-09-17

### Changed

- `Table` `stickyHeader` now styles `TableHeader` through context instead of a descendant selector, so a consumer `className` (e.g. `bg-card`) wins over the default sticky background

## [0.3.6] - 2026-09-17

### Added

- `Table` opt-in `stickyHeader` prop — pins `<thead>` while the body scrolls; the table container owns the vertical scroll (needs a height-bounded parent), combinable with `stickyHorizontalScrollbar`

## [0.3.5] - 2026-09-17

### Added

- `Table` opt-in `stickyHorizontalScrollbar` prop — keeps the horizontal scrollbar pinned to the bottom of the table's visible area inside a fixed-height `overflow-y-auto` parent (scroll position synced both ways; scroll container focusable for keyboard scrolling)

## [0.3.4] - 2026-08-21

### Added

- `MonthPicker` — Popover with year nav + 3×4 month grid; value `"YYYY-MM"`
- `YearPicker` — Popover with decade nav + year grid; value `"YYYY"`

## [0.3.3] - 2026-08-21

### Fixed

- `SelectContent` default `position` to `popper` so the menu aligns under the trigger (was `item-aligned`)

## [0.3.2] - 2026-08-11

### Fixed

- `Combobox` list scroll inside Dialog (manual wheel handling + `pointer-events-auto` on content)
- `PopoverContent` optional `container` prop to portal into Dialog (scroll-lock friendly)

## [0.3.1] - 2026-08-11

### Added

- `Combobox` pattern — searchable single-select (`options` + optional `onSearch` callback for consumer-owned / remote filtering, `loading`, `clearable`)

## [0.3.0] - 2026-08-10

### Added

- Storybook 10 + `@storybook/addon-mcp` — live, queryable component docs (`npm run storybook`, `npm run build-storybook`)
- JSDoc (Purpose / A11y / Do-Don't) on all 50 components, source of truth for component docs, ships in `dist/index.d.ts`
- Generated `llms.txt` (one-file LLM overview of components, foundations, and patterns), shipped in the npm tarball
- `component-docs` skill at `.agent/skills/` (symlinked to `.claude/skills/` for Claude Code) to keep JSDoc + Storybook stories in sync
- `npm run storybook:serve` + `railway.json` — deploy a long-running Storybook instance (with a working `/mcp` endpoint) to Railway

### Changed

- Prose docs (`docs/foundations/`, most of `docs/patterns/`) migrated from `.md` to Storybook MDX docs pages; ship in the npm tarball
- `docs/components/` (old per-component `.md`) removed — component docs now live as JSDoc + Storybook stories
- Conventions and recipes reclassified as project-level docs and removed from this repo entirely; no longer ship in the npm tarball or `llms.txt` (ADR-003)

## [0.2.1] - 2026-08-07

### Added

- `Calendar` primitive (react-day-picker v9) + `DatePicker` / `DateRangePicker` patterns (Popover + Calendar)

## [0.2.0] - 2026-08-07

### Added

- `SortableList` pattern — HTML5 drag-and-drop reorder (handle + ArrowUp/Down); no DnD dependency
- Charts: `BarChart`, `DonutChart`, `LineChart` — config-driven dashboard charts (no app-side SVG/bar markup)
- `AppSidebar` pattern — Dreams ERP nav (`type: "section"`, nested groups, `renderLink` / footer)
- `StatisticCard` trend props (`trend`, `trendLabel`) for KPI cards
- `Progress` `indicatorClassName` for multi-color bars
- Sidebar compound component (`SidebarProvider`, menu primitives, `useSidebar`) + sidebar design tokens
- Sheet, Collapsible, Breadcrumb, Progress, Slider, Toggle, Toggle Group, Hover Card, Aspect Ratio
- `useIsMobile` hook (sidebar breakpoint helper)
- Shell layout CSS vars: `--shell-inset`, `--sidenav-width`, `--topbar-height`
- Server-safe `cn` export via `@erp/miniapp-ui/cn`

### Changed

- Primary brand color: ocean blue `#0284c7` (was Dreams teal `#0f766e`); accent / ring / sidebar-primary follow
- Design tokens follow Dreams ERP **light** layout by default; optional `html.dark`
- Component anatomy aligned to Dreams: `Button` h-9, `Input` h-9 `rounded-md`, `Badge` `rounded-md`, `Card` `rounded-md`
- `AppSidebar` menu paddings/active states match Dreams sidebar CSS (not “dark-only” restyle)
- `PageHeader` / `StatisticCard` typography tuned to dashboard density

### Fixed

- Preserve `"use client"` in built `dist/index.*` so Next.js App Router can import UI from Server Components without `createContext` RSC errors
- Sidebar collapse: drive width from state + `overflow-hidden` so icon/offcanvas modes clip correctly in embedded demos

## [0.1.0] - 2026-08-05

### Added

- Project management: ROADMAP, TODO, CHANGELOG, PROJECT_STRUCTURE, CONTRIBUTING, RELEASE
- Package foundation: exports, tokens CSS, `cn`, tsup build, npm pack
- Design foundations docs (`docs/foundations/*`)
- Component library (29 primitives) + docs (`docs/components/*`)
- Patterns: states, layout, search, confirm + docs (`docs/patterns/*`)
- Recipes, conventions, AI skills (`.ai/skills/*`)
- Next.js documentation / showcase site (`docs-site/`)
- Reference app `examples/miniapp-ui-kit`
- Release pipeline docs + ADR 001 (Drawer without Vaul)
