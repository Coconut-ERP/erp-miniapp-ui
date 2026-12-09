import preview from "../../../.storybook/preview"
import { useState } from "react"
import { expect, fn, screen, waitFor } from "storybook/test"
import {
  BarChart3Icon,
  BoxesIcon,
  ChevronsUpDownIcon,
  LayoutDashboardIcon,
  LogOutIcon,
  ReceiptIcon,
  SettingsIcon,
  ShoppingCartIcon,
  UserIcon,
  UsersIcon,
} from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { AppSidebar, type AppSidebarGroup } from "./app-sidebar"

/**
 * AppSidebar renders a Sidebar from `groups[].items`: links with icons and badges, one level of
 * collapsible submenus, the current page from `activeValue`, `header` / `footer` slots,
 * `renderLink` for router links and a desktop collapse trigger (`showTrigger`). `variant`, `collapsible` and `side` go to the Sidebar. Place it
 * inside `SidebarProvider`, next to `SidebarInset`.
 * Use when the navigation comes from data, such as a route config; for custom layouts use [Sidebar](?path=/docs/ui-sidebar--docs).
 *
 * @summary a navigation sidebar built from a groups list, with submenus, icon collapse and slots
 */
const meta = preview.meta({
  title: "Composed/AppSidebar",
  // element and function props: an object control would dump their source
  argTypes: {
    groups: { control: false },
    header: { control: false },
    footer: { control: false },
    renderLink: { control: false },
  },
  component: AppSidebar,
  // Docs page: each story in a 480px iframe, since the sidebar fills the viewport height (min-h-svh)
  parameters: {
    layout: "fullscreen",
    docs: { story: { inline: false, height: "480px" } },
  },
  // A fixed desktop width keeps the stories on the desktop layout (the sidebar is a Sheet below 768px).
  globals: { viewport: { value: "desktop", isRotated: false } },
  decorators: [
    (Story) => (
      // flex-row-reverse puts a side="right" sidebar after the inset, as AppShell does
      <SidebarProvider className="has-[>[data-slot=sidebar][data-side=right]]:flex-row-reverse">
        <Story />
        {/* right inset margins, as AppShell sets them */}
        <SidebarInset className="md:peer-data-[side=right]:peer-data-[variant=inset]:mr-0 md:peer-data-[side=right]:peer-data-[variant=inset]:ml-2 md:peer-data-[side=right]:peer-data-[variant=inset]:peer-data-[state=collapsed]:mr-0.5 md:peer-data-[side=right]:peer-data-[variant=inset]:peer-data-[state=collapsed]:ml-2">
          <header className="flex h-12 items-center gap-2 border-b px-4 md:hidden">
            {/* mobile only: on desktop the trigger is inside AppSidebar */}
            <SidebarTrigger className="md:hidden" />
          </header>
          <div className="p-4 text-sm">Page content</div>
        </SidebarInset>
      </SidebarProvider>
    ),
  ],
})

export default meta

const rectOf = (root: Element, slot: string) =>
  root.querySelector(`[data-slot="${slot}"]`)!.getBoundingClientRect()

const groups: AppSidebarGroup[] = [
  {
    label: "Overview",
    items: [
      {
        value: "dashboard",
        label: "Dashboard",
        href: "#dashboard",
        icon: <LayoutDashboardIcon />,
      },
      {
        value: "reports",
        label: "Reports",
        href: "#reports",
        icon: <BarChart3Icon />,
      },
    ],
  },
  {
    label: "Operations",
    items: [
      {
        value: "sales",
        label: "Sales",
        icon: <ShoppingCartIcon />,
        items: [
          { value: "orders", label: "Orders", href: "#orders" },
          { value: "quotes", label: "Quotes", href: "#quotes" },
        ],
      },
      {
        value: "inventory",
        label: "Inventory",
        icon: <BoxesIcon />,
        items: [
          { value: "products", label: "Products", href: "#products" },
          { value: "stock", label: "Stock", href: "#stock" },
        ],
      },
      {
        value: "invoices",
        label: "Invoices",
        href: "#invoices",
        icon: <ReceiptIcon />,
      },
      {
        value: "customers",
        label: "Customers",
        href: "#customers",
        icon: <UsersIcon />,
        disabled: true,
      },
    ],
  },
  {
    items: [
      {
        value: "settings",
        label: "Settings",
        href: "#settings",
        icon: <SettingsIcon />,
      },
    ],
  },
]

