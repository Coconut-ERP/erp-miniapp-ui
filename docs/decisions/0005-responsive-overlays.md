# 0005. Overlays become bottom sheets on small screens

Status: accepted · Date: 2026-12-25 · Updated: 2026-12-28 (date fields, `SectionDialog`)

## Context

App developers handle small screens by hand in every view: a dialog on desktop, a drawer on mobile, a select that
opens a bottom sheet. `composed/` already gives them one component per job, so it is the place to do this once.

Three facts limit how:

- Swapping `Dialog` for `Drawer` at a breakpoint remounts the content, so uncontrolled inputs lose what was typed.
- Base UI's `Select.Popup` and `Menu.Popup` throw outside their `Positioner`, so they cannot sit in a `Drawer`.
- [ADR 0001](0001-composed-layer.md) said composed components add no styles of their own and primitives stay unchanged.

## Decision

1. **Composed overlays adapt by themselves below 768px** (`md`, the breakpoint of `useIsMobile` and `Sidebar`).
   Apps change no code. There is no parallel `Responsive*` set; only a component with no composed version yet gets a
   new name (`ResponsiveDialog`).
   The sheets: `SelectField`, `ComboboxField`, `MultiSelect`, `ActionMenu`, `DatePickerField`,
   `DateRangePickerField`, `ResponsiveDialog` and `SectionDialog` (always full height).
2. **One tree for both sizes.** CSS changes the look at the breakpoint; the component is never swapped.
   - Anchored popups (select, menu) keep their Base UI root. Below `md`, CSS pins the `Positioner` to the bottom edge.
   - Dialogs are a `Drawer` at every size. From `md` up, CSS centers it.
   - Exception (2026-12-27): `ComboboxField`, `MultiSelect`, `DatePickerField` and `DateRangePickerField` swap a popup for a `Drawer` with
     `useIsMobile`. The rule protects typed form input; here only the search text is lost, because our component holds
     the value (`useFieldValue`). In return the search box moves into the sheet, and Base UI does the swipe and the
     on-screen keyboard.
3. **The styles live in `ui/`, as opt-in props** that default to today's look:
   `SelectContent mobile="sheet"`, `DropdownMenuContent mobile="sheet"`, `DrawerContent desktop="dialog"`.
   Composed components turn them on.
4. **Date values are `"YYYY-MM-DD"` strings**, not `Date`. The ERP backend accepts only that form for a `date` field.
   With a `Date`, the common `toISOString().slice(0, 10)` of a local midnight gives the day before east of UTC.
5. **In a calendar sheet the month and year menus are the phone's own**, so no sheet opens on a sheet.

This amends ADR 0001: primitives may gain additive, opt-in props. Composed components may style
the layout inside their sheet; the look of the sheet itself stays in `ui/`.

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
  the Drawer's thresholds: the velocity of the whole gesture (over at least 50ms) is 0.5px/ms or more, or the sheet was
  dragged more than half its height. Recheck them after a Base UI upgrade. A swipe that starts in a scrolled list scrolls it. `ui/internal/` is not public API.
- One height rule: a sheet fits its content up to `--sheet-max-height` (85dvh, in `styles.css`); `sheetHeight` fixes it
  per component. The combobox sheets are the exception: their height is fixed.
- Every mobile sheet has an X button on the right of its heading (`closeLabel`), because a phone has no Escape. It shows
  at `sheetHeight="full"`, which leaves no backdrop to tap; else it is for screen readers and keyboard focus only.
  `MultiSelect` below full height has Done instead. In a menu it is a menu item, the only child a menu may have; a
  submenu takes the parent's `closeLabel`, and its X closes the whole menu.
- Headings wrap, never cut: a cut heading loses information. In the field sheets Clear, heading and X share one row, so
  they cannot overlap (`composed/internal/field-sheet.tsx`).
- With `prefers-reduced-motion` a sheet appears and disappears without sliding; it still follows the finger in a swipe.
- Same place, same name: Clear is on the left of the heading; `sheetTitle`, `sheetHeight`, `closeLabel`, `clearLabel`,
  `searchLabel` and `doneLabel` mean the same in every component. A field inside `FormField` takes the label of
  `FormField` as its heading. `SelectField` has no Clear: a short list is mostly a required choice.
- `sheetTitle` is on the five fields and `ActionMenu`; `ResponsiveDialog` and `SectionDialog` use their `title`. A field's default heading is
  the first of `label`, the `FormField` label, `placeholder` and, where there is a search box, `searchLabel`.
- Below 768px, a sheet over a `ResponsiveDialog` dims it and leaves its size, instead of Base UI's stack of shrinking
  drawers, which a select cannot join.
- After closing, focus goes back to the field, also on Chrome for Android, where Base UI skips it
  (`composed/internal/return-focus.ts`), so `onBlur` runs when the user leaves.
- A controlled `value` that becomes `undefined` means empty. The date fields submit `""` for a value that is not a
  date or a period.
- ArrowDown and ArrowUp open the sheet of `ComboboxField` and `MultiSelect`, as on desktop. Tab closes a list or menu
  and is trapped in the dialogs, as the ARIA patterns say.
- A submenu is a second sheet with its own backdrop. A press outside or a swipe goes back one level.
- Base UI only scrolls the body for the on-screen keyboard; `DrawerContent desktop="dialog"` pads the sheet by
  `--drawer-keyboard-inset` so the footer stays above it. Screens shorter than 30rem skip this to leave room for the body.
- The pinned position needs `!important` to beat the inline styles of Base UI's `Positioner`. Recheck it after a
  Base UI upgrade; the mobile stories assert the position.
- `ui/select`, `ui/dropdown-menu` and `ui/drawer` drift further from upstream shadcn.
- A combobox sheet has a fixed height, so it does not jump while filtering. A tap does not focus its search box: on iOS
  focusing it while the sheet slides up scrolls it off the screen. Opening by mouse or key focuses it.
- `ConfirmDialog` stays a centered box: a destructive question should not be easy to swipe away.
