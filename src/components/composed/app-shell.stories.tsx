import preview from "../../../.storybook/preview"
import { expect, fn, screen, waitFor } from "storybook/test"
import {
  BarChart3Icon,
  BoxesIcon,
  LayoutDashboardIcon,
  PlusIcon,
  ReceiptIcon,
  SettingsIcon,
  ShoppingCartIcon,
  Building2Icon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { AppShell } from "./app-shell"
import { AppSidebar } from "./app-sidebar"

/**
 * AppShell is the page frame of an app: the `sidebar` slot (usually an AppSidebar) beside the page.
 * On desktop the collapse trigger is in the AppSidebar and the header shows only with a breadcrumb
 * from `breadcrumb` or `actions` on the right. Below 768px the header always shows, with a menu
 * button (`triggerPosition` start or end) that opens the sidebar as a Sheet. `stickyHeader` keeps
 * the header in view; `defaultOpen` / `open` / `onOpenChange` control the sidebar.
 * Use when a page needs the standard app frame; for custom layouts use [Sidebar](?path=/docs/ui-sidebar--docs).
 *
 * @summary a page frame with a sidebar slot, a header with breadcrumb and actions, and the page body
 */
const meta = preview.meta({
  title: "Composed/AppShell",
  // element and function props: an object control would dump their source
  argTypes: {
    sidebar: { control: false },
    actions: { control: false },
    children: { control: false },
    breadcrumb: { control: false },
    renderBreadcrumbLink: { control: false },
  },
  component: AppShell,
  // Docs page: each story in a 480px iframe, since the sidebar fills the viewport height (min-h-svh)
  parameters: {
    layout: "fullscreen",
    docs: { story: { inline: false, height: "480px" } },
  },
  // A fixed desktop width keeps the stories on the desktop layout (the sidebar is a Sheet below 768px).
  globals: { viewport: { value: "desktop", isRotated: false } },
})

export default meta

const sidebar = (
  <AppSidebar
    activeValue="orders"
    header={
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton size="lg">
            <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
              <Building2Icon className="size-4" />
            </div>
            <span className="truncate font-semibold">Acme ERP</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    }
    groups={[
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
            href: "#inventory",
            icon: <BoxesIcon />,
          },
          {
            value: "invoices",
            label: "Invoices",
            href: "#invoices",
            icon: <ReceiptIcon />,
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
    ]}
  />
)

const breadcrumb = [{ label: "Sales", href: "#sales" }, { label: "Orders" }]

/**
 * Without `breadcrumb` or `actions` there is no header on desktop; the AppSidebar collapses to its
 * icon rail from its own trigger and expands again from the trigger above its footer.
 *
 * @summary for the standard page of an app
 */
export const Default = meta.story({
  args: {
    sidebar,
    children: <div className="p-4 text-sm">Orders of this month</div>,
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    await expect(canvas.getByText("Orders of this month")).toBeVisible()
    // rendered for mobile, hidden from md up
    await expect(canvasElement.querySelector("header")).not.toBeVisible()
    const sidebarEl = canvasElement.querySelector('[data-slot="sidebar"]')!
    await expect(sidebarEl).toHaveAttribute("data-state", "expanded")
    // the rail is also a "Toggle Sidebar" button; use the trigger
    const trigger = () =>
      sidebarEl.querySelector<HTMLElement>('[data-slot="sidebar-trigger"]')!
    await expect(
      trigger().closest('[data-slot="sidebar-header"]')
    ).not.toBeNull()
    await userEvent.click(trigger())
    await expect(sidebarEl).toHaveAttribute("data-state", "collapsed")
    await expect(
      trigger().closest('[data-slot="sidebar-footer"]')
    ).not.toBeNull()
    await userEvent.click(trigger())
    await expect(sidebarEl).toHaveAttribute("data-state", "expanded")
  },
})

/**
 * With `breadcrumb` the desktop header shows the trail, without a trigger: that stays in the
 * sidebar.
 *
 * @summary for pages deeper in the navigation
 */
export const WithBreadcrumb = meta.story({
  name: "With Breadcrumb",
  args: {
    sidebar,
    breadcrumb,
    children: <div className="p-4 text-sm">Orders of this month</div>,
  },
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.getByRole("link", { name: "Sales" })).toHaveAttribute(
      "href",
      "#sales"
    )
    await expect(
      canvas.getByText("Orders", { selector: '[data-slot="breadcrumb-page"]' })
    ).toHaveAttribute("aria-current", "page")
    await expect(
      canvasElement.querySelector('header [data-slot="sidebar-trigger"]')
    ).not.toBeVisible()
  },
})

/**
 * `stickyHeader` keeps the header with the trigger and breadcrumb at the top while the page
 * scrolls.
 *
 * @summary for long pages such as lists and reports
 */
