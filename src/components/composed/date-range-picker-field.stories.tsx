import preview from "../../../.storybook/preview"
import { zodResolver } from "@hookform/resolvers/zod"
import { useState } from "react"
import { vi } from "react-day-picker/locale"
import { useForm } from "react-hook-form"
import { expect, fn, screen, waitFor } from "storybook/test"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { FieldGroup } from "@/components/ui/field"
import {
  DateRangePickerField,
  type DateRangeValue,
} from "./date-range-picker-field"
import { FormField } from "./form-field"

/**
 * DateRangePickerField picks a period of whole days from a calendar. The value is
 * `{ from, to }`, two `"YYYY-MM-DD"` strings, both days included. The first day clicked starts the
 * period and the second one ends it, in either order. Closing before the second day keeps the old
 * value. For one day use [DatePickerField](?path=/docs/composed-datepickerfield--docs).
 *
 * @summary a field for a period, held as two "YYYY-MM-DD" strings
 */
const meta = preview.meta({
  title: "Composed/DateRangePickerField",
  component: DateRangePickerField,
})

export default meta

/**
 * Two months side by side. The second day clicked closes the calendar.
 *
 * @summary for a period, such as a report
 */
export const Default = meta.story({
  name: "Default",
  args: {
    label: "Report period",
    description: "Invoices dated in these days.",
    defaultValue: { from: "2026-01-12", to: "2026-01-16" },
    fromName: "from",
    toName: "to",
    className: "w-64",
    onBlur: fn(),
    onValueChange: fn(),
  },
  play: async ({ canvas, canvasElement, userEvent, args }) => {
    const trigger = canvas.getByRole("button", { name: "Report period" })
    await expect(trigger).toHaveAccessibleDescription(
      /^Jan 12\s–\s16, 2026 Invoices dated in these days\.$/
    )
    await userEvent.click(trigger)
    await waitFor(() => expect(screen.getAllByRole("grid")).toHaveLength(2))
    await waitFor(() =>
      expect(
        screen.getByRole("button", { name: /January 12th.*selected/ })
      ).toHaveFocus()
    )
    await userEvent.click(screen.getByRole("button", { name: /January 28th/ }))
    // only the new first day is selected until the last one is picked
    await expect(
      screen.getAllByRole("button", { name: /, selected$/ })
    ).toHaveLength(1)
    await expect(args.onValueChange).not.toHaveBeenCalled()
    await userEvent.click(screen.getByRole("button", { name: /February 3rd/ }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
    await expect(args.onValueChange).toHaveBeenCalledTimes(1)
    await expect(args.onValueChange).toHaveBeenCalledWith({
      from: "2026-01-28",
      to: "2026-02-03",
    })
    await expect(trigger).toHaveTextContent(/Jan 28\s–\sFeb 3, 2026/)
    const data = new FormData()
    for (const input of canvasElement.querySelectorAll("input")) {
      data.set(input.name, input.value)
    }
    await expect(Object.fromEntries(data)).toEqual({
      from: "2026-01-28",
      to: "2026-02-03",
    })
    await waitFor(() => expect(trigger).toHaveFocus())
    await expect(args.onBlur).not.toHaveBeenCalled()
  },
})

/**
 * The second day may be before the first one, and the same day twice is a period of one day.
 *
 * @summary picking the last day first
 */
export const PickingBackwards = meta.story({
  name: "Picking Backwards",
  args: {
    label: "Leave",
    defaultValue: { from: "2026-01-12", to: "2026-01-16" },
    className: "w-64",
    onValueChange: fn(),
  },
  play: async ({ canvas, userEvent, args }) => {
    const trigger = canvas.getByRole("button", { name: "Leave" })
    await userEvent.click(trigger)
    await userEvent.click(
      await screen.findByRole("button", { name: /January 23rd/ })
    )
    await userEvent.click(screen.getByRole("button", { name: /January 20th/ }))
    await expect(args.onValueChange).toHaveBeenLastCalledWith({
      from: "2026-01-20",
      to: "2026-01-23",
    })
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
    await userEvent.click(trigger)
    const day = await screen.findByRole("button", { name: /January 9th/ })
    await userEvent.click(day)
    await userEvent.click(day)
    await expect(args.onValueChange).toHaveBeenLastCalledWith({
      from: "2026-01-09",
      to: "2026-01-09",
    })
  },
})

/**
 * Closing after the first day keeps the old period, and the calendar opens on it again.
 *
 * @summary leaving a period unfinished
 */
export const AbandoningADraft = meta.story({
  name: "Abandoning A Draft",
  args: {
    label: "Leave",
    defaultValue: { from: "2026-01-12", to: "2026-01-16" },
    className: "w-64",
    onValueChange: fn(),
  },
  play: async ({ canvas, userEvent, args }) => {
    const trigger = canvas.getByRole("button", { name: "Leave" })
    await userEvent.click(trigger)
    await userEvent.click(
      await screen.findByRole("button", { name: /January 27th/ })
    )
    await userEvent.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
    await expect(args.onValueChange).not.toHaveBeenCalled()
    await expect(trigger).toHaveTextContent(/Jan 12\s–\s16, 2026/)
    await userEvent.click(trigger)
    await screen.findByRole("dialog")
    await expect(
      screen.getAllByRole("button", { name: /, selected$/ })
    ).toHaveLength(5)
  },
})

/**
 * Arrow keys move between days, also into the next month, and Enter picks the first and the last day.
 *
 * @summary picking a period with the keyboard
 */
export const Keyboard = meta.story({
  name: "Keyboard",
  args: {
    label: "Leave",
    defaultValue: { from: "2026-01-30", to: "2026-01-30" },
    className: "w-64",
    onValueChange: fn(),
  },
  play: async ({ canvas, userEvent, args }) => {
    canvas.getByRole("button", { name: "Leave" }).focus()
    await userEvent.keyboard("{Enter}")
    const day = (name: RegExp) => screen.getByRole("button", { name })
    await waitFor(() => expect(day(/January 30th/)).toHaveFocus())
    await userEvent.keyboard("{Enter}")
    await userEvent.keyboard("{ArrowDown}")
    await waitFor(() => expect(day(/February 6th/)).toHaveFocus())
    await userEvent.keyboard("{Enter}")
    await expect(args.onValueChange).toHaveBeenCalledWith({
      from: "2026-01-30",
      to: "2026-02-06",
    })
  },
})

/**
 * The parent owns the value through `value` and `onValueChange`. Clear reports `null`.
 *
 * @summary when the parent owns the period
 */
export const Controlled = meta.story({
  name: "Controlled",
  args: { label: "Booking" },
  render: function ControlledRender() {
    const [period, setPeriod] = useState<DateRangeValue | null>({
      from: "2026-03-01",
      to: "2026-03-05",
    })
    return (
      <div className="flex w-64 flex-col gap-2">
        <DateRangePickerField
          label="Booking"
          value={period}
          onValueChange={setPeriod}
        />
        <p className="text-sm text-muted-foreground">
          Selected: {period ? `${period.from} to ${period.to}` : "none"}
        </p>
      </div>
    )
  },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Booking" })
    await userEvent.click(trigger)
    await userEvent.click(await screen.findByRole("button", { name: "Clear" }))
    await waitFor(() =>
      expect(canvas.getByText("Selected: none")).toBeInTheDocument()
    )
    await expect(trigger).toHaveTextContent("Pick a period")
  },
})

/**
 * `min` and `max` block the days outside. Within one month the calendar shows that month only.
 *
 * @summary when only some days can be picked
 */
export const MinMax = meta.story({
  name: "Min Max",
  args: {
    label: "Delivery window",
    description: "Between 10 and 20 January.",
    min: "2026-01-10",
    max: "2026-01-20",
    className: "w-64",
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Delivery window" })
    )
    await expect(
      await screen.findByRole("button", { name: /January 9th/ })
    ).toBeDisabled()
    await expect(screen.getAllByRole("grid")).toHaveLength(1)
    await expect(
      screen.getByRole("button", { name: /next month/i })
    ).toHaveAttribute("aria-disabled", "true")
  },
})

