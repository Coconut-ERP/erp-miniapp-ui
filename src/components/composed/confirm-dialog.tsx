"use client"

import * as React from "react"
import { XIcon } from "lucide-react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Spinner } from "@/components/ui/spinner"

export type ConfirmDialogProps = {
  /** Question shown as the dialog title, naming what will happen. */
  title: React.ReactNode
  /** Consequences of the action, shown under the title. */
  description?: React.ReactNode
  /** Text of the confirm button. */
  confirmLabel: React.ReactNode
  /** Text of the cancel button. */
  cancelLabel: React.ReactNode
  /** Makes the confirm button red, for deleting or losing data. */
  destructive?: boolean
  /** Blocks the confirm button, such as until a typed name matches. */
  confirmDisabled?: boolean
  /** Shows a spinner on the confirm button and blocks both buttons. */
  loading?: boolean
  /** Called on confirm; a returned Promise keeps the dialog open and loading until it settles. Handle and report errors inside onConfirm; a rejection keeps the dialog open. */
  onConfirm: () => void | Promise<void>
  /** Element that opens the dialog, such as a `Button`. Use when uncontrolled. */
  trigger?: React.ReactElement
  /** Whether the dialog is open. Use when controlled. */
  open?: boolean
  /** Called when the dialog opens or closes. */
  onOpenChange?: (open: boolean) => void
  /** Shows an X button in the top right corner that cancels. */
  showCloseButton?: boolean
  /** Screen-reader text of the X button. */
  closeLabel?: string
  /** Extra body content between the description and the buttons. */
  children?: React.ReactNode
  /** Classes for the dialog popup. */
  className?: string
}

/**
 * An alert dialog that asks the user to confirm or cancel one action.
 */
export function ConfirmDialog({
  title,
  description,
  confirmLabel,
  cancelLabel,
  destructive,
  confirmDisabled,
  loading,
  onConfirm,
  trigger,
  open,
  onOpenChange,
  showCloseButton,
  closeLabel = "Close",
  children,
  className,
}: ConfirmDialogProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(false)
  const [pending, setPending] = React.useState(false)
  const busy = loading || pending
  const isOpen = open ?? uncontrolledOpen

  const setOpen = (next: boolean) => {
    if (open === undefined) setUncontrolledOpen(next)
    onOpenChange?.(next)
  }

  const confirm = async () => {
    const result = onConfirm()
    if (!result) return setOpen(false)
    setPending(true)
    try {
      await result
      setOpen(false)
    } catch {
      // the dialog stays open so the user can retry; onConfirm reports the error itself
    } finally {
      setPending(false)
    }
  }

  return (
    <AlertDialog
      open={isOpen}
      onOpenChange={(next) => (busy && !next ? undefined : setOpen(next))}
    >
      {trigger && <AlertDialogTrigger render={trigger} />}
      <AlertDialogContent className={className}>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          {description !== undefined && (
            <AlertDialogDescription>{description}</AlertDialogDescription>
          )}
        </AlertDialogHeader>
        {children}
        <AlertDialogFooter>
          <AlertDialogCancel disabled={busy}>{cancelLabel}</AlertDialogCancel>
          <AlertDialogAction
            variant={destructive ? "destructive" : "default"}
            disabled={confirmDisabled || busy}
            onClick={confirm}
          >
            {busy && <Spinner data-icon="inline-start" />}
            {confirmLabel}
          </AlertDialogAction>
        </AlertDialogFooter>
        {showCloseButton && (
          <AlertDialogCancel
            variant="ghost"
            size="icon-sm"
            className="absolute top-2 right-2"
            disabled={busy}
          >
            <XIcon />
            <span className="sr-only">{closeLabel}</span>
          </AlertDialogCancel>
        )}
      </AlertDialogContent>
    </AlertDialog>
  )
}
