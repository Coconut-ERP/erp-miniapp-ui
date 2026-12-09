import preview from "../../../.storybook/preview"
import { Separator } from "@/components/ui/separator"

/**
 * Separator draws a thin line between groups of content, horizontally or vertically.
 * For a labelled divider ("or", a date in a chat) use [Marker](?path=/docs/ui-marker--docs)
 * with `variant="separator"`; in forms use `FieldSeparator`.
 *
 * @summary a thin line between groups of content
 */
const meta = preview.meta({
  title: "UI/Separator",
  component: Separator,
})

/**
 * Splits stacked sections, such as a header from the content below it.
 *
 * @summary to split stacked sections, such as a header from its content
 */
export const Default = meta.story({
  name: "Default",
  render: () => (
    <div className="w-64">
      <p className="text-sm font-medium">Account</p>
      <p className="text-sm text-muted-foreground">Manage your profile.</p>
      <Separator className="my-4" />
      <p className="text-sm text-muted-foreground">
        Signed in as ada@example.com
      </p>
    </div>
  ),
})

/**
 * Splits items in a row, such as links in a footer or toolbar. The row needs a height.
 *
 * @summary to split items in a row, such as toolbar groups
 */
export const Vertical = meta.story({
  name: "Vertical",
  render: () => (
    <div className="flex h-5 items-center gap-4 text-sm">
      <span>Docs</span>
      <Separator orientation="vertical" />
      <span>Blog</span>
      <Separator orientation="vertical" />
      <span>Changelog</span>
    </div>
  ),
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