/**
 * Entries in labelled groups; a group without `label` has no heading. A `disabled` entry stays
 * visible but cannot be reached.
 *
 * @summary for the main navigation of an app
 */
export const Default = meta.story({
  name: "Grouped",
  args: { groups, activeValue: "dashboard" },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Overview")).toBeVisible()
    await expect(canvas.getByText("Operations")).toBeVisible()
    await expect(canvas.getByRole("link", { name: "Reports" })).toHaveAttribute(
      "href",
      "#reports"
    )
    await expect(
      canvas.getByRole("link", { name: "Customers" })
    ).toHaveAttribute("aria-disabled", "true")
  },
})

/**
 * An entry with `items` opens and closes a submenu of its pages instead of linking.
 *
 * @summary when sections have pages of their own
 */
export const WithSubmenus = meta.story({
  name: "With Submenus",
  args: { groups },
  play: async ({ canvas, userEvent }) => {
    const sales = canvas.getByRole("button", { name: "Sales" })
    await expect(sales).toHaveAttribute("aria-expanded", "false")
    await expect(
      canvas.queryByRole("link", { name: "Orders" })
    ).not.toBeInTheDocument()
    await userEvent.click(sales)
    await expect(sales).toHaveAttribute("aria-expanded", "true")
    await expect(
      await canvas.findByRole("link", { name: "Orders" })
    ).toHaveAttribute("href", "#orders")
    await userEvent.click(sales)
    await waitFor(() =>
      expect(
        canvas.queryByRole("link", { name: "Orders" })
      ).not.toBeInTheDocument()
    )
  },
})

/**
 * `activeValue` marks the current page with `aria-current="page"`; when it is a submenu page, that
 * submenu starts open.
 *
 * @summary to show where the user is
 */
export const ActiveItem = meta.story({
  name: "Active Item",
  args: { groups, activeValue: "stock" },
  play: async ({ canvas }) => {
    const stock = canvas.getByRole("link", { name: "Stock" })
    await expect(stock).toHaveAttribute("aria-current", "page")
    await expect(stock).toHaveAttribute("data-active")
    await expect(
      canvas.getByRole("button", { name: "Inventory" })
    ).toHaveAttribute("aria-expanded", "true")
    await expect(
      canvas.queryByRole("link", { name: "Orders" })
    ).not.toBeInTheDocument()
  },
})

/**
 * When `activeValue` changes to a page of a closed submenu, such as after browser back, that
 * submenu opens.
 *
 * @summary when the current page changes from outside the sidebar
 */
export const ActiveItemChange = meta.story({
  name: "Active Item Change",
  args: { groups, activeValue: "dashboard" },
  render: function ActiveItemChangeRender(args) {
    const [activeValue, setActiveValue] = useState(args.activeValue)
    return (
      <AppSidebar
        {...args}
        activeValue={activeValue}
        footer={
          <Button variant="outline" onClick={() => setActiveValue("stock")}>
            Go to Stock
          </Button>
        }
      />
    )
  },
  play: async ({ canvas, userEvent }) => {
    const inventory = canvas.getByRole("button", { name: "Inventory" })
    await expect(inventory).toHaveAttribute("aria-expanded", "false")
    await userEvent.click(canvas.getByRole("button", { name: "Go to Stock" }))
    await expect(inventory).toHaveAttribute("aria-expanded", "true")
    await expect(
      await canvas.findByRole("link", { name: "Stock" })
    ).toHaveAttribute("aria-current", "page")
    // the user can still close it
    await userEvent.click(inventory)
    await expect(inventory).toHaveAttribute("aria-expanded", "false")
  },
})

/**
 * `collapsible="icon"` (the default) shrinks to an icon rail: group labels and submenus hide and
 * each icon names its entry in a tooltip. With no `header` the trigger sits above the footer, on the
 * menu icon column, in both states; with one it moves to the end of the header row when expanded.
 *
 * @summary when users want more room but quick access to every section
 */
