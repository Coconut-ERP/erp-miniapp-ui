"use client"

import * as React from "react"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { cn } from "cn"
import type { ComposedFieldProps, ComposedItem } from "./shared"

/** One option of `RadioGroupField`. */
export type RadioGroupFieldItem<Value extends string = string> =
  ComposedItem<Value> & {
    /** Help text shown under the option label. */
    description?: React.ReactNode
  }

export type RadioGroupFieldProps<Value extends string = string> =
  ComposedFieldProps & {
    /** Options, rendered in this order. */
    items: readonly RadioGroupFieldItem<Value>[]
    /** Selected value, `null` for none. Use when controlled. */
    value?: Value | null
    /** Value selected on first render. Use when uncontrolled. */
    defaultValue?: Value | null
    /** Called with the new value when the user picks an option; never `null`, as a radio group cannot be cleared. */
    onValueChange?: (value: Value) => void
    /** Stacks the options (`vertical`, default) or puts them in a row (`horizontal`). */
    orientation?: "vertical" | "horizontal"
    /** Blocks changing the value. */
    disabled?: boolean
    /** Name of the hidden input submitted with a native form. */
    name?: string
    /** Called when focus leaves an option (RHF `field.onBlur`). */
    onBlur?: React.FocusEventHandler<HTMLDivElement>
    /** Ref to the input of the checked (or first) option, so `field.ref` / `focus()` focuses the group. */
    ref?: React.Ref<HTMLInputElement>
    /** Ids of extra elements that describe the group, such as a `FormField` description. */
    "aria-describedby"?: string
  }

/**
 * A radio group built from an `items` list, with an optional legend and help text.
 */
export function RadioGroupField<Value extends string = string>({
  items,
  value,
  defaultValue,
  onValueChange,
  orientation = "vertical",
  disabled,
  name,
  onBlur,
  ref,
  "aria-describedby": ariaDescribedBy,
  label,
  description,
  invalid,
  className,
  id,
}: RadioGroupFieldProps<Value>) {
  const generatedId = React.useId()
  const controlId = id ?? generatedId
  const legendId = label !== undefined ? `${controlId}-legend` : undefined
  const descriptionId =
    description !== undefined ? `${controlId}-description` : undefined
  const describedBy =
    [descriptionId, ariaDescribedBy].filter(Boolean).join(" ") || undefined
  const wrapped = label !== undefined || description !== undefined

  const group = (
    <RadioGroup
      id={controlId}
      value={value}
      defaultValue={defaultValue}
      onValueChange={
        onValueChange
          ? (next: Value | null) => next !== null && onValueChange(next)
          : undefined
      }
      disabled={disabled}
      name={name}
      inputRef={ref}
      onBlur={onBlur}
      aria-labelledby={legendId}
      aria-describedby={describedBy}
      aria-orientation={orientation}
      className={cn(
        orientation === "horizontal" && "flex flex-wrap gap-x-6",
        !wrapped && className
      )}
    >
      {items.map((item) => {
        const itemId = `${controlId}-${item.value}`
        return (
          <Field
            key={item.value}
            orientation="horizontal"
            // Field is w-full; in a row each option must shrink to its content or the row wraps
            className={orientation === "horizontal" ? "w-auto" : undefined}
            data-invalid={invalid || undefined}
            data-disabled={disabled || item.disabled || undefined}
          >
            <RadioGroupItem
              id={itemId}
              value={item.value}
              disabled={item.disabled}
              aria-invalid={invalid || undefined}
            />
            {item.description !== undefined ? (
              <FieldContent>
                <FieldLabel htmlFor={itemId}>{item.label}</FieldLabel>
                <FieldDescription>{item.description}</FieldDescription>
              </FieldContent>
            ) : (
              <FieldLabel htmlFor={itemId}>{item.label}</FieldLabel>
            )}
          </Field>
        )
      })}
    </RadioGroup>
  )

  if (!wrapped) return group
  return (
    <FieldSet className={className} data-invalid={invalid || undefined}>
      {label !== undefined && (
        <FieldLegend id={legendId} variant="label">
          {label}
        </FieldLegend>
      )}
      {group}
      {description !== undefined && (
        <FieldDescription id={descriptionId}>{description}</FieldDescription>
      )}
    </FieldSet>
  )
}
