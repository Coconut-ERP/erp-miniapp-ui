import preview from "../../../.storybook/preview"
import { expect, screen, waitFor } from "storybook/test"
import {
  HomeIcon,
  InboxIcon,
  MoreHorizontalIcon,
  PlusIcon,
  SettingsIcon,
} from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
} from "@/components/ui/sidebar"

/**
 * Sidebar is the app's main navigation column, beside the page content. Wrap the layout in
 * `SidebarProvider` (it holds the open state, the ⌘/Ctrl+B shortcut and a cookie), put `Sidebar`
 * next to `SidebarInset` (the `<main>`), and toggle it with `SidebarTrigger`. Below 768px it becomes a
 * [Sheet](?path=/docs/ui-sheet--docs). Choose how it collapses with `collapsible` (`offcanvas`, `icon`,
 * `none`) and its look with `variant` (`sidebar`, `floating`, `inset`). For top-level site links use
 * [Navigation Menu](?path=/docs/ui-navigation-menu--docs).
 *
 * @summary the app's collapsible navigation column, used inside SidebarProvider
 */
const meta = preview.meta({
  title: "UI/Sidebar",
  component: Sidebar,
  subcomponents: {
    SidebarProvider,
    SidebarTrigger,
    SidebarInset,
    SidebarHeader,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupLabel,
    SidebarGroupAction,
    SidebarGroupContent,
    SidebarMenu,
    SidebarMenuItem,
    SidebarMenuButton,
    SidebarMenuAction,
    SidebarMenuBadge,
    SidebarMenuSub,
    SidebarMenuSubItem,
    SidebarMenuSubButton,
    SidebarMenuSkeleton,
    SidebarInput,
    SidebarSeparator,
    SidebarRail,
  },
  parameters: { layout: "fullscreen" },
  // A fixed desktop width keeps the stories and tests on the desktop layout (the sidebar is a Sheet below 768px).
  globals: { viewport: { value: "desktop", isRotated: false } },
})

/**
 * The standard app shell: grouped links, the current page marked with `isActive`, and a trigger in
 * the page header that slides the sidebar off screen.
 *
 * @summary for the main navigation of an app
 */
export const Default = meta.story({
  name: "Default",
  render: (args) => (
    <SidebarProvider>
      <Sidebar {...args}>
        <SidebarHeader>
          <span className="px-2 font-semibold">Acme Inc</span>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Application</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton isActive render={<a href="#home" />}>
                    <HomeIcon />
                    <span>Home</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton render={<a href="#inbox" />}>
                    <InboxIcon />
                    <span>Inbox</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton render={<a href="#settings" />}>
                    <SettingsIcon />
                    <span>Settings</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-12 items-center gap-2 border-b px-4">
          <SidebarTrigger />
          <h1 className="text-sm font-medium">Home</h1>
        </header>
        <div className="p-4 text-sm">Page content</div>
      </SidebarInset>
    </SidebarProvider>
  ),
  play: async ({ canvas, canvasElement, userEvent }) => {
    const sidebar = canvasElement.querySelector('[data-slot="sidebar"]')
    await expect(sidebar).toHaveAttribute("data-state", "expanded")
    await userEvent.click(
      canvas.getByRole("button", { name: "Toggle Sidebar" })
    )
    await expect(sidebar).toHaveAttribute("data-state", "collapsed")
  },
})

/**
 * `collapsible="icon"` shrinks to an icon rail instead of hiding; `tooltip` names each icon while
 * collapsed. `defaultOpen={false}` on the provider starts it collapsed.
 *
 * @summary when users want more room but quick access to every section
 */
export const CollapsibleIcon = meta.story({
  name: "Collapsible Icon",
  render: (args) => (
    <SidebarProvider defaultOpen={false}>
      <Sidebar {...args} collapsible="icon">
        <SidebarContent>
          <SidebarGroup>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive
                  tooltip="Home"
                  render={<a href="#home" />}
                >
                  <HomeIcon />
                  <span>Home</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Inbox" render={<a href="#inbox" />}>
                  <InboxIcon />
                  <span>Inbox</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
        <SidebarRail />
      </Sidebar>
      <SidebarInset>
        <header className="flex h-12 items-center gap-2 border-b px-4">
          <SidebarTrigger />
        </header>
      </SidebarInset>
    </SidebarProvider>
  ),
  play: async ({ canvasElement }) => {
    const sidebar = canvasElement.querySelector('[data-slot="sidebar"]')
    await expect(sidebar).toHaveAttribute("data-collapsible", "icon")
  },
})

