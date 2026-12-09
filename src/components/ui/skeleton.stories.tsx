import preview from "../../../.storybook/preview"
import { Skeleton } from "@/components/ui/skeleton"

/**
 * Skeleton is a pulsing placeholder in the shape of content that is still loading, so the
 * layout does not jump when it arrives. Size it with classes. For a short action in progress
 * use [Spinner](?path=/docs/ui-spinner--docs); for known progress use
 * [Progress](?path=/docs/ui-progress--docs).
 *
 * Props: every native `<div>` attribute (plus `className`, merged with the default classes); there are no custom props.
 *
 * @summary a placeholder in the shape of content that is loading
 */
const meta = preview.meta({
  title: "UI/Skeleton",
  component: Skeleton,
})

/**
 * A single line of text that is loading.
 *
 * @summary while a line of text loads
 */
export const Default = meta.story({
  name: "Default",
  args: { className: "h-4 w-48" },
})

/**
 * A list row with avatar and two lines, as a user or comment list loads.
 *
 * @summary while a list of users or comments loads
 */
export const Profile = meta.story({
  name: "Profile",
  render: () => (
    <div className="flex items-center gap-3">
      <Skeleton className="size-10 rounded-full" />
      <div className="grid gap-2">
        <Skeleton className="h-4 w-40" />
        <Skeleton className="h-4 w-28" />
      </div>
    </div>
  ),
})

/**
 * A media card with image and text, as a grid of cards loads.
 *
 * @summary while a grid of media cards loads
 */
export const Card = meta.story({
  name: "Card",
  render: () => (
    <div className="grid w-64 gap-3">
      <Skeleton className="aspect-video w-full rounded-lg" />
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-4 w-1/2" />
    </div>
  ),
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
