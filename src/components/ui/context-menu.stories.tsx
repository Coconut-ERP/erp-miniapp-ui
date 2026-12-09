import preview from "../../../.storybook/preview"
import { expect, fn, screen, waitFor } from "storybook/test"
import { CopyIcon, PencilIcon, TrashIcon } from "lucide-react"
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"

/**
 * Context Menu opens a menu of actions at the pointer when the user right-clicks (or long-presses) an
 * area, such as a file, a canvas object or a table row. It is a shortcut for power users: every action
 * in it must also be reachable another way, for example through a
 * [Dropdown Menu](?path=/docs/ui-dropdown-menu--docs) on a "more" button, because touch and keyboard
 * users may never find it. For an app-level File/Edit bar use [Menubar](?path=/docs/ui-menubar--docs).
 *
 * @summary a menu of actions opened by right-clicking an area
 */
const meta = preview.meta({
  title: "UI/Context Menu",
  component: ContextMenu,
  subcomponents: {
    ContextMenuTrigger,
    ContextMenuContent,
    ContextMenuGroup,
    ContextMenuLabel,
    ContextMenuItem,
    ContextMenuCheckboxItem,
    ContextMenuRadioGroup,
    ContextMenuRadioItem,
    ContextMenuSeparator,
    ContextMenuShortcut,
    ContextMenuSub,
    ContextMenuSubTrigger,
    ContextMenuSubContent,
  },
})

/**
 * Quick actions on a file or row. Picking an item runs it and closes the menu.
 *
 * @summary for quick right-click actions on a file or row
 */
export const Default = meta.story({
  name: "Default",
  args: { onOpenChange: fn() },
  render: (args) => (
    <ContextMenu {...args}>
      <ContextMenuTrigger className="flex h-36 w-72 items-center justify-center rounded-lg border border-dashed text-sm">
        Right-click report.pdf
      </ContextMenuTrigger>
      <ContextMenuContent className="w-48">
        <ContextMenuItem>
          <PencilIcon />
          Rename
        </ContextMenuItem>
        <ContextMenuItem>
          <CopyIcon />
          Duplicate
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  ),
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.pointer({
      keys: "[MouseRight]",
      target: canvas.getByText("Right-click report.pdf"),
    })
    const item = await screen.findByRole("menuitem", { name: "Rename" })
    await waitFor(() => expect(item).toBeVisible())
    await userEvent.click(item)
    await waitFor(() =>
      expect(screen.queryByRole("menu")).not.toBeInTheDocument()
    )
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.anything()
    )
  },
})

/**
 * Show the keyboard shortcut of each action so power users learn it. The shortcut is a hint only; bind
 * the keys yourself.
 *
 * @summary to teach power users the keyboard shortcut of each action
 */
export const WithShortcuts = meta.story({
  name: "With Shortcuts",
  render: (args) => (
    <ContextMenu {...args}>
      <ContextMenuTrigger className="flex h-36 w-72 items-center justify-center rounded-lg border border-dashed text-sm">
        Right-click the page
      </ContextMenuTrigger>
      <ContextMenuContent className="w-48">
        <ContextMenuItem>
          Back
          <ContextMenuShortcut>⌘[</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>
          Forward
          <ContextMenuShortcut>⌘]</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>
          Reload
          <ContextMenuShortcut>⌘R</ContextMenuShortcut>
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  ),
})

/**
 * Independent on/off options for the clicked area, such as which guides a canvas shows. The menu stays
 * open so several can be toggled.
 *
 * @summary for independent on/off options of the clicked area
 */
export const CheckboxItems = meta.story({
  name: "Checkbox Items",
  render: (args) => (
    <ContextMenu {...args}>
      <ContextMenuTrigger className="flex h-36 w-72 items-center justify-center rounded-lg border border-dashed text-sm">
        Right-click the canvas
      </ContextMenuTrigger>
      <ContextMenuContent className="w-48">
        <ContextMenuGroup>
          <ContextMenuLabel>Show</ContextMenuLabel>
          <ContextMenuCheckboxItem defaultChecked>
            Rulers
          </ContextMenuCheckboxItem>
          <ContextMenuCheckboxItem>Grid</ContextMenuCheckboxItem>
        </ContextMenuGroup>
      </ContextMenuContent>
    </ContextMenu>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.pointer({
      keys: "[MouseRight]",
      target: canvas.getByText("Right-click the canvas"),
    })
    const item = await screen.findByRole("menuitemcheckbox", { name: "Grid" })
    await waitFor(() => expect(item).toBeVisible())
    await expect(item).toHaveAttribute("aria-checked", "false")
    await userEvent.click(item)
    await waitFor(() => expect(item).toHaveAttribute("aria-checked", "true"))
  },
})

/**
 * One choice out of a few for the clicked area, such as the zoom level.
 *
 * @summary for one choice out of a few, such as the zoom level
 */
