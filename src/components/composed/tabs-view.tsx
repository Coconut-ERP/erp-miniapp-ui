"use client"

import * as React from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { ComposedItem } from "./shared"

/** One tab of `TabsView`: a trigger and, optionally, the panel it shows. */
export type TabsViewItem<Value extends string = string> =
  ComposedItem<Value> & {
    /** Panel shown while this tab is active; omit on every item for trigger-only tabs. */
    content?: React.ReactNode
  }

export type TabsViewProps<Value extends string = string> = {
  /** Tabs, rendered in this order. */
  items: readonly TabsViewItem<Value>[]
  /** Active tab. Use when controlled. */
  value?: Value
  /** Tab active on first render. Use when uncontrolled; defaults to the first enabled item. */
  defaultValue?: Value
  /** Called with the new value when the user switches tab. */
  onValueChange?: (value: Value) => void
  /** Look of the tab list: a filled bar (`default`) or an underline (`line`). */
  variant?: React.ComponentProps<typeof TabsList>["variant"]
  /** Classes for the root element. */
  className?: string
  /** Classes for the tab list. */
  listClassName?: string
}

/**
 * Tabs built from an `items` list. When no item has `content` it renders only the tab list, for
 * switching state or a URL param.
 */
export function TabsView<Value extends string = string>({
  items,
  value,
  defaultValue,
  onValueChange,
  variant,
  className,
  listClassName,
}: TabsViewProps<Value>) {
  return (
    <Tabs
      value={value}
      // an explicit default stops Base UI from picking one itself and reporting it through onValueChange
      defaultValue={
        value === undefined
          ? (defaultValue ?? items.find((item) => !item.disabled)?.value)
          : undefined
      }
      onValueChange={
        onValueChange ? (next) => onValueChange(next as Value) : undefined
      }
      className={className}
    >
      <TabsList variant={variant} className={listClassName}>
        {items.map((item) => (
          <TabsTrigger
            key={item.value}
            value={item.value}
            disabled={item.disabled}
          >
            {item.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {items.map(
        (item) =>
          item.content !== undefined && (
            <TabsContent key={item.value} value={item.value}>
              {item.content}
            </TabsContent>
          )
      )}
    </Tabs>
  )
}
