Status: done except the Android and webview test · Updated: 2026-12-25 · ID: rsp
Commit: none (user commits) · Execution: in one session, rsp-1 → rsp-4
Next: user commits; try it on an Android phone and in the host webview

# Responsive overlays, phase 1: ResponsiveDialog, SelectField, ActionMenu

Later changes win over this plan ([ADR 0005](../decisions/0005-responsive-overlays.md), then the code): `ActionMenu` `title` is now `sheetTitle`, `SelectField` got sheet props, and a submenu takes only the parent's `closeLabel`.

## Goal

A developer writes one component; below 768px it shows as a bottom sheet, from 768px up as a dialog, select or
dropdown. Existing `SelectField` and `ActionMenu` code gets this without an edit.

## Out of scope

- `ComboboxField`, `MultiSelect`, a date picker, a responsive popover, `SectionDialog`, a table-to-cards list (later phases).
- `ConfirmDialog` (stays centered), `ContextActionMenu`, `MenubarView`, tooltips.
- Snap points, a configurable breakpoint, an opt-out prop.

## Approaches

| Approach                                     | Trade-off                                                 | Result     |
| -------------------------------------------- | --------------------------------------------------------- | ---------- |
| One tree, CSS changes the look at `md`       | More CSS; keeps input, focus and open state on resize     | **Chosen** |
| Swap `Dialog` / `Drawer` with `useIsMobile`  | Little CSS; remounts the content, typed input is lost     | Rejected   |
| Separate `Responsive*` version of everything | No visual change for current apps; two components per job | Rejected   |

The user chose to continue with the first one after trying the prototype. ADR 0005 has the full reasoning.

## Primitives (`ui/`): opt-in props

Without these props nothing changes.

### `SelectContent`

| Prop         | Type        | Effect                                                              |
| ------------ | ----------- | ------------------------------------------------------------------- |
| `mobile`     | `"sheet"`   | Below `md`: pinned to the bottom edge, full width, over a backdrop  |
| `sheetTitle` | `ReactNode` | Heading of the sheet, `aria-hidden` (the trigger names the listbox) |

- Sheet: grab bar, swipe down to close, as tall as its content up to `--sheet-max-height` (`sheetHeight` fixes it), the list scrolls inside, rows at least 44px high, `env(safe-area-inset-bottom)` padding.
- `scroll-py-2` on the list, or the selected row lands flush on the bottom edge.
- `alignItemWithTrigger` is off below `md`: it writes inline sizes that fight the sheet.

### `DropdownMenuContent`

Same `mobile` and `sheetTitle` props and sheet look, plus:

- Its width must win over a caller's `className` (`w-44` is common), so the sheet width uses `max-md:w-full!`.
- `DropdownMenuShortcut` is hidden in the sheet.
- `DropdownMenuSubContent` inherits the props, with its own backdrop: without one a taller parent sheet shows undimmed
  behind a shorter submenu. A press outside or a swipe then goes back one level.

### `DrawerContent`

| Prop      | Type       | Effect                                                                         |
| --------- | ---------- | ------------------------------------------------------------------------------ |
| `desktop` | `"dialog"` | From `md` up: a centered box that looks like `DialogContent`, without grab bar |

- From `md` up it sets `data-base-ui-swipe-ignore`, so a finger on a tablet does not drag the dialog.
- `ui/drawer` also exports `DrawerVirtualKeyboardProvider`, a plain re-export from Base UI.

## Components (`composed/`)

### `ResponsiveDialog` (new)

```tsx
<ResponsiveDialog
  title="New supplier"
  trigger={<Button>New supplier</Button>}
  open={open}
  onOpenChange={setOpen}
  footer={
    <>
      <Button variant="outline" onClick={() => setOpen(false)}>
        Cancel
      </Button>
      <Button type="submit" form="supplier-form">
        Save
      </Button>
    </>
  }
>
  <form id="supplier-form" onSubmit={save}>
    …
  </form>
</ResponsiveDialog>
```

