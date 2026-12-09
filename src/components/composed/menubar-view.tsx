"use client"

import * as React from "react"
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarGroup,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "@/components/ui/menubar"
import { renderMenuEntries, type MenuParts } from "./internal/menu-entries"
import type { MenuEntry } from "./shared"

const parts: MenuParts = {
  Item: MenubarItem,
  CheckboxItem: MenubarCheckboxItem,
  RadioGroup: MenubarRadioGroup,
  RadioItem: MenubarRadioItem,
  Separator: MenubarSeparator,
  Group: MenubarGroup,
  Label: MenubarLabel,
  Shortcut: MenubarShortcut,
  Sub: MenubarSub,
  SubTrigger: MenubarSubTrigger,
  SubContent: MenubarSubContent,
}

/** One menu of `MenubarView`: a trigger in the bar and the entries it opens. */
export type MenubarViewMenu = {
  /** Text of the trigger in the bar, such as "File". */
  label: React.ReactNode
  /** Entries of the menu, rendered in this order. */
  items: readonly MenuEntry[]
}

export type MenubarViewProps = {
  /** Menus, left to right. */
  menus: readonly MenubarViewMenu[]
  /** Classes for the bar. */
  className?: string
}

/**
 * A bar of File/Edit/View menus built from a `menus` list.
 */
export function MenubarView({ menus, className }: MenubarViewProps) {
  return (
    <Menubar className={className}>
      {menus.map((menu, i) => (
        <MenubarMenu key={i}>
          <MenubarTrigger>{menu.label}</MenubarTrigger>
          <MenubarContent>
            {renderMenuEntries(menu.items, parts)}
          </MenubarContent>
        </MenubarMenu>
      ))}
    </Menubar>
  )
}
