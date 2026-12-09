import preview from "../../../.storybook/preview"
import { expect, fn } from "storybook/test"
import { BreadcrumbNav, type BreadcrumbNavItem } from "./breadcrumb-nav"

/**
 * BreadcrumbNav renders a Breadcrumb from an `items` list: separators go between the levels and
 * the last item is the current page. `maxItems` collapses the middle levels into an ellipsis and
 * `renderLink` swaps the links for router links.
 * Use when the path comes from data, such as route segments; for custom layouts use [Breadcrumb](?path=/docs/ui-breadcrumb--docs).
 *
 * @summary a breadcrumb built from an items list, with collapsing and router links
 */
const meta = preview.meta({
  title: "Composed/BreadcrumbNav",
  component: BreadcrumbNav,
})

export default meta

const path: BreadcrumbNavItem[] = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Settings" },
]

/**
 * Parents are links and the last item is the current page, marked `aria-current="page"`.
 *
 * @summary for the path to a page in a nested section
 */
export const Default = meta.story({
  name: "Default",
  args: { items: path },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("link", { name: "Projects" })
    ).toHaveAttribute("href", "/projects")
    await expect(canvas.getByText("Settings")).toHaveAttribute(
      "aria-current",
      "page"
    )
  },
})

const deep: BreadcrumbNavItem[] = [
  { label: "Home", href: "/" },
  { label: "Workspace", href: "/workspace" },
  { label: "Projects", href: "/workspace/projects" },
  { label: "Billing", href: "/workspace/projects/billing" },
  { label: "Invoices" },
]

/**
 * With more items than `maxItems`, the root and the last levels stay and the middle collapses
 * into an ellipsis that counts as one entry.
 *
 * @summary for deep paths in a narrow header
 */
export const Collapsed = meta.story({
  name: "Collapsed",
  args: { items: deep, maxItems: 4 },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "Home" })).toBeVisible()
    await expect(
      canvas.queryByRole("link", { name: "Workspace" })
    ).not.toBeInTheDocument()
    await expect(
      canvas.queryByRole("link", { name: "Projects" })
    ).not.toBeInTheDocument()
    await expect(canvas.getByRole("link", { name: "Billing" })).toBeVisible()
    await expect(canvas.getByText("More")).toBeInTheDocument()
  },
})

/**
 * `renderLink` returns the link element for each parent, such as `<Link href={item.href} />` from
 * a router, so navigation stays client-side; it gets the label and link classes.
 *
 * @summary with Next.js or another router
 */
export const WithRouterLink = meta.story({
  name: "With Router Link",
  args: {
    items: path,
    // stands in for a router link such as Next's `<Link href={item.href} />`
    renderLink: (item) => (
      <a href={item.href} onClick={(event) => event.preventDefault()} />
    ),
  },
  play: async ({ canvas, userEvent }) => {
    // window listeners run after React's, so they see whether the link handled the click itself
    const clicks = fn()
    window.addEventListener("click", clicks)
    await userEvent.click(canvas.getByRole("link", { name: "Projects" }))
    window.removeEventListener("click", clicks)
    const [event] = clicks.mock.lastCall as [MouseEvent]
    await expect(event.defaultPrevented).toBe(true)
    await expect(event.target).toHaveAttribute("href", "/projects")
  },
})

/**
 * A realistic file path: a parent without `href`, such as a group with no page of its own, shows
 * as plain text.
 *
 * @summary for levels that have no page
 */
export const ParentWithoutLink = meta.story({
  name: "Parent Without Link",
  args: {
    items: [
      { label: "acme", href: "/acme" },
      { label: "Repositories" },
      { label: "web", href: "/acme/web" },
      { label: "README.md" },
    ],
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.queryByRole("link", { name: "Repositories" })
    ).not.toBeInTheDocument()
    await expect(canvas.getByText("Repositories")).toBeVisible()
    await expect(canvas.getByRole("link", { name: "web" })).toBeVisible()
  },
})
