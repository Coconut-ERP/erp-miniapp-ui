import preview from "../../../.storybook/preview"
import { expect, screen, waitFor } from "storybook/test"
import { BoldIcon, SaveIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Kbd } from "@/components/ui/kbd"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

/**
 * Tooltip shows a short text label for a control on hover or keyboard focus, most often the name of an
 * icon-only button. Keep it to a few words and never put essential or interactive content in it: touch
 * users do not see it. The icon button still needs its own `aria-label`. Wrap the app once in
 * `TooltipProvider` so moving between tooltips opens them without delay. For a preview of a link use
 * [Hover Card](?path=/docs/ui-hover-card--docs); for interactive content use
 * [Popover](?path=/docs/ui-popover--docs).
 *
 * @summary a short hover or focus label, usually for an icon-only button
 */
const meta = preview.meta({
  title: "UI/Tooltip",
  component: Tooltip,
  subcomponents: { TooltipProvider, TooltipTrigger, TooltipContent },
})

/**
 * Name an icon-only button. Moving the pointer away hides the tooltip.
 *
 * @summary to name an icon-only button
 */
export const Default = meta.story({
  name: "Default",
  render: (args) => (
    <TooltipProvider>
      <Tooltip {...args}>
        <TooltipTrigger
          render={<Button variant="outline" size="icon" aria-label="Bold" />}
        >
          <BoldIcon />
        </TooltipTrigger>
        <TooltipContent>Bold</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  ),
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: "Bold" })
    await userEvent.hover(button)
    const tooltip = await screen.findByText("Bold")
    await waitFor(() => expect(tooltip).toBeVisible())
    await userEvent.unhover(button)
    await waitFor(() =>
      expect(screen.queryByText("Bold")).not.toBeInTheDocument()
    )
  },
})

/**
 * Teach the keyboard shortcut of an action next to its name with a `Kbd`.
 *
 * @summary to teach the keyboard shortcut of an action
 */
export const WithShortcut = meta.story({
  name: "With Shortcut",
  render: (args) => (
    <TooltipProvider>
      <Tooltip {...args}>
        <TooltipTrigger
          render={<Button variant="outline" size="icon" aria-label="Save" />}
        >
          <SaveIcon />
        </TooltipTrigger>
        <TooltipContent>
          Save <Kbd>⌘S</Kbd>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.hover(canvas.getByRole("button", { name: "Save" }))
    const shortcut = await screen.findByText("⌘S")
    await waitFor(() => expect(shortcut).toBeVisible())
    await userEvent.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.queryByText("⌘S")).not.toBeInTheDocument()
    )
  },
})

/**
 * `side` (top by default) keeps the tooltip off nearby content, such as `right` in a vertical toolbar.
 *
 * @summary when the default position would cover nearby content
 */
export const Sides = meta.story({
  name: "Sides",
  render: (args) => (
    <TooltipProvider>
      <div className="flex gap-2 p-12">
        <Tooltip {...args}>
          <TooltipTrigger render={<Button variant="outline" />}>
            Top
          </TooltipTrigger>
          <TooltipContent side="top">Shown above</TooltipContent>
        </Tooltip>
        <Tooltip {...args}>
          <TooltipTrigger render={<Button variant="outline" />}>
            Right
          </TooltipTrigger>
          <TooltipContent side="right">Shown to the right</TooltipContent>
        </Tooltip>
        <Tooltip {...args}>
          <TooltipTrigger render={<Button variant="outline" />}>
            Bottom
          </TooltipTrigger>
          <TooltipContent side="bottom">Shown below</TooltipContent>
        </Tooltip>
        <Tooltip {...args}>
          <TooltipTrigger render={<Button variant="outline" />}>
            Left
          </TooltipTrigger>
          <TooltipContent side="left">Shown to the left</TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.hover(canvas.getByRole("button", { name: "Right" }))
    const tooltip = await screen.findByText("Shown to the right")
    await waitFor(() => expect(tooltip).toBeVisible())
    await userEvent.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.queryByText("Shown to the right")).not.toBeInTheDocument()
    )
  },
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
