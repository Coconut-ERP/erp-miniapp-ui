Status: done, committed in 92f6811 · Updated: 2026-12-27 · ID: rsf
Commit: none until the user asks · Branch: feat/responsive-fields, from feat/responsive-overlays · Execution: in one session, rsf-1 → rsf-4
Next: phase 3, dates-and-section-dialog.md

# Responsive overlays, phase 2: ComboboxField, MultiSelect, DatePickerField

Later changes win over this plan ([ADR 0005](../decisions/0005-responsive-overlays.md), then the code): there is no `ComboboxSheetField`, `useFieldValue` has its own file, the default heading includes the `FormField` label, and `DatePickerField` `onBlur` is typed on `HTMLElement`.

## Goal

Below 768px `ComboboxField` and `MultiSelect` open a bottom sheet with a search box and a list; app code stays the same.
`DatePickerField` is new: a calendar in a popover from 768px up, in a bottom sheet below.

## Out of scope

- A responsive popover. `ResponsiveDialog` covers filters and short forms on a phone, and swapping a popover for a
  sheet would lose typed text in arbitrary children. Reopen it when an app needs an anchored popover on desktop.
- `SectionDialog`, a table-to-cards list (phase 3). Date ranges, time, typing a date.
- Moving `SelectField` and `ActionMenu` to `Drawer`. The user decided to keep them as they are.

## Approach

| Approach                                            | Trade-off                                                                                                     | Result     |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | ---------- |
| Combobox `inline` inside our `Drawer` below 768px   | Swipe and keyboard handling come from Base UI, which documents this composition; the tree differs per size    | **Chosen** |
| Pin the combobox popup with CSS, like `SelectField` | One tree; the text input stays on the page behind the sheet, and we would have to write the keyboard handling | Rejected   |
| Separate mobile list built from buttons             | No Base UI limits; we would rewrite filtering, keyboard use and screen-reader support                         | Rejected   |

ADR 0005 says "one tree for both sizes" because swapping loses typed form input. Here only the search text and the open
state are lost: our component holds the selected value. The ADR gets that exception.

## Decisions

1. **The closed field on mobile is a read-only `<input role="combobox" aria-haspopup="dialog">`.** It looks like today's
   field, does not open the keyboard, and `ref`, `onBlur`, `id` and `aria-describedby` keep their types and meaning.
2. **A tap does not focus the search box.** Tried on the iOS Simulator: focusing it while the sheet slides up makes iOS
   scroll it off the screen. Opening the sheet with a key or a mouse does focus it.
3. **The sheet has a fixed height**, `--sheet-max-height` unless `sheetHeight` is set. Otherwise it jumps while filtering.
4. **The sheet has a Clear button** when a value is set. On desktop the user clears by emptying the input; on mobile
   that input is only a search box, so there would be no way to clear.
5. **`MultiSelect` stays open while picking** and closes with a Done button, a swipe or a tap outside.
6. **`DatePickerField` holds a `"YYYY-MM-DD"` string**, not a `Date`: it goes into forms and JSON as is and cannot shift
   by a day between time zones.

## What the prototype showed

Combobox `inline` in `DrawerContent`, in Chrome with an emulated phone and on the iOS Simulator (iPhone 16e):

- Works as is: filter, pick, several picks, the hidden form input while closed, removing a chip, focus back on the
  field, the selected row scrolled into view, a sheet inside `ResponsiveDialog` (Escape closes only the top one, typed
  text in the dialog stays).
- With the keyboard open, the search box and the list stay above it, if the user taps the search box.
- To handle:
  - After crossing from mobile to desktop the input is empty although a value is set. Fix: `key` the root by size and
    keep the value in our component. Checked. It must be passed as `value`; as `defaultValue` Base UI logs a warning.
  - `ComboboxEmpty` shows only inside `ComboboxPopup`. In the sheet it needs `flex empty:hidden`. Checked.
  - Opened by key, focus lands on the sheet, so typing goes nowhere. `initialFocus` must point at the search box.
  - `onInputValueChange("")` fires each time the sheet opens and closes. Keep it: a server search then resets its list.

Not checked: Android, a physical iPhone, a host webview, VoiceOver, and a calendar inside the sheet.

## Interfaces

### `composed/internal/combobox-sheet.tsx` (new, not public)

```ts
/** Value state that survives the switch between popup and sheet. */
function useFieldValue<T>(
  value: T | undefined,
  defaultValue: T,
  onChange?: (value: T) => void
): [T, (value: T) => void]

/** The read-only input shown while the sheet is closed. */
function ComboboxSheetField(
  props: React.ComponentProps<"input"> & {
    open: boolean
    /** `focusSearch` is true when a key or a mouse opened it. */
    onOpen: (focusSearch: boolean) => void
  }
): React.ReactElement

/** Drawer with title, search box, list and footer. Render it inside `Combobox inline`. */
function ComboboxSheet(props: {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: React.ReactNode
  searchLabel: string
  focusSearch: boolean
  fieldRef: React.RefObject<HTMLInputElement | null>
  sheetHeight?: "full" | (string & {})
  footer?: React.ReactNode
  children: React.ReactNode
}): React.ReactElement
```

- `title` is `label`, else `placeholder`, else `searchLabel`: inside `FormField` the control gets no `label`, and the
  sheet always needs a name.
- Rows are at least 44px high, like the select sheet.

### New optional props

| Component                      | Prop                  | Default               |
| ------------------------------ | --------------------- | --------------------- |
| `ComboboxField`, `MultiSelect` | `sheetHeight`         | fixed, see decision 3 |
| `ComboboxField`, `MultiSelect` | `searchLabel: string` | `"Search"`            |
| `ComboboxField`, `MultiSelect` | `clearLabel: string`  | `"Clear"`             |
| `MultiSelect`                  | `doneLabel: string`   | `"Done"`              |

