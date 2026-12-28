"use client"

import * as React from "react"
import { cn } from "cn"
import { ChevronDownIcon } from "lucide-react"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import { Spinner } from "@/components/ui/spinner"
import { useIsMobile } from "@/hooks/use-mobile"
import { ComboboxSheet, ComboboxSheetTrigger } from "./internal/combobox-sheet"
import { FieldLabelContext } from "./internal/field-label-context"
import { useFieldValue } from "./internal/use-field-value"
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
    /** Heading of the bottom sheet below 768px. Defaults to the first of `label`, the `FormField` label, `placeholder` and `searchLabel`. */
    sheetTitle?: React.ReactNode
    /** Fixed height of the bottom sheet below 768px: `"full"` or a CSS height such as `"60dvh"`. Defaults to `--sheet-max-height`. */
    sheetHeight?: "full" | (string & {})
    /** Name and placeholder of the search box in the bottom sheet. */
    searchLabel?: string
    /** Text of the button in the bottom sheet that clears the value. */
    clearLabel?: string
    /** Accessible name of the X button of the bottom sheet. */
    closeLabel?: string
    /** Renders the content of one option; defaults to `item.label`. */
    renderItem?: (item: ComposedTextItem<Value>) => React.ReactNode
  }

/**
 * A text input that filters an `items` list to pick one value, with an optional label and help text.
 * Below 768px it opens a bottom sheet with a search box and the list.
 */
export function ComboboxField<Value extends string = string>({
  items,
  value,
  defaultValue = null,
  onValueChange,
  onInputValueChange,
  loading,
  placeholder,
  emptyText = "No results.",
  disabled,
  name,
  renderItem,
  sheetTitle,
  sheetHeight,
  searchLabel = "Search",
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
}: ComboboxFieldProps<Value>) {
  const generatedId = React.useId()
  const controlId = id ?? generatedId
  const descriptionId = description ? `${controlId}-description` : undefined
  const describedBy =
    [descriptionId, ariaDescribedBy].filter(Boolean).join(" ") || undefined
  const formLabel = React.useContext(FieldLabelContext)
  const wrapped = label !== undefined || description !== undefined
  const labelOf = useItemLabels(items)
  const byValue = new Map(items.map((item) => [item.value as string, item]))

  const isMobile = useIsMobile()
  const [open, setOpen] = React.useState(false)
  const [current, setCurrent] = useFieldValue<Value | null>(
    value,
    defaultValue,
    null,
    onValueChange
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
  const controlClass = wrapped ? "w-full" : className
  const list = (
    <>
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
    </>
  )

  const combobox = (
    <Combobox<Value>
      // the two sizes use the input for different things: the value, or only the search
      key={isMobile ? "sheet" : "popup"}
      inline={isMobile}
      open={open}
      onOpenChange={(next) => setOpen(next)}
      items={loading ? [] : items.map((item) => item.value)}
      value={current}
      onValueChange={(next) => setCurrent(next)}
      onInputValueChange={
        onInputValueChange && ((text) => onInputValueChange(text))
      }
      filter={onInputValueChange ? null : undefined}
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
          onClear={
            current === null || current === ""
              ? undefined
              : () => {
                  setCurrent(null)
                  setOpen(false)
                }
          }
          closeLabel={closeLabel}
          sheetHeight={sheetHeight}
          field={
            <InputGroup className={cn("w-auto", controlClass)}>
              <ComboboxSheetTrigger
                {...controlProps}
                open={open}
                value={current === null ? "" : labelOf(current)}
                className="truncate pr-9!"
                render={<InputGroupInput />}
              />
              <InputGroupAddon
                align="inline-end"
                className="pointer-events-none absolute right-0"
              >
                <ChevronDownIcon />
              </InputGroupAddon>
            </InputGroup>
          }
        >
          {list}
        </ComboboxSheet>
      ) : (
        <>
          <ComboboxInput {...controlProps} className={controlClass} />
          <ComboboxContent>{list}</ComboboxContent>
        </>
      )}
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