/**
 * Two months stay in view up to the last one that `max` allows, also after a pick in the menus.
 *
 * @summary at the end of the allowed range
 */
export const LastMonths = meta.story({
  name: "Last Months",
  args: {
    label: "Report period",
    defaultValue: { from: "2026-12-05", to: "2026-12-10" },
    min: "2026-03-05",
    max: "2026-12-20",
    className: "w-64",
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Report period" }))
    await waitFor(() => expect(screen.getAllByRole("grid")).toHaveLength(2))
    await userEvent.click(
      screen.getAllByRole("combobox", { name: /month/i })[0]
    )
    await userEvent.click(await screen.findByRole("option", { name: "Dec" }))
    await expect(screen.getAllByRole("grid")).toHaveLength(2)
    await expect(
      screen.getByRole("grid", { name: "December 2026" })
    ).toBeVisible()
  },
})

/**
 * `locale` translates the calendar and the shown period. Translate the other texts with
 * `placeholder`, `clearLabel` and `closeLabel`.
 *
 * @summary to show dates in another language
 */
export const InVietnamese = meta.story({
  name: "In Vietnamese",
  args: {
    label: "Kỳ báo cáo",
    placeholder: "Chọn khoảng ngày",
    clearLabel: "Xóa",
    closeLabel: "Đóng",
    locale: vi,
    defaultValue: { from: "2026-01-12", to: "2026-02-16" },
    className: "w-72",
  },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Kỳ báo cáo" })
    await expect(trigger).toHaveTextContent(/12 thg 1.*16 thg 2, 2026/)
    await userEvent.click(trigger)
    const months = await screen.findAllByRole("combobox", {
      name: "Chọn tháng",
    })
    await expect(months[0]).toHaveTextContent("Tháng 1")
    await expect(months[1]).toHaveTextContent("Tháng 2")
  },
})

/**
 * A required period left empty: `invalid` turns the label and the button red.
 *
 * @summary when a required period was left empty
 */
