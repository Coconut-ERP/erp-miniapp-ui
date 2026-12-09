"use client"

import * as React from "react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { toSelectionProps } from "./internal/selection"
import type { ComposedSelectionProps } from "./shared"

/** One section of `AccordionView`: a heading and the content it expands. */
export type AccordionViewItem<Value extends string = string> = {
  /** Value reported by `onValueChange` while this section is open. */
  value: Value
  /** Heading of the trigger. */
  label: React.ReactNode
  /** Content shown while the section is open. */
  content: React.ReactNode
  /** Shows the section but blocks opening it. */
  disabled?: boolean
}

export type AccordionViewProps<Value extends string = string> =
  ComposedSelectionProps<Value> & {
    /** Sections, rendered in this order. */
    items: readonly AccordionViewItem<Value>[]
    /** Classes for the root element. */
    className?: string
  }

/**
 * An accordion built from an `items` list; one open section, or several with `multiple`.
 */
export function AccordionView<Value extends string = string>(
  props: AccordionViewProps<Value>
) {
  const { items, className } = props
  const { value, defaultValue, ...selection } = toSelectionProps(props)
  return (
    <Accordion
      {...selection}
      // Base UI types the accordion value as a mutable array
      value={value && [...value]}
      defaultValue={defaultValue && [...defaultValue]}
      className={className}
    >
      {items.map((item) => (
        <AccordionItem
          key={item.value}
          value={item.value}
          disabled={item.disabled}
        >
          <AccordionTrigger>{item.label}</AccordionTrigger>
          <AccordionContent>{item.content}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
