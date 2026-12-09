import preview from "../../../.storybook/preview"
import { expect, screen, waitFor } from "storybook/test"
import { FileIcon, TrashIcon } from "lucide-react"
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarGroup,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "@/components/ui/menubar"

/**
 * Menubar is a horizontal bar of menus (File, Edit, View) at the top of a desktop-style app, such as an
 * editor. Once one menu is open, the arrow keys and hover move between menus. Each `MenubarMenu` holds a
 * `MenubarTrigger` and a `MenubarContent` with the same items as a
 * [Dropdown Menu](?path=/docs/ui-dropdown-menu--docs). For one menu on a button use Dropdown Menu; for
 * site navigation between pages use [Navigation Menu](?path=/docs/ui-navigation-menu--docs).
 *
 * @summary a bar of File/Edit/View menus for desktop-style apps
 */
const meta = preview.meta({
  title: "UI/Menubar",
  component: Menubar,
  subcomponents: {
    MenubarMenu,
    MenubarTrigger,
    MenubarContent,
    MenubarGroup,
    MenubarLabel,
    MenubarItem,
    MenubarCheckboxItem,
    MenubarRadioGroup,
    MenubarRadioItem,
    MenubarSeparator,
    MenubarShortcut,
    MenubarSub,
    MenubarSubTrigger,
    MenubarSubContent,
  },
})

/**
 * The top bar of an editor with a menu per area. Picking an item runs it and closes the menu.
 *
 * @summary for the top bar of a desktop-style editor
 */
export const Default = meta.story({
  name: "Default",
  render: (args) => (
    <Menubar {...args}>
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>New file</MenubarItem>
          <MenubarItem>Open…</MenubarItem>
          <MenubarSeparator />
          <MenubarItem>Save</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Edit</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>Undo</MenubarItem>
          <MenubarItem>Redo</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("menuitem", { name: "File" }))
    const item = await screen.findByRole("menuitem", { name: "New file" })
    await waitFor(() => expect(item).toBeVisible())
    await userEvent.click(item)
    await waitFor(() =>
      expect(screen.queryByRole("menu")).not.toBeInTheDocument()
    )
  },
})

/**
 * Show the keyboard shortcut of each command so users learn it. The shortcut is a hint only; bind the
 * keys yourself.
 *
 * @summary to teach users the keyboard shortcut of each command
 */
export const WithShortcuts = meta.story({
  name: "With Shortcuts",
  render: (args) => (
    <Menubar {...args}>
      <MenubarMenu>
        <MenubarTrigger>Edit</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            Undo
            <MenubarShortcut>⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            Redo
            <MenubarShortcut>⇧⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem>
            Find
            <MenubarShortcut>⌘F</MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  ),
})

/**
 * Independent on/off view settings, such as which bars are shown. The menu stays open so several can be
 * toggled.
 *
 * @summary for independent on/off view settings, such as visible bars
 */
export const CheckboxItems = meta.story({
  name: "Checkbox Items",
  render: (args) => (
    <Menubar {...args}>
      <MenubarMenu>
        <MenubarTrigger>View</MenubarTrigger>
        <MenubarContent>
          <MenubarCheckboxItem defaultChecked>Toolbar</MenubarCheckboxItem>
          <MenubarCheckboxItem>Status bar</MenubarCheckboxItem>
          <MenubarCheckboxItem>Word count</MenubarCheckboxItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("menuitem", { name: "View" }))
    const item = await screen.findByRole("menuitemcheckbox", {
      name: "Status bar",
    })
    await waitFor(() => expect(item).toBeVisible())
    await expect(item).toHaveAttribute("aria-checked", "false")
    await userEvent.click(item)
    await waitFor(() => expect(item).toHaveAttribute("aria-checked", "true"))
  },
})

/**
 * One choice out of a few app-wide settings, such as the active profile or theme.
 *
 * @summary for one app-wide choice out of a few, such as the theme
 */
export const RadioItems = meta.story({
  name: "Radio Items",
  render: (args) => (
    <Menubar {...args}>
      <MenubarMenu>
        <MenubarTrigger>Profiles</MenubarTrigger>
        <MenubarContent>
          <MenubarGroup>
            <MenubarLabel>Active profile</MenubarLabel>
            <MenubarRadioGroup defaultValue="work">
              <MenubarRadioItem value="personal">Personal</MenubarRadioItem>
              <MenubarRadioItem value="work">Work</MenubarRadioItem>
            </MenubarRadioGroup>
          </MenubarGroup>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("menuitem", { name: "Profiles" }))
    const item = await screen.findByRole("menuitemradio", { name: "Personal" })
    await waitFor(() => expect(item).toBeVisible())
    await userEvent.click(item)
    await waitFor(() => expect(item).toHaveAttribute("aria-checked", "true"))
    await expect(
      screen.getByRole("menuitemradio", { name: "Work" })
    ).toHaveAttribute("aria-checked", "false")
  },
})

/**
 * Nest related commands, such as export formats, so the top-level menu stays short.
 *
 * @summary to keep a menu short when commands belong together
 */
export const Submenu = meta.story({
  name: "Submenu",
  render: (args) => (
    <Menubar {...args}>
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>Save</MenubarItem>
          <MenubarSub>
            <MenubarSubTrigger>Export as</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem>PDF</MenubarItem>
              <MenubarItem>Markdown</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("menuitem", { name: "File" }))
    const exportAs = await screen.findByRole("menuitem", { name: "Export as" })
    await waitFor(() => expect(exportAs).toBeVisible())
    await userEvent.click(exportAs)
    const pdf = await screen.findByRole("menuitem", { name: "PDF" })
    await waitFor(() => expect(pdf).toBeVisible())
  },
})

/**
 * Mark delete and other irreversible commands with `variant="destructive"`, last and after a separator.
 *
 * @summary for delete and other commands that cannot be undone
 */
export const Destructive = meta.story({
  name: "Destructive",
  render: (args) => (
    <Menubar {...args}>
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>Rename</MenubarItem>
          <MenubarSeparator />
          <MenubarItem variant="destructive">
            <TrashIcon />
            Move to trash
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  ),
})

/**
 * Keep a command that does not apply right now visible but `disabled`, such as Redo with nothing to redo.
 *
 * @summary when a command does not apply now, such as Redo with nothing to redo
 */
export const Disabled = meta.story({
  name: "Disabled",
  render: (args) => (
    <Menubar {...args}>
      <MenubarMenu>
        <MenubarTrigger>Edit</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>Undo</MenubarItem>
          <MenubarItem disabled>Redo</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("menuitem", { name: "Edit" }))
    const item = await screen.findByRole("menuitem", { name: "Redo" })
    await waitFor(() => expect(item).toBeVisible())
    await expect(item).toHaveAttribute("aria-disabled", "true")
  },
})

/**
 * `inset` indents a label or an item without an icon so it lines up with items that have a leading icon
 * or a checkbox.
 *
 * @summary to line up items without an icon with items that have one
 */
export const Inset = meta.story({
  name: "Inset",
  render: (args) => (
    <Menubar {...args}>
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarGroup>
            <MenubarLabel inset>Recent</MenubarLabel>
            <MenubarItem>
              <FileIcon />
              notes.md
            </MenubarItem>
            <MenubarItem inset>Clear recent</MenubarItem>
          </MenubarGroup>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  ),
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
