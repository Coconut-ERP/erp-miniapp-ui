"use client"

import * as React from "react"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command"

/** One command of a `CommandMenu` group. */
export type CommandMenuItem = {
  /** Unique, stable value of the command; matched while typing. */
  value: string
  /** Text or node shown for the command; a string label is also matched while typing. */
  label: React.ReactNode
  /** Icon shown before the label, such as a lucide icon. */
  icon?: React.ReactNode
  /** Keyboard shortcut hint shown on the right; bind the keys yourself. */
  shortcut?: React.ReactNode
  /** Extra words that find the command, such as synonyms. */
  keywords?: readonly string[]
  /** Shows the command but blocks running it. */
  disabled?: boolean
  /** Called when the user runs the command with Enter or a click; in dialog mode the dialog then closes. */
  onSelect: () => void
}

/** A group of commands, with an optional heading. */
export type CommandMenuGroup = {
  /** Muted heading shown above the commands. */
  heading?: React.ReactNode
  /** Commands of the group, rendered in this order. */
  items: readonly CommandMenuItem[]
}

export type CommandMenuProps = {
  /** Groups of commands, separated by a line. */
  groups: readonly CommandMenuGroup[]
  /** Placeholder of the search input. */
  placeholder?: string
  /** Text shown when the search matches no command; defaults to "No results.". */
  emptyText?: React.ReactNode
  /** Whether the palette dialog is open; passing it (controlled only) turns on dialog mode, a ⌘K dialog instead of inline. */
  open?: boolean
  /** Called when the dialog opens or closes, including after a command runs. */
  onOpenChange?: (open: boolean) => void
  /** Accessible name of the menu; the screen-reader title in dialog mode. */
  title?: string
  /** Screen-reader description of the dialog. */
  description?: string
  /** Classes for the root element (the dialog popup in dialog mode). */
  className?: string
}

/**
 * A searchable list of commands built from a `groups` list, inline or as a ⌘K dialog.
 */
export function CommandMenu({
  groups,
  placeholder,
  emptyText = "No results.",
  open,
  onOpenChange,
  title,
  description,
  className,
}: CommandMenuProps) {
  const dialog = open !== undefined

  const menu = (
    <Command label={title} className={dialog ? undefined : className}>
      <CommandInput placeholder={placeholder} />
      <CommandList>
        <CommandEmpty>{emptyText}</CommandEmpty>
        {groups.map((group, i) => (
          <React.Fragment key={i}>
            {i > 0 && <CommandSeparator />}
            <CommandGroup heading={group.heading} value={`group-${i}`}>
              {group.items.map((item) => (
                <CommandItem
                  key={item.value}
                  value={item.value}
                  // cmdk filters on value + keywords only; add a text label so typing what you see works
                  keywords={[
                    ...(typeof item.label === "string" ? [item.label] : []),
                    ...(item.keywords ?? []),
                  ]}
                  disabled={item.disabled}
                  onSelect={() => {
                    item.onSelect()
                    if (dialog) onOpenChange?.(false)
                  }}
                >
                  {item.icon}
                  {item.label}
                  {item.shortcut !== undefined && (
                    <CommandShortcut>{item.shortcut}</CommandShortcut>
                  )}
                </CommandItem>
              ))}
            </CommandGroup>
          </React.Fragment>
        ))}
      </CommandList>
    </Command>
  )

  if (!dialog) return menu
  return (
    <CommandDialog
      open={open}
      onOpenChange={(next) => onOpenChange?.(next)}
      title={title}
      description={description}
      className={className}
    >
      {menu}
    </CommandDialog>
  )
}