export const Invalid = meta.story({
  name: "Invalid",
  args: { label: "Report period", invalid: true, className: "w-64" },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("button", { name: "Report period" })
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
    label: "Report period",
    defaultValue: { from: "2026-01-12", to: "2026-01-16" },
    disabled: true,
    className: "w-64",
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("button", { name: "Report period" })
    ).toBeDisabled()
  },
})

/**
 * A period that ends before it starts, or misses a day, counts as empty and submits `""`.
 *
 * @summary a value from elsewhere that is not a period
 */
export const NotAPeriod = meta.story({
  name: "Not A Period",
  args: {
    label: "Report period",
    defaultValue: { from: "2026-01-16", to: "2026-01-12" },
    fromName: "from",
    toName: "to",
    className: "w-64",
  },
  play: async ({ canvas, canvasElement }) => {
    await expect(
      canvas.getByRole("button", { name: "Report period" })
    ).toHaveTextContent("Pick a period")
    for (const input of canvasElement.querySelectorAll("input")) {
      await expect(input).toHaveValue("")
    }
  },
})

/**
 * Inside `FormField`, leave `label` to FormField and pass `id`, `invalid`, `describedBy`, `onBlur`
 * and `ref` through; RHF and zod own the value and the error.
 *
 * @summary inside a react-hook-form form via FormField
 */
export const InFormField = meta.story({
  name: "In Form Field",
  render: function FormRender() {
    const schema = z.object({
      period: z
        .object({ from: z.iso.date(), to: z.iso.date() })
        .nullable()
        .refine((period) => period !== null, "Choose a period."),
    })
    const form = useForm<
      z.input<typeof schema>,
      unknown,
      z.output<typeof schema>
    >({
      resolver: zodResolver(schema),
      defaultValues: { period: null },
    })
    const [saved, setSaved] = useState("")
    return (
      <form
        className="w-64"
        noValidate
        onSubmit={form.handleSubmit((values) =>
          setSaved(JSON.stringify(values))
        )}
      >
        <FieldGroup>
          <FormField
            control={form.control}
            name="period"
            label="Report period"
            render={({ field, id, invalid, describedBy }) => (
              <DateRangePickerField
                id={id}
                invalid={invalid}
                aria-describedby={describedBy}
                value={field.value}
                onValueChange={field.onChange}
                onBlur={field.onBlur}
                ref={field.ref}
              />
            )}
          />
          <Button type="submit">Save</Button>
          <output className="text-sm wrap-anywhere">{saved}</output>
        </FieldGroup>
      </form>
    )
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Save" }))
    await expect(
      await canvas.findByText("Choose a period.")
    ).toBeInTheDocument()
    const trigger = canvas.getByRole("button", { name: "Report period" })
    // RHF shouldFocusError focuses the first invalid field through field.ref
    await waitFor(() => expect(trigger).toHaveFocus())
    await userEvent.keyboard("{Enter}")
    await waitFor(() =>
      expect(document.activeElement?.closest("td")).not.toBeNull()
    )
    await userEvent.keyboard("{Enter}{ArrowRight}{Enter}")
    await waitFor(() =>
      expect(canvas.queryByText("Choose a period.")).not.toBeInTheDocument()
    )
    await userEvent.click(canvas.getByRole("button", { name: "Save" }))
    await expect(
      await canvas.findByText(/"period":\{"from":"\d{4}-\d\d-\d\d","to":/)
    ).toBeInTheDocument()
  },
})

/**
 * Below 768px the calendar shows one month in a bottom sheet.
 *
 * @summary on small screens, where the calendar opens as a bottom sheet
 */
export const Mobile = meta.story({
  name: "Mobile",
  globals: { viewport: { value: "mobile1", isRotated: false } },
  args: {
    label: "Report period",
    defaultValue: { from: "2026-02-02", to: "2026-02-06" },
    className: "w-64",
    onBlur: fn(),
    onValueChange: fn(),
  },
  play: async ({ canvas, userEvent, args }) => {
    // the first render is the desktop one
    await waitFor(() =>
      expect(document.querySelector("[data-slot=drawer-trigger]")).toBeTruthy()
    )
    const trigger = canvas.getByRole("button", { name: "Report period" })
    await userEvent.click(trigger)
    const sheet = await screen.findByRole("dialog", { name: "Report period" })
    await expect(screen.getAllByRole("grid")).toHaveLength(1)
    await userEvent.click(screen.getByRole("button", { name: /next month/i }))
    await userEvent.click(screen.getByRole("button", { name: /March 30th/ }))
    await expect(sheet).toBeInTheDocument()
    await userEvent.click(screen.getByRole("button", { name: /next month/i }))
    await userEvent.click(screen.getByRole("button", { name: /April 10th/ }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
    await expect(args.onValueChange).toHaveBeenCalledTimes(1)
    await expect(args.onValueChange).toHaveBeenCalledWith({
      from: "2026-03-30",
      to: "2026-04-10",
    })
    await expect(trigger).toHaveFocus()
    await expect(args.onBlur).not.toHaveBeenCalled()
  },
})
