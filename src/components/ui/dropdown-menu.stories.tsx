import preview from "../../../.storybook/preview"
import { expect, fn, screen, waitFor } from "storybook/test"
import { LogOutIcon, SettingsIcon, TrashIcon, UserIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

/**
 * Dropdown Menu opens a list of actions or options from a button: an account menu, a "more actions"
 * button on a row, view options. Items run an action and close the menu; checkbox and radio items toggle
 * a setting. Open it with `render={<Button />}` on the trigger. For the same menu on right-click use
 * [Context Menu](?path=/docs/ui-context-menu--docs); for an app-level File/Edit bar use
 * [Menubar](?path=/docs/ui-menubar--docs); to pick a form value use [Select](?path=/docs/ui-select--docs);
 * to show content that is not a list of actions use [Popover](?path=/docs/ui-popover--docs).
 *
 * @summary a list of actions or options opened from a button
 */
const meta = preview.meta({
  title: "UI/Dropdown Menu",
  component: DropdownMenu,
  subcomponents: {
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuLabel,
    DropdownMenuItem,
    DropdownMenuCheckboxItem,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuSeparator,
    DropdownMenuShortcut,
    DropdownMenuSub,
    DropdownMenuSubTrigger,
    DropdownMenuSubContent,
  },
})

/**
 * An account menu: a labelled group of actions. Picking an item runs it and closes the menu.
 *
 * @summary for a set of actions behind one button, such as an account menu
 */
export const Default = meta.story({
  name: "Default",
  args: { onOpenChange: fn() },
  render: (args) => (
    <DropdownMenu {...args}>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        My account
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-48">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Signed in as Ada</DropdownMenuLabel>
          <DropdownMenuItem>
            <UserIcon />
            Profile
          </DropdownMenuItem>
          <DropdownMenuItem>
            <SettingsIcon />
            Settings
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <LogOutIcon />
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "My account" }))
    const item = await screen.findByRole("menuitem", { name: "Profile" })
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
 * Show the keyboard shortcut of each action so users learn it. The shortcut is a hint only; bind the
 * keys yourself.
 *
 * @summary to teach users the keyboard shortcut of each action
 */
export const WithShortcuts = meta.story({
  name: "With Shortcuts",
  render: (args) => (
    <DropdownMenu {...args}>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        Edit
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-48">
        <DropdownMenuItem>
          Undo
          <DropdownMenuShortcut>⌘Z</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem>
          Redo
          <DropdownMenuShortcut>⇧⌘Z</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          Copy
          <DropdownMenuShortcut>⌘C</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem>
          Paste
          <DropdownMenuShortcut>⌘V</DropdownMenuShortcut>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
})

/**
 * Independent on/off view options, such as which panels to show. The menu stays open so several can
 * be toggled.
 *
 * @summary for independent on/off view options, such as visible panels
 */
export const CheckboxItems = meta.story({
  name: "Checkbox Items",
  render: (args) => (
    <DropdownMenu {...args}>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        View
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-48">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Panels</DropdownMenuLabel>
          <DropdownMenuCheckboxItem defaultChecked>
            Status bar
          </DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem>Activity bar</DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem>Minimap</DropdownMenuCheckboxItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "View" }))
    const item = await screen.findByRole("menuitemcheckbox", {
      name: "Activity bar",
    })
    await waitFor(() => expect(item).toBeVisible())
    await expect(item).toHaveAttribute("aria-checked", "false")
    await userEvent.click(item)
    await waitFor(() => expect(item).toHaveAttribute("aria-checked", "true"))
  },
})

/**
 * One choice out of a few, such as sort order. Control it with `value` and `onValueChange` on the
 * radio group.
 *
 * @summary for one choice out of a few, such as sort order
 */
export const RadioItems = meta.story({
  name: "Radio Items",
  render: (args) => (
    <DropdownMenu {...args}>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        Sort
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-48">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Sort by</DropdownMenuLabel>
          <DropdownMenuRadioGroup defaultValue="updated">
            <DropdownMenuRadioItem value="name">Name</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="created">
              Date created
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="updated">
              Last updated
            </DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Sort" }))
    const item = await screen.findByRole("menuitemradio", { name: "Name" })
    await waitFor(() => expect(item).toBeVisible())
    await userEvent.click(item)
    await waitFor(() => expect(item).toHaveAttribute("aria-checked", "true"))
    await expect(
      screen.getByRole("menuitemradio", { name: "Last updated" })
    ).toHaveAttribute("aria-checked", "false")
  },
})

/**
 * Group related secondary actions, such as share targets, in a nested menu to keep the top level short.
 *
 * @summary to keep the menu short when secondary actions belong together
 */
export const Submenu = meta.story({
  name: "Submenu",
  render: (args) => (
    <DropdownMenu {...args}>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        Actions
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-48">
        <DropdownMenuItem>Rename</DropdownMenuItem>
        <DropdownMenuItem>Duplicate</DropdownMenuItem>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>Share</DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>Email link</DropdownMenuItem>
            <DropdownMenuItem>Copy link</DropdownMenuItem>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Actions" }))
    const share = await screen.findByRole("menuitem", { name: "Share" })
    await waitFor(() => expect(share).toBeVisible())
    await userEvent.click(share)
    const copy = await screen.findByRole("menuitem", { name: "Copy link" })
    await waitFor(() => expect(copy).toBeVisible())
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
    <DropdownMenu {...args}>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        Project
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-48">
        <DropdownMenuItem>Edit</DropdownMenuItem>
        <DropdownMenuItem>Archive</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">
          <TrashIcon />
          Delete project
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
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
    <DropdownMenu {...args}>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        Clipboard
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-48">
        <DropdownMenuItem>Copy</DropdownMenuItem>
        <DropdownMenuItem disabled>Paste</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Clipboard" }))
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
    <DropdownMenu {...args}>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        Layout
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-48">
        <DropdownMenuGroup>
          <DropdownMenuLabel inset>Layout</DropdownMenuLabel>
          <DropdownMenuItem>
            <SettingsIcon />
            Preferences
          </DropdownMenuItem>
          <DropdownMenuItem inset>Reset layout</DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta

/**
 * `mobile="sheet"` opens the menu as a sheet on the bottom edge of screens below 768px, with taller
 * rows and `sheetTitle` as its heading. From 768px up it is the usual dropdown.
 * [ActionMenu](?path=/docs/composed-actionmenu--docs) does this by default.
 *
 * @summary to open the menu as a bottom sheet on small screens
 */
export const MobileSheet = meta.story({
  name: "Mobile Sheet",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        Export
      </DropdownMenuTrigger>
      <DropdownMenuContent mobile="sheet" sheetTitle="Export as">
        <DropdownMenuItem>Excel</DropdownMenuItem>
        <DropdownMenuItem>PDF</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Export" }))
    const menu = await screen.findByRole("menu")
    await waitFor(() => {
      const box = menu.getBoundingClientRect()
      expect(box.width).toBe(window.innerWidth)
      expect(Math.abs(box.bottom - window.innerHeight)).toBeLessThan(1)
    })
    await expect(screen.getByText("Export as")).toBeVisible()
  },
})
