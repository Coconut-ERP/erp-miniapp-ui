"use client"

import * as React from "react"
import { cn } from "cn"
import { Button } from "@/components/ui/button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerTitle,
  DrawerVirtualKeyboardProvider,
} from "@/components/ui/drawer"
import { SheetCloseButton } from "./sheet-buttons"
import { returnFocusOnClose } from "./return-focus"

/** The frame of a field's bottom sheet below 768px: Clear, heading and X in one row, then the body. */
export function FieldSheet({
  open,
  onOpenChange,
  fieldId,
  title,
  clearLabel,
  onClear,
  closeLabel,
  doneLabel,
  sheetHeight,
  initialFocus,
  field,
  children,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  /** Id of the control that gets focus back. */
  fieldId: string
  title: React.ReactNode
  clearLabel: string
  /** Shows the clear button when set. */
  onClear: (() => void) | undefined
  /** Name of the X button. */
  closeLabel: string
  /** Text of a button below the body that closes the sheet. */
  doneLabel?: string
  sheetHeight?: "full" | (string & {})
  /** What gets focus when a mouse or keyboard opens the sheet. */
  initialFocus: () => HTMLElement | null | undefined
  /** The closed field, which holds the `DrawerTrigger`. */
  field: React.ReactNode
  children: React.ReactNode
}) {
  const popupRef = React.useRef<HTMLDivElement>(null)
  return (
    <Drawer
      open={open}
      onOpenChange={(next) => onOpenChange(next)}
      onOpenChangeComplete={returnFocusOnClose(fieldId)}
      showSwipeHandle
    >
      {field}
      <DrawerVirtualKeyboardProvider>
        <DrawerContent
          ref={popupRef}
          desktop="dialog"
          sheetHeight={sheetHeight}
          // focusing an input while the sheet slides up makes iOS scroll it off the screen
          initialFocus={(openType) =>
            openType === "touch" ? popupRef.current : initialFocus()
          }
        >
          {/* equal sides keep the heading centred while there is room */}
          <div className="-mb-1.5 grid shrink-0 grid-cols-[minmax(max-content,1fr)_minmax(0,auto)_minmax(max-content,1fr)] items-start gap-x-1 px-2 pt-2.5">
            <div className="justify-self-start">
              {onClear && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="max-w-[40vw]"
                  onClick={onClear}
                >
                  <span className="truncate">{clearLabel}</span>
                </Button>
              )}
            </div>
            <DrawerTitle className="min-w-0 py-1.5 text-center wrap-break-word">
              {title}
            </DrawerTitle>
            <div className="mr-1 justify-self-end">
              {/* shows on keyboard focus only, unless a full sheet leaves no backdrop to tap */}
              {(sheetHeight === "full" || doneLabel === undefined) && (
                <SheetCloseButton
                  label={closeLabel}
                  className={cn(
                    "static",
                    sheetHeight !== "full" && "not-focus-visible:sr-only"
                  )}
                />
              )}
            </div>
          </div>
          {children}
          {doneLabel !== undefined && (
            <DrawerFooter className="pt-2">
              <DrawerClose
                render={
                  <Button className="h-auto min-h-9 py-1.5 wrap-anywhere whitespace-normal" />
                }
              >
                {doneLabel}
              </DrawerClose>
            </DrawerFooter>
          )}
        </DrawerContent>
      </DrawerVirtualKeyboardProvider>
    </Drawer>
  )
}
