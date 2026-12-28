import preview from "../../../.storybook/preview"
import { zodResolver } from "@hookform/resolvers/zod"
import { useState } from "react"
import { vi } from "react-day-picker/locale"
import { useForm } from "react-hook-form"
import { expect, fn, screen, waitFor, within } from "storybook/test"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { DatePickerField } from "./date-picker-field"
import { FormField } from "./form-field"

/**
 * DatePickerField picks one day from a calendar. The value is a `"YYYY-MM-DD"` string, so it goes
 * into a form or JSON as is and does not shift by a day between time zones. It shows an optional
 * `label` and `description` laid out by Field and does not depend on react-hook-form: pass
 * `value`/`onValueChange`/`invalid`, or render it inside `FormField`.
 * Use for a day near today, such as a due date; for ranges, several days or custom layouts use
 * [Calendar](?path=/docs/ui-calendar--docs).
 *
 * @summary a date field with a calendar, for one day held as a "YYYY-MM-DD" string
 */
const meta = preview.meta({
  title: "Composed/DatePickerField",
  component: DatePickerField,
})

export default meta

/**
 * A labelled date with help text. Picking a day closes the calendar.
 *
 * @summary for one day, such as a due date
 */
export const Default = meta.story({
  name: "Default",
  args: {
    label: "Due date",
    description: "When the invoice must be paid.",
    defaultValue: "2026-01-15",
    className: "w-64",
    onBlur: fn(),
    onValueChange: fn(),
  },
  play: async ({ canvas, userEvent, args }) => {
    const trigger = canvas.getByRole("button", { name: "Due date" })
    await expect(trigger).toHaveTextContent("Jan 15, 2026")
    // the label names the button, so the date must be in its description
    await expect(trigger).toHaveAccessibleDescription(
      "Jan 15, 2026 When the invoice must be paid."
    )
    await userEvent.click(trigger)
    const calendar = await screen.findByRole("dialog", { name: "Due date" })
    await waitFor(() =>
      expect(
        within(calendar).getByRole("button", { name: /January 15th/ })
      ).toHaveFocus()
    )
    await userEvent.click(
      within(calendar).getByRole("button", { name: /January 31st/ })
    )
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
    await expect(args.onValueChange).toHaveBeenCalledWith("2026-01-31")
    await expect(trigger).toHaveTextContent("Jan 31, 2026")
    await waitFor(() => expect(trigger).toHaveFocus())
    await expect(args.onBlur).not.toHaveBeenCalled()
    // picking the same day again keeps it
    await userEvent.click(trigger)
    await userEvent.click(
      await screen.findByRole("button", { name: /January 31st/ })
    )
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
    await expect(args.onValueChange).toHaveBeenCalledTimes(1)
  },
})

/**
 * The parent owns the value through `value` and `onValueChange`. Clear reports `null`.
 *
 * @summary when the parent owns the selected day
 */
export const Controlled = meta.story({
  name: "Controlled",
  args: { label: "Delivery date" },
  render: function ControlledRender() {
    const [day, setDay] = useState<string | null>("2026-03-01")
    return (
      <div className="flex w-64 flex-col gap-2">
        <DatePickerField
          label="Delivery date"
          value={day}
          onValueChange={setDay}
        />
        <p className="text-sm text-muted-foreground">
          Selected: {day ?? "none"}
        </p>
      </div>
    )
  },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Delivery date" })
    await userEvent.click(trigger)
    await userEvent.click(await screen.findByRole("button", { name: "Clear" }))
    await waitFor(() =>
      expect(canvas.getByText("Selected: none")).toBeInTheDocument()
    )
    await expect(trigger).toHaveTextContent("Pick a date")
  },
})

/**
 * `min` and `max` block the days outside, and the arrows stop at their months.
 *
 * @summary when only some days can be picked
 */