| Prop                    | Type                      | Notes                                                       |
| ----------------------- | ------------------------- | ----------------------------------------------------------- |
| `title`                 | `ReactNode`, required     | Names the dialog                                            |
| `description`           | `ReactNode`               |                                                             |
| `trigger`               | `ReactElement`            | Same as `ConfirmDialog`                                     |
| `open` / `onOpenChange` | `boolean` / `(open) => …` | Same as `ConfirmDialog`                                     |
| `footer`                | `ReactNode`               | Stays in place while the body scrolls; no footer, no gap    |
| `closeLabel`            | `string`, `"Close"`       | Screen-reader text of the X button, same as `ConfirmDialog` |
| `children`              | `ReactNode`               | The body; it scrolls                                        |
| `className`             | `string`                  | The popup, such as `md:max-w-2xl`                           |

- Mobile: grab bar, centered title, buttons stacked with the primary one on top, swipe down to close.
- Desktop: X button, buttons in a row at the right.
- The X button stays in the DOM on mobile as screen-reader-only and shows on keyboard focus. The prototype hid it
  completely, which left screen-reader users no close button when `footer` has none.
- The footer is outside a form in the body, so its submit button needs `form="<form id>"`. The JSDoc and a story show it.
- Swiping away discards the form unless the parent keeps `open` true in `onOpenChange`. A "discard changes?" prompt is
  the app's job.

### `SelectField` (changed)

No prop changes. It passes `mobile="sheet"` and `sheetTitle={label}` to `SelectContent`. `FormField` needs no change.

### `ActionMenu` (changed)

One new optional prop: `title`, the heading of the mobile sheet, for a trigger that is only an icon.

A submenu opens as a second sheet over the first. On touch the only ways out would be picking an entry or tapping
outside, which closes everything. So the submenu sheet starts with a row that shows a chevron and the submenu's label
and goes back to the parent menu.

- It is a menu item that does not close the menu on click, so keyboard and screen readers reach it.
- It renders only while `useIsMobile()` is true: a CSS-hidden item could still take keyboard focus on desktop.
- The `submenu` case of `internal/menu-entries.tsx` becomes a small component that holds the submenu's open state.
  `ContextActionMenu` and `MenubarView` share that file and must behave as before.

## What the prototype and probes showed

Checked in desktop Chrome with an emulated phone, on `src/components/prototypes/` and with CSS injected into the
`ActionMenu` submenu story:

- Resizing mobile → desktop → mobile with the dialog open keeps typed text, the selection and the DOM nodes.
- Resizing with the select open turns the sheet into a dropdown at the trigger.
- Swipe closes the dialog on a phone and does nothing on a tablet.
- Dragging inside a select sheet does not move the dialog under it.
- Opening the dialog by touch focuses the popup, not the first input, so the keyboard does not pop up.
- A submenu works as a sheet over its parent by touch and by mouse.

Not checked yet:

- Android, a physical iPhone, and a host app's webview. Safari in the iOS Simulator (iPhone 16e) passes: swipe, long list,
  submenu, and typing in a long form with the keyboard open. The host may claim the swipe-down gesture.
- The back row of the submenu. Try it first: if closing only the submenu fails, show submenu entries inline under a
  heading on mobile instead.
- Keeping the dialog open when the parent refuses a swipe (`open` stays true). Base UI's Drawer docs describe this
  pattern for a "discard changes?" prompt; it was not tried here.

## Acceptance criteria

- Below 768px the three components sit on the bottom edge at full width; from 768px up they look as they do today
  (`ResponsiveDialog` looks like `DialogContent`).
