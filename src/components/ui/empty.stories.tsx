import preview from "../../../.storybook/preview"
import { FolderIcon, SearchXIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"

/**
 * Empty fills the space of a list, table or page that has no data yet, and tells the user why and
 * what to do next. Use it instead of a blank area. For content that is still loading use
 * [Skeleton](?path=/docs/ui-skeleton--docs); for an error use [Alert](?path=/docs/ui-alert--docs).
 *
 * Props: every native `<div>` attribute (plus `className`, merged with the default classes); there are no custom props.
 *
 * @summary a placeholder for a list or page with no data, with a next step
 */
const meta = preview.meta({
  title: "UI/Empty",
  component: Empty,
  subcomponents: {
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
    EmptyDescription,
    EmptyContent,
  },
})

/**
 * The first visit before anything exists: explain the feature and offer the action that creates data.
 *
 * @summary for a first visit, before any data exists
 */
export const Default = meta.story({
  name: "Default",
  render: (args) => (
    <Empty {...args}>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <FolderIcon />
        </EmptyMedia>
        <EmptyTitle>No projects yet</EmptyTitle>
        <EmptyDescription>
          Create your first project to start deploying.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <div className="flex gap-2">
          <Button>Create project</Button>
          <Button variant="outline">Import project</Button>
        </div>
      </EmptyContent>
    </Empty>
  ),
})

/**
 * A search or filter matched nothing. Offer a way out, such as clearing the filters.
 *
 * @summary when a search or filter matched nothing
 */
export const NoResults = meta.story({
  name: "No Results",
  render: (args) => (
    <Empty {...args}>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <SearchXIcon />
        </EmptyMedia>
        <EmptyTitle>No results found</EmptyTitle>
        <EmptyDescription>
          No invoices match “acme”. Try another search term.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button variant="outline" size="sm">
          Clear search
        </Button>
      </EmptyContent>
    </Empty>
  ),
})

/**
 * A dashed border marks the area where content will appear, such as a drop zone or an empty panel.
 *
 * @summary for an area where content will appear, such as a drop zone
 */
export const Outline = meta.story({
  name: "Outline",
  render: (args) => (
    <Empty {...args} className="border">
      <EmptyHeader>
        <EmptyTitle>No files uploaded</EmptyTitle>
        <EmptyDescription>
          Drag files here or browse to upload.
        </EmptyDescription>
      </EmptyHeader>
    </Empty>
  ),
})

/**
 * `EmptyMedia` with the default variant shows larger media, such as an avatar or illustration.
 *
 * @summary when a picture or avatar explains the empty state better than an icon
 */
export const WithImage = meta.story({
  name: "With Image",
  render: (args) => (
    <Empty {...args}>
      <EmptyHeader>
        <EmptyMedia>
          <img
            src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1 1'%3E%3Ccircle cx='.5' cy='.5' r='.5' fill='%23d4d4d8'/%3E%3C/svg%3E"
            alt=""
            className="size-12 rounded-full"
          />
        </EmptyMedia>
        <EmptyTitle>No messages</EmptyTitle>
        <EmptyDescription>
          When teammates mention you, it shows up here.
        </EmptyDescription>
      </EmptyHeader>
    </Empty>
  ),
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