export const MinMax = meta.story({
  name: "Min Max",
  args: {
    label: "Delivery date",
    description: "Between 10 and 20 January.",
    min: "2026-01-10",
    max: "2026-01-20",
    className: "w-64",
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Delivery date" }))
    // without a value it opens on a month that has days to pick
    await expect(
      await screen.findByRole("button", { name: /January 9th/ })
    ).toBeDisabled()
    await expect(
      screen.getByRole("button", { name: /January 10th/ })
    ).toBeEnabled()
    await expect(
      screen.getByRole("button", { name: /January 20th/ })
    ).toBeEnabled()
    await expect(
      screen.getByRole("button", { name: /January 21st/ })
    ).toBeDisabled()
  },
})

/**
 * `locale` translates the calendar and the shown date; the value stays `"YYYY-MM-DD"`. Translate the
 * other texts with `placeholder`, `clearLabel` and `closeLabel`.
 *
 * @summary to show dates in another language
 */
export const InVietnamese = meta.story({
  name: "In Vietnamese",
  args: {
    label: "Ngày giao",
    placeholder: "Chọn ngày",
    clearLabel: "Xóa",
    closeLabel: "Đóng",
    locale: vi,
    defaultValue: "2026-01-15",
    className: "w-64",
  },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Ngày giao" })
    await expect(trigger).toHaveTextContent("15 thg 1, 2026")
    await userEvent.click(trigger)
    // the menus take their names and months from the locale
    const month = await screen.findByRole("combobox", { name: "Chọn tháng" })
    await expect(month).toHaveTextContent("Tháng 1")
    await expect(
      screen.getByRole("combobox", { name: "Chọn năm" })
    ).toHaveTextContent("2026")
    await userEvent.click(month)
    await userEvent.click(
      await screen.findByRole("option", { name: "Tháng 9" })
    )
    await waitFor(() => expect(month).toHaveTextContent("Tháng 9"))
  },
})

/**
 * The heading has a menu for the month and one for the year, between the arrows. Years go from 100
 * back to 10 ahead, or follow `min` and `max`, and always include the selected day.
 *
 * @summary to jump to a day far from today, such as a birth date
 */
export const MonthAndYear = meta.story({
  name: "Month And Year",
  args: {
    label: "Birth date",
    defaultValue: "2026-01-15",
    className: "w-64",
    onBlur: fn(),
    onValueChange: fn(),
  },
  play: async ({ canvas, userEvent, args }) => {
    const trigger = canvas.getByRole("button", { name: "Birth date" })
    await userEvent.click(trigger)
    const month = await screen.findByRole("combobox", { name: /month/i })
    const year = screen.getByRole("combobox", { name: /year/i })
    await userEvent.click(year)
    await userEvent.click(await screen.findByRole("option", { name: "1990" }))
    await waitFor(() => expect(year).toHaveFocus())
    await userEvent.click(month)
    await userEvent.keyboard("{Escape}")
    await waitFor(() => expect(month).toHaveFocus())
    await userEvent.click(month)
    await userEvent.click(await screen.findByRole("option", { name: "Sep" }))
    await waitFor(() => expect(month).toHaveTextContent("Sep"))
    await expect(args.onBlur).not.toHaveBeenCalled()
    await userEvent.click(
      screen.getByRole("button", { name: /September 2nd, 1990/ })
    )
    await expect(args.onValueChange).toHaveBeenCalledWith("1990-09-02")
    await expect(trigger).toHaveTextContent("Sep 2, 1990")
  },
})

/**
 * Below 768px the two menus are the phone's own, so no sheet opens on top of the sheet.
 *
 * @summary choosing a month and year on a phone
 */
