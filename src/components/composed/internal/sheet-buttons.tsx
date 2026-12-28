"use client"

import { cn } from "cn"
import { XIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DrawerClose } from "@/components/ui/drawer"
import { sheetCloseClass } from "@/components/ui/internal/bottom-sheet"

/** The X button of a sheet built on `ui/drawer`. */
export function SheetCloseButton({
  label,
  className,
}: {
  label: string
  className?: string
}) {
  return (
    <DrawerClose
      render={
        <Button
          variant="ghost"
          size="icon-sm"
          className={cn(sheetCloseClass, className)}
        />
      }
    >
      <XIcon />
      <span className="sr-only">{label}</span>
    </DrawerClose>
  )
}
