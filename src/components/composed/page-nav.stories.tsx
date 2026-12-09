import preview from "../../../.storybook/preview"
import { useState } from "react"
import { expect, fn, waitFor } from "storybook/test"
import { getPageWindow } from "./internal/page-window"
import { PageNav } from "./page-nav"

/**
 * PageNav renders Pagination from a `page` and a `pageCount`: previous/next, the first and last
 * page, `siblingCount` pages around the current one, and an ellipsis for each gap. Pages are
 * buttons that call `onPageChange`, so the parent keeps the page in state or the URL; nothing
 * renders for a single page.
 * Use when a list or table loads one page at a time; for custom layouts use [Pagination](?path=/docs/ui-pagination--docs).
 *
 * @summary page buttons with previous/next and an ellipsis window
 */
const meta = preview.meta({
  title: "Composed/PageNav",
  component: PageNav,
})

export default meta

/**
 * A few pages all fit, so there is no ellipsis; previous is disabled on the first page.
 *
 * @summary for a short list of pages
 */
export const Default = meta.story({
  name: "Default",
  args: { page: 1, pageCount: 5, onPageChange: fn() },
  play: async ({ canvas, userEvent, args }) => {
    await expect(
      canvas.getByRole("button", { name: "Previous" })
    ).toHaveAttribute("aria-disabled", "true")
    await expect(
      canvas.getByRole("button", { name: "Page 1" })
    ).toHaveAttribute("aria-current", "page")
    await userEvent.click(canvas.getByRole("button", { name: "Next" }))
    await expect(args.onPageChange).toHaveBeenCalledWith(2)
    await userEvent.click(canvas.getByRole("button", { name: "Page 4" }))
    await expect(args.onPageChange).toHaveBeenLastCalledWith(4)
  },
})

/**
 * With many pages only the first, the last and the neighbours of the current page show, with an
 * ellipsis for each gap; `siblingCount` sets how many neighbours.
 *
 * @summary for long lists, such as search results
 */
export const ManyPages = meta.story({
  name: "Many Pages",
  args: { page: 10, pageCount: 20, onPageChange: fn() },
  play: async ({ canvas, userEvent, args }) => {
    for (const page of [1, 9, 10, 11, 20])
      await expect(
        canvas.getByRole("button", { name: `Page ${page}` })
      ).toBeVisible()
    await expect(
      canvas.queryByRole("button", { name: "Page 8" })
    ).not.toBeInTheDocument()
    await expect(canvas.getAllByText("More pages")).toHaveLength(2)
    await userEvent.click(canvas.getByRole("button", { name: "Previous" }))
    await expect(args.onPageChange).toHaveBeenCalledWith(9)
  },
})

/**
 * On the last page next is disabled and clicking it does nothing.
 *
 * @summary the end of the list
 */
export const LastPage = meta.story({
  name: "Last Page",
  args: { page: 20, pageCount: 20, onPageChange: fn() },
  play: async ({ canvas, userEvent, args }) => {
    const next = canvas.getByRole("button", { name: "Next" })
    await expect(next).toHaveAttribute("aria-disabled", "true")
    await userEvent.click(canvas.getByRole("button", { name: "Page 19" }))
    await expect(args.onPageChange).toHaveBeenCalledWith(19)
  },
})

/**
 * The parent owns `page` and updates it from `onPageChange`; `previousLabel`, `nextLabel` and
 * `pageLabel` translate the buttons and their accessible names.
 *
 * @summary paging a table the parent loads
 */
export const Controlled = meta.story({
  name: "Controlled",
  args: {
    page: 1,
    pageCount: 12,
    onPageChange: fn(),
    previousLabel: "Zurück",
    nextLabel: "Weiter",
    pageLabel: (page) => `Seite ${page}`,
  },
  render: function ControlledRender(args) {
    const [page, setPage] = useState(args.page)
    return (
      <div className="flex flex-col items-center gap-2">
        <PageNav
          {...args}
          page={page}
          onPageChange={(next) => {
            setPage(next)
            args.onPageChange(next)
          }}
        />
        <p className="text-sm text-muted-foreground">
          Showing invoices {(page - 1) * 25 + 1}–{page * 25}
        </p>
      </div>
    )
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Weiter" }))
    await waitFor(() =>
      expect(canvas.getByRole("button", { name: "Seite 2" })).toHaveAttribute(
        "aria-current",
        "page"
      )
    )
    await expect(args.onPageChange).toHaveBeenCalledWith(2)
    await userEvent.click(canvas.getByRole("button", { name: "Seite 12" }))
    await waitFor(() =>
      expect(canvas.getByText("Showing invoices 276–300")).toBeVisible()
    )
    await expect(
      canvas.getByRole("button", { name: "Weiter" })
    ).toHaveAttribute("aria-disabled", "true")
  },
})

/**
 * Nothing renders for a single page.
 *
 * @summary a list that fits on one page
 */
export const SinglePage = meta.story({
  name: "Single Page",
  args: { page: 1, pageCount: 1, onPageChange: fn() },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("navigation")).not.toBeInTheDocument()
  },
})

// Unit tests for getPageWindow: the vitest config has only the storybook project, so they run as a hidden story.
export const PageWindow = meta.story({
  name: "Page Window",
  tags: ["!dev", "!autodocs", "!manifest"],
  args: { page: 1, pageCount: 1, onPageChange: fn() },
  play: async () => {
    const E = "ellipsis"
    await expect(getPageWindow(1, 1)).toEqual([1])
    await expect(getPageWindow(3, 5)).toEqual([1, 2, 3, 4, 5])
    await expect(getPageWindow(1, 10)).toEqual([1, 2, 3, 4, 5, E, 10])
    await expect(getPageWindow(5, 10)).toEqual([1, E, 4, 5, 6, E, 10])
    await expect(getPageWindow(10, 10)).toEqual([1, E, 6, 7, 8, 9, 10])
    await expect(getPageWindow(5, 10, 0)).toEqual([1, E, 5, E, 10])
    await expect(getPageWindow(1, 10, 0)).toEqual([1, 2, 3, E, 10])
    await expect(getPageWindow(5, 10, 2)).toEqual([1, 2, 3, 4, 5, 6, 7, E, 10])
    await expect(getPageWindow(6, 12, 2)).toEqual([1, E, 4, 5, 6, 7, 8, E, 12])
    await expect(getPageWindow(12, 12, 2)).toEqual([
      1,
      E,
      6,
      7,
      8,
      9,
      10,
      11,
      12,
    ])
  },
})