export const MonthAndYearOnMobile = meta.story({
  name: "Month And Year On Mobile",
  globals: { viewport: { value: "mobile1", isRotated: false } },
  args: {
    label: "Birth date",
    defaultValue: "2026-01-15",
    className: "w-64",
    onValueChange: fn(),
  },
  play: async ({ canvas, userEvent, args }) => {
    await waitFor(() =>
      expect(document.querySelector("[data-slot=drawer-trigger]")).toBeTruthy()
    )
    await userEvent.click(canvas.getByRole("button", { name: "Birth date" }))
    const month = await screen.findByRole("combobox", { name: /month/i })
    const year = screen.getByRole("combobox", { name: /year/i })
    for (const menu of [month, year]) {
      await expect(menu.tagName).toBe("SELECT")
      await expect(menu.offsetHeight).toBeGreaterThanOrEqual(36)
      await expect(getComputedStyle(menu).fontSize).toBe("16px")
    }
    await userEvent.selectOptions(year, "1990")
    await userEvent.selectOptions(month, "Sep")
    await userEvent.click(
      screen.getByRole("button", { name: /September 2nd, 1990/ })
    )
    await expect(args.onValueChange).toHaveBeenCalledWith("1990-09-02")
  },
})

/**
 * The menus offer only the months and years between `min` and `max`.
 *
 * @summary when the allowed days span a few months
 */
export const MinMaxMenus = meta.story({
  name: "Min Max Menus",
  args: {
    label: "Delivery date",
    min: "2026-01-10",
    max: "2026-03-20",
    defaultValue: "2026-01-15",
    className: "w-64",
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Delivery date" }))
    await userEvent.click(
      await screen.findByRole("combobox", { name: /month/i })
    )
    const enabled = () =>
      screen
        .getAllByRole("option")
        .filter((option) => !option.hasAttribute("data-disabled"))
        .map((option) => option.textContent)
    await waitFor(() => expect(enabled()).toEqual(["Jan", "Feb", "Mar"]))
    await userEvent.keyboard("{Escape}")
    await userEvent.click(screen.getByRole("combobox", { name: /year/i }))
    await waitFor(() => expect(enabled()).toEqual(["2026"]))
  },
})

/**
 * A required day left empty: `invalid` turns the label and the button red.
 *
 * @summary when a required day was left empty
 */
export const Invalid = meta.story({
  name: "Invalid",
  args: { label: "Due date", invalid: true, className: "w-64" },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("button", { name: "Due date" })
    ).toHaveAttribute("aria-invalid", "true")
  },
})

/**
 * The value cannot change right now, such as while saving.
 *
 * @summary when the value cannot change right now
 */
export const Disabled = meta.story({
  name: "Disabled",
  args: {
    label: "Due date",
    defaultValue: "2026-01-15",
    disabled: true,
    className: "w-64",
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("button", { name: "Due date" })
    ).toBeDisabled()
  },
})

const schema = z.object({
  due: z
    .string()
    .nullable()
    .refine((due) => due !== null, "Choose a due date."),
})

function InvoiceForm() {
  const form = useForm<
    z.input<typeof schema>,
    unknown,
    z.output<typeof schema>
  >({
    resolver: zodResolver(schema),
    defaultValues: { due: null },
  })
  return (
    <form className="w-64" noValidate onSubmit={form.handleSubmit(() => {})}>
      <FieldGroup>
        <FormField
          control={form.control}
          name="due"
          label="Due date"
          render={({ field, id, invalid, describedBy }) => (
            <DatePickerField
              id={id}
              invalid={invalid}
              aria-describedby={describedBy}
              name={field.name}
              value={field.value}
              onValueChange={field.onChange}
              onBlur={field.onBlur}
              ref={field.ref}
            />
          )}
        />
        <Button type="submit">Save</Button>
      </FieldGroup>
    </form>
  )
}

/**
 * Inside `FormField`, leave `label` to FormField and pass `id`, `invalid`, `describedBy`, `onBlur`
 * and `ref` through; RHF and zod own the value and the error.
 *
 * @summary inside a react-hook-form form via FormField
 */
