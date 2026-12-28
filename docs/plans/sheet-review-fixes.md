# Fixes from the sheet review

Status: done · Updated: 2026-12-28 · ID: sheet
Model: sonnet · Commit: none · Branch: feat/responsive-fields · Push: no · Data: none
Frozen: looks and behaviour from 768px up (except where a task names it), git index, `feedback.md`, `docs/reports/`, `docs/plans/agent-docs*`
Browser: Storybook on http://localhost:6006, headless Chrome through Playwright
Next: none. Left out: item 13 and the empty `items` part of item 14.

## Goal

The bugs of the independent review are fixed and the six bottom sheets look, close and name things the same way.

## Out of scope

Resize while open, `prefers-reduced-motion`, empty `items` in SelectField, long `doneLabel`. SelectField gets no Clear.

## Decisions

- **One sheet frame for the fields** (`internal/field-sheet.tsx`), used by the combobox sheet and DatePickerField. Clear, heading
  and X share one row, so they cannot overlap. Simpler alternative: more padding; it breaks again with a longer text.
- **Headings wrap in every sheet**, never cut: a cut heading loses information.
- **After closing, focus always goes back to the field**, also on Android where Base UI skips it. `onBlur` then runs when the
  user really leaves. Alternative: call `onBlur` ourselves with a made-up event.
- **X in every sheet**, visible at full height, else only for screen readers and keyboard focus.
- **A sheet over a dialog dims it**, for every field. Select cannot use the shrinking stack of Base UI's Drawer.
- **Tab stays as it is**: it closes a list or menu and is trapped in a dialog, as the ARIA patterns say.
- **Item 12 of the report was dropped**: the × of a chip already removes a value whose item is `disabled`, so Clear does too.

## Tasks

| ID      | Task                                                                 | Type | Model  | Scope                              | Verify                | Status |
| ------- | -------------------------------------------------------------------- | ---- | ------ | ---------------------------------- | --------------------- | ------ |
| sheet-1 | Fields: value, focus, heading, `sheetTitle`, Clear, ArrowDown, focus | code | sonnet | `composed/` fields and `internal/` | stories, browser      | done   |
| sheet-2 | Primitives: X, swipe thresholds, nested sheets, touch stories        | code | sonnet | `ui/`, `action-menu`               | stories, touch script | done   |
| sheet-3 | ADR, plans, CHANGELOG                                                | docs | sonnet | `docs/`, `CHANGELOG.md`            | read against the code | done   |
| sheet-4 | QC of the full diff                                                  | qa   | sonnet | read-only                          | findings re-checked   | done   |