export const RadioItems = meta.story({
  name: "Radio Items",
  render: (args) => (
    <ContextMenu {...args}>
      <ContextMenuTrigger className="flex h-36 w-72 items-center justify-center rounded-lg border border-dashed text-sm">
        Right-click the image
      </ContextMenuTrigger>
      <ContextMenuContent className="w-48">
        <ContextMenuGroup>
          <ContextMenuLabel>Zoom</ContextMenuLabel>
          <ContextMenuRadioGroup defaultValue="fit">
            <ContextMenuRadioItem value="fit">
              Fit to screen
            </ContextMenuRadioItem>
            <ContextMenuRadioItem value="100">100%</ContextMenuRadioItem>
            <ContextMenuRadioItem value="200">200%</ContextMenuRadioItem>
          </ContextMenuRadioGroup>
        </ContextMenuGroup>
      </ContextMenuContent>
    </ContextMenu>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.pointer({
      keys: "[MouseRight]",
      target: canvas.getByText("Right-click the image"),
    })
    const item = await screen.findByRole("menuitemradio", { name: "100%" })
    await waitFor(() => expect(item).toBeVisible())
    await userEvent.click(item)
    await waitFor(() => expect(item).toHaveAttribute("aria-checked", "true"))
    await expect(
      screen.getByRole("menuitemradio", { name: "Fit to screen" })
    ).toHaveAttribute("aria-checked", "false")
  },
})

/**
 * Group related secondary actions, such as "Move to" targets, in a nested menu to keep the top level short.
 *
 * @summary to keep the menu short when secondary actions belong together
 */
export const Submenu = meta.story({
  name: "Submenu",
  render: (args) => (
    <ContextMenu {...args}>
      <ContextMenuTrigger className="flex h-36 w-72 items-center justify-center rounded-lg border border-dashed text-sm">
        Right-click the message
      </ContextMenuTrigger>
      <ContextMenuContent className="w-48">
        <ContextMenuItem>Reply</ContextMenuItem>
        <ContextMenuSub>
          <ContextMenuSubTrigger>Move to</ContextMenuSubTrigger>
          <ContextMenuSubContent>
            <ContextMenuItem>Archive</ContextMenuItem>
            <ContextMenuItem>Spam</ContextMenuItem>
          </ContextMenuSubContent>
        </ContextMenuSub>
      </ContextMenuContent>
    </ContextMenu>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.pointer({
      keys: "[MouseRight]",
      target: canvas.getByText("Right-click the message"),
    })
    const moveTo = await screen.findByRole("menuitem", { name: "Move to" })
    await waitFor(() => expect(moveTo).toBeVisible())
    await userEvent.click(moveTo)
    const archive = await screen.findByRole("menuitem", { name: "Archive" })
    await waitFor(() => expect(archive).toBeVisible())
  },
})

/**
 * Mark delete and other irreversible actions with `variant="destructive"`, last and after a separator.
 *
 * @summary for delete and other actions that cannot be undone
 */
export const Destructive = meta.story({
  name: "Destructive",
  render: (args) => (
    <ContextMenu {...args}>
      <ContextMenuTrigger className="flex h-36 w-72 items-center justify-center rounded-lg border border-dashed text-sm">
        Right-click the row
      </ContextMenuTrigger>
      <ContextMenuContent className="w-48">
        <ContextMenuItem>Edit</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem variant="destructive">
          <TrashIcon />
          Delete row
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  ),
})

/**
 * Keep an unavailable action visible but `disabled`, so users know it exists, for example Paste with
 * an empty clipboard.
 *
 * @summary when an action exists but does not apply now, such as Paste
 */
export const Disabled = meta.story({
  name: "Disabled",
  render: (args) => (
    <ContextMenu {...args}>
      <ContextMenuTrigger className="flex h-36 w-72 items-center justify-center rounded-lg border border-dashed text-sm">
        Right-click the cell
      </ContextMenuTrigger>
      <ContextMenuContent className="w-48">
        <ContextMenuItem>Copy</ContextMenuItem>
        <ContextMenuItem disabled>Paste</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.pointer({
      keys: "[MouseRight]",
      target: canvas.getByText("Right-click the cell"),
    })
    const item = await screen.findByRole("menuitem", { name: "Paste" })
    await waitFor(() => expect(item).toBeVisible())
    await expect(item).toHaveAttribute("aria-disabled", "true")
  },
})

/**
 * `inset` indents a label or an item without an icon so it lines up with items that have a leading icon.
 *
 * @summary to line up items without an icon with items that have one
 */
export const Inset = meta.story({
  name: "Inset",
  render: (args) => (
    <ContextMenu {...args}>
      <ContextMenuTrigger className="flex h-36 w-72 items-center justify-center rounded-lg border border-dashed text-sm">
        Right-click the layer
      </ContextMenuTrigger>
      <ContextMenuContent className="w-48">
        <ContextMenuGroup>
          <ContextMenuLabel inset>Layer</ContextMenuLabel>
          <ContextMenuItem>
            <CopyIcon />
            Duplicate
          </ContextMenuItem>
          <ContextMenuItem inset>Bring to front</ContextMenuItem>
        </ContextMenuGroup>
      </ContextMenuContent>
    </ContextMenu>
  ),
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
