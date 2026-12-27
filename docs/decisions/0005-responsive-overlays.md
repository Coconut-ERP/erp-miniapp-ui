# 0005. Overlays become bottom sheets on small screens

Status: accepted · Date: 2026-12-25

## Context

App developers handle small screens by hand in every view: a dialog on desktop, a drawer on mobile, a select that
opens a bottom sheet. `composed/` already gives them one component per job, so it is the place to do this once.

Three facts limit how:

- Swapping `Dialog` for `Drawer` at a breakpoint remounts the content, so uncontrolled inputs lose what was typed.
- Base UI's `Select.Popup` and `Menu.Popup` throw outside their `Positioner`, so they cannot sit in a `Drawer`.
- [ADR 0001](0001-composed-layer.md) says composed components add no styles of their own and primitives stay unchanged.

## Decision

1. **Composed overlays adapt by themselves below 768px** (`md`, the breakpoint of `useIsMobile` and `Sidebar`).
   Apps change no code. There is no parallel `Responsive*` set; only a component with no composed version yet gets a
   new name (`ResponsiveDialog`).
2. **One tree for both sizes.** CSS changes the look at the breakpoint; the component is never swapped.
   - Anchored popups (select, menu) keep their Base UI root. Below `md`, CSS pins the `Positioner` to the bottom edge.
   - Dialogs are a `Drawer` at every size. From `md` up, CSS centers it.
3. **The styles live in `ui/`, as opt-in props** that default to today's look:
   `SelectContent mobile="sheet"`, `DropdownMenuContent mobile="sheet"`, `DrawerContent desktop="dialog"`.
   Composed components turn them on.

This amends ADR 0001: primitives may gain additive, opt-in props. Composed components still add no styles.

## Alternatives

- **Swap `Dialog` and `Drawer` with `useIsMobile`** (the common shadcn recipe). Less CSS, but it loses form input on
  rotate or resize. Rejected.
- **A separate `Responsive*` component per overlay.** Existing apps would gain nothing until they migrate, and the
  docs would list two components per job. Rejected.
- **Keep the sheet styles in `composed/`.** Primitives stay untouched, but composed components would rebuild the
  Base UI popup themselves, and apps using the primitives could not get a sheet. Rejected.
- **`NativeSelect` on mobile.** The cheapest picker, but `<option>` takes text only, so `renderItem` and node labels
  would not work. It stays available as its own component.

## Consequences

- Upgrading the package changes how `SelectField` and `ActionMenu` look below 768px, also in a narrow desktop window
  or iframe. The CHANGELOG must say so.
- Every sheet has a grab bar and closes by swiping down, so users need not know which component they see. Base UI does
  not export the swipe handling of its `Drawer`, so select and menu use our own in `ui/internal/bottom-sheet.tsx`, with
  the Drawer's thresholds. A swipe that starts in a scrolled list scrolls it. `ui/internal/` is not public API.
- One height rule: a sheet fits its content up to `--sheet-max-height` (85dvh, in `styles.css`); `sheetHeight` fixes it
  per component. `sheetHeight="full"` leaves no backdrop, so `ResponsiveDialog` then shows its X button.
- A submenu is a second sheet with its own backdrop. A press outside or a swipe goes back one level.
- Base UI only scrolls the body for the on-screen keyboard; `DrawerContent desktop="dialog"` pads the sheet by
  `--drawer-keyboard-inset` so the footer stays above it. Screens shorter than 30rem skip this to leave room for the body.
- The pinned position needs `!important` to beat the inline styles of Base UI's `Positioner`. Recheck it after a
  Base UI upgrade; the mobile stories assert the position.
- `ui/select`, `ui/dropdown-menu` and `ui/drawer` drift further from upstream shadcn.
- `ConfirmDialog` stays a centered box: a destructive question should not be easy to swipe away.
