import preview from "../../../.storybook/preview"
import { expect, screen, waitFor } from "storybook/test"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

/**
 * Dialog opens a modal window over the page for a focused task the user can cancel: edit a record,
 * fill a short form, read details. Compose `Dialog` > `DialogTrigger` + `DialogContent` with
 * `DialogHeader` (`DialogTitle`, `DialogDescription`) and `DialogFooter`. Always give it a `DialogTitle`.
 * To confirm a destructive or irreversible action use [Alert Dialog](?path=/docs/ui-alert-dialog--docs);
 * for a panel from a screen edge use [Sheet](?path=/docs/ui-sheet--docs) or, on touch,
 * [Drawer](?path=/docs/ui-drawer--docs); for small non-modal content next to a control use
 * [Popover](?path=/docs/ui-popover--docs).
 *
 * @summary a modal window for a focused task the user can cancel
 */
const meta = preview.meta({
  title: "UI/Dialog",
  component: Dialog,
  subcomponents: {
    DialogTrigger,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
    DialogClose,
  },
})

/**
 * A short task in a modal, opened from a Button. The corner X and Escape close it without saving.
 *
 * @summary for a short task that needs the user's full attention
 */
export const Default = meta.story({
  name: "Default",
  render: (args) => (
    <Dialog {...args}>
      <DialogTrigger render={<Button variant="outline" />}>
        Share project
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Share project</DialogTitle>
          <DialogDescription>
            Anyone with the link can view this project.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>
            Cancel
          </DialogClose>
          <Button>Copy link</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Share project" }))
    const dialog = await screen.findByRole("dialog", { name: "Share project" })
    await waitFor(() => expect(dialog).toBeVisible())
    await userEvent.click(screen.getByRole("button", { name: "Close" }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  },
})

/**
 * Edit a few fields without leaving the page. Put the inputs in a `Field` with a `FieldLabel`.
 *
 * @summary to edit a few fields without leaving the page
 */
export const WithForm = meta.story({
  name: "With Form",
  render: (args) => (
    <Dialog {...args}>
      <DialogTrigger render={<Button variant="outline" />}>
        Edit profile
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit profile</DialogTitle>
          <DialogDescription>
            Changes are visible to your team after you save.
          </DialogDescription>
        </DialogHeader>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="dialog-form-name">Name</FieldLabel>
            <Input id="dialog-form-name" defaultValue="Ada Lovelace" />
          </Field>
          <Field>
            <FieldLabel htmlFor="dialog-form-username">Username</FieldLabel>
            <Input id="dialog-form-username" defaultValue="@ada" />
          </Field>
        </FieldGroup>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>
            Cancel
          </DialogClose>
          <Button type="submit">Save changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Edit profile" }))
    const name = await screen.findByLabelText("Name")
    await waitFor(() => expect(name).toBeVisible())
    await expect(name).toHaveValue("Ada Lovelace")
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  },
})

/**
 * Read-only content needs no primary action: `showCloseButton` on `DialogFooter` adds a Close button.
 *
 * @summary for read-only content that needs no primary action
 */
export const FooterCloseButton = meta.story({
  name: "Footer Close Button",
  render: (args) => (
    <Dialog {...args}>
      <DialogTrigger render={<Button variant="outline" />}>
        View release notes
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Release notes</DialogTitle>
          <DialogDescription>
            Version 2.4 adds dark mode and faster search.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter showCloseButton />
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "View release notes" })
    )
    const dialog = await screen.findByRole("dialog", { name: "Release notes" })
    await waitFor(() => expect(dialog).toBeVisible())
    // the footer Close comes before the corner X in the DOM
    await userEvent.click(screen.getAllByRole("button", { name: "Close" })[0])
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  },
})

/**
 * Hide the corner X with `showCloseButton={false}` when the footer already offers a way out.
 * Escape still closes the dialog.
 *
 * @summary when the footer already offers the way out
 */
export const WithoutCloseButton = meta.story({
  name: "Without Close Button",
  render: (args) => (
    <Dialog {...args}>
      <DialogTrigger render={<Button variant="outline" />}>
        Rename file
      </DialogTrigger>
      <DialogContent showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>Rename file</DialogTitle>
          <DialogDescription>
            The new name applies to every shared link.
          </DialogDescription>
        </DialogHeader>
        <Field>
          <FieldLabel htmlFor="dialog-no-close-name">File name</FieldLabel>
          <Input id="dialog-no-close-name" defaultValue="report.pdf" />
        </Field>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>
            Cancel
          </DialogClose>
          <Button>Rename</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Rename file" }))
    const dialog = await screen.findByRole("dialog", { name: "Rename file" })
    await waitFor(() => expect(dialog).toBeVisible())
    await expect(
      screen.queryByRole("button", { name: "Close" })
    ).not.toBeInTheDocument()
    await userEvent.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  },
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
