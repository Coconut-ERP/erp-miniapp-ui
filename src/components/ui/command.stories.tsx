import preview from "../../../.storybook/preview"
import { useState } from "react"
import { expect, screen, waitFor } from "storybook/test"
import { CalendarIcon, SettingsIcon, SmileIcon, UserIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command"
import { Kbd, KbdGroup } from "@/components/ui/kbd"

/**
 * Command is a searchable list of actions or destinations (built on cmdk): the user types to filter,
 * then runs an item with Enter or a click (`onSelect`). Compose `Command` > `CommandInput` +
 * `CommandList` > `CommandGroup` > `CommandItem`, with `CommandEmpty` for no match. Show it inline,
 * or as a ⌘K palette with `CommandDialog`.
 * To pick a form value use [Combobox](?path=/docs/ui-combobox--docs) or
 * [Select](?path=/docs/ui-select--docs) instead.
 *
 * @summary a searchable list of commands, inline or as a ⌘K palette
 */
const meta = preview.meta({
  title: "UI/Command",
  component: Command,
  subcomponents: {
    CommandDialog,
    CommandInput,
    CommandList,
    CommandEmpty,
    CommandGroup,
    CommandItem,
    CommandShortcut,
    CommandSeparator,
  },
})

/**
 * An inline command menu, such as a search panel in a sidebar. Group related commands and show
 * their keyboard shortcut with `CommandShortcut`.
 *
 * @summary for an inline searchable list of commands, such as in a side panel
 */
export const Default = meta.story({
  name: "Default",
  args: { label: "Command menu" },
  render: (args) => (
    <Command {...args} className="w-80 rounded-lg border">
      <CommandInput placeholder="Type a command or search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Suggestions">
          <CommandItem>
            <CalendarIcon />
            Calendar
          </CommandItem>
          <CommandItem>
            <SmileIcon />
            Search emoji
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Settings">
          <CommandItem>
            <UserIcon />
            Profile
            <CommandShortcut>⌘P</CommandShortcut>
          </CommandItem>
          <CommandItem>
            <SettingsIcon />
            Settings
            <CommandShortcut>⌘S</CommandShortcut>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole("combobox"), "prof")
    await waitFor(() =>
      expect(
        canvas.queryByRole("option", { name: /Calendar/ })
      ).not.toBeInTheDocument()
    )
    await expect(canvas.getByRole("option", { name: /Profile/ })).toBeVisible()
  },
})

/**
 * The app-wide ⌘K palette: a button (or the shortcut) opens `CommandDialog`, choosing an item
 * runs it and closes the dialog. `title` and `description` name the dialog for screen readers.
 *
 * @summary for the app-wide ⌘K command palette
 */
export const InDialog = meta.story({
  name: "In Dialog",
  render: function InDialogRender() {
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
        <CommandDialog
          open={open}
          onOpenChange={setOpen}
          title="Command palette"
          description="Search for a command to run"
        >
          <Command>
            <CommandInput placeholder="Type a command or search..." />
            <CommandList>
              <CommandEmpty>No results found.</CommandEmpty>
              <CommandGroup heading="Pages">
                <CommandItem onSelect={() => setOpen(false)}>
                  Dashboard
                </CommandItem>
                <CommandItem onSelect={() => setOpen(false)}>
                  Billing
                </CommandItem>
              </CommandGroup>
            </CommandList>
          </Command>
        </CommandDialog>
      </>
    )
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: /Search/ }))
    const dialog = await screen.findByRole("dialog", {
      name: "Command palette",
    })
    await waitFor(() => expect(dialog).toBeVisible())
    await userEvent.type(screen.getByRole("combobox"), "bill")
    await userEvent.click(screen.getByRole("option", { name: "Billing" }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  },
})

/**
 * Mark the current choice with `data-checked`, for example the active theme in a settings menu.
 *
 * @summary to mark the current choice, such as the active theme
 */
export const CheckedItem = meta.story({
  name: "Checked Item",
  render: () => (
    <Command label="Theme" className="w-64 rounded-lg border">
      <CommandList>
        <CommandGroup heading="Theme">
          <CommandItem>Light</CommandItem>
          <CommandItem data-checked="true">Dark</CommandItem>
          <CommandItem>System</CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  ),
})

/**
 * A command that exists but cannot run now, such as Delete without permission. It is skipped by
 * keyboard navigation.
 *
 * @summary when a command exists but cannot run now, such as without permission
 */
export const DisabledItem = meta.story({
  name: "Disabled Item",
  render: () => (
    <Command label="Project actions" className="w-64 rounded-lg border">
      <CommandInput placeholder="Search actions..." />
      <CommandList>
        <CommandGroup heading="Project">
          <CommandItem>Rename</CommandItem>
          <CommandItem disabled>Delete</CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("option", { name: "Delete" })
    ).toHaveAttribute("aria-disabled", "true")
  },
})

/**
 * When nothing matches the search, `CommandEmpty` tells the user so instead of an empty box.
 *
 * @summary to tell users their search matched nothing
 */
export const Empty = meta.story({
  name: "Empty",
  render: () => (
    <Command label="Search files" className="w-64 rounded-lg border">
      <CommandInput placeholder="Search files..." />
      <CommandList>
        <CommandEmpty>No files found.</CommandEmpty>
        <CommandGroup heading="Recent">
          <CommandItem>report.pdf</CommandItem>
          <CommandItem>budget.xlsx</CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole("combobox"), "zzz")
    await expect(await canvas.findByText("No files found.")).toBeVisible()
  },
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
