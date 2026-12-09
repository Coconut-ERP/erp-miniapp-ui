"use client"

import * as React from "react"
import { MenuIcon } from "lucide-react"
import { cn } from "cn"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  SidebarInset,
  SidebarProvider,
  useSidebar,
} from "@/components/ui/sidebar"
import {
  BreadcrumbNav,
  type BreadcrumbNavItem,
  type BreadcrumbNavProps,
} from "./breadcrumb-nav"

export type AppShellProps = {
  /** The navigation column, usually an `<AppSidebar />`. */
  sidebar: React.ReactNode
  /** Levels of the page header breadcrumb, from the root to the current page. */
  breadcrumb?: readonly BreadcrumbNavItem[]
  /** Returns the link element for a breadcrumb parent, such as `<Link href={item.href} />` for client routing. */
  renderBreadcrumbLink?: BreadcrumbNavProps["renderLink"]
  /** Content on the right of the page header, such as buttons. */
  actions?: React.ReactNode
  /** Side of the mobile header the menu button sits on. */
  triggerPosition?: "start" | "end"
  /** Keeps the page header at the top while the page scrolls. */
  stickyHeader?: boolean
  /** Whether the desktop sidebar starts open when `open` is not set; the mobile Sheet always starts closed. */
  defaultOpen?: boolean
  /** Whether the desktop sidebar is open, for a controlled shell; the mobile Sheet keeps its own state. */
  open?: boolean
  /** Called with the new open state when the desktop sidebar opens or closes; not called for the mobile Sheet. */
  onOpenChange?: (open: boolean) => void
  /** The page body, shown below the header. */
  children?: React.ReactNode
  /** Classes for the root element. */
  className?: string
}

function AppShellHeader({
  breadcrumb,
  renderBreadcrumbLink,
  actions,
  triggerPosition = "start",
  stickyHeader,
}: Pick<
  AppShellProps,
  | "breadcrumb"
  | "renderBreadcrumbLink"
  | "actions"
  | "triggerPosition"
  | "stickyHeader"
>) {
  const { toggleSidebar, openMobile } = useSidebar()
  // breakpoints in CSS (md = the primitive's 768px), not isMobile: that is false until the first effect,
  // so the mobile header would pop in late and be missing from server HTML
  const desktopHidden = !breadcrumb?.length && actions === undefined
  // a collapsed offcanvas sidebar has no trigger left on desktop: show the header and hamburger then
  const offcanvasShow =
    "md:group-has-[>[data-slot=sidebar][data-collapsible=offcanvas]]/sidebar-wrapper:flex"
  // collapsible="none" renders a plain div without data-collapsible: nothing to toggle
  const noneHide =
    "group-has-[>[data-slot=sidebar]:not([data-collapsible])]/sidebar-wrapper:hidden"

  const trigger = (
    // SidebarTrigger renders its own icon and ignores children, so the hamburger copies its markup
    <Button
      data-sidebar="trigger"
      data-slot="sidebar-trigger"
      variant="ghost"
      size="icon-sm"
      aria-expanded={openMobile}
      className={cn(
        "md:hidden",
        offcanvasShow,
        noneHide,
        triggerPosition === "start" ? "-ml-1" : "-mr-1"
      )}
      onClick={toggleSidebar}
    >
      <MenuIcon />
      <span className="sr-only">Toggle Sidebar</span>
    </Button>
  )

  return (
    <header
      className={cn(
        // rounded-t-[inherit]: the header background would square off the inset card's top corners
        "flex h-12 shrink-0 items-center gap-2 rounded-t-[inherit] border-b bg-background px-4",
        desktopHidden && cn("md:hidden", offcanvasShow),
        stickyHeader && "sticky top-0 z-10"
      )}
    >
      {triggerPosition === "start" && trigger}
      {!!breadcrumb?.length && (
        <>
          {triggerPosition === "start" && (
            <Separator
              orientation="vertical"
              className={cn(
                "mr-2 md:hidden data-vertical:h-4 data-vertical:self-center",
                offcanvasShow,
                noneHide
              )}
            />
          )}
          <BreadcrumbNav items={breadcrumb} renderLink={renderBreadcrumbLink} />
        </>
      )}
      <div className="ml-auto flex items-center gap-2">
        {actions}
        {triggerPosition === "end" && trigger}
      </div>
    </header>
  )
}

// mirrors the primitive's inset margins (left sidebar only) for a right sidebar
const insetRightClass =
  "md:peer-data-[side=right]:peer-data-[variant=inset]:ml-2 md:peer-data-[side=right]:peer-data-[variant=inset]:mr-0 md:peer-data-[side=right]:peer-data-[variant=inset]:peer-data-[state=collapsed]:mr-0.5 md:peer-data-[side=right]:peer-data-[variant=inset]:peer-data-[state=collapsed]:ml-2"

/**
 * Page frame: `SidebarProvider` with the `sidebar` slot beside a `SidebarInset`, above the page
 * body (`children`). The header holds a menu button on mobile, and the `breadcrumb` and `actions`;
 * on desktop it shows only with `breadcrumb` or `actions`, as the collapse trigger is in AppSidebar,
 * or while an offcanvas sidebar is collapsed, so its menu button can reopen it.
 */
export function AppShell({
  sidebar,
  breadcrumb,
  renderBreadcrumbLink,
  actions,
  triggerPosition,
  stickyHeader,
  defaultOpen,
  open,
  onOpenChange,
  children,
  className,
}: AppShellProps) {
  return (
    <SidebarProvider
      defaultOpen={defaultOpen}
      open={open}
      onOpenChange={onOpenChange}
      // a right sidebar must sit after the inset (its gap spacer reserves the space); reverse instead of reordering
      // so the inset keeps its peer-* styles from the sidebar
      className={cn(
        "has-[>[data-slot=sidebar][data-side=right]]:flex-row-reverse",
        className
      )}
    >
      {sidebar}
      <SidebarInset className={insetRightClass}>
        <AppShellHeader
          breadcrumb={breadcrumb}
          renderBreadcrumbLink={renderBreadcrumbLink}
          actions={actions}
          triggerPosition={triggerPosition}
          stickyHeader={stickyHeader}
        />
        {children}
      </SidebarInset>
    </SidebarProvider>
  )
}
