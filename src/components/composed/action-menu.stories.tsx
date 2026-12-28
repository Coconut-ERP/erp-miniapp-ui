import preview from "../../../.storybook/preview"
import { useState } from "react"
import { expect, fn, screen, waitFor, fireEvent, within } from "storybook/test"
import {
  CopyIcon,
  EllipsisIcon,
  LogOutIcon,
  PencilIcon,
  SettingsIcon,
  TrashIcon,
  UserIcon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { ActionMenu } from "./action-menu"
import type { MenuActionEntry } from "./shared"

/**
 * ActionMenu renders a DropdownMenu from an `items` list. Every menu entry type is one object:
 * actions (`item`, the default, with `icon`, `shortcut`, `destructive` and `onSelect`), `checkbox`,
 * `radio-group`, `separator`, `label`, `group` and `submenu`. The same `items` work in
 * [ContextActionMenu](?path=/docs/composed-contextactionmenu--docs) and
 * [MenubarView](?path=/docs/composed-menubarview--docs).
 * Use when the actions come from data or follow the usual layout; for custom layouts use
 * [DropdownMenu](?path=/docs/ui-dropdown-menu--docs).
 *
 * @summary a dropdown menu of actions built from an items list
 */
const meta = preview.meta({
  title: "Composed/ActionMenu",
  component: ActionMenu,
})

export default meta

/**
 * An account menu: a group with a heading, icons and shortcut hints, and a disabled action. Picking an
 * action calls its `onSelect` and closes the menu.
 *
 * @summary for a set of actions behind one button
 */
export const Default = meta.story({
  name: "Default",
  args: {
    trigger: <Button variant="outline">My account</Button>,
    items: [
      {
        type: "group",
        heading: "Signed in as Ada",
        items: [
          {
            label: "Profile",
            icon: <UserIcon />,
            shortcut: "⇧⌘P",
            onSelect: fn(),
          },
          {
            label: "Settings",
            icon: <SettingsIcon />,
            shortcut: "⌘,",
            disabled: true,
          },
        ],
      },
      { type: "separator" },
      { label: "Log out", icon: <LogOutIcon /> },
    ],
    className: "w-52",
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "My account" }))
    const item = await screen.findByRole("menuitem", { name: /Profile/ })
    await waitFor(() => expect(item).toBeVisible())
    await expect(
      screen.getByRole("menuitem", { name: /Settings/ })
    ).toHaveAttribute("aria-disabled", "true")
    await userEvent.click(item)
    const group = args.items[0] as { items: readonly MenuActionEntry[] }
    await expect(group.items[0].onSelect).toHaveBeenCalledOnce()
    await waitFor(() =>
      expect(screen.queryByRole("menu")).not.toBeInTheDocument()
    )
  },
})

/**
 * `checkbox` entries toggle a setting and `radio-group` entries pick one option; both keep the menu
 * open and report through their callbacks, so the parent holds the state.
 *
 * @summary for view options such as visible panels and sort order
 */
export const CheckboxAndRadio = meta.story({
  name: "Checkbox And Radio",
  args: {
    trigger: <Button variant="outline">View</Button>,
    items: [],
    className: "w-48",
  },
  render: function CheckboxAndRadioRender(args) {
    const [statusBar, setStatusBar] = useState(true)
    const [sort, setSort] = useState("updated")
    return (
      <ActionMenu
        {...args}
        items={[
          {
            type: "group",
            heading: "Panels",
            items: [
              {
                type: "checkbox",
                label: "Status bar",
                checked: statusBar,
                onCheckedChange: setStatusBar,
              },
            ],
          },
          { type: "separator" },
          {
            type: "group",
            heading: "Sort by",
            items: [
              {
                type: "radio-group",
                value: sort,
                onValueChange: setSort,
                items: [
                  { value: "name", label: "Name" },
                  { value: "updated", label: "Last updated" },
                ],
              },
            ],
          },
        ]}
      />
    )
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "View" }))
    const statusBar = await screen.findByRole("menuitemcheckbox", {
      name: "Status bar",
    })
    await waitFor(() => expect(statusBar).toBeVisible())
    await expect(statusBar).toHaveAttribute("aria-checked", "true")
    await userEvent.click(statusBar)
    await waitFor(() =>
      expect(statusBar).toHaveAttribute("aria-checked", "false")
    )
    await userEvent.click(screen.getByRole("menuitemradio", { name: "Name" }))
    await waitFor(() =>
      expect(
        screen.getByRole("menuitemradio", { name: "Name" })
      ).toHaveAttribute("aria-checked", "true")
    )
  },
})

