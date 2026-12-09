"use client"

import * as React from "react"
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
  useComboboxAnchor,
} from "@/components/ui/combobox"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { useItemLabels } from "./internal/use-item-labels"
import type { ComposedFieldProps, ComposedTextItem } from "./shared"

export type MultiSelectProps<Value extends string = string> =
  ComposedFieldProps & {
    /** Options of the list, rendered in this order. */
    items: readonly ComposedTextItem<Value>[]
    /** Selected values. Use when controlled. */
    value?: readonly Value[]
    /** Values selected on first render. Use when uncontrolled. */
    defaultValue?: readonly Value[]
    /** Called with all selected values when the user adds or removes one. */
    onValueChange?: (value: Value[]) => void
    /** Text shown in the input while nothing is typed. */
    placeholder?: string
    /** Text shown when no item matches. */
    emptyText?: React.ReactNode
    /** Blocks typing, adding and removing values. */
    disabled?: boolean
    /** Name of the hidden inputs submitted with a native form. */
    name?: string
    /** Called when the text input loses focus (RHF `field.onBlur`). */
    onBlur?: React.FocusEventHandler<HTMLInputElement>
    /** Ref to the text input, so `field.ref` / `focus()` focuses the multi-select. */
    ref?: React.Ref<HTMLInputElement>
    /** Ids of extra elements that describe the multi-select, such as a `FormField` description. */
    "aria-describedby"?: string
  }

/**
 * Picks several values from an `items` list by typing; chosen values show as removable chips.
 */
export function MultiSelect<Value extends string = string>({
  items,
  value,
  defaultValue,
  onValueChange,
  placeholder,
  emptyText = "No results.",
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
}: MultiSelectProps<Value>) {
  const generatedId = React.useId()
  const controlId = id ?? generatedId
  const descriptionId = description ? `${controlId}-description` : undefined
  const describedBy =
    [descriptionId, ariaDescribedBy].filter(Boolean).join(" ") || undefined
  const wrapped = label !== undefined || description !== undefined
  const anchor = useComboboxAnchor()
  const labelOf = useItemLabels(items)
  const disabledValues = new Set(
    items.filter((item) => item.disabled).map((item) => item.value as string)
  )

  const multiSelect = (
    <Combobox<Value, true>
      multiple
      items={items.map((item) => item.value)}
      value={value}
      defaultValue={defaultValue}
      onValueChange={(next) => onValueChange?.(next)}
      itemToStringLabel={labelOf}
      disabled={disabled}
      name={name}
    >
      <ComboboxChips ref={anchor} className={wrapped ? undefined : className}>
        <ComboboxValue>
          {(values: Value[]) =>
            values.map((selected) => (
              <ComboboxChip
                key={selected}
                removeLabel={`Remove ${labelOf(selected)}`}
              >
                {labelOf(selected)}
              </ComboboxChip>
            ))
          }
        </ComboboxValue>
        <ComboboxChipsInput
          id={controlId}
          ref={ref}
          onBlur={onBlur}
          placeholder={placeholder}
          disabled={disabled}
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
        />
      </ComboboxChips>
      <ComboboxContent anchor={anchor}>
        <ComboboxEmpty>{emptyText}</ComboboxEmpty>
        <ComboboxList>
          {(itemValue: Value) => (
            <ComboboxItem
              key={itemValue}
              value={itemValue}
              disabled={disabledValues.has(itemValue)}
            >
              {labelOf(itemValue)}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )

  if (!wrapped) return multiSelect
  return (
    <Field
      className={className}
      data-invalid={invalid || undefined}
      data-disabled={disabled || undefined}
    >
      {label !== undefined && (
        <FieldLabel htmlFor={controlId}>{label}</FieldLabel>
      )}
      {multiSelect}
      {description !== undefined && (
        <FieldDescription id={descriptionId}>{description}</FieldDescription>
      )}
    </Field>
  )
}
