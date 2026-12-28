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
import { useIsMobile } from "@/hooks/use-mobile"
import { ComboboxSheet, ComboboxSheetTrigger } from "./internal/combobox-sheet"
import { FieldLabelContext } from "./internal/field-label-context"
import { useFieldValue } from "./internal/use-field-value"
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
    /** Heading of the bottom sheet below 768px. Defaults to the first of `label`, the `FormField` label, `placeholder` and `searchLabel`. */
    sheetTitle?: React.ReactNode
    /** Fixed height of the bottom sheet below 768px: `"full"` or a CSS height such as `"60dvh"`. Defaults to `--sheet-max-height`. */
    sheetHeight?: "full" | (string & {})
    /** Name and placeholder of the search box in the bottom sheet. */
    searchLabel?: string
    /** Text of the button in the bottom sheet that removes all values. */
    clearLabel?: string
    /** Text of the button that closes the bottom sheet. */
    doneLabel?: string
    /** Accessible name of the X button of a full bottom sheet. */
    closeLabel?: string
    /** Accessible name of the button that removes a chip, given the label of its item. */
    removeLabel?: (label: string) => string
  }

const NONE: never[] = []

/**
 * Picks several values from an `items` list by typing; chosen values show as removable chips.
 * Below 768px it opens a bottom sheet with a search box and the list, which stays open while picking.
 */
export function MultiSelect<Value extends string = string>({
  items,
  value,
  defaultValue = [],
  onValueChange,
  placeholder,
  emptyText = "No results.",
  disabled,
  name,
  sheetTitle,
  sheetHeight,
  searchLabel = "Search",
  clearLabel = "Clear",
  doneLabel = "Done",
  closeLabel = "Close",
  removeLabel = (text) => `Remove ${text}`,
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
  const formLabel = React.useContext(FieldLabelContext)
  const wrapped = label !== undefined || description !== undefined
  const anchor = useComboboxAnchor()
  const labelOf = useItemLabels(items)
  const disabledValues = new Set(
    items.filter((item) => item.disabled).map((item) => item.value as string)
  )

  const isMobile = useIsMobile()
  const [open, setOpen] = React.useState(false)
  const [current, setCurrent] = useFieldValue<readonly Value[]>(
    value,
    defaultValue,
    NONE,
    onValueChange && ((next) => onValueChange([...next]))
  )

  const controlProps = {
    id: controlId,
    ref,
    onBlur,
    placeholder,
    disabled,
    "aria-invalid": invalid || undefined,
    "aria-describedby": describedBy,
  }
  const chips = (input: React.ReactNode) => (
    <ComboboxChips ref={anchor} className={wrapped ? undefined : className}>
      <ComboboxValue>
        {(values: Value[]) =>
          values.map((selected) => (
            <ComboboxChip
              key={selected}
              removeLabel={removeLabel(labelOf(selected))}
            >
              {labelOf(selected)}
            </ComboboxChip>
          ))
        }
      </ComboboxValue>
      {input}
    </ComboboxChips>
  )
  const list = (
    <>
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
    </>
  )

  const multiSelect = (
    <Combobox<Value, true>
      // see ComboboxField
      key={isMobile ? "sheet" : "popup"}
      inline={isMobile}
      open={open}
      onOpenChange={(next) => setOpen(next)}
      multiple
      items={items.map((item) => item.value)}
      value={current}
      onValueChange={(next) => setCurrent(next)}
      itemToStringLabel={labelOf}
      disabled={disabled}
      name={name}
    >
      {isMobile ? (
        <ComboboxSheet
          open={open}
          onOpenChange={setOpen}
          fieldId={controlId}
          title={sheetTitle ?? label ?? formLabel ?? placeholder ?? searchLabel}
          searchLabel={searchLabel}
          clearLabel={clearLabel}
          onClear={current.length > 0 ? () => setCurrent([]) : undefined}
          doneLabel={doneLabel}
          closeLabel={closeLabel}
          sheetHeight={sheetHeight}
          field={chips(
            <ComboboxSheetTrigger
              {...controlProps}
              open={open}
              // as tall as the box, so a tap between the chips and the border opens the sheet too
              className="-my-1.5 min-h-8.5 min-w-16 flex-1 bg-transparent text-base outline-none"
            />
          )}
        >
          {list}
        </ComboboxSheet>
      ) : (
        <>
          {chips(<ComboboxChipsInput {...controlProps} />)}
          <ComboboxContent anchor={anchor}>{list}</ComboboxContent>
        </>
      )}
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
