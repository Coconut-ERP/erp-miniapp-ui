"use client"

import * as React from "react"
import { cn } from "cn"
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  DrawerVirtualKeyboardProvider,
} from "@/components/ui/drawer"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SheetCloseButton } from "./internal/sheet-buttons"
import type { ComposedItem } from "./shared"

/** One section of `SectionDialog`: an entry of the nav and the panel it shows. */
export type SectionDialogItem<Value extends string = string> =
  ComposedItem<Value> & {
    /** Icon shown before the label in the nav, such as a lucide icon. */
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
  /** Called when the dialog opens or closes, also by a swipe; keep `open` true to hold it. */
  onOpenChange?: (open: boolean) => void
  /** Dialog title; also names the side nav, or the section list below 768px, for screen readers. */
  title: React.ReactNode
  /** Text under the title. */
  description?: React.ReactNode
  /** Element that opens the dialog, such as a `Button`. Use when uncontrolled. */
  trigger?: React.ReactElement
  /** Classes for the dialog popup, such as `md:max-w-5xl`; `sm:` sizes lose to the default. */
  className?: string
  /** Accessible name of the X buttons. */
  closeLabel?: string
  /** Accessible name of the button that returns to the section list below 768px. */
  backLabel?: string
}

/**
 * A dialog split into sections: vertical tabs on the left and the selected section's panel on the
 * right. Below `md` it is a full-height bottom sheet that shows the list of sections, then the
 * picked section with a back button. Passing `value` or `defaultValue` opens it in that section.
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
  closeLabel = "Close",
  backLabel = "Back",
}: SectionDialogProps<Value>) {
  const titleId = React.useId()
  const popupRef = React.useRef<HTMLDivElement>(null)
  const [uncontrolledValue, setUncontrolledValue] = React.useState(
    () => defaultValue ?? items.find((item) => !item.disabled)?.value
  )
  const selected = value ?? uncontrolledValue

  const select = (next: Value) => {
    if (value === undefined) setUncontrolledValue(next)
    onValueChange?.(next)
  }

  // below `md`: whether a section shows instead of the list
  const startsEntered = value !== undefined || defaultValue !== undefined
  const [entered, setEntered] = React.useState(startsEntered)
  const [previousSelected, setPreviousSelected] = React.useState(selected)
  if (selected !== previousSelected) {
    setPreviousSelected(selected)
    setEntered(true)
  }
  const current = items.find((item) => item.value === selected)
  const inSection = entered && current !== undefined

  // from `md` up both targets are `display: none`, so focus stays put
  const backRef = React.useRef<HTMLButtonElement>(null)
  const listRef = React.useRef<HTMLElement>(null)
  const wasEntered = React.useRef(entered)
  React.useEffect(() => {
    if (wasEntered.current === entered) return
    wasEntered.current = entered
    if (entered) backRef.current?.focus()
    else listRef.current?.querySelector<HTMLElement>("[aria-current]")?.focus()
  }, [entered])

  return (
    <Drawer
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange ? (next) => onOpenChange(next) : undefined}
      onOpenChangeComplete={(next) => !next && setEntered(startsEntered)}
      showSwipeHandle
    >
      {trigger && <DrawerTrigger render={trigger} />}
      <DrawerVirtualKeyboardProvider>
        <DrawerContent
          desktop="dialog"
          sheetHeight="full"
          ref={popupRef}
          // as ui/dialog: the first control, not Drawer's popup, except after a touch
          initialFocus={(type) => (type === "touch" ? popupRef.current : true)}
          className={cn(
            "overflow-hidden md:max-w-3xl md:data-[swipe-direction=down]:[--drawer-content-max-height:calc(100dvh-2rem)]",
            className
          )}
        >
          <DrawerHeader className="border-b p-4 max-md:px-12 md:gap-2 md:p-4">
            {/* the X is absolute on the sheet and part of the title row in the dialog */}
            <div className="flex items-center justify-center gap-2 md:justify-between">
              {inSection && (
                <Button
                  ref={backRef}
                  variant="ghost"
                  size="icon-sm"
                  className="absolute left-3 md:hidden"
                  onClick={() => setEntered(false)}
                >
                  <ChevronLeftIcon />
                  <span className="sr-only">{backLabel}</span>
                </Button>
              )}
              <DrawerTitle id={titleId} className="md:leading-none">
                <span className={cn(inSection && "max-md:hidden")}>
                  {title}
                </span>
                {inSection && (
                  <span className="md:hidden">{current.label}</span>
                )}
              </DrawerTitle>
              <SheetCloseButton
                label={closeLabel}
                className="md:static md:-my-1"
              />
            </div>
            {description !== undefined && (
              <DrawerDescription
                className={cn(
                  "md:text-wrap *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground",
                  inSection && "max-md:hidden"
                )}
              >
                {description}
              </DrawerDescription>
            )}
          </DrawerHeader>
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
            <nav
              ref={listRef}
              aria-labelledby={titleId}
              className={cn(
                "min-h-0 flex-1 overflow-y-auto overscroll-contain p-2 md:hidden",
                inSection && "hidden"
              )}
            >
              {items.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  disabled={item.disabled}
                  aria-current={item.value === selected || undefined}
                  onClick={() => {
                    // a new pick enters once `selected` changes, so a parent can refuse it
                    if (item.value !== selected) select(item.value)
                    else setEntered(true)
                  }}
                  className="flex min-h-12 w-full items-center gap-3 rounded-md px-3 text-left text-base outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:bg-accent disabled:opacity-50 [&_svg]:size-5 [&_svg]:shrink-0 [&_svg]:text-muted-foreground"
                >
                  {item.icon}
                  <span className="min-w-0 flex-1">{item.label}</span>
                  <ChevronRightIcon />
                </button>
              ))}
            </nav>
            {items.map((item) => (
              <TabsContent
                key={item.value}
                value={item.value}
                className={cn(
                  "min-h-0 overflow-y-auto overscroll-contain p-4",
                  !inSection && "max-md:hidden"
                )}
              >
                {item.content}
              </TabsContent>
            ))}
          </Tabs>
        </DrawerContent>
      </DrawerVirtualKeyboardProvider>
    </Drawer>
  )
}
