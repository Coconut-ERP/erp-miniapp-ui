import preview from "../../../.storybook/preview"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

/**
 * Spinner shows that something is in progress for an unknown, short time. It has
 * `role="status"` and `aria-label="Loading"`; override the label to say what is loading.
 * For loading content use [Skeleton](?path=/docs/ui-skeleton--docs); for measurable progress use
 * [Progress](?path=/docs/ui-progress--docs).
 *
 * Props: every native `<svg>` attribute (plus `className`, merged with the default classes); there are no custom props.
 *
 * @summary an indicator for short work of unknown duration
 */
const meta = preview.meta({
  title: "UI/Spinner",
  component: Spinner,
})

/**
 * A standalone indicator while a small region loads.
 *
 * @summary while a small region loads
 */
export const Default = meta.story({ name: "Default" })

/**
 * Inside a disabled button while its request runs, so it cannot be sent twice.
 *
 * @summary while a button's request runs
 */
export const InButton = meta.story({
  name: "In Button",
  render: () => (
    <Button disabled>
      <Spinner data-icon="inline-start" />
      Saving
    </Button>
  ),
})

/**
 * Size with `size-*` classes to match the text or area around it.
 *
 * @summary to match the text or area around the spinner
 */
export const Sizes = meta.story({
  name: "Sizes",
  render: () => (
    <div className="flex items-center gap-4">
      <Spinner className="size-3" />
      <Spinner />
      <Spinner className="size-6" />
      <Spinner className="size-8" />
    </div>
  ),
})

/**
 * Give the spinner a specific label when the page shows more than one, so each is distinct.
 *
 * @summary when a page shows several spinners that must be told apart
 */
export const CustomLabel = meta.story({
  name: "Custom Label",
  args: { "aria-label": "Loading messages" },
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
