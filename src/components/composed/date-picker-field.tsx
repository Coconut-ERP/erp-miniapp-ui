"use client"

import * as React from "react"
import { cn } from "cn"
import { CalendarIcon } from "lucide-react"
import type { Locale } from "react-day-picker"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { DrawerTrigger } from "@/components/ui/drawer"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { useIsMobile } from "@/hooks/use-mobile"
import { FieldLabelContext } from "./internal/field-label-context"
import { FieldSheet } from "./internal/field-sheet"
import { parseIsoDate, toIsoDate } from "./internal/iso-date"
import { useFieldValue } from "./internal/use-field-value"
import { returnFocusOnClose } from "./internal/return-focus"
import type { ComposedFieldProps } from "./shared"

export type DatePickerFieldProps = ComposedFieldProps & {
  /** Selected day as `"YYYY-MM-DD"`, `null` for none. Use when controlled. */
  value?: string | null
  /** Day selected on first render, as `"YYYY-MM-DD"`. Use when uncontrolled. */
  defaultValue?: string | null
  /** Called with the new day as `"YYYY-MM-DD"`, `null` when the user clears it. */
  onValueChange?: (value: string | null) => void
  /** First day that can be picked, as `"YYYY-MM-DD"`. */
  min?: string
  /** Last day that can be picked, as `"YYYY-MM-DD"`. */
  max?: string
  /** Language of the calendar and of the shown date, from `react-day-picker/locale`. Defaults to US English. */
  locale?: Locale
  /** Text shown while no day is selected. */
  placeholder?: string
  /** Blocks opening the calendar and changing the value. */
  disabled?: boolean
  /** Name of the hidden input submitted with a native form. */
  name?: string
  /** Called when focus leaves the button and its calendar (RHF `field.onBlur`). */
  onBlur?: React.FocusEventHandler<HTMLElement>
  /** Ref to the button, so `field.ref` / `focus()` focuses the date picker. */
  ref?: React.Ref<HTMLButtonElement>
  /** Ids of extra elements that describe the date picker, such as a `FormField` description. */
  "aria-describedby"?: string
  /** Heading of the bottom sheet below 768px. Defaults to the first of `label`, the `FormField` label and `placeholder`. */
  sheetTitle?: React.ReactNode
  /** Fixed height of the bottom sheet below 768px: `"full"` or a CSS height such as `"60dvh"`. By default it fits the calendar. */
  sheetHeight?: "full" | (string & {})
  /** Text of the button that clears the value. */
  clearLabel?: string
  /** Accessible name of the X button of the bottom sheet. */
  closeLabel?: string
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
  disabled,
  name,
  sheetTitle,
  sheetHeight,
  clearLabel = "Clear",
  closeLabel = "Close",
  onBlur,
  ref,
  "aria-describedby": ariaDescribedBy,
  label,
  description,
  invalid,
  className,
  id,
}: DatePickerFieldProps) {
  const generatedId = React.useId()
  const controlId = id ?? generatedId
  const valueId = `${controlId}-value`
  const descriptionId = description ? `${controlId}-description` : undefined
  const formLabel = React.useContext(FieldLabelContext)
  const title = label ?? formLabel ?? placeholder
  const wrapped = label !== undefined || description !== undefined
  const isMobile = useIsMobile()
  const [open, setOpen] = React.useState(false)
  const calendarRef = React.useRef<HTMLDivElement>(null)
  const [current, setCurrent] = useFieldValue<string | null>(
    value,
    defaultValue,
    null,
    onValueChange
  )
  const date = parseIsoDate(current)
  const minDate = parseIsoDate(min)
  const maxDate = parseIsoDate(max)

  const selectedDay = () =>
    calendarRef.current?.querySelector<HTMLElement>("td button[tabindex='0']")

  function pick(next: string | null) {
    if (next !== current) setCurrent(next)
    setOpen(false)
  }

  const trigger = (
    <Button
      id={controlId}
      ref={ref}
      variant="outline"
      disabled={disabled}
      aria-invalid={invalid || undefined}
      // a <label> replaces the button's own text, so the shown date is read as its description
      aria-describedby={[valueId, descriptionId, ariaDescribedBy]
        .filter(Boolean)
        .join(" ")}
      onBlur={(event) => {
        // focus moving into the calendar is not leaving the field
        if (!open) onBlur?.(event)
      }}
      className={cn(
        "justify-between text-base font-normal md:text-sm",
        wrapped ? "w-full" : className
      )}
    >
      <span
        id={valueId}
        // on the background of an open button the muted color has too little contrast
        className={cn("truncate", !date && !open && "text-muted-foreground")}
      >
        {date
          ? date.toLocaleDateString(locale?.code ?? "en-US", {
              dateStyle: "medium",
            })
          : placeholder}
      </span>
      <CalendarIcon className="text-muted-foreground" />
    </Button>
  )
  const calendar = (
    <Calendar
      mode="single"
      required
      selected={date}
      onSelect={(next) => pick(toIsoDate(next))}
      defaultMonth={date}
      startMonth={minDate}
      endMonth={maxDate}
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
  )

  const picker = (
    <>
      {isMobile ? (
        <FieldSheet
          open={open}
          onOpenChange={setOpen}
          fieldId={controlId}
          title={sheetTitle ?? title}
          clearLabel={clearLabel}
          onClear={date && (() => pick(null))}
          closeLabel={closeLabel}
          sheetHeight={sheetHeight}
          initialFocus={selectedDay}
          field={<DrawerTrigger id={controlId} render={trigger} />}
        >
          <div
            ref={calendarRef}
            data-slot="date-picker-sheet-body"
            className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4"
          >
            {calendar}
          </div>
        </FieldSheet>
      ) : (
        <Popover
          open={open}
          onOpenChange={(next) => setOpen(next)}
          onOpenChangeComplete={returnFocusOnClose(controlId)}
        >
          <PopoverTrigger render={trigger} />
          <PopoverContent
            align="start"
            aria-label={typeof title === "string" ? title : placeholder}
            className="w-auto gap-0 p-0"
            initialFocus={selectedDay}
            // the bubbling event does not arrive when a press outside closes the popup
            onBlurCapture={(event) => {
              const to = event.relatedTarget
              if (
                to &&
                to.id !== controlId &&
                !event.currentTarget.contains(to)
              ) {
                onBlur?.(event)
              }
            }}
          >
            <div ref={calendarRef}>{calendar}</div>
            {date && (
              <div className="grid px-3 pb-3">
                <Button variant="outline" onClick={() => pick(null)}>
                  {clearLabel}
                </Button>
              </div>
            )}
          </PopoverContent>
        </Popover>
      )}
      {name !== undefined && (
        <input
          type="hidden"
          name={name}
          value={date ? current! : ""}
          disabled={disabled}
        />
      )}
    </>
  )

  if (!wrapped) return picker
  return (
    <Field
      className={className}
      data-invalid={invalid || undefined}
      data-disabled={disabled || undefined}
    >
      {label !== undefined && (
        <FieldLabel htmlFor={controlId}>{label}</FieldLabel>
      )}
      {picker}
      {description !== undefined && (
        <FieldDescription id={descriptionId}>{description}</FieldDescription>
      )}
    </Field>
  )
}
