import preview from "../../../.storybook/preview"
import { InfoIcon } from "lucide-react"
import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker"

/**
 * Marker is a muted inline note or divider label inside a feed or list: a date between chat
 * messages, "Edited", "Earlier", or "or" between sign-in options. Put the text in `MarkerContent`
 * and an optional icon in `MarkerIcon` (hidden from screen readers). For a plain line use
 * [Separator](?path=/docs/ui-separator--docs); for a message that needs attention use [Alert](?path=/docs/ui-alert--docs).
 *
 * @summary a muted note or labelled divider inside a feed or list
 */
const meta = preview.meta({
  title: "UI/Marker",
  component: Marker,
  subcomponents: { MarkerIcon, MarkerContent },
})

/**
 * A short system note in a feed, such as a status change.
 *
 * @summary for a short system note in a feed, such as a status change
 */
export const Default = meta.story({
  name: "Default",
  render: (args) => (
    <Marker {...args} className="w-80">
      <MarkerIcon>
        <InfoIcon />
      </MarkerIcon>
      <MarkerContent>Ada changed the status to In review</MarkerContent>
    </Marker>
  ),
})

/**
 * A labelled divider centred between lines, such as a date between chat messages.
 *
 * @summary to separate a feed by date or between alternatives ("or")
 */
export const SeparatorVariant = meta.story({
  name: "Separator",
  render: (args) => (
    <Marker {...args} variant="separator" className="w-80">
      <MarkerContent>Today</MarkerContent>
    </Marker>
  ),
})

/**
 * A section heading in a list, underlined to set it off from the items below.
 *
 * @summary to head a section in a list, such as "Earlier"
 */
export const Border = meta.story({
  name: "Border",
  render: (args) => (
    <Marker {...args} variant="border" className="w-80">
      <MarkerContent>Earlier this week</MarkerContent>
    </Marker>
  ),
})

/**
 * A note with a link to more detail. Links inside are underlined automatically.
 *
 * @summary when a note should lead to more detail
 */
export const WithLink = meta.story({
  name: "With Link",
  render: (args) => (
    <Marker {...args} className="w-80">
      <MarkerContent>
        This conversation was summarised.{" "}
        <a href="#history">View full history</a>
      </MarkerContent>
    </Marker>
  ),
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
