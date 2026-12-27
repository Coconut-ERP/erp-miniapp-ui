"use client"

import * as React from "react"
import { cn } from "cn"
import { XIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  DrawerVirtualKeyboardProvider,
} from "@/components/ui/drawer"

export type ResponsiveDialogProps = {
  /** Title of the dialog. */
  title: React.ReactNode
  /** Text under the title. */
  description?: React.ReactNode
  /** Element that opens the dialog, such as a `Button`. Use when uncontrolled. */
  trigger?: React.ReactElement
  /** Whether the dialog is open. Use when controlled. */
  open?: boolean
  /** Called when the dialog opens or closes, also by a swipe; keep `open` true to hold it. */
  onOpenChange?: (open: boolean) => void
  /** Buttons that stay below the scrolling body. To submit a form in the body, give the button `form="<form id>"`. */
  footer?: React.ReactNode
  /** Accessible name of the X button. */
  closeLabel?: string
  /** The body; it scrolls when it is taller than the screen. */
  children?: React.ReactNode
  /** Fixed height of the bottom sheet below 768px: `"full"` or a CSS height such as `"60dvh"`. By default it fits its content, up to `--sheet-max-height`. */
  sheetHeight?: "full" | (string & {})
  /** Classes for the dialog popup, such as `md:max-w-2xl`. */
  className?: string
}

/**
 * A modal that is a centered dialog from 768px up and a swipeable bottom sheet below; its content
 * stays mounted when the size changes.
 */
export function ResponsiveDialog({
  title,
  description,
  trigger,
  open,
  onOpenChange,
  footer,
  closeLabel = "Close",
  children,
  sheetHeight,
  className,
}: ResponsiveDialogProps) {
  return (
    <Drawer
      open={open}
      onOpenChange={onOpenChange ? (next) => onOpenChange(next) : undefined}
      showSwipeHandle
    >
      {trigger && <DrawerTrigger render={trigger} />}
      <DrawerVirtualKeyboardProvider>
        <DrawerContent
          desktop="dialog"
          sheetHeight={sheetHeight}
          className={className}
        >
          <DrawerHeader className="md:p-6 md:pr-12 md:pb-0">
            <DrawerTitle>{title}</DrawerTitle>
            {description !== undefined && (
              <DrawerDescription>{description}</DrawerDescription>
            )}
          </DrawerHeader>
          <div
            data-slot="responsive-dialog-body"
            className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4 md:p-6"
          >
            {children}
          </div>
          {footer !== undefined && (
            <DrawerFooter className="flex-col-reverse md:flex-row md:justify-end md:p-6 md:pt-0">
              {footer}
            </DrawerFooter>
          )}
          {/* on mobile it shows on keyboard focus only, unless a full sheet leaves no backdrop to tap */}
          <DrawerClose
            render={
              <Button
                variant="ghost"
                size="icon-sm"
                className={cn(
                  "absolute top-4 right-4",
                  sheetHeight !== "full" && "max-md:not-focus-visible:sr-only"
                )}
              />
            }
          >
            <XIcon />
            <span className="sr-only">{closeLabel}</span>
          </DrawerClose>
        </DrawerContent>
      </DrawerVirtualKeyboardProvider>
    </Drawer>
  )
}