export const CollapsibleIcon = meta.story({
  name: "Collapsible Icon",
  args: { groups, activeValue: "dashboard" },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const sidebar = canvasElement.querySelector('[data-slot="sidebar"]')!
    // the rail is also a "Toggle Sidebar" button; use the trigger
    const trigger = () =>
      sidebar.querySelector<HTMLElement>('[data-slot="sidebar-trigger"]')!
    // no header slot: the trigger sits above the footer, on the menu icon column, in both states
    const iconX = () => {
      const icon = canvas
        .getByRole("link", { name: "Reports" })
        .querySelector("svg")!
        .getBoundingClientRect()
      return Math.round(icon.left + icon.width / 2)
    }
    const triggerX = () => {
      const r = trigger().querySelector("svg")!.getBoundingClientRect()
      return Math.round(r.left + r.width / 2)
    }
    await expect(
      trigger().closest('[data-slot="sidebar-footer"]')
    ).not.toBeNull()
    await expect(
      sidebar.querySelector('[data-slot="sidebar-header"]')
    ).toBeNull()
    await expect(triggerX()).toBe(iconX())
    await expect(trigger()).toHaveAccessibleName("Collapse")
    await userEvent.click(trigger())
    await expect(sidebar).toHaveAttribute("data-collapsible", "icon")
    await expect(
      trigger().closest('[data-slot="sidebar-footer"]')
    ).not.toBeNull()
    await waitFor(() => expect(triggerX()).toBe(iconX()))
    await expect(trigger()).toHaveAccessibleName("Expand")
    await waitFor(() => expect(canvas.getByText("Overview")).not.toBeVisible())
    await userEvent.hover(canvas.getByRole("link", { name: "Reports" }))
    const tooltip = await screen.findByText(
      "Reports",
      { selector: '[data-slot="tooltip-content"]' },
      { timeout: 3000 }
    )
    await waitFor(() => expect(tooltip).toBeVisible())
    // a submenu parent expands the rail and opens its submenu
    await userEvent.click(canvas.getByRole("button", { name: "Sales" }))
    await expect(sidebar).toHaveAttribute("data-state", "expanded")
    await expect(
      await canvas.findByRole("link", { name: "Orders" })
    ).toBeVisible()
    // the trigger in the rail expands it too
    await userEvent.click(trigger())
    await userEvent.click(trigger())
    await expect(sidebar).toHaveAttribute("data-state", "expanded")
    await expect(
      trigger().closest('[data-slot="sidebar-footer"]')
    ).not.toBeNull()
  },
})

/**
 * `showTrigger={false}` leaves out the collapse trigger, such as when the page header has its own;
 * the edge rail and Ctrl+B still toggle the sidebar.
 *
 * @summary when the app places the toggle elsewhere
 */
export const HideTrigger = meta.story({
  name: "Hide Trigger",
  args: { groups, activeValue: "dashboard", showTrigger: false },
  play: async ({ canvasElement }) => {
    await expect(
      canvasElement.querySelector(
        '[data-slot="sidebar"] [data-slot="sidebar-trigger"]'
      )
    ).toBeNull()
  },
})

/**
 * `triggerLabels` changes the text of the bottom trigger entry, such as for a translated app; the
 * expand text is its tooltip in the icon rail.
 *
 * @summary to translate the collapse entry
 */
export const TriggerLabels = meta.story({
  name: "Trigger Labels",
  args: {
    groups,
    activeValue: "dashboard",
    triggerLabels: { collapse: "Thu gọn", expand: "Mở rộng" },
  },
  play: async ({ canvasElement, userEvent }) => {
    const trigger = () =>
      canvasElement.querySelector<HTMLElement>(
        '[data-slot="sidebar"] [data-slot="sidebar-trigger"]'
      )!
    await expect(trigger()).toHaveAccessibleName("Thu gọn")
    await userEvent.click(trigger())
    await expect(trigger()).toHaveAccessibleName("Mở rộng")
  },
})

/**
 * `side="right"` puts the sidebar on the right edge; the trigger stays at the end of the header row
 * and above the footer in the rail.
 *
 * @summary for right-to-left reading or a secondary navigation
 */
