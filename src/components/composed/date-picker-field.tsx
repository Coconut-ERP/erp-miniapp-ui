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

export type DatePickerFieldProps = DateFieldProps & {
  /** Selected day as `"YYYY-MM-DD"`, `null` for none. Use when controlled. */
  value?: string | null
  /** Day selected on first render, as `"YYYY-MM-DD"`. Use when uncontrolled. */
  defaultValue?: string | null
  /** Called with the new day as `"YYYY-MM-DD"`, `null` when the user clears it. */
  onValueChange?: (value: string | null) => void
  /** Text shown while no day is selected. */
  placeholder?: string
  /** Name of the hidden input submitted with a native form. */
  name?: string
}

/**
 * Picks one day from a calendar, held as a `"YYYY-MM-DD"` string, with an optional label and help
 * text. The calendar opens in a popover, and below 768px in a bottom sheet.
 */
export function DatePickerField({
  value,
  defaultValue = null,
  onValueChange,
  min,
  max,
  locale,
  placeholder = "Pick a date",
  name,
  ...frame
}: DatePickerFieldProps) {
  const isMobile = useIsMobile()
  const [open, setOpen] = React.useState(false)
  const [current, setCurrent] = useFieldValue<string | null>(
    value,
    defaultValue,
    null,
    onValueChange
  )
  const date = parseIsoDate(current)
  const minDate = parseIsoDate(min)
  const maxDate = parseIsoDate(max)

  function pick(next: string | null) {
    if (next !== current) setCurrent(next)
    setOpen(false)
  }

  return (
    <DateFieldFrame
      {...frame}
      open={open}
      onOpenChange={setOpen}
      text={date?.toLocaleDateString(locale?.code ?? "en-US", {
        dateStyle: "medium",
      })}
      placeholder={placeholder}
      onClear={date && (() => pick(null))}
      inputs={
        name !== undefined && (
          <input
            type="hidden"
            name={name}
            value={date ? current! : ""}
            disabled={frame.disabled}
          />
        )
      }
    >
      <Calendar
        mode="single"
        required
        selected={date}
        onSelect={(next) => pick(toIsoDate(next))}
        defaultMonth={date}
        {...calendarRange(minDate, maxDate, date)}
        {...calendarCaptionProps(isMobile, locale)}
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
