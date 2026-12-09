import preview from "../../../.storybook/preview"
import { expect, screen, waitFor } from "storybook/test"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"

/**
 * Navigation Menu is the main site navigation of a marketing or docs site: top-level links, and triggers
 * that open a panel of grouped links on hover or click. Every entry is a link (`href`) to another page.
 * For actions on the current page use [Dropdown Menu](?path=/docs/ui-dropdown-menu--docs); for an app
 * command bar use [Menubar](?path=/docs/ui-menubar--docs); for the path to the current page use
 * [Breadcrumb](?path=/docs/ui-breadcrumb--docs).
 *
 * @summary the main site navigation with link panels
 */
const meta = preview.meta({
  title: "UI/Navigation Menu",
  component: NavigationMenu,
  subcomponents: {
    NavigationMenuList,
    NavigationMenuItem,
    NavigationMenuTrigger,
    NavigationMenuContent,
    NavigationMenuLink,
  },
})

/**
 * A trigger that opens a panel of grouped links, each with a short description, so users find the right
 * page before they leave the current one.
 *
 * @summary for site sections whose pages need a description to choose from
 */
export const Default = meta.story({
  name: "Default",
  render: (args) => (
    <NavigationMenu {...args} aria-label="Main">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Getting started</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-80 gap-1">
              <li>
                <NavigationMenuLink
                  href="#"
                  className="flex-col items-start gap-0.5"
                >
                  <span className="font-medium">Introduction</span>
                  <span className="text-muted-foreground">
                    What the library is and how it works.
                  </span>
                </NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink
                  href="#"
                  className="flex-col items-start gap-0.5"
                >
                  <span className="font-medium">Installation</span>
                  <span className="text-muted-foreground">
                    Add the components to your project.
                  </span>
                </NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="#" className={navigationMenuTriggerStyle()}>
            Docs
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  ),
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Getting started" })
    await userEvent.click(trigger)
    const link = await screen.findByRole("link", { name: /Introduction/ })
    await waitFor(() => expect(link).toBeVisible())
    await expect(trigger).toHaveAttribute("aria-expanded", "true")
  },
})

/**
 * Top-level pages without a panel. Style the link with `navigationMenuTriggerStyle()` so it matches
 * the triggers.
 *
 * @summary for top-level pages that need no panel
 */
export const Links = meta.story({
  name: "Links",
  render: (args) => (
    <NavigationMenu {...args} aria-label="Main">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuLink href="#" className={navigationMenuTriggerStyle()}>
            Pricing
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="#" className={navigationMenuTriggerStyle()}>
            Blog
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="#" className={navigationMenuTriggerStyle()}>
            Contact
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  ),
})

/**
 * Mark the link of the current page with `active` so users see where they are; it sets
 * `aria-current="page"`.
 *
 * @summary to show users which page they are on
 */
export const ActiveLink = meta.story({
  name: "Active Link",
  render: (args) => (
    <NavigationMenu {...args} aria-label="Main">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuLink
            href="#"
            active
            className={navigationMenuTriggerStyle()}
          >
            Home
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="#" className={navigationMenuTriggerStyle()}>
            Pricing
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "Home" })).toHaveAttribute(
      "aria-current",
      "page"
    )
    await expect(
      canvas.getByRole("link", { name: "Pricing" })
    ).not.toHaveAttribute("aria-current")
  },
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
