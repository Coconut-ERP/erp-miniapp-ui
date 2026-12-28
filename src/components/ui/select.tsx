"use client"

import * as React from "react"
import { Select as SelectPrimitive } from "@base-ui/react/select"
import { cn } from "cn"
import { ChevronDownIcon, CheckIcon, ChevronUpIcon, XIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useIsMobile } from "@/hooks/use-mobile"
import {
  BottomSheetHeader,
  SheetActionsContext,
  sheetBackdropClass,
  sheetCloseClass,
  sheetHeightStyle,
  sheetListClass,
  sheetPopupClass,
  sheetPositionerClass,
  useSheetSwipe,
  type SheetHeight,
} from "./internal/bottom-sheet"

function Select<Value, Multiple extends boolean | undefined = false>({
  actionsRef,
  ...props
}: SelectPrimitive.Root.Props<Value, Multiple>) {
  const ownRef = React.useRef<SelectPrimitive.Root.Actions | null>(null)
  const ref = actionsRef ?? ownRef

  return (
    <SheetActionsContext.Provider value={ref}>
      <SelectPrimitive.Root actionsRef={ref} {...props} />
    </SheetActionsContext.Provider>
  )
}

function SelectGroup({ className, ...props }: SelectPrimitive.Group.Props) {
  return (
    <SelectPrimitive.Group
      data-slot="select-group"
      className={cn("scroll-my-1 p-1", className)}
      {...props}
    />
  )
}

function SelectValue({ className, ...props }: SelectPrimitive.Value.Props) {
  return (
    <SelectPrimitive.Value
      data-slot="select-value"
      className={cn("flex flex-1 text-left", className)}
      {...props}
    />
  )
}

function SelectTrigger({
  className,
  size = "default",
  children,
  ...props
}: SelectPrimitive.Trigger.Props & {
  size?: "sm" | "default"
}) {
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      data-size={size}
      className={cn(
        "flex w-fit items-center justify-between gap-1.5 rounded-md border border-input bg-transparent py-2 pr-2 pl-2.5 text-sm whitespace-nowrap shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-placeholder:text-muted-foreground data-[size=default]:h-9 data-[size=sm]:h-8 *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-1.5 dark:bg-input/30 dark:hover:bg-input/50 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon
        render={
          <ChevronDownIcon className="pointer-events-none size-4 text-muted-foreground" />
        }
      />
    </SelectPrimitive.Trigger>
  )
}

function SelectContent({
  className,
  children,
  side = "bottom",
  sideOffset = 4,
  align = "center",
  alignOffset = 0,
  alignItemWithTrigger = true,
  mobile,
  sheetTitle,
  sheetHeight,
  closeLabel = "Close",
  ...props
}: SelectPrimitive.Popup.Props &
  Pick<
    SelectPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset" | "alignItemWithTrigger"
  > & {
    /** Below 768px, opens as a sheet on the bottom edge instead of at the trigger. */
    mobile?: "sheet"
    /** Heading of the mobile sheet. */
    sheetTitle?: React.ReactNode
    /** Fixed height of the mobile sheet: `"full"` or a CSS height. By default it fits its content, up to `--sheet-max-height`. */
    sheetHeight?: SheetHeight
    /** Accessible name of the X button of the bottom sheet. */
    closeLabel?: string
  }) {
  const isMobile = useIsMobile()
  const sheet = mobile === "sheet"
  const swipeRef = useSheetSwipe(sheet)
  const actionsRef = React.useContext(SheetActionsContext)
  // aligning writes inline sizes on the popup that would fight the sheet
  const alignToItem = alignItemWithTrigger && !(sheet && isMobile)

  return (
    <SelectPrimitive.Portal>
      {sheet && <SelectPrimitive.Backdrop className={sheetBackdropClass} />}
      <SelectPrimitive.Positioner
        ref={swipeRef}
        style={sheetHeightStyle(sheetHeight)}
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        alignItemWithTrigger={alignToItem}
        className={cn("isolate z-50", sheet && sheetPositionerClass)}
      >
        <SelectPrimitive.Popup
          data-slot="select-content"
          data-align-trigger={alignToItem}
          className={cn(
            "relative isolate z-50 max-h-(--available-height) w-(--anchor-width) min-w-36 origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-md bg-popover text-popover-foreground shadow-md ring-1 ring-foreground/10 duration-100 outline-none data-[align-trigger=true]:animate-none data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
            sheet && sheetPopupClass(sheetHeight),
            sheet &&
              "max-md:**:data-[slot=select-item]:min-h-11 max-md:**:data-[slot=select-item]:pl-3 max-md:**:data-[slot=select-item]:text-base",
            className
          )}
          {...props}
        >
          {sheet && <BottomSheetHeader title={sheetTitle} />}
          <SelectScrollUpButton className={cn(sheet && "max-md:hidden")} />
          <SelectPrimitive.List className={cn(sheet && sheetListClass)}>
            {children}
          </SelectPrimitive.List>
          <SelectScrollDownButton className={cn(sheet && "max-md:hidden")} />
          {/* shows on keyboard focus only, unless a full sheet leaves no backdrop to tap */}
          {sheet && isMobile && (
            <Button
              variant="ghost"
              size="icon-sm"
              className={cn(
                sheetCloseClass,
                sheetHeight !== "full" && "not-focus-visible:sr-only"
              )}
              onClick={() => actionsRef?.current?.close()}
            >
              <XIcon />
              <span className="sr-only">{closeLabel}</span>
            </Button>
          )}
        </SelectPrimitive.Popup>
      </SelectPrimitive.Positioner>
    </SelectPrimitive.Portal>
  )
}

function SelectLabel({
  className,
  ...props
}: SelectPrimitive.GroupLabel.Props) {
  return (
    <SelectPrimitive.GroupLabel
      data-slot="select-label"
      className={cn("px-2 py-1.5 text-xs text-muted-foreground", className)}
      {...props}
    />
  )
}

function SelectItem({
  className,
  children,
  ...props
}: SelectPrimitive.Item.Props) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(
        "relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2",
        className
      )}
      {...props}
    >
      <SelectPrimitive.ItemText className="flex flex-1 shrink-0 gap-2 whitespace-nowrap">
        {children}
      </SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator
        render={
          <span className="pointer-events-none absolute right-2 flex size-4 items-center justify-center" />
        }
      >
        <CheckIcon className="pointer-events-none" />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  )
}

function SelectSeparator({
  className,
  ...props
}: SelectPrimitive.Separator.Props) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={cn("pointer-events-none -mx-1 my-1 h-px bg-border", className)}
      {...props}
    />
  )
}

function SelectScrollUpButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollUpArrow>) {
  return (
    <SelectPrimitive.ScrollUpArrow
      data-slot="select-scroll-up-button"
      className={cn(
        "top-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      <ChevronUpIcon />
    </SelectPrimitive.ScrollUpArrow>
  )
}

function SelectScrollDownButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollDownArrow>) {
  return (
    <SelectPrimitive.ScrollDownArrow
      data-slot="select-scroll-down-button"
      className={cn(
        "bottom-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      <ChevronDownIcon />
    </SelectPrimitive.ScrollDownArrow>
  )
}

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
}
