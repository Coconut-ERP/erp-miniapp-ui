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

function SheetSubContent(
  props: React.ComponentProps<typeof DropdownMenuSubContent>
) {
  return <DropdownMenuSubContent mobile="sheet" {...props} />
}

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
  SubContent: SheetSubContent,
  sheet: true,
}

export type ActionMenuProps = {
  /** Element that opens the menu, such as a `Button`; it becomes the trigger. */
  trigger: React.ReactElement
  /** Entries of the menu, rendered in this order. */
  items: readonly MenuEntry[]
  /** Heading of the bottom sheet the menu opens as below 768px, such as the name of the row it acts on. */
  sheetTitle?: React.ReactNode
  /** Fixed height of the bottom sheet below 768px: `"full"` or a CSS height such as `"60dvh"`. By default it fits its content, up to `--sheet-max-height`. */
  sheetHeight?: "full" | (string & {})
  /** Accessible name of the X button of the bottom sheet. */
  closeLabel?: string
  /** Alignment of the menu to the trigger. */
  align?: React.ComponentProps<typeof DropdownMenuContent>["align"]
  /** Whether the menu is open. Use when controlled. */
  open?: boolean
  /** Whether the menu is open on first render. Use when uncontrolled. */
  defaultOpen?: boolean
  /** Called when the menu opens or closes. */
  onOpenChange?: (open: boolean) => void
  /** Classes for the menu popup; a width applies from 768px up. */
  className?: string
}

/**
 * A dropdown menu of actions built from an `items` list, opened from a button. Below 768px it opens
 * as a bottom sheet.
 */
export function ActionMenu({
  trigger,
  items,
  sheetTitle,
  sheetHeight,
  closeLabel,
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
      <DropdownMenuContent
        align={align}
        className={className}
        mobile="sheet"
        sheetTitle={sheetTitle}
        sheetHeight={sheetHeight}
        closeLabel={closeLabel}
      >
        {renderMenuEntries(items, parts)}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