export const InFormField = meta.story({
  name: "In Form Field",
  render: () => <InvoiceForm />,
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Save" }))
    await expect(
      await canvas.findByText("Choose a due date.")
    ).toBeInTheDocument()
    const trigger = canvas.getByRole("button", { name: "Due date" })
    // RHF shouldFocusError focuses the first invalid field through field.ref
    await waitFor(() => expect(trigger).toHaveFocus())
    await userEvent.keyboard("{Enter}")
    await waitFor(() =>
      expect(document.activeElement?.closest("td")).not.toBeNull()
    )
    await userEvent.keyboard("{Enter}")
    await waitFor(() =>
      expect(canvas.queryByText("Choose a due date.")).not.toBeInTheDocument()
    )
    const data = new FormData(canvasElement.querySelector("form")!)
    await expect(data.get("due")).toMatch(/^\d{4}-\d{2}-\d{2}$/)
  },
})

/**
 * On screens below 768px the calendar opens in a bottom sheet, with `label` as its heading. Picking a
 * day, a swipe down or a tap outside closes it.
 *
 * @summary on small screens, where the calendar opens as a bottom sheet
 */
export const Mobile = meta.story({
  name: "Mobile",
  globals: { viewport: { value: "mobile1", isRotated: false } },
  args: {
    label: "Due date",
    defaultValue: "2026-02-01",
    className: "w-64",
    onBlur: fn(),
    onValueChange: fn(),
  },
  play: async ({ canvas, userEvent, args }) => {
    // the first render is the desktop one
    await waitFor(() =>
      expect(document.querySelector("[data-slot=drawer-trigger]")).toBeTruthy()
    )
    const trigger = canvas.getByRole("button", { name: "Due date" })
    await userEvent.click(trigger)
    const sheet = await screen.findByRole("dialog", { name: "Due date" })
    await waitFor(() => {
      const box = sheet.getBoundingClientRect()
      expect(box.width).toBe(window.innerWidth)
      expect(Math.abs(box.bottom - window.innerHeight)).toBeLessThan(1)
    })
    const body = sheet.querySelector("[data-slot=date-picker-sheet-body]")!
    await expect(body.scrollWidth).toBeLessThanOrEqual(body.clientWidth)
    // paging does not change the height of the sheet
    const { height } = sheet.getBoundingClientRect()
    await userEvent.click(screen.getByRole("button", { name: /next month/i }))
    await expect(sheet.getBoundingClientRect().height).toBeCloseTo(height, 1)
    const day = screen.getByRole("button", { name: /March 31st/ })
    await expect(day.getBoundingClientRect().width).toBeGreaterThan(36)
    await userEvent.click(day)
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
    await expect(args.onValueChange).toHaveBeenCalledWith("2026-03-31")
    await expect(trigger).toHaveTextContent("Mar 31, 2026")
    await expect(trigger).toHaveFocus()
    await expect(args.onBlur).not.toHaveBeenCalled()
    await userEvent.click(trigger)
    await userEvent.click(await screen.findByRole("button", { name: "Clear" }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
    await expect(args.onValueChange).toHaveBeenLastCalledWith(null)
    await expect(trigger).toHaveTextContent("Pick a date")
  },
})

/**
 * Chrome on Android cannot focus without scrolling, so Base UI leaves focus on `<body>` after a tap
 * outside the sheet; the field takes it back, and `onBlur` runs when the user leaves.
 *
 * @summary focus after closing on Android
 */
export const FocusAfterOutsidePress = meta.story({
  name: "Focus After Outside Press",
  // replaces `focus` for the whole page, and the docs page runs all stories at once
  tags: ["!autodocs"],
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    label: "Due date",
    className: "w-64",
    onBlur: fn(),
  },
  beforeEach() {
    const focus = HTMLElement.prototype.focus
    HTMLElement.prototype.focus = function () {
      focus.call(this)
    }
    return () => {
      HTMLElement.prototype.focus = focus
    }
  },
  play: async ({ canvas, userEvent, args }) => {
    // the first render is the desktop one
    await waitFor(() => expect(window.innerWidth).toBeLessThan(768))
    const field = await canvas.findByRole("button", { name: "Due date" })
    await waitFor(() =>
      expect(field).toHaveAttribute("data-slot", "drawer-trigger")
    )
    await userEvent.click(field)
    await screen.findByRole("dialog", { name: "Due date" })
    await expect(args.onBlur).not.toHaveBeenCalled()
    await userEvent.click(document.elementFromPoint(5, 5)!)
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
    await waitFor(() => expect(field).toHaveFocus())
    await userEvent.tab()
    await expect(args.onBlur).toHaveBeenCalledTimes(1)
  },
})

/**
 * A keyboard opens the sheet at the selected day, as in the popover.
 *
 * @summary keyboard use in a narrow window
 */
export const KeyboardOnMobile = meta.story({
  name: "Keyboard On Mobile",
  globals: { viewport: { value: "mobile1", isRotated: false } },
  args: { label: "Due date", defaultValue: "2026-02-10", className: "w-64" },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Due date" })
    await waitFor(() =>
      expect(trigger.isConnected && window.innerWidth < 768).toBe(true)
    )
    await waitFor(() =>
      expect(canvas.getByRole("button", { name: "Due date" })).toHaveAttribute(
        "data-slot",
        "drawer-trigger"
      )
    )
    canvas.getByRole("button", { name: "Due date" }).focus()
    await userEvent.keyboard("{Enter}")
    const day = await screen.findByRole("button", { name: /February 10th/ })
    await waitFor(() => expect(day).toHaveFocus())
  },
})

