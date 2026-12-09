"use client"

import * as React from "react"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { renderMenuEntries, type MenuParts } from "./internal/menu-entries"
import type { MenuEntry } from "./shared"

const parts: MenuParts = {
  Item: DropdownMenuItem,
  CheckboxItem: DropdownMenuCheckboxItem,
  RadioGroup: DropdownMenuRadioGroup,
  RadioItem: DropdownMenuRadioItem,
  Separator: DropdownMenuSeparator,
  Group: DropdownMenuGroup,
  Label: DropdownMenuLabel,
  Shortcut: DropdownMenuShortcut,
  Sub: DropdownMenuSub,
  SubTrigger: DropdownMenuSubTrigger,
  SubContent: DropdownMenuSubContent,
}

export type ActionMenuProps = {
  /** Element that opens the menu, such as a `Button`; it becomes the trigger. */
  trigger: React.ReactElement
  /** Entries of the menu, rendered in this order. */
  items: readonly MenuEntry[]
  /** Alignment of the menu to the trigger. */
  align?: React.ComponentProps<typeof DropdownMenuContent>["align"]
  /** Whether the menu is open. Use when controlled. */
  open?: boolean
  /** Whether the menu is open on first render. Use when uncontrolled. */
  defaultOpen?: boolean
  /** Called when the menu opens or closes. */
  onOpenChange?: (open: boolean) => void
  /** Classes for the menu popup. */
  className?: string
}

/**
 * A dropdown menu of actions built from an `items` list, opened from a button.
 */
export function ActionMenu({
  trigger,
  items,
  align,
  open,
  defaultOpen,
  onOpenChange,
  className,
}: ActionMenuProps) {
  return (
    <DropdownMenu
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange ? (next) => onOpenChange(next) : undefined}
    >
      <DropdownMenuTrigger render={trigger} />
      <DropdownMenuContent align={align} className={className}>
        {renderMenuEntries(items, parts)}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