export const RightSide = meta.story({
  name: "Right Side",
  args: { groups, activeValue: "dashboard", side: "right" },
  play: async ({ canvasElement, userEvent }) => {
    const sidebar = canvasElement.querySelector('[data-slot="sidebar"]')!
    await expect(sidebar).toHaveAttribute("data-side", "right")
    // the page ends where the sidebar starts, expanded and as an icon rail
    const check = async () => {
      const container = rectOf(canvasElement, "sidebar-container")
      await expect(Math.round(container.right)).toBe(
        Math.round(rectOf(canvasElement, "sidebar-wrapper").right)
      )
      await expect(
        Math.round(rectOf(canvasElement, "sidebar-inset").right)
      ).toBe(Math.round(container.left))
    }
    await check()
    await userEvent.click(
      sidebar.querySelector<HTMLElement>('[data-slot="sidebar-trigger"]')!
    )
    await expect(sidebar).toHaveAttribute("data-state", "collapsed")
    await waitFor(check)
  },
})

/**
 * `variant="inset"` frames the page content as a card beside the navigation.
 *
 * @summary to frame the page content as a card
 */
export const Inset = meta.story({
  name: "Inset",
  args: { groups, activeValue: "dashboard", variant: "inset" },
  play: async ({ canvasElement }) => {
    await expect(
      canvasElement.querySelector('[data-slot="sidebar"]')
    ).toHaveAttribute("data-variant", "inset")
    // the page card: 8px from the sidebar and from the top, right and bottom edges
    const wrapper = rectOf(canvasElement, "sidebar-wrapper")
    const inset = rectOf(canvasElement, "sidebar-inset")
    const inner = rectOf(canvasElement, "sidebar-inner")
    await expect(Math.round(inset.left - inner.right)).toBe(8)
    await expect(Math.round(inset.top - wrapper.top)).toBe(8)
    await expect(Math.round(wrapper.right - inset.right)).toBe(8)
  },
})

/**
 * `variant="floating"` detaches the sidebar into a rounded panel.
 *
 * @summary for lighter, card-like layouts
 */
export const Floating = meta.story({
  name: "Floating",
  args: { groups, activeValue: "dashboard", variant: "floating" },
  play: async ({ canvasElement }) => {
    await expect(
      canvasElement.querySelector('[data-slot="sidebar"]')
    ).toHaveAttribute("data-variant", "floating")
    // the panel floats 8px inside its column; the page starts after the column
    const container = rectOf(canvasElement, "sidebar-container")
    const inner = rectOf(canvasElement, "sidebar-inner")
    await expect(Math.round(inner.left - container.left)).toBe(8)
    await expect(Math.round(inner.top - container.top)).toBe(8)
    await expect(Math.round(container.right - inner.right)).toBe(8)
    await expect(Math.round(rectOf(canvasElement, "sidebar-inset").left)).toBe(
      Math.round(container.right)
    )
  },
})

/**
 * `header` and `footer` take any content; here a team switcher and a user menu built from
 * DropdownMenu and Avatar inside a `SidebarMenu`. The trigger sits beside the team switcher when
 * expanded and above the user menu in the icon rail.
 *
 * @summary for a team switcher above and a user menu below the navigation
 */
export const HeaderFooterSlots = meta.story({
  name: "Header and Footer Slots",
  args: {
    groups,
    activeValue: "dashboard",
    header: (
      <SidebarMenu>
        <SidebarMenuItem>
          <DropdownMenu>
            <DropdownMenuTrigger render={<SidebarMenuButton size="lg" />}>
              <Avatar className="rounded-lg">
                <AvatarFallback className="rounded-lg">AC</AvatarFallback>
              </Avatar>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">Acme Inc</span>
                <span className="truncate text-xs">Enterprise</span>
              </div>
              <ChevronsUpDownIcon className="ml-auto" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="min-w-56">
              <DropdownMenuGroup>
                <DropdownMenuLabel>Teams</DropdownMenuLabel>
                <DropdownMenuItem>Acme Inc</DropdownMenuItem>
                <DropdownMenuItem>Acme Corp.</DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </SidebarMenuItem>
      </SidebarMenu>
    ),
    footer: (
      <SidebarMenu>
        <SidebarMenuItem>
          <DropdownMenu>
            <DropdownMenuTrigger render={<SidebarMenuButton size="lg" />}>
              <Avatar>
                <AvatarFallback>LN</AvatarFallback>
              </Avatar>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">Lan Nguyen</span>
                <span className="truncate text-xs">lan@acme.vn</span>
              </div>
              <ChevronsUpDownIcon className="ml-auto" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" side="top" className="min-w-56">
              <DropdownMenuItem>
                <UserIcon />
                Account
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <LogOutIcon />
                Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </SidebarMenuItem>
      </SidebarMenu>
    ),
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const sidebar = canvasElement.querySelector('[data-slot="sidebar"]')!
    const trigger = () =>
      sidebar.querySelector<HTMLElement>('[data-slot="sidebar-trigger"]')!
    const header = sidebar.querySelector('[data-slot="sidebar-header"]')!
    await expect(header.lastElementChild).toBe(trigger())
    await userEvent.click(trigger())
    const footer = sidebar.querySelector('[data-slot="sidebar-footer"]')!
    await expect(footer.firstElementChild!.contains(trigger())).toBe(true)
    await userEvent.click(trigger())
    await expect(sidebar).toHaveAttribute("data-state", "expanded")
    await userEvent.click(canvas.getByRole("button", { name: /Acme Inc/ }))
    const team = await screen.findByRole("menuitem", { name: "Acme Corp." })
    await waitFor(() => expect(team).toBeVisible())
    await userEvent.keyboard("{Escape}")
    await userEvent.click(canvas.getByRole("button", { name: /Lan Nguyen/ }))
    const logOut = await screen.findByRole("menuitem", { name: "Log out" })
    await waitFor(() => expect(logOut).toBeVisible())
  },
})

