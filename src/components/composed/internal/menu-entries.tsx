"use client"

import * as React from "react"
import { ChevronLeftIcon } from "lucide-react"
import { useIsMobile } from "@/hooks/use-mobile"
import type {
  DropdownMenuCheckboxItem,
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
} from "@/components/ui/dropdown-menu"
import type { MenuEntry } from "../shared"

/** The primitive parts `renderMenuEntries` draws with; dropdown-menu, context-menu and menubar each have a set. */
export type MenuParts = {
  Item: React.ComponentType<React.ComponentProps<typeof DropdownMenuItem>>
  CheckboxItem: React.ComponentType<
    React.ComponentProps<typeof DropdownMenuCheckboxItem>
  >
  RadioGroup: React.ComponentType<
    React.ComponentProps<typeof DropdownMenuRadioGroup>
  >
  RadioItem: React.ComponentType<
    React.ComponentProps<typeof DropdownMenuRadioItem>
  >
  Separator: React.ComponentType<
    React.ComponentProps<typeof DropdownMenuSeparator>
  >
  Group: React.ComponentType<React.ComponentProps<typeof DropdownMenuGroup>>
  Label: React.ComponentType<React.ComponentProps<typeof DropdownMenuLabel>>
  Shortcut: React.ComponentType<
    React.ComponentProps<typeof DropdownMenuShortcut>
  >
  Sub: React.ComponentType<React.ComponentProps<typeof DropdownMenuSub>>
  SubTrigger: React.ComponentType<
    React.ComponentProps<typeof DropdownMenuSubTrigger>
  >
  SubContent: React.ComponentType<
    React.ComponentProps<typeof DropdownMenuSubContent>
  >
  /** Submenus open as bottom sheets below 768px, so they need a row that goes back to the parent menu. */
  sheet?: boolean
}

function SubmenuEntry({
  entry,
  parts: P,
}: {
  entry: Extract<MenuEntry, { type: "submenu" }>
  parts: MenuParts
}) {
  const isMobile = useIsMobile()
  const sheet = P.sheet === true && isMobile
  const actionsRef: React.ComponentProps<typeof DropdownMenuSub>["actionsRef"] =
    React.useRef(null)

  return (
    <P.Sub actionsRef={actionsRef}>
      <P.SubTrigger
        disabled={entry.disabled}
        // after the submenu closes, iOS reports a hover where the last tap was and would open it again
        openOnHover={!sheet}
      >
        {entry.icon}
        {entry.label}
      </P.SubTrigger>
      <P.SubContent>
        {/* not hidden with CSS: a hidden item would still take keyboard focus on desktop */}
        {sheet && (
          <P.Item
            closeOnClick={false}
            onClick={() => actionsRef.current?.close()}
          >
            <ChevronLeftIcon />
            {entry.label}
          </P.Item>
        )}
        {renderMenuEntries(entry.items, P)}
      </P.SubContent>
    </P.Sub>
  )
}

/** Renders a menu `items` list with the given primitive parts. Used by ActionMenu, ContextActionMenu and MenubarView. */
export function renderMenuEntries(
  items: readonly MenuEntry[],
  parts: MenuParts
): React.ReactNode {
  const P = parts
  return items.map((entry, i) => {
    switch (entry.type) {
      case "separator":
        return <P.Separator key={i} />
      case "label":
        // Base UI group labels must sit inside a group
        return (
          <P.Group key={i}>
            <P.Label>{entry.label}</P.Label>
          </P.Group>
        )
      case "group":
        return (
          <P.Group key={i}>
            {entry.heading !== undefined && <P.Label>{entry.heading}</P.Label>}
            {renderMenuEntries(entry.items, parts)}
          </P.Group>
        )
      case "checkbox":
        return (
          <P.CheckboxItem
            key={i}
            checked={entry.checked}
            onCheckedChange={(checked) => entry.onCheckedChange(checked)}
            disabled={entry.disabled}
          >
            {entry.label}
          </P.CheckboxItem>
        )
      case "radio-group":
        return (
          <P.RadioGroup
            key={i}
            value={entry.value}
            onValueChange={(value) => entry.onValueChange(value as string)}
          >
            {entry.items.map((item) => (
              <P.RadioItem
                key={item.value}
                value={item.value}
                disabled={item.disabled}
              >
                {item.label}
              </P.RadioItem>
            ))}
          </P.RadioGroup>
        )
      case "submenu":
        return <SubmenuEntry key={i} entry={entry} parts={parts} />
      default:
        return (
          <P.Item
            key={i}
            variant={entry.destructive ? "destructive" : "default"}
            disabled={entry.disabled}
            onClick={entry.onSelect ? () => entry.onSelect?.() : undefined}
          >
            {entry.icon}
            {entry.label}
            {entry.shortcut !== undefined && (
              <P.Shortcut>{entry.shortcut}</P.Shortcut>
            )}
          </P.Item>
        )
    }
  })
}
