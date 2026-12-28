import preview from "../../../.storybook/preview"
import { useState } from "react"
import { expect, screen, waitFor } from "storybook/test"
import { Button } from "@/components/ui/button"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { ResponsiveDialog } from "./responsive-dialog"
import { SelectField } from "./select-field"

/**
 * ResponsiveDialog is a modal for a form or a short task: a centered dialog from 768px up and a bottom
 * sheet that can be swiped away below. The content stays mounted when the screen size changes, so typed
 * text is kept. `footer` stays in place while the body scrolls.
 * Use it instead of [Dialog](?path=/docs/ui-dialog--docs) in views that people also open on a phone. To
 * confirm one action use [ConfirmDialog](?path=/docs/composed-confirmdialog--docs).
 *
 * @summary a dialog that becomes a swipeable bottom sheet on small screens
 */
const meta = preview.meta({
  title: "Composed/ResponsiveDialog",
  component: ResponsiveDialog,
})

export default meta

/**
 * From 768px up: a centered box with an X button and the buttons at the right. Without `open` the
 * `trigger` opens it.
 *
 * @summary for a form or a short task in a modal
 */
export const Default = meta.story({
  name: "Default",
  args: {
    trigger: <Button>New supplier</Button>,
    title: "New supplier",
    description: "Add a supplier to your purchase orders.",
    footer: <Button>Save</Button>,
    children: (
      <Field>
        <FieldLabel htmlFor="responsive-dialog-name">Name</FieldLabel>
        <Input id="responsive-dialog-name" placeholder="Acme Ltd." />
      </Field>
    ),
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "New supplier" }))
    const dialog = await screen.findByRole("dialog", { name: "New supplier" })
    await waitFor(() => {
      const box = dialog.getBoundingClientRect()
      expect(box.width).toBeLessThanOrEqual(448)
      expect(
        Math.abs(box.top + box.height / 2 - window.innerHeight / 2)
      ).toBeLessThan(2)
    })
    await userEvent.click(screen.getByRole("button", { name: "Close" }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  },
})

/**
 * Below 768px: a sheet on the bottom edge with a grab bar. A `SelectField` inside opens as its own sheet
 * on top.
 *
 * @summary on small screens, where the dialog opens as a bottom sheet
 */
export const Mobile = meta.story({
  name: "Mobile",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    trigger: <Button>New supplier</Button>,
    title: "New supplier",
    description: "Add a supplier to your purchase orders.",
    footer: <Button>Save</Button>,
    children: (
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="responsive-dialog-mobile">Name</FieldLabel>
          <Input id="responsive-dialog-mobile" placeholder="Acme Ltd." />
        </Field>
        <SelectField
          label="Payment terms"
          placeholder="Select terms"
          items={[
            { value: "now", label: "Due on receipt" },
            { value: "net30", label: "Net 30" },
          ]}
        />
      </FieldGroup>
    ),
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "New supplier" }))
    const dialog = await screen.findByRole("dialog", { name: "New supplier" })
    await waitFor(() => {
      const box = dialog.getBoundingClientRect()
      expect(box.width).toBe(window.innerWidth)
      expect(Math.abs(box.bottom - window.innerHeight)).toBeLessThan(1)
    })
    // for screen readers and keyboards the sheet has a close button too
    await expect(screen.getByRole("button", { name: "Close" })).toBeVisible()
    await userEvent.type(screen.getByLabelText("Name"), "Acme")
    const terms = screen.getByRole("combobox", { name: "Payment terms" })
    await userEvent.click(terms)
    const option = await screen.findByRole("option", { name: "Net 30" })
    await waitFor(() => expect(option).toBeVisible())
    await userEvent.click(option)
    await waitFor(() => expect(terms).toHaveTextContent("Net 30"))
    await expect(dialog).toBeVisible()
    await expect(screen.getByLabelText("Name")).toHaveValue("Acme")
  },
})

/**
 * A body taller than the screen scrolls; the title and the footer stay in place. While the on-screen
 * keyboard is open the footer sits above it.
 *
 * @summary for a form taller than the screen
 */