/**
 * `badge` shows a count or short status on the right of an entry, such as orders waiting.
 *
 * @summary to show unread or pending counts next to an entry
 */
export const WithBadges = meta.story({
  name: "With Badges",
  args: {
    activeValue: "inbox",
    groups: [
      {
        label: "Work",
        items: [
          {
            value: "inbox",
            label: "Approvals",
            href: "#approvals",
            icon: <ReceiptIcon />,
            badge: 12,
          },
          {
            value: "orders",
            label: "Orders",
            href: "#orders",
            icon: <ShoppingCartIcon />,
            badge: "New",
          },
          {
            value: "reports",
            label: "Reports",
            href: "#reports",
            icon: <BarChart3Icon />,
          },
        ],
      },
    ],
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("12")).toBeVisible()
    await expect(canvas.getByText("New")).toBeVisible()
  },
})

/**
 * Below 768px the sidebar opens as a Sheet from the trigger; a link closes it.
 *
 * @summary for small screens and mini-apps on phones
 */
export const Mobile = meta.story({
  name: "Mobile",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    groups,
    activeValue: "dashboard",
    // stands in for a router link: client-side navigation keeps the page and its Sheet
    renderLink: (item) => (
      <a href={item.href} onClick={(event) => event.preventDefault()} />
    ),
  },
  play: async ({ canvasElement, userEvent }) => {
    // the rail is also a "Toggle Sidebar" button; use the header trigger
    await userEvent.click(
      canvasElement.querySelector<HTMLElement>('[data-slot="sidebar-trigger"]')!
    )
    const sheet = await screen.findByRole("dialog")
    await waitFor(() => expect(sheet).toBeVisible())
    // a link closes the Sheet, as client-side navigation keeps the page
    await userEvent.click(screen.getByRole("link", { name: "Reports" }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  },
})

/**
 * `renderLink` returns the link element for each entry with `href`, such as
 * `<Link href={item.href} />` from a router, so navigation stays client-side.
 *
 * @summary with Next.js or another router
 */
export const CustomLink = meta.story({
  name: "Custom Link",
  args: {
    groups,
    activeValue: "dashboard",
    // stands in for a router link such as Next's `<Link href={item.href} />`
    renderLink: (item) => (
      <a
        href={item.href}
        data-router-link=""
        onClick={(event) => event.preventDefault()}
      />
    ),
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const reports = canvas.getByRole("link", { name: "Reports" })
    await expect(reports).toHaveAttribute("data-router-link")
    // every entry with href comes from renderLink, not the default <a>
    const links = canvasElement.querySelectorAll(
      '[data-slot="sidebar"] a[href]'
    )
    await expect(links.length).toBeGreaterThan(0)
    for (const link of links)
      await expect(link).toHaveAttribute("data-router-link")
    // window listeners run after React's, so they see whether the link handled the click itself
    const clicks = fn()
    window.addEventListener("click", clicks)
    try {
      await userEvent.click(reports)
    } finally {
      window.removeEventListener("click", clicks)
    }
    const [event] = clicks.mock.lastCall as [MouseEvent]
    await expect(event.defaultPrevented).toBe(true)
  },
})
