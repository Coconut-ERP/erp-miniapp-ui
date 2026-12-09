import preview from "../../../.storybook/preview"
import { expect, screen, waitFor } from "storybook/test"
import { Button } from "@/components/ui/button"
import { Toaster, toast } from "@/components/ui/toast"

/**
 * Toast shows a brief, non-blocking message about something that just happened ("Changes saved",
 * "Upload failed"), stacked in the bottom-right corner and dismissed after 5 seconds. Render `Toaster`
 * once at the app root, then call `toast.add({ title, description, type })` from anywhere; `type` is
 * `success`, `info`, `warning`, `error` or `loading`, and `toast.promise()` tracks a request.
 * For a message that must stay on the page use [Alert](?path=/docs/ui-alert--docs); to confirm before acting use
 * [Alert Dialog](?path=/docs/ui-alert-dialog--docs).
 *
 * @summary a brief non-blocking message after an action, shown with toast.add()
 */
const meta = preview.meta({
  title: "UI/Toast",
  component: Toaster,
})

/**
 * Confirm that an action finished. Keep the title short; add a description only for detail.
 *
 * @summary to confirm that an action finished
 */
export const Default = meta.story({
  name: "Default",
  render: (args) => (
    <Toaster {...args}>
      <Button
        variant="outline"
        onClick={() =>
          toast.add({
            title: "Event created",
            description: "Monday, 3 March at 9:00",
          })
        }
      >
        Create event
      </Button>
    </Toaster>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Create event" }))
    const title = await screen.findByText("Event created")
    await waitFor(() => expect(title).toBeVisible())
    await expect(screen.getByText("Monday, 3 March at 9:00")).toBeVisible()
  },
})

/**
 * `type` adds a matching icon so the outcome reads at a glance: success, info, warning, error, loading.
 *
 * @summary to make the outcome of an action readable at a glance
 */
export const Types = meta.story({
  name: "Types",
  render: (args) => (
    <Toaster {...args}>
      <div className="flex flex-wrap gap-2">
        <Button
          variant="outline"
          onClick={() => toast.add({ title: "Changes saved", type: "success" })}
        >
          Success
        </Button>
        <Button
          variant="outline"
          onClick={() =>
            toast.add({ title: "New version available", type: "info" })
          }
        >
          Info
        </Button>
        <Button
          variant="outline"
          onClick={() =>
            toast.add({ title: "Storage almost full", type: "warning" })
          }
        >
          Warning
        </Button>
        <Button
          variant="outline"
          onClick={() => toast.add({ title: "Upload failed", type: "error" })}
        >
          Error
        </Button>
        <Button
          variant="outline"
          onClick={() => toast.add({ title: "Uploading…", type: "loading" })}
        >
          Loading
        </Button>
      </div>
    </Toaster>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Error" }))
    const title = await screen.findByText("Upload failed")
    await waitFor(() => expect(title).toBeVisible())
  },
})

/**
 * Offer one quick follow-up, such as Undo, through `actionProps`. Close the toast from the action with
 * `toast.close(id)`. The action must also be reachable elsewhere, because the toast disappears on its own.
 *
 * @summary to offer one quick follow-up, such as Undo
 */
export const WithAction = meta.story({
  name: "With Action",
  render: (args) => (
    <Toaster {...args}>
      <Button
        variant="outline"
        onClick={() => {
          const id = toast.add({
            title: "Message archived",
            actionProps: { children: "Undo", onClick: () => toast.close(id) },
          })
        }}
      >
        Archive
      </Button>
    </Toaster>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Archive" }))
    const undo = await screen.findByRole("button", { name: "Undo" })
    await waitFor(() => expect(undo).toBeVisible())
    await userEvent.click(undo)
    await waitFor(() =>
      expect(screen.queryByText("Message archived")).not.toBeInTheDocument()
    )
  },
})

/**
 * `toast.promise()` shows a loading toast while a request runs, then swaps it for success or error.
 * Pass `{ title }` objects: a plain string becomes the description and leaves the toast unnamed.
 *
 * @summary to follow a request from loading to success or error
 */
export const PromiseToast = meta.story({
  name: "Promise",
  render: (args) => (
    <Toaster {...args}>
      <Button
        variant="outline"
        onClick={() =>
          toast.promise(new Promise((resolve) => setTimeout(resolve, 500)), {
            loading: { title: "Publishing…" },
            success: { title: "Post published" },
            error: { title: "Could not publish" },
          })
        }
      >
        Publish
      </Button>
    </Toaster>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Publish" }))
    await expect(await screen.findByText("Publishing…")).toBeInTheDocument()
    const done = await screen.findByText(
      "Post published",
      {},
      { timeout: 2000 }
    )
    await waitFor(() => expect(done).toBeVisible())
  },
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
