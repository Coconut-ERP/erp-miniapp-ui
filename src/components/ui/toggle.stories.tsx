import preview from "../../../.storybook/preview"
import { expect, fn } from "storybook/test"
import { BoldIcon, BookmarkIcon, ItalicIcon } from "lucide-react"
import { Toggle } from "@/components/ui/toggle"

/**
 * Toggle is a button that stays pressed or unpressed (`aria-pressed`), such as Bold in a text
 * toolbar or Bookmark on a card. For a set of related toggles use
 * [Toggle Group](?path=/docs/ui-toggle-group--docs); for a setting in a form use
 * [Switch](?path=/docs/ui-switch--docs); for a one-off action use
 * [Button](?path=/docs/ui-button--docs). Icon-only toggles need an `aria-label`.
 *
 * @summary a button that stays pressed or unpressed
 */
const meta = preview.meta({
  title: "UI/Toggle",
  component: Toggle,
})

/**
 * An icon-only formatting toggle in a toolbar. The `aria-label` names it for screen readers.
 *
 * @summary for an on/off formatting option in a toolbar
 */
export const Default = meta.story({
  name: "Default",
  args: { onPressedChange: fn() },
  render: (args) => (
    <Toggle aria-label="Bold" {...args}>
      <BoldIcon />
    </Toggle>
  ),
  play: async ({ canvas, userEvent, args }) => {
    const toggle = canvas.getByRole("button", { name: "Bold" })
    await expect(toggle).toHaveAttribute("aria-pressed", "false")
    await userEvent.click(toggle)
    await expect(toggle).toHaveAttribute("aria-pressed", "true")
    await expect(args.onPressedChange).toHaveBeenCalledOnce()
  },
})

/**
 * An icon with text when the meaning is not clear from the icon alone.
 *
 * @summary when the icon alone does not make the meaning clear
 */
export const WithText = meta.story({
  name: "With Text",
  render: () => (
    <Toggle defaultPressed>
      <BookmarkIcon data-icon="inline-start" />
      Bookmark
    </Toggle>
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("button", { name: "Bookmark" })
    ).toHaveAttribute("aria-pressed", "true")
  },
})

/**
 * `variant="outline"` gives the toggle a border so it reads as a control outside a toolbar.
 *
 * @summary for a toggle outside a toolbar
 */
export const Outline = meta.story({
  name: "Outline",
  render: () => (
    <Toggle variant="outline" aria-label="Italic">
      <ItalicIcon />
    </Toggle>
  ),
})

/**
 * Match the size to the surrounding controls: `sm` in dense toolbars, `lg` in touch layouts.
 *
 * @summary to match the controls around it: sm in toolbars, lg for touch
 */
export const Sizes = meta.story({
  name: "Sizes",
  render: () => (
    <div className="flex items-center gap-2">
      <Toggle size="sm" variant="outline" aria-label="Bold, small">
        <BoldIcon />
      </Toggle>
      <Toggle size="default" variant="outline" aria-label="Bold, default">
        <BoldIcon />
      </Toggle>
      <Toggle size="lg" variant="outline" aria-label="Bold, large">
        <BoldIcon />
      </Toggle>
    </div>
  ),
})

/**
 * An option that is unavailable in the current context, such as formatting in a code block.
 *
 * @summary when the option does not apply, such as formatting in a code block
 */
export const Disabled = meta.story({
  name: "Disabled",
  render: () => (
    <Toggle aria-label="Italic" disabled>
      <ItalicIcon />
    </Toggle>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Italic" })).toBeDisabled()
  },
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