export const LongForm = meta.story({
  name: "Long Form",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    trigger: <Button>New order</Button>,
    title: "New order",
    footer: <Button>Save</Button>,
    children: (
      <FieldGroup>
        {Array.from({ length: 14 }, (_, i) => (
          <Field key={i}>
            <FieldLabel htmlFor={`responsive-dialog-line-${i}`}>
              Line {i + 1}
            </FieldLabel>
            <Input id={`responsive-dialog-line-${i}`} />
          </Field>
        ))}
      </FieldGroup>
    ),
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "New order" }))
    const dialog = await screen.findByRole("dialog", { name: "New order" })
    const save = screen.getByRole("button", { name: "Save" })
    await waitFor(() =>
      expect(save.getBoundingClientRect().bottom).toBeLessThan(
        window.innerHeight
      )
    )
    const body = dialog.querySelector("[data-slot=responsive-dialog-body]")!
    await expect(body.scrollHeight).toBeGreaterThan(body.clientHeight)
    // Base UI sets this on the viewport while a software keyboard is open
    const viewport = dialog.parentElement!
    viewport.style.setProperty("--drawer-keyboard-inset", "300px")
    await waitFor(() =>
      expect(save.getBoundingClientRect().bottom).toBeLessThanOrEqual(
        window.innerHeight - 300
      )
    )
    viewport.style.removeProperty("--drawer-keyboard-inset")
  },
})

/**
 * The footer sits outside a form in the body: give the form an `id` and point the submit button at it
 * with `form`. Own `open` to close after saving.
 *
 * @summary for a form whose submit button is in the footer
 */
export const FormSubmit = meta.story({
  name: "Form Submit",
  args: { title: "New supplier" },
  render: function FormSubmitRender() {
    const [open, setOpen] = useState(false)
    const [saved, setSaved] = useState("")
    return (
      <div className="flex flex-col items-start gap-2">
        <ResponsiveDialog
          title="New supplier"
          trigger={<Button>New supplier</Button>}
          open={open}
          onOpenChange={setOpen}
          footer={
            <>
              <Button variant="outline" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" form="supplier-form">
                Save
              </Button>
            </>
          }
        >
          <form
            id="supplier-form"
            onSubmit={(event) => {
              event.preventDefault()
              setSaved(String(new FormData(event.currentTarget).get("name")))
              setOpen(false)
            }}
          >
            <Field>
              <FieldLabel htmlFor="supplier-form-name">Name</FieldLabel>
              <Input id="supplier-form-name" name="name" required />
            </Field>
          </form>
        </ResponsiveDialog>
        <p className="text-sm text-muted-foreground">Saved: {saved}</p>
      </div>
    )
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "New supplier" }))
    await userEvent.type(await screen.findByLabelText("Name"), "Acme")
    await userEvent.click(screen.getByRole("button", { name: "Save" }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
    await expect(canvas.getByText("Saved: Acme")).toBeInTheDocument()
  },
})

/**
 * Escape, a swipe, a press outside and the X button all call `onOpenChange(false)`. Keep `open` true
 * there to hold the dialog, such as while typed text is not saved.
 *
 * @summary to stop the dialog from closing over unsaved text
 */
