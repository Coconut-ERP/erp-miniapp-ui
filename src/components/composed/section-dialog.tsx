"use client"

import * as React from "react"
import { XIcon } from "lucide-react"
import { cn } from "cn"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { ComposedItem } from "./shared"

/** One section of `SectionDialog`: an entry of the side nav and the panel it shows. */
export type SectionDialogItem<Value extends string = string> =
  ComposedItem<Value> & {
    /** Icon shown before the label in the side nav, such as a lucide icon. */
    icon?: React.ReactNode
    /** Panel shown while this section is selected. */
    content: React.ReactNode
  }

export type SectionDialogProps<Value extends string = string> = {
  /** Sections, rendered in this order in the nav. */
  items: readonly SectionDialogItem<Value>[]
  /** Selected section. Use when controlled. */
  value?: Value
  /** Section selected on first render. Use when uncontrolled; defaults to the first enabled item. */
  defaultValue?: Value
  /** Called with the new value when the user picks a section. */
  onValueChange?: (value: Value) => void
  /** Whether the dialog is open. Use when controlled. */
  open?: boolean
  /** Whether the dialog is open on first render. Use when uncontrolled. */
  defaultOpen?: boolean
  /** Called when the dialog opens or closes. */
  onOpenChange?: (open: boolean) => void
  /** Dialog title; also names the section nav for screen readers. */
  title: React.ReactNode
  /** Text under the title. */
  description?: React.ReactNode
  /** Element that opens the dialog, such as a `Button`. Use when uncontrolled. */
  trigger?: React.ReactElement
  /** Classes for the dialog popup. */
  className?: string
}

/**
 * A dialog split into sections: vertical tabs on the left and the selected section's panel on the
 * right. Below `md` the side nav becomes a select above the panel.
 */
export function SectionDialog<Value extends string = string>({
  items,
  value,
  defaultValue,
  onValueChange,
  open,
  defaultOpen,
  onOpenChange,
  title,
  description,
  trigger,
  className,
}: SectionDialogProps<Value>) {
  const titleId = React.useId()
  const [uncontrolledValue, setUncontrolledValue] = React.useState(
    () => defaultValue ?? items.find((item) => !item.disabled)?.value
  )
  const selected = value ?? uncontrolledValue

  const select = (next: Value) => {
    if (value === undefined) setUncontrolledValue(next)
    onValueChange?.(next)
  }

  return (
    <Dialog open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      {trigger && <DialogTrigger render={trigger} />}
      <DialogContent
        className={cn(
          "flex max-h-[calc(100dvh-2rem)] flex-col gap-0 overflow-hidden p-0 sm:max-w-3xl",
          className
        )}
        showCloseButton={false}
      >
        <DialogHeader className="border-b p-4">
          {/* own close button in the title row: the primitive's absolute one misaligns with p-4 */}
          <div className="flex items-center justify-between gap-2">
            <DialogTitle id={titleId}>{title}</DialogTitle>
            <DialogClose
              render={
                <Button variant="ghost" size="icon-sm" className="-my-1" />
              }
            >
              <XIcon />
              <span className="sr-only">Close</span>
            </DialogClose>
          </div>
          {description !== undefined && (
            <DialogDescription>{description}</DialogDescription>
          )}
        </DialogHeader>
        <Tabs
          orientation="vertical"
          value={selected ?? null}
          onValueChange={(next: Value) => select(next)}
          className="min-h-0 flex-1 flex-col gap-0 md:flex-[0_1_28rem] md:flex-row"
        >
          <TabsList
            variant="line"
            aria-labelledby={titleId}
            className="hidden w-48 shrink-0 items-stretch justify-start overflow-y-auto border-r p-2 pr-0 group-data-vertical/tabs:h-auto md:flex"
          >
            {/* pr-0 + after:right-0: the active bar sits on the border (overflow clips anything past it) */}
            {items.map((item) => (
              <TabsTrigger
                key={item.value}
                value={item.value}
                disabled={item.disabled}
                className="h-8 flex-none group-data-vertical/tabs:after:right-0"
              >
                {item.icon}
                {item.label}
              </TabsTrigger>
            ))}
          </TabsList>
          <div className="border-b p-4 md:hidden">
            <NativeSelect
              aria-label="Section"
              className="w-full"
              value={selected ?? ""}
              onChange={(event) => select(event.target.value as Value)}
            >
              {items.map((item) => (
                <NativeSelectOption
                  key={item.value}
                  value={item.value}
                  disabled={item.disabled}
                >
                  {/* shortcut: <option> takes text only, so a node label shows its value; pass string labels */}
                  {typeof item.label === "string" ? item.label : item.value}
                </NativeSelectOption>
              ))}
            </NativeSelect>
          </div>
          {items.map((item) => (
            <TabsContent
              key={item.value}
              value={item.value}
              className="min-h-0 overflow-y-auto p-4"
            >
              {item.content}
            </TabsContent>
          ))}
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}
