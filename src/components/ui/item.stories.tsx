import preview from "../../../.storybook/preview"
import { BadgeCheckIcon, ChevronRightIcon, FileTextIcon } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
  ItemHeader,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "@/components/ui/item"

/**
 * Item is one row of content: media, a title with description, and actions. Use it for lists of
 * people, files, settings or notifications; group rows with `ItemGroup`. Pass `render={<a href="…" />}`
 * when the whole row navigates. For a larger standalone section use [Card](?path=/docs/ui-card--docs);
 * for tabular data with columns use [Table](?path=/docs/ui-table--docs).
 *
 * @summary a row with media, title, description and actions, for lists
 */
const meta = preview.meta({
  title: "UI/Item",
  component: Item,
  subcomponents: {
    ItemMedia,
    ItemContent,
    ItemTitle,
    ItemDescription,
    ItemActions,
    ItemHeader,
    ItemFooter,
    ItemGroup,
    ItemSeparator,
  },
})

/**
 * A single row with text and an action, such as a setting that links to its detail.
 *
 * @summary for a row with text and one action, such as a setting
 */
export const Default = meta.story({
  name: "Default",
  render: (args) => (
    <Item {...args} variant="outline" className="w-96">
      <ItemContent>
        <ItemTitle>Two-factor authentication</ItemTitle>
        <ItemDescription>
          Require a code from your phone when you sign in.
        </ItemDescription>
      </ItemContent>
      <ItemActions>
        <Button variant="outline" size="sm">
          Enable
        </Button>
      </ItemActions>
    </Item>
  ),
})

/**
 * A list of people. `ItemGroup` is a list, so give each row `role="listitem"`.
 *
 * @summary for a list of people or records with the same layout
 */
export const Group = meta.story({
  name: "Group",
  render: (args) => (
    <ItemGroup className="w-96">
      <Item {...args} role="listitem">
        <ItemMedia>
          <Avatar>
            <AvatarFallback>OM</AvatarFallback>
          </Avatar>
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Olivia Martin</ItemTitle>
          <ItemDescription>olivia@example.com</ItemDescription>
        </ItemContent>
      </Item>
      <ItemSeparator />
      <Item {...args} role="listitem">
        <ItemMedia>
          <Avatar>
            <AvatarFallback>JL</AvatarFallback>
          </Avatar>
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Jackson Lee</ItemTitle>
          <ItemDescription>jackson@example.com</ItemDescription>
        </ItemContent>
      </Item>
    </ItemGroup>
  ),
})

/**
 * When the whole row navigates, render it as a link so it is one focus stop.
 *
 * @summary when the whole row navigates to a detail page
 */
export const AsLink = meta.story({
  name: "As Link",
  render: (args) => (
    <Item
      {...args}
      variant="outline"
      size="sm"
      className="w-96"
      render={<a href="#profile" />}
    >
      <ItemMedia variant="icon">
        <BadgeCheckIcon />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>Your profile is verified</ItemTitle>
      </ItemContent>
      <ItemActions>
        <ChevronRightIcon className="size-4" />
      </ItemActions>
    </Item>
  ),
})

/**
 * A standalone row on the page background, such as a connected account or a file, where the
 * border marks its edges.
 *
 * @summary for a standalone row that sits directly on the page
 */
export const Outline = meta.story({
  name: "Outline",
  args: { variant: "outline" },
  render: (args) => (
    <Item {...args} className="w-96">
      <ItemContent>
        <ItemTitle>GitHub</ItemTitle>
        <ItemDescription>Connected as @olivia</ItemDescription>
      </ItemContent>
    </Item>
  ),
})

/**
 * A filled row that stands apart from the content around it, such as a tip or a pinned entry.
 *
 * @summary to set one row apart from the content around it
 */
export const Muted = meta.story({
  name: "Muted",
  args: { variant: "muted" },
  render: (args) => (
    <Item {...args} className="w-96">
      <ItemContent>
        <ItemTitle>Pinned: Release checklist</ItemTitle>
        <ItemDescription>Updated 2 days ago</ItemDescription>
      </ItemContent>
    </Item>
  ),
})

/**
 * Pick the size by density: `xs` inside menus, `sm` for compact lists, `default` elsewhere.
 *
 * @summary to match the density: xs in menus, sm in compact lists
 */
export const Sizes = meta.story({
  name: "Sizes",
  render: (args) => (
    <div className="flex w-96 flex-col gap-2">
      <Item {...args} variant="outline" size="default">
        <ItemMedia variant="icon">
          <FileTextIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Default</ItemTitle>
          <ItemDescription>report-2026.pdf</ItemDescription>
        </ItemContent>
      </Item>
      <Item {...args} variant="outline" size="sm">
        <ItemMedia variant="icon">
          <FileTextIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Small</ItemTitle>
          <ItemDescription>report-2026.pdf</ItemDescription>
        </ItemContent>
      </Item>
      <Item {...args} variant="outline" size="xs">
        <ItemMedia variant="icon">
          <FileTextIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Extra small</ItemTitle>
          <ItemDescription>report-2026.pdf</ItemDescription>
        </ItemContent>
      </Item>
    </div>
  ),
})

/**
 * `ItemMedia variant="image"` crops a thumbnail to a square that follows the row size.
 *
 * @summary for rows led by a picture, such as albums or products
 */
export const WithImage = meta.story({
  name: "With Image",
  render: (args) => (
    <Item {...args} variant="outline" className="w-96">
      <ItemMedia variant="image">
        <img
          src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1 1'%3E%3Crect width='1' height='1' fill='%23d4d4d8'/%3E%3C/svg%3E"
          alt="Album cover of Midnight City"
        />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>Midnight City</ItemTitle>
        <ItemDescription>M83 · 4:03</ItemDescription>
      </ItemContent>
    </Item>
  ),
})

/**
 * `ItemHeader` and `ItemFooter` span the full width above and below the content, for metadata rows.
 *
 * @summary for rows with metadata above and below the content
 */
export const WithHeaderAndFooter = meta.story({
  name: "With Header and Footer",
  render: (args) => (
    <Item {...args} variant="outline" className="w-96">
      <ItemHeader>
        <span className="text-xs text-muted-foreground">Deployment #1024</span>
        <span className="text-xs text-muted-foreground">2 min ago</span>
      </ItemHeader>
      <ItemContent>
        <ItemTitle>Production build succeeded</ItemTitle>
        <ItemDescription>main · fix: retry failed uploads</ItemDescription>
      </ItemContent>
      <ItemFooter>
        <Button variant="link" size="sm" className="px-0">
          View logs
        </Button>
      </ItemFooter>
    </Item>
  ),
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
