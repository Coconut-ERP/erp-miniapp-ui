import preview from "../../../.storybook/preview"
import { useState } from "react"
import { expect, fn, screen, waitFor } from "storybook/test"
import {
  CalendarIcon,
  CreditCardIcon,
  LayoutDashboardIcon,
  SettingsIcon,
  UserIcon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { CommandMenu } from "./command-menu"

/**
 * CommandMenu renders a Command from a `groups` list: each group has an optional `heading` and
 * `items` with `icon`, `shortcut`, `keywords`, `disabled` and `onSelect`. Typing filters by value,
 * text label and keywords; `emptyText` shows when nothing matches. Pass `open`/`onOpenChange` to
 * show it as a ⌘K palette in a dialog that closes after a command runs.
 * Use when the commands come from data or follow the usual layout; for custom layouts use
 * [Command](?path=/docs/ui-command--docs).
 *
 * @summary a searchable command list or ⌘K palette built from a groups list
 */
const meta = preview.meta({
  title: "Composed/CommandMenu",
  component: CommandMenu,
})

export default meta

/**
 * An inline menu, such as a search panel in a sidebar. Typing filters the commands; Enter or a
 * click runs one through its `onSelect`.
 *
 * @summary for a search panel shown in the page
 */
export const Inline = meta.story({
  name: "Inline",
  args: {
    groups: [
      {
        heading: "Suggestions",
        items: [
          {
            value: "calendar",
            label: "Calendar",
            icon: <CalendarIcon />,
            onSelect: () => {},
          },
          {
            value: "billing",
            label: "Billing",
            icon: <CreditCardIcon />,
            keywords: ["invoice", "payment"],
            onSelect: () => {},
          },
        ],
      },
      {
        heading: "Settings",
        items: [
          {
            value: "profile",
            label: "Profile",
            icon: <UserIcon />,
            shortcut: "⌘P",
            onSelect: () => {},
          },
          {
            value: "settings",
            label: "Settings",
            icon: <SettingsIcon />,
            shortcut: "⌘S",
            onSelect: fn(),
          },
        ],
      },
    ],
    placeholder: "Type a command or search...",
    emptyText: "No results found.",
    title: "Command menu",
    className: "w-80 rounded-lg border",
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.type(canvas.getByRole("combobox"), "sett")
    await waitFor(() =>
      expect(
        canvas.queryByRole("option", { name: /Calendar/ })
      ).not.toBeInTheDocument()
    )
    await userEvent.click(canvas.getByRole("option", { name: /Settings/ }))
    await expect(args.groups[1].items[1].onSelect).toHaveBeenCalledOnce()
  },
})

/**
 * The app-wide ⌘K palette: the parent owns `open` through `onOpenChange`; running a command calls
 * its `onSelect` and closes the dialog. `keywords` find Billing by typing "invoice".
 *
 * @summary for an app-wide ⌘K palette
 */
export const Dialog = meta.story({
  name: "Dialog",
  args: {
    groups: [
      {
        heading: "Pages",
        items: [
          {
            value: "dashboard",
            label: "Dashboard",
            icon: <LayoutDashboardIcon />,
            onSelect: () => {},
          },
          {
            value: "billing",
            label: "Billing",
            icon: <CreditCardIcon />,
            keywords: ["invoice"],
            onSelect: fn(),
          },
        ],
      },
    ],
    placeholder: "Search pages...",
    emptyText: "No pages found.",
    title: "Command palette",
    description: "Search for a page to open",
    onOpenChange: fn(),
  },
  render: function DialogRender(args) {
    const [open, setOpen] = useState(false)
    return (
      <>
        <Button variant="outline" onClick={() => setOpen(true)}>
          Search
          <KbdGroup>
            <Kbd>⌘</Kbd>
            <Kbd>K</Kbd>
          </KbdGroup>
        </Button>
        <CommandMenu
          {...args}
          open={open}
          onOpenChange={(next) => {
            setOpen(next)
            args.onOpenChange?.(next)
          }}
        />
      </>
    )
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: /Search/ }))
    const dialog = await screen.findByRole("dialog")
    await waitFor(() => expect(dialog).toBeVisible())
    await userEvent.type(screen.getByRole("combobox"), "invoice")
    await waitFor(() =>
      expect(
        screen.queryByRole("option", { name: /Dashboard/ })
      ).not.toBeInTheDocument()
    )
    await userEvent.keyboard("{Enter}")
    await expect(args.groups[0].items[1].onSelect).toHaveBeenCalledOnce()
    await expect(args.onOpenChange).toHaveBeenCalledWith(false)
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  },
})

/**
 * When the search matches no command, `emptyText` replaces the list.
 *
 * @summary to tell users their search matched nothing
 */
export const EmptyState = meta.story({
  name: "Empty State",
  args: {
    groups: [
      {
        heading: "Recent files",
        items: [
          { value: "report.pdf", label: "report.pdf", onSelect: () => {} },
          { value: "budget.xlsx", label: "budget.xlsx", onSelect: () => {} },
        ],
      },
    ],
    placeholder: "Search files...",
    emptyText: "No files found.",
    title: "Search files",
    className: "w-64 rounded-lg border",
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole("combobox"), "zzz")
    await expect(await canvas.findByText("No files found.")).toBeInTheDocument()
    await expect(canvas.queryByRole("option")).not.toBeInTheDocument()
  },
})

/**
 * A `disabled` command stays listed but cannot run, such as without permission.
 *
 * @summary when a command exists but cannot run now
 */
export const DisabledItem = meta.story({
  name: "Disabled Item",
  args: {
    groups: [
      {
        heading: "Repository",
        items: [
          { value: "rename", label: "Rename repository", onSelect: () => {} },
          {
            value: "delete",
            label: "Delete repository",
            disabled: true,
            onSelect: fn(),
          },
        ],
      },
    ],
    placeholder: "Search actions...",
    emptyText: "No actions found.",
    title: "Repository actions",
    className: "w-72 rounded-lg border",
  },
  play: async ({ canvas, userEvent, args }) => {
    const item = canvas.getByRole("option", { name: "Delete repository" })
    await expect(item).toHaveAttribute("aria-disabled", "true")
    await userEvent.click(
      canvas.getByRole("option", { name: "Rename repository" })
    )
    await expect(args.groups[0].items[1].onSelect).not.toHaveBeenCalled()
  },
})
