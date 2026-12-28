"use client"

import * as React from "react"
import { cn } from "cn"
import { CalendarIcon } from "lucide-react"
import type { Locale } from "react-day-picker"
import { Button } from "@/components/ui/button"
import { DrawerTrigger } from "@/components/ui/drawer"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { useIsMobile } from "@/hooks/use-mobile"
import type { ComposedFieldProps } from "../shared"
import { FieldLabelContext } from "./field-label-context"
import { FieldSheet } from "./field-sheet"
import { returnFocusOnClose } from "./return-focus"

/** Props that every date field has. */
export type DateFieldProps = ComposedFieldProps & {
  /** First day that can be picked, as `"YYYY-MM-DD"`. */
  min?: string
  /** Last day that can be picked, as `"YYYY-MM-DD"`. */
  max?: string
  /** Language of the calendar and of the shown date, from `react-day-picker/locale`. Defaults to US English. */
  locale?: Locale
  /** Blocks opening the calendar and changing the value. */
  disabled?: boolean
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

/** The closed field of a date picker, with its popover (a bottom sheet below 768px) around the calendar. */
export function DateFieldFrame({
  open,
  onOpenChange,
  text,
  placeholder,
  onClear,
  inputs,
  children,
  disabled,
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
}: Omit<DateFieldProps, "min" | "max" | "locale"> & {
  open: boolean
  onOpenChange: (open: boolean) => void
  /** The value as shown on the button, `undefined` while empty. */
  text: string | undefined
  placeholder: string
  /** Shows the clear button when set. */
  onClear: (() => void) | undefined
  /** Hidden inputs for a native form. */
  inputs: React.ReactNode
  /** The calendar. */
  children: React.ReactNode
}) {
  const generatedId = React.useId()
  const controlId = id ?? generatedId
  const valueId = `${controlId}-value`
  const descriptionId = description ? `${controlId}-description` : undefined
  const formLabel = React.useContext(FieldLabelContext)
  const title = label ?? formLabel ?? placeholder
  const wrapped = label !== undefined || description !== undefined
  const isMobile = useIsMobile()
  const calendarRef = React.useRef<HTMLDivElement>(null)
  const menuPressRef = React.useRef(false)

  const selectedDay = () =>
    calendarRef.current?.querySelector<HTMLElement>("td button[tabindex='0']")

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
        className={cn(
          "truncate",
          text === undefined && !open && "text-muted-foreground"
        )}
      >
        {text ?? placeholder}
      </span>
      <CalendarIcon className="text-muted-foreground" />
    </Button>
  )
  const picker = (
    <>
      {isMobile ? (
        <FieldSheet
          open={open}
          onOpenChange={onOpenChange}
          fieldId={controlId}
          title={sheetTitle ?? title}
          clearLabel={clearLabel}
          onClear={onClear}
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
            {children}
          </div>
        </FieldSheet>
      ) : (
        <Popover
          open={open}
          onOpenChange={(next, details) => {
            // closing a month or year list removes its backdrop, so that click looks like an outside one
            if (menuPressRef.current && details.reason === "outside-press") {
              details.cancel()
            } else onOpenChange(next)
          }}
          onOpenChangeComplete={returnFocusOnClose(controlId)}
        >
          <PopoverTrigger render={trigger} />
          <PopoverContent
            align="start"
            aria-label={typeof title === "string" ? title : placeholder}
            className="w-auto gap-0 p-0"
            initialFocus={selectedDay}
            onPointerDownCapture={() => {
              if (!document.querySelector("[data-calendar-menu][data-open]")) {
                return
              }
              menuPressRef.current = true
              window.addEventListener(
                "click",
                () => setTimeout(() => (menuPressRef.current = false)),
                { capture: true, once: true }
              )
              // a drag ends without a click, so the next press clears the flag too
              window.addEventListener(
                "pointerdown",
                () => (menuPressRef.current = false),
                { capture: true, once: true }
              )
            }}
            // the bubbling event does not arrive when a press outside closes the popup
            onBlurCapture={(event) => {
              const to = event.relatedTarget
              // the month and year lists are in their own portal, outside this popup
              if (
                to &&
                to.id !== controlId &&
                event.currentTarget.contains(event.target) &&
                !event.currentTarget.contains(to) &&
                !to.closest("[data-calendar-menu]")
              ) {
                onBlur?.(event)
              }
            }}
          >
            <div ref={calendarRef}>{children}</div>
            {onClear && (
              <div className="grid px-3 pb-3">
                <Button variant="outline" onClick={onClear}>
                  {clearLabel}
                </Button>
              </div>
            )}
          </PopoverContent>
        </Popover>
      )}
      {inputs}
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
