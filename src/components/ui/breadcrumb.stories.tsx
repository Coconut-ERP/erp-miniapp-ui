import preview from "../../../.storybook/preview"
import { expect, screen, waitFor } from "storybook/test"
import { SlashIcon } from "lucide-react"
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

/**
 * Breadcrumb shows where the current page sits in a hierarchy (Home / Projects / Settings) and links to
 * each parent. Put it at the top of a page in a nested section. The last entry is the current page
 * (`BreadcrumbPage`), not a link. Pass `render={<RouterLink />}` to `BreadcrumbLink` for client-side
 * routing. For moving between pages of a list use [Pagination](?path=/docs/ui-pagination--docs); for the
 * main site navigation use [Navigation Menu](?path=/docs/ui-navigation-menu--docs).
 *
 * Props: every native `<nav>` attribute (plus `className`, merged with the default classes); there are no custom props.
 *
 * @summary the path from the root to the current page, with links to each parent
 */
const meta = preview.meta({
  title: "UI/Breadcrumb",
  component: Breadcrumb,
  subcomponents: {
    BreadcrumbList,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbPage,
    BreadcrumbSeparator,
    BreadcrumbEllipsis,
  },
})

/**
 * A short path where every parent fits. The current page is marked `aria-current="page"`.
 *
 * @summary to show where a page sits when every parent fits on one line
 */
export const Default = meta.story({
  name: "Default",
  render: (args) => (
    <Breadcrumb {...args}>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Projects</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Settings</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("navigation", { name: "breadcrumb" })
    ).toBeInTheDocument()
    await expect(canvas.getByText("Settings")).toHaveAttribute(
      "aria-current",
      "page"
    )
  },
})

/**
 * Deep paths: collapse the middle levels into an ellipsis that opens a
 * [Dropdown Menu](?path=/docs/ui-dropdown-menu--docs) of the hidden parents.
 *
 * @summary for deep paths where users still need to reach the hidden parents
 */
export const WithDropdown = meta.story({
  name: "With Dropdown",
  render: (args) => (
    <Breadcrumb {...args}>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <DropdownMenu>
            <DropdownMenuTrigger aria-label="Show hidden levels">
              <BreadcrumbEllipsis />
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem render={<a href="#" />}>
                Workspace
              </DropdownMenuItem>
              <DropdownMenuItem render={<a href="#" />}>
                Projects
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Settings</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Show hidden levels" })
    )
    const item = await screen.findByRole("menuitem", { name: "Projects" })
    await waitFor(() => expect(item).toBeVisible())
  },
})

/**
 * Collapse the middle levels into a static ellipsis when the hidden parents need not be reachable from here.
 *
 * @summary for deep paths where the hidden parents need not be reachable from here
 */
export const Collapsed = meta.story({
  name: "Collapsed",
  render: (args) => (
    <Breadcrumb {...args}>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbEllipsis />
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Billing</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Invoices</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  ),
})

/**
 * Pass children to `BreadcrumbSeparator` to match the style of the product, such as a slash for file paths.
 *
 * @summary to match the product's style, such as slashes for file paths
 */
export const CustomSeparator = meta.story({
  name: "Custom Separator",
  render: (args) => (
    <Breadcrumb {...args}>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#">acme</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator>
          <SlashIcon />
        </BreadcrumbSeparator>
        <BreadcrumbItem>
          <BreadcrumbLink href="#">web</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator>
          <SlashIcon />
        </BreadcrumbSeparator>
        <BreadcrumbItem>
          <BreadcrumbPage>README.md</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  ),
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