/**
 * `variant="floating"` detaches the sidebar into a rounded panel, for lighter, card-like layouts.
 *
 * @summary for lighter, card-like app layouts
 */
export const Floating = meta.story({
  name: "Floating",
  render: (args) => (
    <SidebarProvider>
      <Sidebar {...args} variant="floating">
        <SidebarContent>
          <SidebarGroup>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton isActive render={<a href="#home" />}>
                  <HomeIcon />
                  <span>Home</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton render={<a href="#inbox" />}>
                  <InboxIcon />
                  <span>Inbox</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <div className="p-4 text-sm">Page content</div>
      </SidebarInset>
    </SidebarProvider>
  ),
})

/**
 * `variant="inset"` frames the page content as a raised card next to the sidebar.
 *
 * @summary to frame the page content as a card beside the navigation
 */
export const Inset = meta.story({
  name: "Inset",
  render: (args) => (
    <SidebarProvider>
      <Sidebar {...args} variant="inset">
        <SidebarContent>
          <SidebarGroup>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton isActive render={<a href="#home" />}>
                  <HomeIcon />
                  <span>Home</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton render={<a href="#inbox" />}>
                  <InboxIcon />
                  <span>Inbox</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <div className="p-4 text-sm">Page content</div>
      </SidebarInset>
    </SidebarProvider>
  ),
})

/**
 * `side="right"` places the sidebar on the right, such as a details or chat panel.
 *
 * @summary for a details or chat panel on the right edge
 */
export const Right = meta.story({
  name: "Right",
  render: (args) => (
    <SidebarProvider>
      <SidebarInset>
        <div className="p-4 text-sm">Page content</div>
      </SidebarInset>
      <Sidebar {...args} side="right">
        <SidebarHeader>
          <span className="px-2 font-semibold">Details</span>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupContent className="px-2">
              Created on 2 March 2026 by Olivia Martin.
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  ),
})

/**
 * `collapsible="none"` renders a static column that cannot be hidden, for settings pages or embeds.
 *
 * @summary for settings pages or embeds where navigation must stay visible
 */
export const NonCollapsible = meta.story({
  name: "Non-collapsible",
  render: (args) => (
    <SidebarProvider className="min-h-0">
      <Sidebar {...args} collapsible="none" className="h-80 border-r">
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Settings</SidebarGroupLabel>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton isActive render={<a href="#profile" />}>
                  <span>Profile</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton render={<a href="#billing" />}>
                  <span>Billing</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  ),
})

/**
 * A two-level tree: `SidebarMenuSub` nests the pages of a section under its parent link.
 *
 * @summary when sections have pages of their own
 */
export const WithSubmenu = meta.story({
  name: "With Submenu",
  render: (args) => (
    <SidebarProvider>
      <Sidebar {...args}>
        <SidebarContent>
          <SidebarGroup>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton render={<a href="#docs" />}>
                  <span>Documentation</span>
                </SidebarMenuButton>
                <SidebarMenuSub>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton isActive href="#installation">
                      <span>Installation</span>
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton href="#theming">
                      <span>Theming</span>
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                </SidebarMenuSub>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <div className="p-4 text-sm">Page content</div>
      </SidebarInset>
    </SidebarProvider>
  ),
})

/**
 * `SidebarMenuBadge` shows a count beside an item, such as unread messages, so users see where
 * new work waits without opening each page.
 *
 * @summary to show unread or pending counts next to a navigation item
 */
export const WithBadges = meta.story({
  name: "With Badges",
  render: (args) => (
    <SidebarProvider>
      <Sidebar {...args}>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Projects</SidebarGroupLabel>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton render={<a href="#inbox" />}>
                  <InboxIcon />
                  <span>Inbox</span>
                </SidebarMenuButton>
                <SidebarMenuBadge>24</SidebarMenuBadge>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton render={<a href="#website" />}>
                  <HomeIcon />
                  <span>Website</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <div className="p-4 text-sm">Page content</div>
      </SidebarInset>
    </SidebarProvider>
  ),
})

