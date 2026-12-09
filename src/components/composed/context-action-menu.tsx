"use client"

import * as React from "react"
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"
import { renderMenuEntries, type MenuParts } from "./internal/menu-entries"
import type { MenuEntry } from "./shared"

const parts: MenuParts = {
  Item: ContextMenuItem,
  CheckboxItem: ContextMenuCheckboxItem,
  RadioGroup: ContextMenuRadioGroup,
  RadioItem: ContextMenuRadioItem,
  Separator: ContextMenuSeparator,
  Group: ContextMenuGroup,
  Label: ContextMenuLabel,
  Shortcut: ContextMenuShortcut,
  Sub: ContextMenuSub,
  SubTrigger: ContextMenuSubTrigger,
  SubContent: ContextMenuSubContent,
}

export type ContextActionMenuProps = {
  /** Area that opens the menu on right-click or long-press. */
  children: React.ReactNode
  /** Entries of the menu, rendered in this order. */
  items: readonly MenuEntry[]
  /** Classes for the right-click area. */
  className?: string
}

/**
 * A right-click menu of actions built from an `items` list, opened on the `children` area.
 */
export function ContextActionMenu({
  children,
  items,
  className,
}: ContextActionMenuProps) {
  return (
    <ContextMenu>
      <ContextMenuTrigger className={className}>{children}</ContextMenuTrigger>
      <ContextMenuContent>{renderMenuEntries(items, parts)}</ContextMenuContent>
    </ContextMenu>
  )
}
