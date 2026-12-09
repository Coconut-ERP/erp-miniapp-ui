import preview from "../../../.storybook/preview"
import { expect, fn, waitFor } from "storybook/test"
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable"

/**
 * Resizable splits an area into panels the user can resize by dragging, or with the arrow keys on a
 * focused handle, such as a file tree beside an editor. Sizes given as strings are percentages
 * (`defaultSize="25"`); numbers are pixels. Use `orientation="vertical"` on the group to stack panels.
 * For a panel that slides over the page use [Sheet](?path=/docs/ui-sheet--docs).
 *
 * @summary panels the user resizes by dragging a handle between them
 */
const meta = preview.meta({
  title: "UI/Resizable",
  component: ResizablePanelGroup,
  subcomponents: { ResizablePanel, ResizableHandle },
})

/**
 * Two side-by-side panes the user can rebalance. `onLayoutChanged` reports the new sizes, for example
 * to save them; the arrow keys resize from a focused handle.
 *
 * @summary for two side-by-side panes users can rebalance
 */
export const Default = meta.story({
  name: "Default",
  args: { onLayoutChanged: fn() },
  render: (args) => (
    <ResizablePanelGroup
      {...args}
      className="min-h-48 max-w-md rounded-lg border"
    >
      <ResizablePanel defaultSize="50">
        <div className="flex h-full items-center justify-center p-6 font-medium">
          Files
        </div>
      </ResizablePanel>
      <ResizableHandle aria-label="Resize files panel" />
      <ResizablePanel defaultSize="50">
        <div className="flex h-full items-center justify-center p-6 font-medium">
          Editor
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  ),
  play: async ({ canvas, userEvent, args }) => {
    const handle = canvas.getByRole("separator", { name: "Resize files panel" })
    const before = Number(handle.getAttribute("aria-valuenow"))
    handle.focus()
    await userEvent.keyboard("{ArrowRight}")
    await waitFor(() =>
      expect(Number(handle.getAttribute("aria-valuenow"))).toBeGreaterThan(
        before
      )
    )
    await expect(args.onLayoutChanged).toHaveBeenCalled()
  },
})

/**
 * `withHandle` draws a grip on the divider so users see that it can be dragged.
 *
 * @summary to show users that the divider can be dragged
 */
export const WithHandle = meta.story({
  name: "With Handle",
  render: (args) => (
    <ResizablePanelGroup
      {...args}
      className="min-h-48 max-w-md rounded-lg border"
    >
      <ResizablePanel defaultSize="25">
        <div className="flex h-full items-center justify-center p-6 font-medium">
          Sidebar
        </div>
      </ResizablePanel>
      <ResizableHandle withHandle aria-label="Resize sidebar" />
      <ResizablePanel defaultSize="75">
        <div className="flex h-full items-center justify-center p-6 font-medium">
          Content
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  ),
})

/**
 * Stacked panels, such as an editor above a terminal.
 *
 * @summary for stacked panes, such as an editor above a terminal
 */
export const Vertical = meta.story({
  name: "Vertical",
  render: (args) => (
    <ResizablePanelGroup
      {...args}
      orientation="vertical"
      className="min-h-64 max-w-md rounded-lg border"
    >
      <ResizablePanel defaultSize="70">
        <div className="flex h-full items-center justify-center p-6 font-medium">
          Editor
        </div>
      </ResizablePanel>
      <ResizableHandle withHandle aria-label="Resize terminal" />
      <ResizablePanel defaultSize="30">
        <div className="flex h-full items-center justify-center p-6 font-medium">
          Terminal
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  ),
})

/**
 * Groups nest: a vertical split inside one side of a horizontal split, as in an IDE layout.
 *
 * @summary for IDE-like layouts that split in both directions
 */
export const Nested = meta.story({
  name: "Nested",
  render: (args) => (
    <ResizablePanelGroup
      {...args}
      className="min-h-64 max-w-md rounded-lg border"
    >
      <ResizablePanel defaultSize="40">
        <div className="flex h-full items-center justify-center p-6 font-medium">
          Explorer
        </div>
      </ResizablePanel>
      <ResizableHandle aria-label="Resize explorer" />
      <ResizablePanel defaultSize="60">
        <ResizablePanelGroup orientation="vertical">
          <ResizablePanel defaultSize="60">
            <div className="flex h-full items-center justify-center p-6 font-medium">
              Editor
            </div>
          </ResizablePanel>
          <ResizableHandle aria-label="Resize output" />
          <ResizablePanel defaultSize="40">
            <div className="flex h-full items-center justify-center p-6 font-medium">
              Output
            </div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </ResizablePanel>
    </ResizablePanelGroup>
  ),
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
