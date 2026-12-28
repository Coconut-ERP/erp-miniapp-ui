"use client"

import * as React from "react"
import { cn } from "cn"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { FieldLabelContext } from "./internal/field-label-context"
import { returnFocusOnClose } from "./internal/return-focus"
import type { ComposedFieldProps, ComposedItem } from "./shared"

export type SelectFieldProps<Value extends string = string> =
  ComposedFieldProps & {
    /** Options of the list, rendered in this order. */
    items: readonly ComposedItem<Value>[]
    /** Selected value. Use when controlled. */
    value?: Value | null
    /** Value selected on first render. Use when uncontrolled. */
    defaultValue?: Value | null
    /** Called with the new value when the user picks an item. */
    onValueChange?: (value: Value | null) => void
    /** Text shown in the trigger while nothing is selected. */
    placeholder?: React.ReactNode
    /** Blocks opening the list and changing the value. */
    disabled?: boolean
    /** Name of the hidden input submitted with a native form. */
    name?: string
    /** Called when focus leaves the trigger and its list (RHF `field.onBlur`). */
    onBlur?: React.FocusEventHandler<HTMLButtonElement>
    /** Ref to the trigger button, so `field.ref` / `focus()` focuses the select. */
    ref?: React.Ref<HTMLButtonElement>
    /** Ids of extra elements that describe the select, such as a `FormField` description. */
    "aria-describedby"?: string
    /** Heading of the bottom sheet below 768px. Defaults to the first of `label`, the `FormField` label and `placeholder`. */
    sheetTitle?: React.ReactNode
    /** Fixed height of the bottom sheet below 768px: `"full"` or a CSS height such as `"60dvh"`. By default it fits its content, up to `--sheet-max-height`. */
    sheetHeight?: "full" | (string & {})
    /** Accessible name of the X button of the bottom sheet. */
    closeLabel?: string
    /** Renders the content of one option; defaults to `item.label`. */
    renderItem?: (item: ComposedItem<Value>) => React.ReactNode
  }

/**
 * A select built from an `items` list, with an optional label and help text. Below 768px the list
 * opens as a bottom sheet.
 */
export function SelectField<Value extends string = string>({
  items,
  value,
  defaultValue,
  onValueChange,
  placeholder,
  disabled,
  name,
  renderItem,
  sheetTitle,
  sheetHeight,
  closeLabel,
  onBlur,
  ref,
  "aria-describedby": ariaDescribedBy,
  label,
  description,
  invalid,
  className,
  id,
}: SelectFieldProps<Value>) {
  const generatedId = React.useId()
  const controlId = id ?? generatedId
  const descriptionId = description ? `${controlId}-description` : undefined
  const describedBy =
    [descriptionId, ariaDescribedBy].filter(Boolean).join(" ") || undefined
  const formLabel = React.useContext(FieldLabelContext)
  const openRef = React.useRef(false)
  const wrapped = label !== undefined || description !== undefined

  const select = (
    <Select
      items={items}
      value={value}
      defaultValue={defaultValue}
      onValueChange={onValueChange}
      onOpenChange={(open) => {
        openRef.current = open
      }}
      onOpenChangeComplete={returnFocusOnClose(controlId)}
      disabled={disabled}
      name={name}
    >
      <SelectTrigger
        id={controlId}
        ref={ref}
        onBlur={(event) => {
          // focus moving into the list is not leaving the field
          if (!openRef.current) onBlur?.(event)
        }}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        // the size of a text input: 16px on small screens
        className={cn("text-base md:text-sm", wrapped ? "w-full" : className)}
      >
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent
        mobile="sheet"
        sheetTitle={sheetTitle ?? label ?? formLabel ?? placeholder}
        sheetHeight={sheetHeight}
        closeLabel={closeLabel}
        onBlur={(event) => {
          // Tab or a press on another field leaves without going back to the trigger
          const to = event.relatedTarget
          if (to && to.id !== controlId && !event.currentTarget.contains(to)) {
            onBlur?.(event as unknown as React.FocusEvent<HTMLButtonElement>)
          }
        }}
      >
        {items.map((item) => (
          <SelectItem
            key={item.value}
            value={item.value}
            disabled={item.disabled}
          >
            {renderItem ? renderItem(item) : item.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )

  if (!wrapped) return select
  return (
    <Field
      className={className}
      data-invalid={invalid || undefined}
      data-disabled={disabled || undefined}
    >
      {label !== undefined && (
        <FieldLabel htmlFor={controlId}>{label}</FieldLabel>
      )}
      {select}
      {description !== undefined && (
        <FieldDescription id={descriptionId}>{description}</FieldDescription>
      )}
    </Field>
  )
}