- Typed text, the selected value and the open state survive crossing 768px in both directions.
- Escape closes only the top layer: the select before the dialog. The submenu back row returns to the parent menu.
- `Select`, `DropdownMenu` and `Drawer` used without the new props render as before; their stories pass unedited.
- `ActionMenu className="w-44"` is 11rem wide on desktop and full width on mobile.
- No accessibility violations in the new stories.
- Swipe, scrolling a long list, and typing in a long form with the keyboard open work on one iPhone and one Android
  phone, in the host webview if there is one.
- The commands in `AGENTS.md` and `npx storybook tools test run` pass.

## Tasks

| ID    | Task                                                                                                         | Files                                                               | Size |
| ----- | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------- | ---- |
| rsp-1 | `SelectContent` sheet, on in `SelectField`; mobile and long-list stories                                     | `ui/select`, `composed/select-field`                                | S    |
| rsp-2 | `DrawerContent` dialog look and keyboard provider, `ResponsiveDialog`; mobile, desktop, long-form stories    | `ui/drawer`, `composed/responsive-dialog`                           | M    |
| rsp-3 | `DropdownMenuContent` sheet, submenu back row, `title`; mobile and submenu stories                           | `ui/dropdown-menu`, `composed/action-menu`, `internal/menu-entries` | M    |
| rsp-4 | Delete `src/components/prototypes/`, set ADR 0005 to accepted and note it in ADR 0001, CHANGELOG, phone test | `docs/decisions/`, `CHANGELOG.md`                                   | S    |

rsp-1 goes first because it settles the sheet look that rsp-3 copies. rsp-2 is independent.

## Implementation steps

Each task: write the stories first, see them fail, implement, see them and the untouched stories pass.

### rsp-1 SelectField

- Produces: `SelectContent` props `mobile?: "sheet"`, `sheetTitle?: ReactNode`.
- [x] Stories: `UI/Select` Mobile Sheet; `Composed/SelectField` Mobile (popup is as wide as the screen and ends at its
      bottom edge; picking updates the trigger), Long List On Mobile (selected row 30 of 40 is fully visible).
- [x] `SelectContent`: backdrop, pinned positioner, `alignItemWithTrigger && !isMobile`, scrolling list.
- [x] `SelectField` passes `mobile="sheet"` and `sheetTitle={label}`.

### rsp-2 ResponsiveDialog

- Produces: `DrawerContent` prop `desktop?: "dialog"`; `DrawerVirtualKeyboardProvider`; `ResponsiveDialog`.
- [x] Stories: `UI/Drawer` Dialog On Desktop; `Composed/ResponsiveDialog` Default (centered, at most 448px wide), Mobile
      (bottom edge, select inside, typed text kept), Long Form (footer visible, body scrolls), Form Submit (footer
      button submits through `form`), Keep Open (parent refuses to close).
- [x] `DrawerContent` and `ui/drawer` export, then `composed/responsive-dialog.tsx`.

### rsp-3 ActionMenu

- Produces: `DropdownMenuContent` props `mobile`, `sheetTitle`; `ActionMenu` prop `title`; `MenuParts.sheet?: boolean`.
- [x] Stories: `UI/DropdownMenu` Mobile Sheet; `Composed/ActionMenu` Mobile (`className="w-44"` is still full width),
      Submenu On Mobile (back row returns to the parent, focus on the entry that opened it).
- [x] `DropdownMenuContent`, then the submenu entry in `internal/menu-entries.tsx`, then `ActionMenu`.

### rsp-4 Finish

- [x] Delete `src/components/prototypes/`; ADR 0005 accepted, ADR 0001 amended; CHANGELOG under Unreleased.
- [x] CI commands, all stories, and the resize / touch script from the prototype against the real components.

## Review focus

- A parent that keeps the dialog open: a swipe or Escape must leave it open and usable.
- A caller's fixed-width `className` on `ActionMenu`: must not make a narrow sheet.
- A long list with a selected item far down: must open at that item.
- Keyboard use of the submenu back row: must return focus into the parent menu.
- `ContextActionMenu` and `MenubarView` submenus: must show no back row and behave as before.
