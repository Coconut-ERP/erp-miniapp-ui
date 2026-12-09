"use client"

import * as React from "react"
import { ChevronRightIcon, PanelLeftIcon } from "lucide-react"
import { cn } from "cn"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { Kbd } from "@/components/ui/kbd"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarRail,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar"
import type { ComposedItem } from "./shared"

/** An entry of a submenu; also the shape `renderLink` receives. */
export type AppSidebarSubItem = ComposedItem & {
  /** Link target of the page. */
  href?: string
  /** Icon shown before the label, such as a lucide icon. */
  icon?: React.ReactNode
}

/** A top-level entry of `AppSidebar`; `items` turns it into a collapsible submenu. */
export type AppSidebarItem = AppSidebarSubItem & {
  /** Count or short status shown on the right, such as unread items. */
  badge?: React.ReactNode
  /** Pages of a submenu (one level); the entry then opens and closes it instead of linking. */
  items?: readonly AppSidebarSubItem[]
}

/** A labelled group of `AppSidebar` entries. */
export type AppSidebarGroup = {
  /** Muted heading shown above the entries; hidden in the icon rail. */
  label?: React.ReactNode
  /** Entries of the group, rendered in this order. */
  items: readonly AppSidebarItem[]
}

export type AppSidebarProps = {
  /** Groups of navigation entries, rendered in this order. */
  groups: readonly AppSidebarGroup[]
  /** Value of the current page; its entry is marked active and its submenu opens. */
  activeValue?: string
  /** Returns the link element for an entry with `href`, such as `<Link href={item.href} />` for client routing; it must set `href` itself and gets the button classes and content. */
  renderLink?: (item: AppSidebarSubItem) => React.ReactElement
  /** Content above the navigation, such as a team switcher. */
  header?: React.ReactNode
  /** Content below the navigation, such as a user menu. */
  footer?: React.ReactNode
  /** Look of the sidebar: attached column, floating panel, or beside an inset page. */
  variant?: React.ComponentProps<typeof Sidebar>["variant"]
  /** How it collapses: to an icon rail (default), off screen (reopened from the edge rail, Ctrl+B or the AppShell menu button), or not at all ("none": desktop with a left sidebar only, as it never becomes a mobile Sheet). */
  collapsible?: React.ComponentProps<typeof Sidebar>["collapsible"]
  /** Shows the desktop collapse trigger: at the end of the header row when expanded, above the footer in the icon rail or when there is no `header`. */
  showTrigger?: boolean
  /** Text of the bottom trigger entry, expanded ("Collapse") and as its tooltip in the icon rail ("Expand"). */
  triggerLabels?: { collapse?: string; expand?: string }
  /** Edge of the screen the sidebar sits on; `AppShell` handles "right", by hand render it after `SidebarInset`. */
  side?: React.ComponentProps<typeof Sidebar>["side"]
  /** Classes for the root element. */
  className?: string
}

function linkFor(
  item: AppSidebarSubItem,
  renderLink: AppSidebarProps["renderLink"]
) {
  if (item.href === undefined) return undefined
  return renderLink?.(item) ?? <a href={item.href} />
}

// a disabled link cannot use `disabled`, so it gets aria-disabled and leaves the tab order
function stateProps(item: AppSidebarSubItem, active: boolean) {
  return {
    "aria-current": active ? ("page" as const) : undefined,
    "aria-disabled": item.disabled || undefined,
    tabIndex: item.disabled ? -1 : undefined,
  }
}

function AppSidebarSubmenu({
  item,
  activeValue,
  renderLink,
  onNavigate,
}: {
  item: AppSidebarItem & { items: readonly AppSidebarSubItem[] }
  activeValue: string | undefined
  renderLink: AppSidebarProps["renderLink"]
  onNavigate: () => void
}) {
  const { isMobile, state, setOpen: setSidebarOpen } = useSidebar()
  const containsActive = item.items.some((sub) => sub.value === activeValue)
  const [open, setOpen] = React.useState(containsActive)
  // open the submenu when the current page moves into it; the user can still close it
  const [prevActiveValue, setPrevActiveValue] = React.useState(activeValue)
  if (prevActiveValue !== activeValue) {
    setPrevActiveValue(activeValue)
    if (containsActive) setOpen(true)
  }

  return (
    <Collapsible
      open={open}
      onOpenChange={(next) => {
        // in the collapsed icon rail the submenu is hidden: expand the sidebar and show it
        if (!isMobile && state === "collapsed") {
          setSidebarOpen(true)
          setOpen(true)
        } else setOpen(next)
      }}
      disabled={item.disabled}
      render={<SidebarMenuItem />}
    >
      <CollapsibleTrigger
        render={
          <SidebarMenuButton
            tooltip={{ children: item.label }}
            isActive={item.value === activeValue}
          />
        }
      >
        {item.icon}
        <span>{item.label}</span>
        <ChevronRightIcon
          className={cn(
            "ml-auto transition-transform duration-200 in-data-panel-open:rotate-90",
            item.badge !== undefined && "mr-6"
          )}
        />
      </CollapsibleTrigger>
      {item.badge !== undefined && (
        <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>
      )}
      <CollapsibleContent>
        <SidebarMenuSub>
          {item.items.map((sub) => (
            <SidebarMenuSubItem key={sub.value}>
              <SidebarMenuSubButton
                isActive={sub.value === activeValue}
                render={linkFor(sub, renderLink)}
                onClick={onNavigate}
                {...stateProps(sub, sub.value === activeValue)}
              >
                {sub.icon}
                <span>{sub.label}</span>
              </SidebarMenuSubButton>
            </SidebarMenuSubItem>
          ))}
        </SidebarMenuSub>
      </CollapsibleContent>
    </Collapsible>
  )
}

