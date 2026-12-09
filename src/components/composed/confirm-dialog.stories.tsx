import preview from "../../../.storybook/preview"
import { type ComponentProps, useState } from "react"
import { expect, fn, screen, waitFor } from "storybook/test"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ConfirmDialog } from "./confirm-dialog"

/**
 * ConfirmDialog renders an AlertDialog with a title, description, Cancel and Confirm. `onConfirm`
 * may return a Promise: the dialog shows a spinner, blocks its buttons and closes once it resolves,
 * or stays open if it rejects. Open it with `trigger`, or own it with `open`/`onOpenChange`.
 * Use when the user must confirm one action; for custom layouts use
 * [AlertDialog](?path=/docs/ui-alert-dialog--docs).
 *
 * @summary a confirm or cancel dialog before an irreversible action
 */
const meta = preview.meta({
  title: "Composed/ConfirmDialog",
  component: ConfirmDialog,
})

export default meta

const waitClosed = () =>
  waitFor(() =>
    expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument()
  )

/**
 * The `trigger` opens the dialog; Confirm calls `onConfirm` and closes it.
 *
 * @summary to confirm a change from a button
 */
export const Default = meta.story({
  name: "Default",
  args: {
    trigger: <Button variant="outline">Reset settings</Button>,
    title: "Reset all settings?",
    description:
      "Your preferences return to their defaults. Your projects are not affected.",
    confirmLabel: "Reset",
    cancelLabel: "Cancel",
    onConfirm: fn(),
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Reset settings" })
    )
    const dialog = await screen.findByRole("alertdialog")
    await waitFor(() => expect(dialog).toBeVisible())
    await userEvent.click(screen.getByRole("button", { name: "Reset" }))
    await expect(args.onConfirm).toHaveBeenCalledTimes(1)
    await waitClosed()
  },
})

function DeleteProject(args: ComponentProps<typeof ConfirmDialog>) {
  const [name, setName] = useState("")
  return (
    <ConfirmDialog {...args} confirmDisabled={name !== "website"}>
      <Input
        aria-label="Project name"
        placeholder="website"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
    </ConfirmDialog>
  )
}

/**
 * `destructive` makes Confirm red. Here `children` adds a name field and `confirmDisabled` blocks
 * Delete until it matches; Cancel closes without calling `onConfirm`.
 *
 * @summary when the action deletes data
 */
export const Destructive = meta.story({
  name: "Destructive",
  args: {
    trigger: <Button variant="destructive">Delete project</Button>,
    title: "Delete “website”?",
    description:
      "This permanently deletes the project and its 24 files. Type its name to confirm.",
    confirmLabel: "Delete",
    cancelLabel: "Cancel",
    destructive: true,
    onConfirm: fn(),
  },
  render: (args) => <DeleteProject {...args} />,
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Delete project" })
    )
    await waitFor(() => expect(screen.getByRole("alertdialog")).toBeVisible())
    const confirm = screen.getByRole("button", { name: "Delete" })
    await expect(confirm).toBeDisabled()
    await userEvent.type(
      screen.getByRole("textbox", { name: "Project name" }),
      "website"
    )
    await expect(confirm).toBeEnabled()
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }))
    await waitClosed()
    await expect(args.onConfirm).not.toHaveBeenCalled()
  },
})

/**
 * `onConfirm` returns a Promise: Confirm shows a spinner and both buttons are blocked until it
 * resolves, then the dialog closes.
 *
 * @summary when confirming runs a request
 */
export const AsyncConfirm = meta.story({
  name: "Async Confirm",
  args: {
    trigger: <Button variant="outline">Archive project</Button>,
    title: "Archive this project?",
    description: "It moves to the archive and becomes read-only.",
    confirmLabel: "Archive",
    cancelLabel: "Cancel",
    onConfirm: fn(
      () => new Promise<void>((resolve) => setTimeout(resolve, 500))
    ),
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Archive project" })
    )
    await waitFor(() => expect(screen.getByRole("alertdialog")).toBeVisible())
    await userEvent.click(screen.getByRole("button", { name: "Archive" }))
    await expect(args.onConfirm).toHaveBeenCalledTimes(1)
    await expect(
      await screen.findByRole("status", { name: "Loading" })
    ).toBeInTheDocument()
    await expect(screen.getByRole("button", { name: "Cancel" })).toBeDisabled()
    await waitClosed()
  },
})

/**
 * `onConfirm` rejects, such as a failed request: the spinner goes away and the dialog stays open so
 * the user can retry or cancel. Report the error inside `onConfirm`, such as with a toast.
 *
 * @summary when the confirmed request fails
 */
export const RejectedConfirm = meta.story({
  name: "Rejected Confirm",
  args: {
    trigger: <Button variant="outline">Publish site</Button>,
    title: "Publish the site?",
    description: "The current draft goes live for every visitor.",
    confirmLabel: "Publish",
    cancelLabel: "Cancel",
    onConfirm: fn(
      () =>
        new Promise<void>((_, reject) =>
          setTimeout(() => reject(new Error("Network error")), 300)
        )
    ),
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Publish site" }))
    await waitFor(() => expect(screen.getByRole("alertdialog")).toBeVisible())
    const publish = screen.getByRole("button", { name: "Publish" })
    await userEvent.click(publish)
    await expect(args.onConfirm).toHaveBeenCalledTimes(1)
    await waitFor(() => expect(publish).toBeEnabled())
    await expect(screen.getByRole("alertdialog")).toBeVisible()
    await expect(
      screen.queryByRole("status", { name: "Loading" })
    ).not.toBeInTheDocument()
  },
})

/**
 * The parent owns `open` through `onOpenChange`, such as opening it from a menu item or a
 * keyboard shortcut instead of a trigger.
 *
 * @summary when the parent opens the dialog
 */
export const Controlled = meta.story({
  name: "Controlled",
  args: {
    title: "Discard changes?",
    description: "Your unsaved edits are lost.",
    confirmLabel: "Discard",
    cancelLabel: "Keep editing",
    destructive: true,
    onConfirm: fn(),
    onOpenChange: fn(),
  },
  render: function ControlledRender(args) {
    const [open, setOpen] = useState(false)
    return (
      <>
        <Button variant="outline" onClick={() => setOpen(true)}>
          Close editor
        </Button>
        <ConfirmDialog
          {...args}
          open={open}
          onOpenChange={(next) => {
            setOpen(next)
            args.onOpenChange?.(next)
          }}
        />
      </>
    )
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Close editor" }))
    await waitFor(() => expect(screen.getByRole("alertdialog")).toBeVisible())
    await userEvent.click(screen.getByRole("button", { name: "Discard" }))
    await expect(args.onConfirm).toHaveBeenCalledTimes(1)
    await expect(args.onOpenChange).toHaveBeenCalledWith(false)
    await waitClosed()
  },
})

/**
 * `showCloseButton` adds an X in the corner that cancels, for dialogs users expect to dismiss.
 *
 * @summary when the dialog should also close from the corner
 */
export const WithCloseButton = meta.story({
  name: "With Close Button",
  args: {
    trigger: <Button variant="outline">Leave team</Button>,
    title: "Leave “Design”?",
    description:
      "You lose access to its projects until someone invites you again.",
    confirmLabel: "Leave",
    cancelLabel: "Cancel",
    showCloseButton: true,
    onConfirm: fn(),
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Leave team" }))
    await waitFor(() => expect(screen.getByRole("alertdialog")).toBeVisible())
    await userEvent.click(screen.getByRole("button", { name: "Close" }))
    await waitClosed()
    await expect(args.onConfirm).not.toHaveBeenCalled()
  },
})