### `composed/date-picker-field.tsx` (new)

`ComposedFieldProps` plus:

| Prop                                | Type                                          | Notes                                                |
| ----------------------------------- | --------------------------------------------- | ---------------------------------------------------- |
| `value` / `defaultValue`            | `string \| null`                              | `"YYYY-MM-DD"`                                       |
| `onValueChange`                     | `(value: string \| null) => void`             |                                                      |
| `min` / `max`                       | `string`                                      | Days outside cannot be picked                        |
| `locale`                            | `Locale` of `react-day-picker`                | Calendar language and the shown date, through `Intl` |
| `placeholder`, `disabled`, `name`   | as in `ComboboxField`                         | `name` submits the string                            |
| `onBlur`, `ref`, `aria-describedby` | as in `ComboboxField`, on `HTMLButtonElement` | Spreads from `FormField`                             |
| `sheetHeight`, `clearLabel`         | as above                                      | Here the sheet fits its content by default           |

Picking a day closes it. The trigger is an outline `Button` with a calendar icon. No new dependency: `react-day-picker`
is already an optional peer, and `date-fns` stays a dev dependency, so parse and format with `Date` and `Intl`.

## Tasks

| ID    | Task                                                                      | Files                                                         | Size |
| ----- | ------------------------------------------------------------------------- | ------------------------------------------------------------- | ---- |
| rsf-1 | `ComboboxField` sheet and the shared `ComboboxSheet`                      | `composed/internal/combobox-sheet`, `composed/combobox-field` | M    |
| rsf-2 | `MultiSelect` sheet, reusing rsf-1                                        | `composed/multi-select`                                       | S    |
| rsf-3 | `DatePickerField`                                                         | `composed/date-picker-field`                                  | M    |
| rsf-4 | ADR 0005 exception, CHANGELOG, README peer list, phone test, `/ui-review` | `docs/decisions/0005`, `CHANGELOG.md`, `README.md`            | S    |

rsf-3 does not depend on the other two and can ship alone.

## Steps

Each task: write the stories first, see them fail, implement, see them and the untouched stories pass. Existing stories
of `ComboboxField` and `MultiSelect` must pass unedited.

### rsf-1 ComboboxField

- [x] Story Mobile: tapping the field opens a sheet on the bottom edge at `0.85 * innerHeight`; the search box is not
      focused; filtering keeps the height; picking closes it, shows the label and focuses the field.
- [x] Story Keyboard On Mobile: Enter opens it, typed text reaches the search box, Escape closes it and keeps the value.
- [x] Story Resize: pick on mobile, go to desktop, the input shows the label; the same back. No console warning.
- [x] Story Async Search On Mobile: the spinner and `emptyText` show in the sheet; the label stays after `items` changes.
- [x] Story Clear On Mobile: Clear reports `null`; with no value there is no Clear button.
- [x] Story In Form Field On Mobile: an invalid submit focuses the closed field; the sheet has a name without `label`.
- [x] `combobox-sheet.tsx`, then `ComboboxField`.

### rsf-2 MultiSelect

- [x] Story Mobile: two picks keep the sheet open and add two chips; the search text empties after a pick; Done closes.
- [x] Story Remove Chip On Mobile: removing a chip does not open the sheet.
- [x] Story Many Chips On Mobile: ten chips wrap in the field and it still opens.
- [x] `MultiSelect`.

### rsf-3 DatePickerField

- [x] Try the `Calendar` in the sheet on the iOS Simulator first: a swipe down on the days closes the sheet, a tap picks.
- [x] Stories: Default (pick reports `"2026-01-31"`, popover closes), Min Max, Mobile (sheet), In Form Field, Locale (`vi`).
- [x] A story picks the first and last day of a month with the browser in a time zone west and one east of UTC, or an
      assert on the parse and format helpers if the time zone cannot be set there.
- [x] `date-picker-field.tsx`.

### rsf-4 Finish

- [x] ADR 0005: the exception above, with the reason. CHANGELOG: `ComboboxField` and `MultiSelect` change below 768px
      without a code change, and tests that type into the field on a narrow screen must open the sheet first.
- [x] CI commands from `AGENTS.md`, all stories, axe on the new stories.
- [x] iOS Simulator: search with the keyboard open, a sheet inside `ResponsiveDialog`, swipe to close in all three.
- [x] `/ui-review`.

## Differences from the plan

- `ComboboxField` and `DatePickerField` also have `closeLabel`: an X button for screen readers, visible with
  `sheetHeight="full"`, as in `ResponsiveDialog`.
- After a consistency check: `MultiSelect` has `closeLabel` and `removeLabel` too, the Clear button of `DatePickerField`
  is at the top left of its sheet, and inside `FormField` the heading is the label of `FormField`, not `placeholder`.
- The closed field is a `DrawerTrigger`, so Base UI tells touch from mouse and key, and gives focus back. That replaced
  `ComboboxSheetField` and its `focusSearch` and `fieldRef`.
- `onBlur` is not called when focus moves into the sheet; else a form with `mode: "onBlur"` shows an error too early.
- The date helpers were checked by script in five time zones, not by a story: the repo has no unit test runner.
- Not checked: Android, a physical iPhone, a host webview, VoiceOver, landscape with the on-screen keyboard.

## Review focus

- A value whose item is no longer in `items` (async): the closed field must still show its label.
- A controlled parent that refuses a change: the field must keep showing the parent's value.
- The first render on a phone: `useIsMobile` is false, then true; the switch must not drop `defaultValue` or report a change.
- A disabled field: neither tap nor key may open the sheet.
- Keyboard open on a short screen in landscape: the search box and at least one row must stay visible.