/**
 * A `submenu` entry groups secondary actions in a nested menu to keep the top level short.
 *
 * @summary to tuck secondary actions into a nested menu
 */
export const Submenu = meta.story({
  name: "Submenu",
  args: {
    trigger: <Button variant="outline">Share</Button>,
    items: [
      { label: "Copy link", icon: <CopyIcon /> },
      {
        type: "submenu",
        label: "Send to",
        items: [{ label: "Email", onSelect: fn() }, { label: "Slack" }],
      },
    ],
    className: "w-44",
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Share" }))
    const sendTo = await screen.findByRole("menuitem", { name: "Send to" })
    await waitFor(() => expect(sendTo).toBeVisible())
    await userEvent.click(sendTo)
    const email = await screen.findByRole("menuitem", { name: "Email" })
    await waitFor(() => expect(email).toBeVisible())
    // a pointer click right after opening races the submenu animation (pointer-events: none); use the keyboard
    await userEvent.keyboard("{ArrowRight}")
    await waitFor(() => expect(email).toHaveFocus())
    await userEvent.keyboard("{Enter}")
    const submenu = args.items[1] as { items: readonly MenuActionEntry[] }
    await expect(submenu.items[0].onSelect).toHaveBeenCalledOnce()
  },
})

/**
 * A row's "more actions" menu. Mark delete and other irreversible actions `destructive`, last and
 * after a separator; confirm them with [ConfirmDialog](?path=/docs/composed-confirmdialog--docs).
 *
 * @summary for a row's more-actions button with a delete action
 */
export const Destructive = meta.story({
  name: "Destructive",
  args: {
    trigger: (
      <Button variant="ghost" size="icon" aria-label="More actions">
        <EllipsisIcon />
      </Button>
    ),
    items: [
      { label: "Rename", icon: <PencilIcon /> },
      { label: "Duplicate", icon: <CopyIcon /> },
      { type: "separator" },
      {
        label: "Delete",
        icon: <TrashIcon />,
        destructive: true,
        onSelect: fn(),
      },
    ],
    align: "end",
    className: "w-40",
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "More actions" }))
    const item = await screen.findByRole("menuitem", { name: "Delete" })
    await waitFor(() => expect(item).toBeVisible())
    await expect(item).toHaveAttribute("data-variant", "destructive")
    await userEvent.click(item)
    await expect(
      (args.items[3] as MenuActionEntry).onSelect
    ).toHaveBeenCalledOnce()
  },
})

/**
 * The parent owns the open state through `open` and `onOpenChange`, such as to close the menu from
 * outside.
 *
 * @summary when the parent owns the open state
 */
export const Controlled = meta.story({
  name: "Controlled",
  args: {
    trigger: <Button variant="outline">My account</Button>,
    items: [
      { label: "Profile", icon: <UserIcon /> },
      { label: "Log out", icon: <LogOutIcon /> },
    ],
    onOpenChange: fn(),
  },
  render: function ControlledRender(args) {
    const [open, setOpen] = useState(false)
    return (
      <div className="flex flex-col items-start gap-2">
        <ActionMenu
          {...args}
          open={open}
          onOpenChange={(next) => {
            setOpen(next)
            args.onOpenChange?.(next)
          }}
        />
        <p className="text-sm text-muted-foreground">Open: {String(open)}</p>
      </div>
    )
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "My account" }))
    await waitFor(() =>
      expect(canvas.getByText("Open: true")).toBeInTheDocument()
    )
    await expect(args.onOpenChange).toHaveBeenCalledWith(true)
    await userEvent.keyboard("{Escape}")
    await waitFor(() =>
      expect(canvas.getByText("Open: false")).toBeInTheDocument()
    )
  },
})

