# Responsive overlays, phase 3: dates and SectionDialog

Status: done, not committed · Updated: 2026-12-28 · ID: dts
Model: sonnet · Commit: none · Branch: feat/dates-and-section-dialog, from feat/responsive-fields · Push: no · Data: none
Frozen: looks from 768px up of everything except the calendars, `ui/` primitives, `feedback.md`
Browser: Storybook on http://localhost:6006, headless Chrome through Playwright
Next: user reviews, then commit

## Goal

`DatePickerField` lets the user jump to any month and year. A new
`DateRangePickerField` picks a period the same way. `SectionDialog` is a full bottom sheet below 768px.

## Out of scope

- Time, typing a date, presets ("last 7 days"), month, quarter and year periods, before/after operators.
- A table-to-cards list, a responsive popover.
- Focus on resize across 768px while open, an empty `SelectField` list.

## Decisions

1. **Dates stay `"YYYY-MM-DD"` strings.** The user first asked for `Date`, as in shadcn, and chose the string after a look at
   the ERP: the backend accepts only this form for a `date` column, the frontend checks for it, and miniapp forms hold it from
   `<input type="date">`. `Date` would add a conversion to every read and write, and the common
   `toISOString().slice(0, 10)` gives the day before in Vietnam. Strings also compare with `<`.
2. **Month and year menus in the calendar heading, the arrows stay.** From 768px up they are the library's `Select`, as in
   ReUI calendar 8; below, the phone's own menu, so no sheet opens on a sheet. Simpler alternative: the browser's
   menu everywhere (`captionLayout="dropdown"`), with an unstyled year list on desktop.
3. **Years go from 100 back to 10 ahead**, or follow `min` and `max`, and always include the selected year. The
   default of react-day-picker ends at the current year, which would block due dates next year.
4. **`DateRangePickerField` is its own component**, value `{ from: string; to: string } | null`. The first click starts, the
   second one ends, in any order, and closes. `onValueChange` runs once, with a complete period; closing earlier
   keeps the old one. A form gets `fromName` and `toName`. Two months side by side from 768px up, one below.
   Alternative: a `mode` prop on `DatePickerField`; its value type would depend on the prop.
5. **One internal frame for both date fields** (button, popover or sheet, Clear, label, blur), taken out of
   `DatePickerField`.
6. **`SectionDialog` moves from `Dialog` to `Drawer` with `desktop="dialog"`**, full height below 768px, swipe and X like the
   other sheets. Below 768px a list of sections replaces the menu, then the picked section with a back button (dts-6, after
   a `SelectField` was tried), so labels that are not text work too. Passing `value` or `defaultValue` opens in that section.
   New props `closeLabel` and `backLabel` replace fixed English texts. Between 640 and 767px it changes from a dialog to a sheet.

## Acceptance criteria

- Any month and year in range is two picks away, by touch, mouse and keyboard, at 390 and 1000px.
- Opening a month or year menu neither closes the calendar nor calls `onBlur`.
- A day picked in Vietnam, Los Angeles and UTC time is the same day in the button, the value and the form.
- Picking a period in either order gives `from <= to`; one click and Escape changes nothing.
- Both date fields work in `FormField` with zod, with one `onBlur` per leaving.
- `SectionDialog` from 768px up looks as before; existing stories pass without a change to app code.
- Vietnamese locale: month menu, weekdays and shown dates are translated.
- All stories and the CI steps pass; CHANGELOG, README and ADR 0005 say the same as the code.

## Tasks

| ID    | Task                                    | Type | Model  | Scope                                | Verify                                 | Status |
| ----- | --------------------------------------- | ---- | ------ | ------------------------------------ | -------------------------------------- | ------ |
| dts-1 | Month and year menus in DatePickerField | code | sonnet | `date-picker-field`, `internal/`     | stories, three time zones, real clicks | done   |
| dts-2 | Shared frame and `DateRangePickerField` | code | sonnet | same, new `date-range-picker-field`  | stories, real clicks, touch            | done   |
| dts-3 | `SectionDialog` as a sheet              | code | sonnet | `section-dialog`                     | stories, before/after at 1000px        | done   |
| dts-4 | CHANGELOG, README, ADR 0005             | docs | sonnet | `docs/`, `CHANGELOG.md`, `README.md` | read against the code                  | done   |
| dts-5 | QC of the full diff, then all checks    | qa   | sonnet | read-only                            | findings re-checked, iOS Simulator     | done   |
| dts-6 | `SectionDialog` list, then section      | code | sonnet | `section-dialog`, CHANGELOG, plan    | stories, lint, format, typecheck       | done   |
