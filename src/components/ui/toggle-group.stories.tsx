import preview from "../../../.storybook/preview"
import { expect, fn } from "storybook/test"
import {
  AlignCenterIcon,
  AlignLeftIcon,
  AlignRightIcon,
  BoldIcon,
  ItalicIcon,
  UnderlineIcon,
} from "lucide-react"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

/**
 * Toggle Group is a set of related [Toggle](?path=/docs/ui-toggle--docs) buttons. By default one
 * item can be pressed at a time (like a segmented control); set `multiple` to allow several, such
 * as Bold + Italic. `variant` and `size` on the group apply to every item. Give the group an
 * `aria-label` and every icon-only item an `aria-label`. For a choice inside a form prefer
 * [Radio Group](?path=/docs/ui-radio-group--docs).
 *
 * @summary a set of related toggle buttons, single or multiple choice
 */
const meta = preview.meta({
  title: "UI/Toggle Group",
  component: ToggleGroup,
  subcomponents: { ToggleGroupItem },
})

/**
 * A single choice, such as text alignment: pressing one item releases the others.
 *
 * @summary for a single choice in a toolbar, such as text alignment
 */
export const Default = meta.story({
  name: "Default",
  args: { onValueChange: fn() },
  render: (args) => (
    <ToggleGroup aria-label="Text alignment" defaultValue={["left"]} {...args}>
      <ToggleGroupItem value="left" aria-label="Align left">
        <AlignLeftIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="center" aria-label="Align center">
        <AlignCenterIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="right" aria-label="Align right">
        <AlignRightIcon />
      </ToggleGroupItem>
    </ToggleGroup>
  ),
  play: async ({ canvas, userEvent, args }) => {
    const left = canvas.getByRole("button", { name: "Align left" })
    const center = canvas.getByRole("button", { name: "Align center" })
    await expect(left).toHaveAttribute("aria-pressed", "true")
    await userEvent.click(center)
    await expect(center).toHaveAttribute("aria-pressed", "true")
    await expect(left).toHaveAttribute("aria-pressed", "false")
    await expect(args.onValueChange).toHaveBeenCalledOnce()
  },
})

/**
 * `multiple` lets several items be pressed together, such as text formatting.
 *
 * @summary when several options can be on together, such as text formatting
 */
export const Multiple = meta.story({
  name: "Multiple",
  render: () => (
    <ToggleGroup aria-label="Text formatting" multiple variant="outline">
      <ToggleGroupItem value="bold" aria-label="Bold">
        <BoldIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="Italic">
        <ItalicIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="underline" aria-label="Underline">
        <UnderlineIcon />
      </ToggleGroupItem>
    </ToggleGroup>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Bold" }))
    await userEvent.click(canvas.getByRole("button", { name: "Italic" }))
    await expect(canvas.getByRole("button", { name: "Bold" })).toHaveAttribute(
      "aria-pressed",
      "true"
    )
    await expect(
      canvas.getByRole("button", { name: "Italic" })
    ).toHaveAttribute("aria-pressed", "true")
  },
})

/**
 * `variant="outline"` borders every item so the group reads as a control outside a toolbar.
 *
 * @summary for a toggle group outside a toolbar
 */
export const Outline = meta.story({
  name: "Outline",
  render: () => (
    <ToggleGroup
      aria-label="Time range"
      variant="outline"
      defaultValue={["week"]}
    >
      <ToggleGroupItem value="day">Day</ToggleGroupItem>
      <ToggleGroupItem value="week">Week</ToggleGroupItem>
      <ToggleGroupItem value="month">Month</ToggleGroupItem>
    </ToggleGroup>
  ),
})

/**
 * `spacing={0}` joins the items into one segmented bar with shared borders.
 *
 * @summary when the options should read as one segmented control
 */
export const Joined = meta.story({
  name: "Joined",
  render: () => (
    <ToggleGroup
      aria-label="View"
      variant="outline"
      spacing={0}
      defaultValue={["list"]}
    >
      <ToggleGroupItem value="list">List</ToggleGroupItem>
      <ToggleGroupItem value="board">Board</ToggleGroupItem>
      <ToggleGroupItem value="calendar">Calendar</ToggleGroupItem>
    </ToggleGroup>
  ),
})

/**
 * Set `size` on the group, not on each item: `sm` for dense toolbars, `lg` for touch layouts.
 *
 * @summary to match the density: sm in toolbars, lg for touch
 */
export const Sizes = meta.story({
  name: "Sizes",
  render: () => (
    <div className="flex flex-col items-start gap-3">
      <ToggleGroup
        aria-label="Formatting, small"
        size="sm"
        variant="outline"
        multiple
      >
        <ToggleGroupItem value="bold" aria-label="Bold">
          <BoldIcon />
        </ToggleGroupItem>
        <ToggleGroupItem value="italic" aria-label="Italic">
          <ItalicIcon />
        </ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup
        aria-label="Formatting, default"
        size="default"
        variant="outline"
        multiple
      >
        <ToggleGroupItem value="bold" aria-label="Bold">
          <BoldIcon />
        </ToggleGroupItem>
        <ToggleGroupItem value="italic" aria-label="Italic">
          <ItalicIcon />
        </ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup
        aria-label="Formatting, large"
        size="lg"
        variant="outline"
        multiple
      >
        <ToggleGroupItem value="bold" aria-label="Bold">
          <BoldIcon />
        </ToggleGroupItem>
        <ToggleGroupItem value="italic" aria-label="Italic">
          <ItalicIcon />
        </ToggleGroupItem>
      </ToggleGroup>
    </div>
  ),
})

/**
 * `orientation="vertical"` stacks the items, for a side toolbar.
 *
 * @summary for a side toolbar
 */
export const Vertical = meta.story({
  name: "Vertical",
  render: () => (
    <ToggleGroup
      aria-label="Text alignment"
      orientation="vertical"
      variant="outline"
      defaultValue={["left"]}
    >
      <ToggleGroupItem value="left" aria-label="Align left">
        <AlignLeftIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="center" aria-label="Align center">
        <AlignCenterIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="right" aria-label="Align right">
        <AlignRightIcon />
      </ToggleGroupItem>
    </ToggleGroup>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(
      canvas.getByRole("group", { name: "Text alignment" })
    ).toHaveAttribute("data-orientation", "vertical")
    await userEvent.click(canvas.getByRole("button", { name: "Align left" }))
    await userEvent.keyboard("{ArrowDown}")
    await expect(
      canvas.getByRole("button", { name: "Align center" })
    ).toHaveFocus()
  },
})

/**
 * `disabled` on the group disables every item, for example while the editor is read-only.
 *
 * @summary when the content cannot be changed, such as a read-only editor
 */
export const Disabled = meta.story({
  name: "Disabled",
  render: () => (
    <ToggleGroup aria-label="Text formatting" multiple disabled>
      <ToggleGroupItem value="bold" aria-label="Bold">
        <BoldIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="Italic">
        <ItalicIcon />
      </ToggleGroupItem>
    </ToggleGroup>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Bold" })).toBeDisabled()
  },
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