/**
 * `SidebarMenuAction` adds a menu button to one item (rename, share, delete) without leaving the
 * list; `showOnHover` keeps the column calm until the pointer reaches the item.
 *
 * @summary to act on one project or page (rename, share, delete) from the navigation
 */
export const WithItemActions = meta.story({
  name: "With Item Actions",
  render: (args) => (
    <SidebarProvider>
      <Sidebar {...args}>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Projects</SidebarGroupLabel>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton render={<a href="#inbox" />}>
                  <InboxIcon />
                  <span>Inbox</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton render={<a href="#website" />}>
                  <HomeIcon />
                  <span>Website</span>
                </SidebarMenuButton>
                <SidebarMenuAction showOnHover aria-label="More for Website">
                  <MoreHorizontalIcon />
                </SidebarMenuAction>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <div className="p-4 text-sm">Page content</div>
      </SidebarInset>
    </SidebarProvider>
  ),
})

/**
 * `SidebarGroupAction` puts an add button in the group label, so users create a project where
 * the list of projects lives.
 *
 * @summary to let users add an entry, such as a new project, to a group
 */
export const WithGroupAction = meta.story({
  name: "With Group Action",
  render: (args) => (
    <SidebarProvider>
      <Sidebar {...args}>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Projects</SidebarGroupLabel>
            <SidebarGroupAction aria-label="Add project">
              <PlusIcon />
            </SidebarGroupAction>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton render={<a href="#inbox" />}>
                  <InboxIcon />
                  <span>Inbox</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton render={<a href="#website" />}>
                  <HomeIcon />
                  <span>Website</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <div className="p-4 text-sm">Page content</div>
      </SidebarInset>
    </SidebarProvider>
  ),
})

/**
 * `SidebarInput` in the header filters a long list of pages or projects; a `SidebarSeparator`
 * sets it apart from the links.
 *
 * @summary to filter a long list of pages or projects in the sidebar
 */
export const WithSearch = meta.story({
  name: "With Search",
  render: (args) => (
    <SidebarProvider>
      <Sidebar {...args}>
        <SidebarHeader>
          <SidebarInput aria-label="Search projects" placeholder="Search…" />
        </SidebarHeader>
        <SidebarSeparator />
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Projects</SidebarGroupLabel>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton render={<a href="#inbox" />}>
                  <InboxIcon />
                  <span>Inbox</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton render={<a href="#website" />}>
                  <HomeIcon />
                  <span>Website</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <div className="p-4 text-sm">Page content</div>
      </SidebarInset>
    </SidebarProvider>
  ),
})

/**
 * While menu items load, show `SidebarMenuSkeleton` rows in their place.
 *
 * @summary while the navigation items load
 */
export const Loading = meta.story({
  name: "Loading",
  render: (args) => (
    <SidebarProvider>
      <Sidebar {...args}>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Projects</SidebarGroupLabel>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuSkeleton showIcon />
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuSkeleton showIcon />
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuSkeleton showIcon />
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <div className="p-4 text-sm">Page content</div>
      </SidebarInset>
    </SidebarProvider>
  ),
})

/**
 * On screens below 768px the sidebar opens as a Sheet from the trigger and closes on outside click.
 *
 * @summary for small screens, where the sidebar opens as a sheet
 */
export const Mobile = meta.story({
  name: "Mobile",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  render: (args) => (
    <SidebarProvider>
      <Sidebar {...args} className="shadow-xl" aria-label="Main navigation">
        <SidebarContent>
          <SidebarGroup>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton isActive render={<a href="#home" />}>
                  <HomeIcon />
                  <span>Home</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton render={<a href="#inbox" />}>
                  <InboxIcon />
                  <span>Inbox</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-12 items-center gap-2 border-b px-4">
          <SidebarTrigger />
        </header>
      </SidebarInset>
    </SidebarProvider>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Toggle Sidebar" })
    )
    const sheet = await screen.findByRole("dialog")
    await waitFor(() => expect(sheet).toBeVisible())
    await expect(sheet).toHaveClass("shadow-xl")
    await expect(sheet).toHaveAttribute("aria-label", "Main navigation")
    await expect(
      screen.getByRole("link", { name: "Inbox" })
    ).toBeInTheDocument()
  },
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
