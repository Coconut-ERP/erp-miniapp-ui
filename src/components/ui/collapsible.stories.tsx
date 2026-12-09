import preview from "../../../.storybook/preview"
import { expect, fn, waitFor } from "storybook/test"
import { ChevronsUpDownIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"

/**
 * Collapsible shows and hides one region under a trigger, such as advanced options, extra rows or a
 * sidebar group. It has no styles of its own: style the trigger, for example with
 * `render={<Button />}`. For a list of several expandable sections use
 * [Accordion](?path=/docs/ui-accordion--docs); for content that floats above the page use
 * [Popover](?path=/docs/ui-popover--docs).
 *
 * @summary shows and hides one region under a trigger
 */
const meta = preview.meta({
  title: "UI/Collapsible",
  component: Collapsible,
  subcomponents: { CollapsibleTrigger, CollapsibleContent },
})

/**
 * Hide rarely used items until asked, such as the rest of a list. `onOpenChange` reports the toggle.
 *
 * @summary to hide rarely used content until users ask for it
 */
export const Default = meta.story({
  name: "Default",
  args: { onOpenChange: fn() },
  render: (args) => (
    <Collapsible {...args} className="flex w-72 flex-col gap-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">3 starred repositories</span>
        <CollapsibleTrigger
          render={
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Show all repositories"
            />
          }
        >
          <ChevronsUpDownIcon />
        </CollapsibleTrigger>
      </div>
      <div className="rounded-md border px-3 py-2 text-sm">acme/web</div>
      <CollapsibleContent className="flex flex-col gap-2">
        <div className="rounded-md border px-3 py-2 text-sm">acme/api</div>
        <div className="rounded-md border px-3 py-2 text-sm">acme/docs</div>
      </CollapsibleContent>
    </Collapsible>
  ),
  play: async ({ canvas, userEvent, args }) => {
    const trigger = canvas.getByRole("button", {
      name: "Show all repositories",
    })
    await expect(canvas.queryByText("acme/api")).not.toBeInTheDocument()
    await userEvent.click(trigger)
    await expect(trigger).toHaveAttribute("aria-expanded", "true")
    await waitFor(() => expect(canvas.getByText("acme/api")).toBeVisible())
    await expect(args.onOpenChange).toHaveBeenCalledWith(
      true,
      expect.anything()
    )
  },
})

/**
 * Start open with `defaultOpen` when most users need the content but some want to hide it.
 *
 * @summary when most users need the content but some want to hide it
 */
export const DefaultOpen = meta.story({
  name: "Default Open",
  render: (args) => (
    <Collapsible {...args} defaultOpen className="flex w-72 flex-col gap-2">
      <CollapsibleTrigger render={<Button variant="outline" />}>
        Advanced options
      </CollapsibleTrigger>
      <CollapsibleContent className="rounded-md border px-3 py-2 text-sm">
        Cache responses for 60 seconds.
      </CollapsibleContent>
    </Collapsible>
  ),
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Advanced options" })
    await expect(
      canvas.getByText("Cache responses for 60 seconds.")
    ).toBeVisible()
    await userEvent.click(trigger)
    await expect(trigger).toHaveAttribute("aria-expanded", "false")
  },
})

/**
 * `disabled` locks the region in its current state, for example while a form is saving.
 *
 * @summary when the region must stay as it is, such as while a form saves
 */
export const Disabled = meta.story({
  name: "Disabled",
  render: (args) => (
    <Collapsible {...args} disabled className="flex w-72 flex-col gap-2">
      <CollapsibleTrigger render={<Button variant="outline" />}>
        Advanced options
      </CollapsibleTrigger>
      <CollapsibleContent className="rounded-md border px-3 py-2 text-sm">
        Cache responses for 60 seconds.
      </CollapsibleContent>
    </Collapsible>
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("button", { name: "Advanced options" })
    ).toBeDisabled()
  },
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