/**
 * On screens below 768px the menu opens as a sheet on the bottom edge, full width whatever `className`
 * says, without shortcut hints. `sheetTitle` is its heading, useful when the trigger is only an icon.
 *
 * @summary on small screens, where the menu opens as a bottom sheet
 */
export const Mobile = meta.story({
  name: "Mobile",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    trigger: (
      <Button variant="outline" size="icon" aria-label="Row actions">
        <EllipsisIcon />
      </Button>
    ),
    sheetTitle: "PO-1042",
    items: [
      { label: "Edit", icon: <PencilIcon />, shortcut: "⌘E", onSelect: fn() },
      { type: "separator" },
      { label: "Delete", icon: <TrashIcon />, destructive: true },
    ],
    className: "w-44",
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Row actions" }))
    const menu = await screen.findByRole("menu")
    await waitFor(() => {
      const box = menu.getBoundingClientRect()
      expect(box.width).toBe(window.innerWidth)
      expect(Math.abs(box.bottom - window.innerHeight)).toBeLessThan(1)
    })
    await expect(screen.getByText("PO-1042")).toBeVisible()
    await expect(screen.getByText("⌘E")).not.toBeVisible()
    await userEvent.click(screen.getByRole("menuitem", { name: /Edit/ }))
    const edit = args.items[0] as MenuActionEntry
    await expect(edit.onSelect).toHaveBeenCalledOnce()
  },
})

/**
 * On small screens a `submenu` opens as a second sheet; its first row goes back to the parent menu.
 *
 * @summary for a nested menu on a small screen
 */
export const SubmenuOnMobile = meta.story({
  name: "Submenu On Mobile",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    trigger: <Button variant="outline">Share</Button>,
    closeLabel: "Dismiss",
    items: [
      { label: "Copy link", icon: <CopyIcon /> },
      {
        type: "submenu",
        label: "Send to",
        items: [{ label: "Email", onSelect: fn() }, { label: "Slack" }],
      },
    ],
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Share" }))
    const sendTo = await screen.findByRole("menuitem", { name: "Send to" })
    await waitFor(() => expect(sendTo).toBeVisible())
    // iOS reports a hover where the last tap was; it must not open the submenu
    await userEvent.hover(sendTo)
    await new Promise((resolve) => setTimeout(resolve, 300))
    await expect(
      screen.queryByRole("menuitem", { name: "Email" })
    ).not.toBeInTheDocument()
    sendTo.focus()
    await userEvent.keyboard("{Enter}")
    const email = await screen.findByRole("menuitem", { name: "Email" })
    await waitFor(() => expect(email).toBeVisible())
    const back = email.parentElement!.querySelector<HTMLElement>(
      "[data-slot=dropdown-menu-item]"
    )!
    await expect(back).toHaveTextContent("Send to")
    back.focus()
    await userEvent.keyboard("{Enter}")
    await waitFor(() => expect(email).not.toBeInTheDocument())
    await waitFor(() => expect(sendTo).toHaveFocus())
    // a swipe also goes back one level
    await userEvent.keyboard("{Enter}")
    const again = await screen.findByRole("menuitem", { name: "Email" })
    const submenuPopup = again.closest("[role=menu]")!
    const handle = submenuPopup.querySelector(
      "[data-slot=bottom-sheet-header]"
    )!
    fireEvent.mouseDown(handle, { clientY: 0 })
    fireEvent.mouseMove(handle, { clientY: 300 })
    fireEvent.mouseUp(handle, { clientY: 300 })
    await waitFor(() => expect(again).not.toBeInTheDocument())
    await expect(sendTo).toBeVisible()
    // the X of a submenu has the name given to the menu and closes all of it
    sendTo.focus()
    await userEvent.keyboard("{Enter}")
    const inSubmenu = await screen.findByRole("menuitem", { name: "Email" })
    const close = within(inSubmenu.closest<HTMLElement>("[role=menu]")!)
    await userEvent.click(close.getByRole("menuitem", { name: "Dismiss" }))
    await waitFor(() =>
      expect(screen.queryByRole("menu")).not.toBeInTheDocument()
    )
    await userEvent.click(canvas.getByRole("button", { name: "Share" }))
    const parentRow = await screen.findByRole("menuitem", { name: "Send to" })
    await waitFor(() => expect(parentRow).toBeVisible())
    parentRow.focus()
    await userEvent.keyboard("{Enter}")
    const reopened = await screen.findByRole("menuitem", { name: "Email" })
    reopened.focus()
    await userEvent.keyboard("{Enter}")
    const submenu = args.items[1] as { items: readonly MenuActionEntry[] }
    await expect(submenu.items[0].onSelect).toHaveBeenCalledOnce()
    await waitFor(() =>
      expect(screen.queryByRole("menu")).not.toBeInTheDocument()
    )
  },
})

