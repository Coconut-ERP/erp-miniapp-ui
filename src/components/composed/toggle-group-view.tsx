"use client"

import * as React from "react"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { toSelectionProps } from "./internal/selection"
import type { ComposedItem, ComposedSelectionProps } from "./shared"

/** One button of `ToggleGroupView`. */
export type ToggleGroupViewItem<Value extends string = string> =
  ComposedItem<Value> & {
    /** Icon shown before the label. */
    icon?: React.ReactNode
  }

export type ToggleGroupViewProps<Value extends string = string> =
  ComposedSelectionProps<Value> & {
    /** Buttons, rendered in this order. */
    items: readonly ToggleGroupViewItem<Value>[]
    /** Look of every button: plain (`default`) or bordered (`outline`). */
    variant?: React.ComponentProps<typeof ToggleGroup>["variant"]
    /** Size of every button. */
    size?: React.ComponentProps<typeof ToggleGroup>["size"]
    /** Shows only the icons; each text `label` becomes the button's `aria-label` (a non-text label stays visible). */
    hideLabel?: boolean
    /** Blocks pressing every button. */
    disabled?: boolean
    /** Accessible name of the group, such as "Text alignment". */
    "aria-label"?: string
    /** Classes for the root element. */
    className?: string
  }

/**
 * A toggle group built from an `items` list; one pressed value, or a list with `multiple`.
 */
export function ToggleGroupView<Value extends string = string>(
  props: ToggleGroupViewProps<Value>
) {
  const {
    items,
    variant,
    size,
    hideLabel,
    disabled,
    className,
    "aria-label": ariaLabel,
  } = props
  return (
    <ToggleGroup
      {...toSelectionProps(props)}
      variant={variant}
      size={size}
      disabled={disabled}
      aria-label={ariaLabel}
      className={className}
    >
      {items.map((item) => {
        // only a text label can become an aria-label; anything else stays visible so the button keeps a name
        const hidden = hideLabel && typeof item.label === "string"
        return (
          <ToggleGroupItem
            key={item.value}
            value={item.value}
            disabled={item.disabled}
            aria-label={hidden ? (item.label as string) : undefined}
          >
            {item.icon}
            {!hidden && item.label}
          </ToggleGroupItem>
        )
      })}
    </ToggleGroup>
  )
}
