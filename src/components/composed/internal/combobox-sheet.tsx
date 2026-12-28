"use client"

import * as React from "react"
import { ComboboxInput } from "@/components/ui/combobox"
import { DrawerTrigger } from "@/components/ui/drawer"
import { FieldSheet } from "./field-sheet"

/**
 * The bottom sheet of a combobox below 768px: heading, search box and list. Render it inside
 * `Combobox inline`, around the closed field, which holds a `ComboboxSheetTrigger`.
 */
export function ComboboxSheet({
  searchLabel,
  sheetHeight = "var(--sheet-max-height, 85dvh)",
  children,
  ...props
}: Omit<React.ComponentProps<typeof FieldSheet>, "initialFocus"> & {
  searchLabel: string
}) {
  const searchRef = React.useRef<HTMLInputElement>(null)
  return (
    <FieldSheet
      {...props}
      sheetHeight={sheetHeight}
      initialFocus={() => searchRef.current}
    >
      <div className="shrink-0 p-4 pb-2">
        <ComboboxInput
          ref={searchRef}
          showTrigger={false}
          aria-label={searchLabel}
          placeholder={searchLabel}
          className="w-full"
        />
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-1 pb-1 **:data-[slot=combobox-empty]:flex **:data-[slot=combobox-empty]:empty:hidden **:data-[slot=combobox-item]:min-h-11 **:data-[slot=combobox-item]:pl-3 **:data-[slot=combobox-item]:text-base **:data-[slot=combobox-list]:max-h-none">
        {children}
      </div>
    </FieldSheet>
  )
}

/** Opens the sheet. It is a read-only input, so it looks and focuses like the desktop field without a keyboard. */
export function ComboboxSheetTrigger({
  open,
  onBlur,
  disabled,
  render = <input />,
  ...props
}: React.ComponentProps<"input"> & {
  open: boolean
  render?: React.ReactElement<React.ComponentProps<"input">>
}) {
  return (
    <DrawerTrigger
      id={props.id}
      disabled={disabled}
      nativeButton={false}
      render={React.cloneElement(render, {
        ...props,
        role: "combobox",
        readOnly: true,
        disabled,
        // focus moving into the sheet is not leaving the field
        onBlur: (event) => {
          if (!open) onBlur?.(event)
        },
        onKeyDown: (event) => {
          // as on the desktop field
          if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return
          event.preventDefault()
          if (!disabled) event.currentTarget.click()
        },
      })}
    />
  )
}