export const StickyHeader = meta.story({
  name: "Sticky Header",
  args: {
    sidebar,
    breadcrumb,
    stickyHeader: true,
    children: (
      <div className="flex flex-col gap-4 p-4">
        {Array.from({ length: 24 }, (_, index) => (
          <div key={index} className="h-24 rounded-lg bg-muted" />
        ))}
      </div>
    ),
  },
  play: async ({ canvasElement }) => {
    const header = canvasElement.querySelector("header")!
    const view = canvasElement.ownerDocument.defaultView!
    try {
      view.scrollTo(0, 800)
      await waitFor(() => expect(view.scrollY).toBeGreaterThan(0))
      await expect(header.getBoundingClientRect().top).toBe(0)
      await expect(header).toBeVisible()
    } finally {
      view.scrollTo(0, 0)
    }
  },
})

/**
 * `actions` sit on the right of the header, such as the main action of the page.
 *
 * @summary for page-level buttons such as "New order"
 */
export const WithActions = meta.story({
  name: "With Actions",
  args: {
    sidebar,
    breadcrumb,
    actions: (
      <>
        <Button variant="outline" size="sm">
          Export
        </Button>
        <Button size="sm">
          <PlusIcon />
          New order
        </Button>
      </>
    ),
    children: <div className="p-4 text-sm">Orders of this month</div>,
  },
  play: async ({ canvas, canvasElement }) => {
    await expect(
      canvasElement.querySelector('header [data-slot="sidebar-trigger"]')
    ).not.toBeVisible()
    await expect(canvas.getByRole("button", { name: "Export" })).toBeVisible()
    await expect(
      canvas.getByRole("button", { name: "New order" })
    ).toBeVisible()
  },
})

/**
 * With `open` set, the shell is controlled: the trigger in the sidebar calls `onOpenChange` with
 * the new state and the sidebar follows `open` only.
 *
 * @summary to keep the sidebar state in your own store
 */
export const Controlled = meta.story({
  args: {
    sidebar,
    open: true,
    onOpenChange: fn(),
    children: <div className="p-4 text-sm">Orders of this month</div>,
  },
  play: async ({ args, canvasElement, userEvent }) => {
    const sidebarEl = canvasElement.querySelector('[data-slot="sidebar"]')
    await userEvent.click(
      canvasElement.querySelector<HTMLElement>(
        '[data-slot="sidebar"] [data-slot="sidebar-trigger"]'
      )!
    )
    await expect(args.onOpenChange).toHaveBeenCalledWith(false)
    await expect(sidebarEl).toHaveAttribute("data-state", "expanded")
  },
})

/**
 * An AppSidebar with `variant="inset"` frames the page, header included, as a card beside the
 * navigation.
 *
 * @summary to frame the page as a card
 */
export const Inset = meta.story({
  args: {
    sidebar: (
      <AppSidebar
        variant="inset"
        activeValue="dashboard"
        groups={[
          {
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
        ]}
      />
    ),
    breadcrumb: [{ label: "Dashboard" }],
    children: <div className="p-4 text-sm">Sales this week</div>,
  },
  play: async ({ canvasElement }) => {
    await expect(
      canvasElement.querySelector('[data-slot="sidebar"]')
    ).toHaveAttribute("data-variant", "inset")
    const header = canvasElement.querySelector<HTMLElement>(
      '[data-slot="sidebar-inset"] header'
    )!
    await expect(header).toBeVisible()
    // the header keeps the card's rounded top corners
    const inset = canvasElement.querySelector('[data-slot="sidebar-inset"]')!
    await expect(getComputedStyle(header).borderTopLeftRadius).toBe(
      getComputedStyle(inset).borderTopLeftRadius
    )
    await expect(getComputedStyle(header).borderTopLeftRadius).not.toBe("0px")
  },
})

const insetGroups = [
  {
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
]

/**
 * An inset AppSidebar on the right: the page card keeps an 8px margin on the outer edge and an 8px
 * gap to the sidebar, expanded and collapsed.
 *
 * @summary to frame the page as a card beside a right sidebar
 */
export const InsetRight = meta.story({
  name: "Inset Right",
  args: {
    sidebar: (
      <AppSidebar
        variant="inset"
        side="right"
        activeValue="dashboard"
        groups={insetGroups}
      />
    ),
    breadcrumb: [{ label: "Dashboard" }],
    children: <div className="p-4 text-sm">Sales this week</div>,
  },
  play: async ({ canvasElement, userEvent }) => {
    const rect = (selector: string) =>
      canvasElement.querySelector(selector)!.getBoundingClientRect()
    const sidebarEl = canvasElement.querySelector('[data-slot="sidebar"]')!
    // 8px from the page card to the visible sidebar panel, expanded and as the icon rail
    const check = async (to: string) => {
      const wrapper = rect('[data-slot="sidebar-wrapper"]')
      const inset = rect('[data-slot="sidebar-inset"]')
      await expect(Math.round(inset.left)).toBe(Math.round(wrapper.left + 8))
      await expect(Math.round(rect(to).left - inset.right)).toBe(8)
    }
    await check('[data-slot="sidebar-inner"]')
    await userEvent.click(
      sidebarEl.querySelector<HTMLElement>('[data-slot="sidebar-trigger"]')!
    )
    await expect(sidebarEl).toHaveAttribute("data-state", "collapsed")
    await waitFor(() => check('[data-slot="sidebar-inner"]'))
  },
})

/**
 * With `collapsible="offcanvas"` the sidebar leaves the screen; the header and its menu button then
 * show on desktop too, so the sidebar can be reopened without the edge rail or Ctrl+B.
 *
 * @summary when the sidebar should hide completely
 */
export const Offcanvas = meta.story({
  args: {
    sidebar: (
      <AppSidebar
        collapsible="offcanvas"
        activeValue="dashboard"
        groups={insetGroups}
      />
    ),
    children: <div className="p-4 text-sm">Sales this week</div>,
  },
  play: async ({ canvasElement, userEvent }) => {
    const sidebarEl = canvasElement.querySelector('[data-slot="sidebar"]')!
    const header = canvasElement.querySelector("header")!
    const hamburger = header.querySelector<HTMLElement>(
      '[data-slot="sidebar-trigger"]'
    )!
    await expect(header).not.toBeVisible()
    await userEvent.click(
      sidebarEl.querySelector<HTMLElement>('[data-slot="sidebar-trigger"]')!
    )
    await expect(sidebarEl).toHaveAttribute("data-collapsible", "offcanvas")
    await expect(hamburger).toBeVisible()
    await expect(hamburger).toHaveAttribute("aria-expanded", "false")
    await userEvent.click(hamburger)
    await expect(sidebarEl).toHaveAttribute("data-state", "expanded")
    await expect(header).not.toBeVisible()
  },
})

/**
 * An empty `breadcrumb` counts as none: no breadcrumb, and no header on desktop.
 *
 * @summary when the trail is built from data that can be empty
 */
export const EmptyBreadcrumb = meta.story({
  name: "Empty Breadcrumb",
  args: {
    sidebar,
    breadcrumb: [],
    children: <div className="p-4 text-sm">Orders of this month</div>,
  },
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector("header")).not.toBeVisible()
    await expect(
      canvasElement.querySelector('[data-slot="breadcrumb"]')
    ).toBeNull()
  },
})

