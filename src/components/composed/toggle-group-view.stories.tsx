import preview from "../../../.storybook/preview"
import {
  AlignCenterIcon,
  AlignLeftIcon,
  AlignRightIcon,
  BoldIcon,
  ItalicIcon,
  UnderlineIcon,
} from "lucide-react"
import { useState } from "react"
import { expect, fn } from "storybook/test"
import { ToggleGroupView, type ToggleGroupViewItem } from "./toggle-group-view"

/**
 * ToggleGroupView renders a Toggle Group from an `items` list, so each button is declared once.
 * One value is pressed at a time (`null` when released); with `multiple` the value is a list.
 * Use when the options come from data; for custom layouts use [ToggleGroup](?path=/docs/ui-toggle-group--docs).
 *
 * @summary a toggle group built from an items list, single or multiple choice
 */
const meta = preview.meta({
  title: "Composed/ToggleGroupView",
  component: ToggleGroupView,
})

export default meta

const alignments: ToggleGroupViewItem[] = [
  { value: "left", label: "Left", icon: <AlignLeftIcon /> },
  { value: "center", label: "Center", icon: <AlignCenterIcon /> },
  { value: "right", label: "Right", icon: <AlignRightIcon /> },
]

/**
 * A single choice: pressing one button releases the others; `icon` shows before the label.
 *
 * @summary for a single choice in a toolbar, such as text alignment
 */
export const Default = meta.story({
  name: "Default",
  args: {
    items: alignments,
    defaultValue: "left",
    variant: "outline",
    "aria-label": "Text alignment",
  },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("button", { name: "Left" })).toHaveAttribute(
      "aria-pressed",
      "true"
    )
    await userEvent.click(canvas.getByRole("button", { name: "Center" }))
    await expect(
      canvas.getByRole("button", { name: "Center" })
    ).toHaveAttribute("aria-pressed", "true")
    await expect(canvas.getByRole("button", { name: "Left" })).toHaveAttribute(
      "aria-pressed",
      "false"
    )
  },
})

const formats: ToggleGroupViewItem[] = [
  { value: "bold", label: "Bold", icon: <BoldIcon /> },
  { value: "italic", label: "Italic", icon: <ItalicIcon /> },
  { value: "underline", label: "Underline", icon: <UnderlineIcon /> },
]

/**
 * `multiple` lets several buttons stay pressed; `value` and `onValueChange` then use a list.
 *
 * @summary for independent options pressed together, such as text formatting
 */
export const Multiple = meta.story({
  name: "Multiple",
  args: {
    items: formats,
    multiple: true,
    size: "sm",
    "aria-label": "Text formatting",
    onValueChange: fn(),
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Bold" }))
    await userEvent.click(canvas.getByRole("button", { name: "Italic" }))
    await expect(args.onValueChange).toHaveBeenLastCalledWith([
      "bold",
      "italic",
    ])
  },
})

/**
 * `hideLabel` shows only the icons; each label becomes the button's accessible name, so screen
 * readers still say "Bold".
 *
 * @summary for an icon-only toolbar
 */
export const IconOnly = meta.story({
  name: "Icon Only",
  args: {
    items: formats,
    multiple: true,
    hideLabel: true,
    "aria-label": "Text formatting",
    onValueChange: fn(),
  },
  play: async ({ canvas, userEvent, args }) => {
    const bold = canvas.getByRole("button", { name: "Bold" })
    await expect(bold).toHaveAttribute("aria-label", "Bold")
    await expect(canvas.queryByText("Bold")).not.toBeInTheDocument()
    await userEvent.click(bold)
    await expect(args.onValueChange).toHaveBeenLastCalledWith(["bold"])
  },
})

const views: ToggleGroupViewItem[] = [
  { value: "list", label: "List" },
  { value: "board", label: "Board" },
  { value: "calendar", label: "Calendar", disabled: true },
]

/**
 * The parent owns the pressed value through `value` and `onValueChange`; pressing the pressed
 * button again releases it and reports `null`. A `disabled` item cannot be pressed.
 *
 * @summary when the parent owns the pressed value
 */
export const Controlled = meta.story({
  name: "Controlled",
  args: {
    items: views,
    variant: "outline",
    "aria-label": "View",
    onValueChange: fn(),
  },
  render: function ControlledRender(args) {
    const [view, setView] = useState<string | null>("list")
    return (
      <div className="flex flex-col gap-2">
        <ToggleGroupView
          items={args.items}
          variant={args.variant}
          aria-label={args["aria-label"]}
          value={view}
          onValueChange={(value) => {
            setView(value)
            ;(
              args.onValueChange as ((value: string | null) => void) | undefined
            )?.(value)
          }}
        />
        <p className="text-sm text-muted-foreground">View: {view ?? "none"}</p>
      </div>
    )
  },
  play: async ({ canvas, userEvent, args }) => {
    await expect(
      canvas.getByRole("button", { name: "Calendar" })
    ).toBeDisabled()
    await userEvent.click(canvas.getByRole("button", { name: "Board" }))
    await expect(canvas.getByText("View: board")).toBeInTheDocument()
    await expect(args.onValueChange).toHaveBeenLastCalledWith("board")
    await userEvent.click(canvas.getByRole("button", { name: "Board" }))
    await expect(canvas.getByText("View: none")).toBeInTheDocument()
    await expect(args.onValueChange).toHaveBeenLastCalledWith(null)
  },
})

/**
 * The value cannot change right now, such as while a document is read-only.
 *
 * @summary when the value cannot change right now
 */
export const Disabled = meta.story({
  name: "Disabled",
  args: {
    items: alignments,
    defaultValue: "center",
    disabled: true,
    "aria-label": "Text alignment",
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Left" })).toBeDisabled()
    await expect(
      canvas.getByRole("button", { name: "Center" })
    ).toHaveAttribute("aria-pressed", "true")
  },
})
