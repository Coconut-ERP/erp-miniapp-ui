"use client"

import * as React from "react"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Spinner } from "@/components/ui/spinner"
import { useItemLabels } from "./internal/use-item-labels"
import type { ComposedFieldProps, ComposedTextItem } from "./shared"

export type ComboboxFieldProps<Value extends string = string> =
  ComposedFieldProps & {
    /** Options of the list, rendered in this order. May change over time, such as async search results. */
    items: readonly ComposedTextItem<Value>[]
    /** Selected value. Use when controlled. */
    value?: Value | null
    /** Value selected on first render. Use when uncontrolled. */
    defaultValue?: Value | null
    /** Called with the new value when the user picks or clears an item. */
    onValueChange?: (value: Value | null) => void
    /** Called with the typed text. When set, `items` is shown as is: filter it yourself, such as with a server search. */
    onInputValueChange?: (inputValue: string) => void
    /** Shows a spinner in place of the list, such as while a search runs. */
    loading?: boolean
    /** Text shown in the input while nothing is typed or selected. */
    placeholder?: string
    /** Text shown when no item matches. */
    emptyText?: React.ReactNode
    /** Blocks typing and changing the value. */
    disabled?: boolean
    /** Name of the hidden input submitted with a native form. */
    name?: string
    /** Called when the input loses focus (RHF `field.onBlur`). */
    onBlur?: React.FocusEventHandler<HTMLInputElement>
    /** Ref to the text input, so `field.ref` / `focus()` focuses the combobox. */
    ref?: React.Ref<HTMLInputElement>
    /** Ids of extra elements that describe the combobox, such as a `FormField` description. */
    "aria-describedby"?: string
    /** Renders the content of one option; defaults to `item.label`. */
    renderItem?: (item: ComposedTextItem<Value>) => React.ReactNode
  }

/**
 * A text input that filters an `items` list to pick one value, with an optional label and help text.
 */
export function ComboboxField<Value extends string = string>({
  items,
  value,
  defaultValue,
  onValueChange,
  onInputValueChange,
  loading,
  placeholder,
  emptyText = "No results.",
  disabled,
  name,
  renderItem,
  onBlur,
  ref,
  "aria-describedby": ariaDescribedBy,
  label,
  description,
  invalid,
  className,
  id,
}: ComboboxFieldProps<Value>) {
  const generatedId = React.useId()
  const controlId = id ?? generatedId
  const descriptionId = description ? `${controlId}-description` : undefined
  const describedBy =
    [descriptionId, ariaDescribedBy].filter(Boolean).join(" ") || undefined
  const wrapped = label !== undefined || description !== undefined
  const labelOf = useItemLabels(items)
  const byValue = new Map(items.map((item) => [item.value as string, item]))

  const combobox = (
    <Combobox<Value>
      items={loading ? [] : items.map((item) => item.value)}
      value={value}
      defaultValue={defaultValue}
      onValueChange={(next) => onValueChange?.(next)}
      onInputValueChange={
        onInputValueChange && ((text) => onInputValueChange(text))
      }
      filter={onInputValueChange ? null : undefined}
      itemToStringLabel={labelOf}
      disabled={disabled}
      name={name}
    >
      <ComboboxInput
        id={controlId}
        ref={ref}
        onBlur={onBlur}
        placeholder={placeholder}
        disabled={disabled}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        className={wrapped ? "w-full" : className}
      />
      <ComboboxContent>
        <ComboboxEmpty>{loading ? <Spinner /> : emptyText}</ComboboxEmpty>
        <ComboboxList>
          {(itemValue: Value) => {
            const item = byValue.get(itemValue)!
            return (
              <ComboboxItem
                key={itemValue}
                value={itemValue}
                disabled={item.disabled}
              >
                {renderItem ? renderItem(item) : item.label}
              </ComboboxItem>
            )
          }}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )

  if (!wrapped) return combobox
  return (
    <Field
      className={className}
      data-invalid={invalid || undefined}
      data-disabled={disabled || undefined}
    >
      {label !== undefined && (
        <FieldLabel htmlFor={controlId}>{label}</FieldLabel>
      )}
      {combobox}
      {description !== undefined && (
        <FieldDescription id={descriptionId}>{description}</FieldDescription>
      )}
    </Field>
  )
}