/**
 * Navigation sidebar built from `groups[].items`: links with icons and badges, one level of
 * collapsible submenus, the current page from `activeValue`, and `header` / `footer` slots.
 * Place it inside `SidebarProvider`, next to `SidebarInset`.
 */
export function AppSidebar({
  groups,
  activeValue,
  renderLink,
  header,
  footer,
  variant,
  collapsible = "icon",
  showTrigger = true,
  triggerLabels,
  side,
  className,
}: AppSidebarProps) {
  const { isMobile, setOpenMobile, state, toggleSidebar } = useSidebar()
  // desktop only: the mobile Sheet closes from its overlay or a link
  const trigger = showTrigger && !isMobile && collapsible !== "none"
  // bottom, above the footer: in the icon rail, or always when there is no header slot to sit beside
  const footerTrigger =
    trigger &&
    (header === undefined || (collapsible === "icon" && state === "collapsed"))
  const headerTrigger = trigger && !footerTrigger
  // the mobile Sheet stays open after client-side navigation unless a link closes it
  const onNavigate = () => {
    if (isMobile) setOpenMobile(false)
  }

  // PanelLeft icon of the primitive points the wrong way for a right sidebar
  const triggerClass = cn("shrink-0", side === "right" && "rotate-180")

  return (
    <Sidebar
      variant={variant}
      collapsible={collapsible}
      side={side}
      className={className}
    >
      {(header !== undefined || headerTrigger) && (
        <SidebarHeader
          className={cn(
            headerTrigger && "flex-row items-center",
            // right sidebar: trigger on the page side, header slot toward the screen edge
            headerTrigger && side === "right" && "flex-row-reverse"
          )}
        >
          {header !== undefined && (
            <div className="min-w-0 flex-1">{header}</div>
          )}
          {/* no ml-auto: without a header slot the trigger stays at the outer edge, above the menu icons */}
          {headerTrigger && <SidebarTrigger className={triggerClass} />}
        </SidebarHeader>
      )}
      <SidebarContent>
        {groups.map((group, index) => (
          <SidebarGroup key={index}>
            {group.label !== undefined && (
              <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
            )}
            <SidebarMenu>
              {group.items.map((item) =>
                item.items ? (
                  <AppSidebarSubmenu
                    key={item.value}
                    item={{ ...item, items: item.items }}
                    activeValue={activeValue}
                    renderLink={renderLink}
                    onNavigate={onNavigate}
                  />
                ) : (
                  <SidebarMenuItem key={item.value}>
                    <SidebarMenuButton
                      tooltip={{ children: item.label }}
                      isActive={item.value === activeValue}
                      render={linkFor(item, renderLink)}
                      onClick={onNavigate}
                      {...stateProps(item, item.value === activeValue)}
                    >
                      {item.icon}
                      <span>{item.label}</span>
                    </SidebarMenuButton>
                    {item.badge !== undefined && (
                      <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>
                    )}
                  </SidebarMenuItem>
                )
              )}
            </SidebarMenu>
          </SidebarGroup>
        ))}
      </SidebarContent>
      {(footer !== undefined || footerTrigger) && (
        <SidebarFooter>
          {footerTrigger && (
            // a menu entry, not an icon button: same row look as the menu, icon on the menu icon column
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  data-sidebar="trigger"
                  data-slot="sidebar-trigger"
                  aria-keyshortcuts="Meta+B Control+B"
                  tooltip={{
                    children: (
                      <>
                        {triggerLabels?.expand ?? "Expand"}
                        <Kbd>⌘B</Kbd>
                      </>
                    ),
                  }}
                  onClick={toggleSidebar}
                >
                  <PanelLeftIcon className={triggerClass} />
                  <span>
                    {state === "collapsed"
                      ? (triggerLabels?.expand ?? "Expand")
                      : (triggerLabels?.collapse ?? "Collapse")}
                  </span>
                  {/* shortcut: always shows ⌘, Windows/Linux users press Ctrl+B; detect the platform if that confuses */}
                  <Kbd aria-hidden className="ml-auto">
                    ⌘B
                  </Kbd>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          )}
          {footer}
        </SidebarFooter>
      )}
      {/* edge rail: the only way back besides Ctrl+B when offcanvas hides the trigger */}
      {collapsible !== "none" && <SidebarRail />}
    </Sidebar>
  )
}
