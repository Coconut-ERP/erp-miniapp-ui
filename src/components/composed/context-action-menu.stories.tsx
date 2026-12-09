import preview from "../../../.storybook/preview"
import { useState } from "react"
import { expect, fn, screen, waitFor } from "storybook/test"
import { CopyIcon, PencilIcon, TrashIcon } from "lucide-react"
import { ContextActionMenu } from "./context-action-menu"
import type { MenuActionEntry } from "./shared"

/**
 * ContextActionMenu renders a ContextMenu from an `items` list, opened by right-clicking (or
 * long-pressing) the `children` area. It takes the same `items` as
 * [ActionMenu](?path=/docs/composed-actionmenu--docs); every action in it must also be reachable
 * another way, such as an ActionMenu on a "more" button.
 * Use when a file, row or canvas object needs right-click actions; for custom layouts use
 * [ContextMenu](?path=/docs/ui-context-menu--docs).
 *
 * @summary a right-click menu of actions built from an items list
 */
const meta = preview.meta({
  title: "Composed/ContextActionMenu",
  component: ContextActionMenu,
})

export default meta

const area =
  "flex h-36 w-72 items-center justify-center rounded-lg border border-dashed text-sm"
/**
 * Right-click the area to open the menu; picking an action calls its `onSelect` and closes the menu.
 *
 * @summary for right-click actions on a file or row
 */
export const Default = meta.story({
  name: "Default",
  args: {
    children: "Right-click report.pdf",
    className: area,
    items: [
      { label: "Rename", icon: <PencilIcon />, shortcut: "F2", onSelect: fn() },
      { label: "Duplicate", icon: <CopyIcon />, shortcut: "⌘D" },
    ],
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.pointer({
      keys: "[MouseRight]",
      target: canvas.getByText("Right-click report.pdf"),
    })
    const item = await screen.findByRole("menuitem", { name: /Rename/ })
    await waitFor(() => expect(item).toBeVisible())
    await userEvent.click(item)
    await expect(
      (args.items[0] as MenuActionEntry).onSelect
    ).toHaveBeenCalledOnce()
    await waitFor(() =>
      expect(screen.queryByRole("menu")).not.toBeInTheDocument()
    )
  },
})

/**
 * `checkbox` entries toggle a setting and `radio-group` entries pick one option; the menu stays open
 * and the parent holds the state.
 *
 * @summary for view options on a canvas
 */
export const CheckboxAndRadio = meta.story({
  name: "Checkbox And Radio",
  args: { children: "Right-click the canvas", className: area, items: [] },
  render: function CheckboxAndRadioRender(args) {
    const [grid, setGrid] = useState(false)
    const [zoom, setZoom] = useState("fit")
    return (
      <ContextActionMenu
        {...args}
        items={[
          {
            type: "checkbox",
            label: "Grid",
            checked: grid,
            onCheckedChange: setGrid,
          },
          { type: "separator" },
          { type: "label", label: "Zoom" },
          {
            type: "radio-group",
            value: zoom,
            onValueChange: setZoom,
            items: [
              { value: "fit", label: "Fit to screen" },
              { value: "100", label: "100%" },
            ],
          },
        ]}
      />
    )
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.pointer({
      keys: "[MouseRight]",
      target: canvas.getByText("Right-click the canvas"),
    })
    const grid = await screen.findByRole("menuitemcheckbox", { name: "Grid" })
    await waitFor(() => expect(grid).toBeVisible())
    await userEvent.click(grid)
    await waitFor(() => expect(grid).toHaveAttribute("aria-checked", "true"))
    await userEvent.click(screen.getByRole("menuitemradio", { name: "100%" }))
    await waitFor(() =>
      expect(
        screen.getByRole("menuitemradio", { name: "100%" })
      ).toHaveAttribute("aria-checked", "true")
    )
  },
})

/**
 * A `submenu` entry keeps secondary actions, such as export formats, out of the top level.
 *
 * @summary to tuck secondary actions into a nested menu
 */
export const Submenu = meta.story({
  name: "Submenu",
  args: {
    children: "Right-click the image",
    className: area,
    items: [
      { label: "Copy", icon: <CopyIcon /> },
      {
        type: "submenu",
        label: "Copy as",
        items: [{ label: "PNG", onSelect: fn() }, { label: "SVG" }],
      },
    ],
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.pointer({
      keys: "[MouseRight]",
      target: canvas.getByText("Right-click the image"),
    })
    const copyAs = await screen.findByRole("menuitem", { name: "Copy as" })
    await waitFor(() => expect(copyAs).toBeVisible())
    await userEvent.click(copyAs)
    const png = await screen.findByRole("menuitem", { name: "PNG" })
    await waitFor(() => expect(png).toBeVisible())
    // a pointer click right after opening races the submenu animation (pointer-events: none); use the keyboard
    await userEvent.keyboard("{ArrowRight}")
    await waitFor(() => expect(png).toHaveFocus())
    await userEvent.keyboard("{Enter}")
    const submenu = args.items[1] as { items: readonly MenuActionEntry[] }
    await expect(submenu.items[0].onSelect).toHaveBeenCalledOnce()
  },
})

/**
 * Mark delete and other irreversible actions `destructive`, last and after a separator.
 *
 * @summary for a right-click delete action
 */
export const Destructive = meta.story({
  name: "Destructive",
  args: {
    children: "Right-click the message",
    className: area,
    items: [
      { label: "Edit", icon: <PencilIcon /> },
      { type: "separator" },
      {
        label: "Delete",
        icon: <TrashIcon />,
        destructive: true,
        onSelect: fn(),
      },
    ],
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.pointer({
      keys: "[MouseRight]",
      target: canvas.getByText("Right-click the message"),
    })
    const item = await screen.findByRole("menuitem", { name: "Delete" })
    await waitFor(() => expect(item).toBeVisible())
    await expect(item).toHaveAttribute("data-variant", "destructive")
    await userEvent.click(item)
    await expect(
      (args.items[2] as MenuActionEntry).onSelect
    ).toHaveBeenCalledOnce()
  },
})
