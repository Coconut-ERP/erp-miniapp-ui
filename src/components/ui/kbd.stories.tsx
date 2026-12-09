import preview from "../../../.storybook/preview"
import { Kbd, KbdGroup } from "@/components/ui/kbd"

/**
 * Kbd shows a keyboard key or shortcut in text, menus and tooltips. Group a key combination
 * with `KbdGroup`. It is display-only: it does not register the shortcut.
 *
 * Props: every native `<kbd>` attribute (plus `className`, merged with the default classes); there are no custom props.
 *
 * @summary displays a keyboard key or shortcut
 */
const meta = preview.meta({
  title: "UI/Kbd",
  component: Kbd,
  subcomponents: { KbdGroup },
})

/**
 * A single key, such as in "Press Esc to close".
 *
 * @summary to show a single key, such as in "Press Esc to close"
 */
export const Default = meta.story({
  name: "Default",
  args: { children: "Esc" },
})

/**
 * A combination of keys, such as the shortcut that opens a command palette.
 *
 * @summary to show a key combination, such as the one that opens search
 */
export const Shortcut = meta.story({
  name: "Shortcut",
  render: () => (
    <KbdGroup>
      <Kbd>⌘</Kbd>
      <Kbd>K</Kbd>
    </KbdGroup>
  ),
})

/**
 * Keys inside a sentence, such as help text below a search field.
 *
 * @summary for keys inside a sentence, such as help text
 */
export const InText = meta.story({
  name: "In Text",
  render: () => (
    <p className="text-sm text-muted-foreground">
      Press <Kbd>Enter</Kbd> to send, <Kbd>Shift</Kbd> + <Kbd>Enter</Kbd> for a
      new line.
    </p>
  ),
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
