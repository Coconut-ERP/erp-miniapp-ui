import preview from "../../../.storybook/preview"
import { useState } from "react"
import type { DateRange } from "react-day-picker"
import { expect } from "storybook/test"
import { Calendar } from "@/components/ui/calendar"

/**
 * Calendar shows a month grid to pick a date, several dates, or a date range (react-day-picker
 * styled for this library). Set `mode` (`single`, `multiple`, `range`), keep the value in state with
 * `selected` / `onSelect`, and block days with `disabled`. Open it in a [Popover](?path=/docs/ui-popover--docs) for a date-picker
 * field. For a typed date such as a birthday, a plain [Input](?path=/docs/ui-input--docs) is faster.
 *
 * @summary a month grid to pick a date, several dates or a date range
 */
const meta = preview.meta({
  title: "UI/Calendar",
  component: Calendar,
})

/**
 * Pick one date, such as a due date. Start on the month of the current value with `defaultMonth`.
 *
 * @summary to pick one date, such as a due date
 */
export const Default = meta.story({
  name: "Default",
  render: function DefaultRender() {
    const [date, setDate] = useState<Date | undefined>(new Date(2026, 0, 15))
    return (
      <Calendar
        mode="single"
        selected={date}
        onSelect={setDate}
        defaultMonth={new Date(2026, 0, 1)}
        className="rounded-lg border"
      />
    )
  },
  play: async ({ canvas, userEvent }) => {
    await expect(
      canvas.getByRole("button", { name: /January 15th, 2026, selected/ })
    ).toBeInTheDocument()
    await userEvent.click(
      canvas.getByRole("button", { name: /January 20th, 2026/ })
    )
    await expect(
      canvas.getByRole("button", { name: /January 20th, 2026, selected/ })
    ).toBeInTheDocument()
    await expect(
      canvas.getByRole("button", { name: /January 15th, 2026$/ })
    ).toBeInTheDocument()
  },
})

/**
 * Pick a start and end date, such as a booking or a report period. Two months side by side make
 * ranges across a month boundary easy.
 *
 * @summary to pick a start and end date, such as a booking or report period
 */
export const Range = meta.story({
  name: "Range",
  render: function RangeRender() {
    const [range, setRange] = useState<DateRange | undefined>({
      from: new Date(2026, 0, 12),
      to: new Date(2026, 0, 16),
    })
    return (
      <Calendar
        mode="range"
        selected={range}
        onSelect={setRange}
        defaultMonth={new Date(2026, 0, 1)}
        numberOfMonths={2}
        className="rounded-lg border"
      />
    )
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: /January 26th, 2026/ })
    )
    await userEvent.click(
      canvas.getByRole("button", { name: /February 3rd, 2026/ })
    )
    await expect(
      canvas.getByRole("button", { name: /January 26th, 2026, selected/ })
    ).toBeInTheDocument()
    await expect(
      canvas.getByRole("button", { name: /January 30th, 2026, selected/ })
    ).toBeInTheDocument()
    await expect(
      canvas.getByRole("button", { name: /February 3rd, 2026, selected/ })
    ).toBeInTheDocument()
  },
})

/**
 * Block days that cannot be chosen, such as weekends and past dates for a delivery slot.
 * `disabled` takes dates, ranges, `{ before }` / `{ after }` or `{ dayOfWeek }` matchers.
 *
 * @summary when some days cannot be chosen, such as weekends for a delivery slot
 */
export const DisabledDates = meta.story({
  name: "Disabled Dates",
  render: function DisabledDatesRender() {
    const [date, setDate] = useState<Date | undefined>()
    return (
      <Calendar
        mode="single"
        selected={date}
        onSelect={setDate}
        defaultMonth={new Date(2026, 0, 1)}
        disabled={[{ before: new Date(2026, 0, 15) }, { dayOfWeek: [0, 6] }]}
        className="rounded-lg border"
      />
    )
  },
  play: async ({ canvas, userEvent }) => {
    await expect(
      canvas.getByRole("button", { name: /January 14th, 2026/ })
    ).toBeDisabled()
    await expect(
      canvas.getByRole("button", { name: /January 17th, 2026/ })
    ).toBeDisabled()
    await userEvent.click(
      canvas.getByRole("button", { name: /January 19th, 2026/ })
    )
    await expect(
      canvas.getByRole("button", { name: /January 19th, 2026, selected/ })
    ).toBeInTheDocument()
  },
})

/**
 * Pick several separate dates, such as the days of a recurring shift. Click a date again to remove it.
 *
 * @summary to pick several separate dates, such as the days of a shift
 */
export const Multiple = meta.story({
  name: "Multiple",
  render: function MultipleRender() {
    const [dates, setDates] = useState<Date[] | undefined>([
      new Date(2026, 0, 15),
    ])
    return (
      <Calendar
        mode="multiple"
        selected={dates}
        onSelect={setDates}
        defaultMonth={new Date(2026, 0, 1)}
        className="rounded-lg border"
      />
    )
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: /January 22nd, 2026/ })
    )
    await expect(
      canvas.getByRole("button", { name: /January 15th, 2026, selected/ })
    ).toBeInTheDocument()
    await expect(
      canvas.getByRole("button", { name: /January 22nd, 2026, selected/ })
    ).toBeInTheDocument()
  },
})

/**
 * Jump across years quickly, such as for a date of birth: `captionLayout="dropdown"` adds month
 * and year dropdowns. Bound the years with `startMonth` and `endMonth`.
 *
 * @summary for dates far away, such as a date of birth
 */
export const DropdownCaption = meta.story({
  name: "Dropdown Caption",
  render: function DropdownCaptionRender() {
    const [date, setDate] = useState<Date | undefined>(new Date(2026, 0, 15))
    return (
      <Calendar
        mode="single"
        selected={date}
        onSelect={setDate}
        defaultMonth={new Date(2026, 0, 1)}
        captionLayout="dropdown"
        startMonth={new Date(1950, 0, 1)}
        endMonth={new Date(2030, 11, 1)}
        className="rounded-lg border"
      />
    )
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.selectOptions(
      canvas.getByRole("combobox", { name: /year/i }),
      "2027"
    )
    await expect(
      canvas.getByRole("grid", { name: /January 2027/ })
    ).toBeInTheDocument()
  },
})

/**
 * Planning tools that talk in week numbers, such as sprints or shift rotas: `showWeekNumber` adds
 * an ISO-style week column.
 *
 * @summary for planning tools that talk in week numbers, such as sprints
 */
export const WeekNumbers = meta.story({
  name: "Week Numbers",
  args: {
    mode: "single",
    showWeekNumber: true,
    defaultMonth: new Date(2026, 0, 1),
    className: "rounded-lg border",
  },
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