/**
 * Below 768px the header always shows; its menu button opens the sidebar as a Sheet.
 *
 * @summary for small screens and mini-apps on phones
 */
export const Mobile = meta.story({
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    sidebar,
    breadcrumb,
    children: <div className="p-4 text-sm">Orders of this month</div>,
  },
  play: async ({ canvasElement, userEvent }) => {
    const header = canvasElement.querySelector("header")!
    const trigger = header.querySelector<HTMLElement>(
      '[data-slot="sidebar-trigger"]'
    )!
    await expect(header.firstElementChild).toBe(trigger)
    await expect(trigger).toHaveAttribute("aria-expanded", "false")
    await userEvent.click(trigger)
    const sheet = await screen.findByRole("dialog")
    await waitFor(() => expect(sheet).toBeVisible())
    await expect(trigger).toHaveAttribute("aria-expanded", "true")
    await expect(
      screen.getByRole("link", { name: "Reports" })
    ).toBeInTheDocument()
    // the Sheet has no trigger of its own: it closes from its overlay or a link
    await expect(
      sheet.querySelector('[data-slot="sidebar-trigger"]')
    ).toBeNull()
  },
})

/**
 * `triggerPosition="end"` puts the mobile menu button on the right of the header, after the
 * `actions`.
 *
 * @summary for apps that open navigation from the right
 */
export const TriggerEnd = meta.story({
  name: "Trigger End",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    sidebar,
    breadcrumb,
    triggerPosition: "end",
    actions: (
      <Button size="sm">
        <PlusIcon />
        New
      </Button>
    ),
    children: <div className="p-4 text-sm">Orders of this month</div>,
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const header = canvasElement.querySelector("header")!
    const trigger = header.querySelector<HTMLElement>(
      '[data-slot="sidebar-trigger"]'
    )!
    const action = canvas.getByRole("button", { name: "New" })
    await expect(trigger.getBoundingClientRect().left).toBeGreaterThan(
      action.getBoundingClientRect().left
    )
    await userEvent.click(trigger)
    const sheet = await screen.findByRole("dialog")
    await waitFor(() => expect(sheet).toBeVisible())
  },
})

/**
 * A `side="right"` sidebar goes to the right of the page; the shell reverses the row so the page
 * keeps clear of it, and the sidebar trigger points the other way.
 *
 * @summary to put the navigation on the right
 */
export const RightSidebar = meta.story({
  name: "Right Sidebar",
  args: {
    sidebar: (
      <AppSidebar
        side="right"
        activeValue="dashboard"
        groups={[
          {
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
        ]}
      />
    ),
    children: <div className="p-4 text-sm">Sales this week</div>,
  },
  play: async ({ canvasElement }) => {
    const container = canvasElement
      .querySelector('[data-slot="sidebar"]')!
      .querySelector('[data-slot="sidebar-container"]')!
      .getBoundingClientRect()
    const inset = canvasElement
      .querySelector('[data-slot="sidebar-inset"]')!
      .getBoundingClientRect()
    // the page ends where the sidebar starts
    await expect(Math.round(inset.right)).toBeLessThanOrEqual(
      Math.round(container.left)
    )
  },
})
