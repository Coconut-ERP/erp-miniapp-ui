import preview from "../../../.storybook/preview"
import { expect, screen, waitFor } from "storybook/test"
import { Button } from "@/components/ui/button"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"

/**
 * Popover shows interactive content in a floating panel anchored to its trigger: a small form, a
 * share box, extra options. It opens on click and closes on Escape or an outside click; the page stays
 * usable. For a hint on hover use [Tooltip](?path=/docs/ui-tooltip--docs); for a preview of a link use
 * [Hover Card](?path=/docs/ui-hover-card--docs); for a focused task that blocks the page use
 * [Dialog](?path=/docs/ui-dialog--docs).
 *
 * @summary a floating panel of interactive content anchored to a trigger
 */
const meta = preview.meta({
  title: "UI/Popover",
  component: Popover,
  subcomponents: {
    PopoverTrigger,
    PopoverContent,
    PopoverHeader,
    PopoverTitle,
    PopoverDescription,
  },
})

/**
 * Extra information next to a control, with a title and description. Escape closes it.
 *
 * @summary for extra information next to a control
 */
export const Default = meta.story({
  name: "Default",
  render: (args) => (
    <Popover {...args}>
      <PopoverTrigger render={<Button variant="outline" />}>
        Plan details
      </PopoverTrigger>
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>Pro plan</PopoverTitle>
          <PopoverDescription>
            10 seats, 100 GB storage, renews on 1 March.
          </PopoverDescription>
        </PopoverHeader>
      </PopoverContent>
    </Popover>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Plan details" }))
    const popover = await screen.findByRole("dialog", { name: "Pro plan" })
    await waitFor(() => expect(popover).toBeVisible())
    await userEvent.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  },
})

/**
 * Edit one or two values in place without opening a modal. Label each input with `FieldLabel`.
 *
 * @summary to edit one or two values in place without a modal
 */
export const WithForm = meta.story({
  name: "With Form",
  render: (args) => (
    <Popover {...args}>
      <PopoverTrigger render={<Button variant="outline" />}>
        Set width
      </PopoverTrigger>
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>Dimensions</PopoverTitle>
          <PopoverDescription>Set the width of the layer.</PopoverDescription>
        </PopoverHeader>
        <Field>
          <FieldLabel htmlFor="popover-form-width">Width</FieldLabel>
          <Input id="popover-form-width" defaultValue="100%" />
        </Field>
      </PopoverContent>
    </Popover>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Set width" }))
    const width = await screen.findByLabelText("Width")
    await waitFor(() => expect(width).toBeVisible())
    await userEvent.click(canvas.getByRole("button", { name: "Set width" }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  },
})

/**
 * `side` (bottom by default) places the popover where it does not cover what the user is working on.
 * It flips automatically when there is no room.
 *
 * @summary when the default position would cover what users work on
 */
export const Sides = meta.story({
  name: "Sides",
  render: (args) => (
    <div className="flex gap-2 p-16">
      <Popover {...args}>
        <PopoverTrigger render={<Button variant="outline" />}>
          Top
        </PopoverTrigger>
        <PopoverContent side="top">Opens above the trigger.</PopoverContent>
      </Popover>
      <Popover {...args}>
        <PopoverTrigger render={<Button variant="outline" />}>
          Right
        </PopoverTrigger>
        <PopoverContent side="right">
          Opens to the right of the trigger.
        </PopoverContent>
      </Popover>
      <Popover {...args}>
        <PopoverTrigger render={<Button variant="outline" />}>
          Bottom
        </PopoverTrigger>
        <PopoverContent side="bottom">Opens below the trigger.</PopoverContent>
      </Popover>
      <Popover {...args}>
        <PopoverTrigger render={<Button variant="outline" />}>
          Left
        </PopoverTrigger>
        <PopoverContent side="left">
          Opens to the left of the trigger.
        </PopoverContent>
      </Popover>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Top" }))
    const content = await screen.findByText("Opens above the trigger.")
    await waitFor(() => expect(content).toBeVisible())
    await userEvent.keyboard("{Escape}")
    await waitFor(() =>
      expect(
        screen.queryByText("Opens above the trigger.")
      ).not.toBeInTheDocument()
    )
  },
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