/**
 * A string that is not a date counts as empty: no Clear, and the form gets `""`.
 *
 * @summary a value from elsewhere that is not a date
 */
export const NotADate = meta.story({
  name: "Not A Date",
  args: {
    label: "Due date",
    defaultValue: "2026-02-31",
    name: "dueDate",
    className: "w-64",
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    await expect(
      canvasElement.querySelector("input[name=dueDate]")
    ).toHaveValue("")
    await userEvent.click(canvas.getByRole("button", { name: "Due date" }))
    await screen.findByRole("dialog", { name: "Due date" })
    await expect(
      screen.queryByRole("button", { name: "Clear" })
    ).not.toBeInTheDocument()
  },
})

/**
 * Inside `FormField`, the sheet takes the form label as its heading.
 *
 * @summary a form on a small screen
 */
export const InFormFieldOnMobile = meta.story({
  name: "In Form Field On Mobile",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  render: () => <InvoiceForm />,
  play: async ({ canvas, userEvent }) => {
    await waitFor(() =>
      expect(canvas.getByRole("button", { name: "Due date" })).toHaveAttribute(
        "data-slot",
        "drawer-trigger"
      )
    )
    await userEvent.click(canvas.getByRole("button", { name: "Due date" }))
    const sheet = await screen.findByRole("dialog", { name: "Due date" })
    await expect(
      sheet.querySelector("[data-slot=drawer-title]")
    ).toHaveTextContent("Due date")
  },
})

/**
 * `onBlur` is called when focus leaves the field, also by a click on another field while the calendar
 * is open.
 *
 * @summary for validation on blur
 */
export const BlurEvent = meta.story({
  name: "Blur Event",
  args: { label: "Due date", className: "w-64", onBlur: fn() },
  render: (args) => (
    <div className="grid gap-80">
      <DatePickerField {...args} />
      <Input aria-label="Note" placeholder="Note" className="w-64" />
    </div>
  ),
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Due date" }))
    const calendar = await screen.findByRole("dialog", { name: "Due date" })
    await waitFor(() =>
      expect(calendar).toContainElement(document.activeElement as HTMLElement)
    )
    await expect(args.onBlur).not.toHaveBeenCalled()
    await userEvent.click(canvas.getByRole("textbox", { name: "Note" }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
    await expect(args.onBlur).toHaveBeenCalledOnce()
  },
})