/**
 * `sheetHeight="full"` gives the menu the whole screen. That leaves no backdrop to tap, so the sheet
 * shows an X button; `closeLabel` translates its name.
 *
 * @summary for a long menu on a small screen
 */
export const FullHeightOnMobile = meta.story({
  name: "Full Height On Mobile",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    trigger: <Button variant="outline">Actions</Button>,
    sheetTitle: "PO-1042",
    sheetHeight: "full",
    items: [
      { label: "Edit", icon: <PencilIcon />, onSelect: fn() },
      { label: "Copy link", icon: <CopyIcon /> },
      { type: "separator" },
      { label: "Delete", icon: <TrashIcon />, destructive: true },
    ],
  },
  play: async ({ canvas, userEvent, args }) => {
    const trigger = canvas.getByRole("button", { name: "Actions" })
    await userEvent.click(trigger)
    const menu = await screen.findByRole("menu")
    await waitFor(() =>
      expect(menu.getBoundingClientRect().height).toBe(window.innerHeight)
    )
    await userEvent.click(screen.getByRole("menuitem", { name: "Close" }))
    await waitFor(() =>
      expect(screen.queryByRole("menu")).not.toBeInTheDocument()
    )
    await expect(trigger).toHaveFocus()
    await expect(
      (args.items[0] as MenuActionEntry).onSelect
    ).not.toHaveBeenCalled()
  },
})

/**
 * Below full height the X of the sheet is for screen readers and keyboards only: the last item of the
 * menu, shown when focus reaches it.
 *
 * @summary closing without a swipe
 */
export const CloseButtonOnMobile = meta.story({
  name: "Close Button On Mobile",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    trigger: <Button variant="outline">Actions</Button>,
    sheetTitle: "PO-1042",
    items: [
      { label: "Edit", icon: <PencilIcon />, onSelect: fn() },
      { label: "Copy link", icon: <CopyIcon /> },
    ],
  },
  play: async ({ canvas, userEvent, args }) => {
    await waitFor(() => expect(window.innerWidth).toBeLessThan(768))
    const trigger = canvas.getByRole("button", { name: "Actions" })
    trigger.focus()
    await userEvent.keyboard("{Enter}")
    const edit = await screen.findByRole("menuitem", { name: /Edit/ })
    await waitFor(() => expect(edit).toHaveFocus())
    const items = screen.getAllByRole("menuitem")
    const close = screen.getByRole("menuitem", { name: "Close" })
    await expect(items[items.length - 1]).toBe(close)
    await expect(close.getBoundingClientRect().width).toBeLessThanOrEqual(1)
    await userEvent.click(close)
    await waitFor(() =>
      expect(screen.queryByRole("menu")).not.toBeInTheDocument()
    )
    await expect(
      (args.items[0] as MenuActionEntry).onSelect
    ).not.toHaveBeenCalled()
  },
})
