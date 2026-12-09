import preview from "../../../.storybook/preview"
import { useState } from "react"
import { expect, fn, screen, waitFor } from "storybook/test"
import { MenubarView } from "./menubar-view"
import type { MenuActionEntry } from "./shared"

/**
 * MenubarView renders a Menubar from a `menus` list; each menu has a `label` for its trigger and the same
 * `items` as [ActionMenu](?path=/docs/composed-actionmenu--docs). Once one menu is open, the arrow
 * keys and hover move between menus.
 * Use when a desktop-style app needs a File/Edit/View bar; for custom layouts use
 * [Menubar](?path=/docs/ui-menubar--docs).
 *
 * @summary a bar of File/Edit/View menus built from a menus list
 */
const meta = preview.meta({
  title: "Composed/MenubarView",
  component: MenubarView,
})

export default meta

/**
 * A File and an Edit menu with shortcut hints. Picking a command calls its `onSelect` and closes the menu.
 *
 * @summary for the top bar of a desktop-style editor
 */
export const Default = meta.story({
  name: "Default",
  args: {
    menus: [
      {
        label: "File",
        items: [
          { label: "New file", shortcut: "⌘N", onSelect: fn() },
          { label: "Open…", shortcut: "⌘O" },
          { type: "separator" },
          { label: "Save", shortcut: "⌘S" },
        ],
      },
      {
        label: "Edit",
        items: [
          { label: "Undo", shortcut: "⌘Z" },
          { label: "Redo", shortcut: "⇧⌘Z", disabled: true },
        ],
      },
    ],
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("menuitem", { name: "File" }))
    const item = await screen.findByRole("menuitem", { name: /New file/ })
    await waitFor(() => expect(item).toBeVisible())
    await userEvent.click(item)
    await expect(
      (args.menus[0].items[0] as MenuActionEntry).onSelect
    ).toHaveBeenCalledOnce()
    await waitFor(() =>
      expect(screen.queryByRole("menu")).not.toBeInTheDocument()
    )
  },
})

/**
 * A View menu with `checkbox` toggles and a `radio-group`; the menu stays open and the parent holds
 * the state.
 *
 * @summary for view toggles and a single choice
 */
export const CheckboxAndRadio = meta.story({
  name: "Checkbox And Radio",
  args: { menus: [] },
  render: function CheckboxAndRadioRender(args) {
    const [statusBar, setStatusBar] = useState(true)
    const [profile, setProfile] = useState("work")
    return (
      <MenubarView
        {...args}
        menus={[
          {
            label: "View",
            items: [
              {
                type: "checkbox",
                label: "Status bar",
                checked: statusBar,
                onCheckedChange: setStatusBar,
              },
              { type: "separator" },
              {
                type: "group",
                heading: "Profile",
                items: [
                  {
                    type: "radio-group",
                    value: profile,
                    onValueChange: setProfile,
                    items: [
                      { value: "work", label: "Work" },
                      { value: "personal", label: "Personal" },
                    ],
                  },
                ],
              },
            ],
          },
        ]}
      />
    )
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("menuitem", { name: "View" }))
    const statusBar = await screen.findByRole("menuitemcheckbox", {
      name: "Status bar",
    })
    await waitFor(() => expect(statusBar).toBeVisible())
    await userEvent.click(statusBar)
    await waitFor(() =>
      expect(statusBar).toHaveAttribute("aria-checked", "false")
    )
    await userEvent.click(
      screen.getByRole("menuitemradio", { name: "Personal" })
    )
    await waitFor(() =>
      expect(
        screen.getByRole("menuitemradio", { name: "Personal" })
      ).toHaveAttribute("aria-checked", "true")
    )
  },
})

/**
 * A `submenu` entry nests related commands, such as export formats.
 *
 * @summary to nest related commands
 */
export const Submenu = meta.story({
  name: "Submenu",
  args: {
    menus: [
      {
        label: "File",
        items: [
          { label: "Save" },
          {
            type: "submenu",
            label: "Export as",
            items: [{ label: "PDF", onSelect: fn() }, { label: "HTML" }],
          },
        ],
      },
    ],
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("menuitem", { name: "File" }))
    const exportAs = await screen.findByRole("menuitem", { name: "Export as" })
    await waitFor(() => expect(exportAs).toBeVisible())
    await userEvent.click(exportAs)
    const pdf = await screen.findByRole("menuitem", { name: "PDF" })
    await waitFor(() => expect(pdf).toBeVisible())
    // a pointer click right after opening races the submenu animation (pointer-events: none); use the keyboard
    await userEvent.keyboard("{ArrowRight}")
    await waitFor(() => expect(pdf).toHaveFocus())
    await userEvent.keyboard("{Enter}")
    const submenu = args.menus[0].items[1] as {
      items: readonly MenuActionEntry[]
    }
    await expect(submenu.items[0].onSelect).toHaveBeenCalledOnce()
  },
})

/**
 * Mark delete and other irreversible commands `destructive`, last and after a separator.
 *
 * @summary for an irreversible command in a menu
 */
export const Destructive = meta.story({
  name: "Destructive",
  args: {
    menus: [
      {
        label: "Project",
        items: [
          { label: "Rename…" },
          { type: "separator" },
          { label: "Delete project", destructive: true, onSelect: fn() },
        ],
      },
    ],
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("menuitem", { name: "Project" }))
    const item = await screen.findByRole("menuitem", { name: "Delete project" })
    await waitFor(() => expect(item).toBeVisible())
    await expect(item).toHaveAttribute("data-variant", "destructive")
    await userEvent.click(item)
    await expect(
      (args.menus[0].items[2] as MenuActionEntry).onSelect
    ).toHaveBeenCalledOnce()
  },
})
