import preview from "../../../.storybook/preview"
import { expect, fn } from "storybook/test"
import { ArrowRightIcon, PlusIcon, TrashIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

/**
 * Button triggers an action in place: submit a form, open a dialog, save, delete.
 * It is not for navigation: to move between pages use a link, or
 * [Breadcrumb](?path=/docs/ui-breadcrumb--docs) and [Pagination](?path=/docs/ui-pagination--docs).
 * If you must style a link as a button, use the `link` variant or `render={<a href="…" />}`.
 * For a static status label use [Badge](?path=/docs/ui-badge--docs); for an on/off state use [Toggle](?path=/docs/ui-toggle--docs).
 *
 * @summary for user actions that do not navigate to another route
 */
const meta = preview.meta({
  title: "UI/Button",
  component: Button,
})

/**
 * The primary action of a view, such as Save or Continue. Keep one per view.
 *
 * @summary for the main action in a view
 */
export const Default = meta.story({
  name: "Default",
  args: { children: "Save changes", onClick: fn() },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Save changes" }))
    await expect(args.onClick).toHaveBeenCalledOnce()
  },
})

/**
 * Secondary actions beside the primary one, such as Cancel next to Save.
 *
 * @summary for a secondary action next to the primary one, such as Cancel
 */
export const Outline = meta.story({
  name: "Outline",
  args: { variant: "outline", children: "Cancel" },
})

/**
 * An icon makes the action scannable. Mark the icon with `data-icon` so the padding adjusts.
 *
 * @summary when an icon makes the action quicker to scan
 */
export const WithIcon = meta.story({
  name: "With Icon",
  render: (args) => (
    <div className="flex gap-2">
      <Button {...args}>
        <PlusIcon data-icon="inline-start" />
        New project
      </Button>
      <Button {...args} variant="outline">
        Next
        <ArrowRightIcon data-icon="inline-end" />
      </Button>
    </div>
  ),
})

/**
 * A neutral filled action that should not compete with the primary button.
 *
 * @summary for a filled action that should not compete with the primary one
 */
export const Secondary = meta.story({
  name: "Secondary",
  args: { variant: "secondary", children: "Duplicate" },
})

/**
 * Toolbars and dense rows where a border or fill would add noise.
 *
 * @summary for toolbars and dense rows where a border or fill adds noise
 */
export const Ghost = meta.story({
  name: "Ghost",
  args: { variant: "ghost", children: "Edit" },
})

/**
 * Actions that delete or cannot be undone. Pair with a confirmation such as Alert Dialog.
 *
 * @summary for actions that delete or cannot be undone
 */
export const Destructive = meta.story({
  name: "Destructive",
  render: (args) => (
    <Button {...args} variant="destructive">
      <TrashIcon data-icon="inline-start" />
      Delete project
    </Button>
  ),
})

/**
 * An action inside running text. For real navigation prefer a link element.
 *
 * @summary for an action inside running text
 */
export const Link = meta.story({
  name: "Link",
  args: { variant: "link", children: "Learn more" },
})

/**
 * Pick the size by density: `xs`/`sm` in tables and toolbars, `lg` for hero or touch layouts.
 *
 * @summary to match the density: xs/sm in tables and toolbars, lg for touch
 */
export const Sizes = meta.story({
  name: "Sizes",
  render: (args) => (
    <div className="flex items-center gap-2">
      <Button {...args} size="xs">
        Extra small
      </Button>
      <Button {...args} size="sm">
        Small
      </Button>
      <Button {...args} size="default">
        Default
      </Button>
      <Button {...args} size="lg">
        Large
      </Button>
    </div>
  ),
})

/**
 * Square icon-only buttons for compact toolbars. Always give them an `aria-label`.
 *
 * @summary for compact toolbars where an icon names the action
 */
export const IconSizes = meta.story({
  name: "Icon Sizes",
  render: (args) => (
    <div className="flex items-center gap-2">
      <Button {...args} size="icon-xs" variant="outline" aria-label="Add item">
        <PlusIcon />
      </Button>
      <Button {...args} size="icon-sm" variant="outline" aria-label="Add item">
        <PlusIcon />
      </Button>
      <Button {...args} size="icon" variant="outline" aria-label="Add item">
        <PlusIcon />
      </Button>
      <Button {...args} size="icon-lg" variant="outline" aria-label="Add item">
        <PlusIcon />
      </Button>
    </div>
  ),
})

/**
 * While a request runs, disable the button and show a Spinner so it cannot be sent twice.
 *
 * @summary while a request runs, so the action cannot be sent twice
 */
export const Loading = meta.story({
  name: "Loading",
  render: (args) => (
    <Button {...args} disabled>
      <Spinner data-icon="inline-start" />
      Saving
    </Button>
  ),
})

/**
 * The action is unavailable, for example until a form is valid. It cannot be clicked.
 *
 * @summary when the action is unavailable, such as until a form is valid
 */
export const Disabled = meta.story({
  name: "Disabled",
  args: { disabled: true, children: "Save changes" },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("button", { name: "Save changes" })
    ).toBeDisabled()
  },
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
