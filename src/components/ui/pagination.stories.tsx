import preview from "../../../.storybook/preview"
import { expect } from "storybook/test"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"

/**
 * Pagination links to the pages of a long list or table (search results, invoices) when only one page is
 * loaded at a time. Each entry is a link, so pages can be bookmarked; mark the current page with
 * `isActive`. For the path to the current page use [Breadcrumb](?path=/docs/ui-breadcrumb--docs); for
 * switching views of the same content use [Tabs](?path=/docs/ui-tabs--docs).
 *
 * Props: every native `<nav>` attribute (plus `className`, merged with the default classes); there are no custom props.
 *
 * @summary links to the pages of a long list, with the current page marked
 */
const meta = preview.meta({
  title: "UI/Pagination",
  component: Pagination,
  subcomponents: {
    PaginationContent,
    PaginationItem,
    PaginationLink,
    PaginationPrevious,
    PaginationNext,
    PaginationEllipsis,
  },
})

/**
 * Previous/next, the pages around the current one, and an ellipsis for the gap to the last page.
 *
 * @summary for a list or table with a known number of pages
 */
export const Default = meta.story({
  name: "Default",
  render: (args) => (
    <Pagination {...args}>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="#" />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">1</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#" isActive>
            2
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">3</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationEllipsis />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">10</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="#" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByText("2")).toHaveAttribute("aria-current", "page")
    await expect(canvas.getByText("3")).not.toHaveAttribute("aria-current")
    await expect(canvas.getByLabelText("Go to next page")).toHaveAttribute(
      "href",
      "#"
    )
  },
})

/**
 * Feeds and cursor-based APIs where the total page count is unknown: only previous and next.
 *
 * @summary for feeds and cursor-based APIs with an unknown page count
 */
export const PreviousAndNext = meta.story({
  name: "Previous and Next",
  render: (args) => (
    <Pagination {...args}>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="#" />
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="#" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  ),
})

/**
 * Change the visible label with `text`, for example to translate it or say "Older" and "Newer". The label
 * is hidden on small screens; pass an `aria-label` that contains it.
 *
 * @summary to translate the labels or say "Older" and "Newer"
 */
export const CustomText = meta.story({
  name: "Custom Text",
  render: (args) => (
    <Pagination {...args}>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="#" text="Newer" aria-label="Newer posts" />
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="#" text="Older" aria-label="Older posts" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  ),
})

/**
 * `size="icon-sm"` on page links for dense layouts such as a table footer.
 *
 * @summary for dense layouts such as a table footer
 */
export const Small = meta.story({
  name: "Small",
  render: (args) => (
    <Pagination {...args}>
      <PaginationContent>
        <PaginationItem>
          <PaginationLink href="#" size="icon-sm">
            1
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#" size="icon-sm" isActive>
            2
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#" size="icon-sm">
            3
          </PaginationLink>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  ),
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
