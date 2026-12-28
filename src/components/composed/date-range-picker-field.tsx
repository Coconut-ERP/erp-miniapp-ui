"use client"

import * as React from "react"
import { Calendar } from "@/components/ui/calendar"
import { useIsMobile } from "@/hooks/use-mobile"
import {
  calendarCaptionProps,
  calendarRange,
} from "./internal/calendar-caption"
import {
  DateFieldFrame,
  type DateFieldProps,
} from "./internal/date-field-frame"
import { parseIsoDate, toIsoDate } from "./internal/iso-date"
import { useFieldValue } from "./internal/use-field-value"

/** A period of whole days, both ends included, as `"YYYY-MM-DD"` with `from` not after `to`. */
export type DateRangeValue = { from: string; to: string }

export type DateRangePickerFieldProps = DateFieldProps & {
  /** Selected period, `null` for none. Use when controlled. */
  value?: DateRangeValue | null
  /** Period selected on first render. Use when uncontrolled. */
  defaultValue?: DateRangeValue | null
  /** Called with the new period once both days are picked, `null` when the user clears it. */
  onValueChange?: (value: DateRangeValue | null) => void
  /** Text shown while no period is selected. */
  placeholder?: string
  /** Name of the hidden input that submits the first day with a native form. */
  fromName?: string
  /** Name of the hidden input that submits the last day with a native form. */
  toName?: string
}

/**
 * Picks a period from a calendar, held as two `"YYYY-MM-DD"` strings, with an optional label and
 * help text. The first day clicked starts the period and the second one ends it. The calendar opens
 * in a popover with two months, and below 768px in a bottom sheet with one.
 */
export function DateRangePickerField({
  value,
  defaultValue = null,
  onValueChange,
  min,
  max,
  locale,
  placeholder = "Pick a period",
  fromName,
  toName,
  ...frame
}: DateRangePickerFieldProps) {
  const isMobile = useIsMobile()
  const [open, setOpen] = React.useState(false)
  // the first day of a period whose last day is not picked yet, and the value it would replace
  const [started, setStarted] = React.useState<{ day: Date; over: string }>()
  const [month, setMonth] = React.useState<Date>()
  const [current, setCurrent] = useFieldValue<DateRangeValue | null>(
    value,
    defaultValue,
    null,
    onValueChange
  )
  const currentKey = `${current?.from}/${current?.to}`
  // a value set from outside meanwhile drops the draft
  const draft = started?.over === currentKey ? started.day : undefined
  const start = parseIsoDate(current?.from)
  const end = parseIsoDate(current?.to)
  const period =
    start && end && start <= end ? { from: start, to: end } : undefined
  const minDate = parseIsoDate(min)
  const maxDate = parseIsoDate(max)
  const range = calendarRange(minDate, maxDate, period?.from, period?.to)
  // with one month to show, day-picker would draw one of two and drop the next arrow
  const oneMonth =
    isMobile ||
    (range.startMonth.getFullYear() === range.endMonth.getFullYear() &&
      range.startMonth.getMonth() === range.endMonth.getMonth())

  function changeOpen(next: boolean) {
    setStarted(undefined)
    // on opening only, so the months do not jump while the popup fades out
    if (next) setMonth(undefined)
    setOpen(next)
  }

  function pick(next: DateRangeValue | null) {
    if (next?.from !== current?.from || next?.to !== current?.to) {
      setCurrent(next)
    }
    changeOpen(false)
  }

  return (
    <DateFieldFrame
      {...frame}
      open={open}
      onOpenChange={changeOpen}
      text={
        period &&
        new Intl.DateTimeFormat(locale?.code ?? "en-US", {
          dateStyle: "medium",
        }).formatRange(period.from, period.to)
      }
      placeholder={placeholder}
      onClear={period && (() => pick(null))}
      inputs={[
        [fromName, period && current!.from],
        [toName, period && current!.to],
      ].map(
        ([name, day], index) =>
          name !== undefined && (
            <input
              key={index}
              type="hidden"
              name={name}
              value={day ?? ""}
              disabled={frame.disabled}
            />
          )
      )}
    >
      <Calendar
        mode="range"
        required
        resetOnSelect
        selected={draft ? { from: draft, to: undefined } : period}
        onSelect={({ from, to }) => {
          if (from && to) pick({ from: toIsoDate(from), to: toIsoDate(to) })
          else if (from) setStarted({ day: from, over: currentKey })
        }}
        // controlled, as only then day-picker keeps two months in view at the end of the range
        month={month ?? period?.from ?? new Date()}
        onMonthChange={setMonth}
        {...range}
        {...calendarCaptionProps(isMobile, locale)}
        numberOfMonths={oneMonth ? 1 : 2}
        // two months would show the days around their boundary, and the selection on them, twice
        showOutsideDays={oneMonth}
        disabled={[
          ...(minDate ? [{ before: minDate }] : []),
          ...(maxDate ? [{ after: maxDate }] : []),
        ]}
        // the same height every month, so the arrows do not move while the user pages
        fixedWeeks
        locale={locale}
        className={
          isMobile
            ? "mx-auto w-full max-w-sm bg-transparent p-0 [--cell-size:--spacing(9)]"
            : undefined
        }
      />
    </DateFieldFrame>
  )
}