export const KeepOpen = meta.story({
  name: "Keep Open",
  args: { title: "Add note" },
  render: function KeepOpenRender() {
    const [open, setOpen] = useState(false)
    const [note, setNote] = useState("")
    return (
      <ResponsiveDialog
        title="Add note"
        trigger={<Button>Add note</Button>}
        open={open}
        onOpenChange={(next) => setOpen(next || note !== "")}
        footer={
          <Button
            onClick={() => {
              setNote("")
              setOpen(false)
            }}
          >
            Save
          </Button>
        }
      >
        <Field>
          <FieldLabel htmlFor="keep-open-note">Note</FieldLabel>
          <Input
            id="keep-open-note"
            value={note}
            onChange={(event) => setNote(event.target.value)}
          />
        </Field>
      </ResponsiveDialog>
    )
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Add note" }))
    const note = await screen.findByLabelText("Note")
    await userEvent.type(note, "Call back")
    await userEvent.keyboard("{Escape}")
    // long enough for a closing dialog to be gone
    await new Promise((resolve) => setTimeout(resolve, 600))
    await expect(screen.getByRole("dialog")).toBeVisible()
    await expect(note).toHaveValue("Call back")
    await userEvent.click(screen.getByRole("button", { name: "Save" }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  },
})

/**
 * `sheetHeight` fixes the height of the mobile sheet: `"full"` for the whole screen, or a CSS height such
 * as `"60dvh"`. A full sheet leaves no backdrop to tap, so it shows the X button.
 *
 * @summary for a task that needs the whole screen on mobile
 */
export const FullHeightOnMobile = meta.story({
  name: "Full Height On Mobile",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    trigger: <Button>New supplier</Button>,
    title: "New supplier",
    sheetHeight: "full",
    footer: <Button>Save</Button>,
    children: (
      <Field>
        <FieldLabel htmlFor="responsive-dialog-full">Name</FieldLabel>
        <Input id="responsive-dialog-full" placeholder="Acme Ltd." />
      </Field>
    ),
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "New supplier" }))
    const dialog = await screen.findByRole("dialog", { name: "New supplier" })
    await waitFor(() => {
      const box = dialog.getBoundingClientRect()
      expect(Math.abs(box.top)).toBeLessThan(1)
      expect(box.height).toBe(window.innerHeight)
    })
    const close = screen.getByRole("button", { name: "Close" })
    await expect(close.getBoundingClientRect().width).toBeGreaterThan(20)
  },
})

/**
 * A second dialog opened from inside the first one. On small screens it is a sheet on top, which dims
 * the first one; closing it leaves what was typed there.
 *
 * @summary a short side task from inside a form
 */
export const Nested = meta.story({
  name: "Nested",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: { title: "New supplier", trigger: <Button>New supplier</Button> },
  render: () => (
    <ResponsiveDialog
      title="New supplier"
      trigger={<Button>New supplier</Button>}
    >
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="nested-supplier">Name</FieldLabel>
          <Input id="nested-supplier" />
        </Field>
        <ResponsiveDialog
          title="Add contact"
          trigger={<Button variant="outline">Add contact</Button>}
          footer={<Button>Save</Button>}
        >
          <Field>
            <FieldLabel htmlFor="nested-contact">Email</FieldLabel>
            <Input id="nested-contact" type="email" />
          </Field>
        </ResponsiveDialog>
      </FieldGroup>
    </ResponsiveDialog>
  ),
  play: async ({ canvas, userEvent }) => {
    await waitFor(() => expect(window.innerWidth).toBeLessThan(768))
    await userEvent.click(canvas.getByRole("button", { name: "New supplier" }))
    const parent = await screen.findByRole("dialog", { name: "New supplier" })
    await userEvent.type(screen.getByLabelText("Name"), "Acme")
    await waitFor(() =>
      expect(
        Math.abs(parent.getBoundingClientRect().bottom - window.innerHeight)
      ).toBeLessThan(1)
    )
    const { width, height } = parent.getBoundingClientRect()
    await userEvent.click(screen.getByRole("button", { name: "Add contact" }))
    const child = await screen.findByRole("dialog", { name: "Add contact" })
    // the child's own backdrop lies over the parent, which keeps its size and content
    await new Promise((resolve) => setTimeout(resolve, 600))
    const overlays = document.querySelectorAll("[data-slot=drawer-overlay]")
    await expect(overlays).toHaveLength(2)
    await expect(overlays[1]).toBeVisible()
    await expect(
      parent.compareDocumentPosition(overlays[1]) &
        Node.DOCUMENT_POSITION_FOLLOWING
    ).toBeTruthy()
    await expect(parent.getBoundingClientRect().width).toBeCloseTo(width, 0)
    await expect(parent.getBoundingClientRect().height).toBeCloseTo(height, 0)
    await expect(
      parent.querySelector("[data-slot=drawer-content]")
    ).toHaveStyle({ opacity: "1" })
    await userEvent.keyboard("{Escape}")
    await waitFor(() => expect(child).not.toBeInTheDocument())
    await expect(screen.getByLabelText("Name")).toHaveValue("Acme")
  },
})
