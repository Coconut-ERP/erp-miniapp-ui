import preview from "../../../.storybook/preview"
import { BadgeCheckIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"

/**
 * Badge is a small non-interactive label for a status, count or category ("Beta", "3 new", "Paid").
 * It is not a control: for actions use [Button](?path=/docs/ui-button--docs); for removable filters
 * use [Toggle](?path=/docs/ui-toggle--docs) or a [Button](?path=/docs/ui-button--docs). Pass `render={<a href="…" />}` only when the badge itself is a link.
 *
 * @summary a small label for a status, count or category
 */
const meta = preview.meta({
  title: "UI/Badge",
  component: Badge,
})

/**
 * The most prominent status, such as a "New" or "Beta" tag.
 *
 * @summary for the most prominent status, such as "New" or "Beta"
 */
export const Default = meta.story({
  name: "Default",
  args: { children: "New" },
})

/**
 * A neutral category or metadata label that should not draw attention.
 *
 * @summary for a neutral category or metadata label that should not draw attention
 */
export const Secondary = meta.story({
  name: "Secondary",
  args: { variant: "secondary", children: "Draft" },
})

/**
 * An icon reinforces the meaning of a status. Mark it with `data-icon` so the padding adjusts.
 *
 * @summary when an icon makes a status quicker to recognise
 */
export const WithIcon = meta.story({
  name: "With Icon",
  render: (args) => (
    <Badge {...args} variant="secondary">
      <BadgeCheckIcon data-icon="inline-start" />
      Verified
    </Badge>
  ),
})

/**
 * Errors or failed states, such as a failed payment or deployment.
 *
 * @summary for failed or error states, such as a failed payment
 */
export const Destructive = meta.story({
  name: "Destructive",
  args: { variant: "destructive", children: "Failed" },
})

/**
 * A low-emphasis label in dense lists and tables.
 *
 * @summary for low-emphasis labels in dense lists and tables
 */
export const Outline = meta.story({
  name: "Outline",
  args: { variant: "outline", children: "v2.4.0" },
})

/**
 * A label without fill or border, for tags inside already busy surfaces.
 *
 * @summary for tags on surfaces that are already busy
 */
export const Ghost = meta.story({
  name: "Ghost",
  args: { variant: "ghost", children: "Archived" },
})

/**
 * When the whole badge navigates, render it as a link so it is focusable and announced as one.
 *
 * @summary when the whole badge navigates, such as a tag that opens its filter
 */
export const AsLink = meta.story({
  name: "As Link",
  render: (args) => (
    <Badge {...args} variant="link" render={<a href="#changelog" />}>
      Changelog
    </Badge>
  ),
})

/**
 * Counts on a tab or menu item. Use tabular numbers so the width stays stable.
 *
 * @summary for counts on a tab or menu item, such as unread messages
 */
export const Count = meta.story({
  name: "Count",
  render: (args) => (
    <Badge {...args} className="tabular-nums">
      12
    </Badge>
  ),
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
