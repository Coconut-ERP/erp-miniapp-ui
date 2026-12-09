"use client"

import * as React from "react"
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

/** One level of `BreadcrumbNav`. */
export type BreadcrumbNavItem = {
  /** Text or node shown for the level. */
  label: React.ReactNode
  /** Link target; a parent without `href` shows as plain text. Ignored on the last item. */
  href?: string
}

export type BreadcrumbNavProps = {
  /** Levels from the root to the current page; the last one is the current page. */
  items: readonly BreadcrumbNavItem[]
  /** Returns the link element for a parent, such as `<Link href={item.href} />` for client routing; it gets the link classes and label. */
  renderLink?: (item: BreadcrumbNavItem) => React.ReactElement
  /** Most entries to show, the ellipsis included (at least 3: root, ellipsis, current page); the middle levels collapse into an ellipsis beyond it. */
  maxItems?: number
  /** Classes for the root element. */
  className?: string
}

/**
 * A breadcrumb built from an `items` list: separators are added between levels and the last item
 * is the current page. Levels collapsed by `maxItems` are not reachable: the ellipsis is static.
 */
export function BreadcrumbNav({
  items,
  renderLink,
  maxItems,
  className,
}: BreadcrumbNavProps) {
  // keep the root and the last `max - 2` levels, the ellipsis takes the remaining slot
  const max = Math.max(maxItems ?? Infinity, 3)
  const tail = items.length > max ? max - 2 : undefined
  const shown =
    tail === undefined
      ? items.map((item, index) => ({ item, index }))
      : [
          { item: items[0], index: 0 },
          ...items
            .slice(-tail)
            .map((item, i) => ({ item, index: items.length - tail + i })),
        ]
  const last = items.length - 1

  return (
    <Breadcrumb className={className}>
      <BreadcrumbList>
        {shown.map(({ item, index }, position) => (
          <React.Fragment key={index}>
            {position > 0 && <BreadcrumbSeparator />}
            {position === 1 && tail !== undefined && (
              <>
                <BreadcrumbItem>
                  <BreadcrumbEllipsis />
                </BreadcrumbItem>
                <BreadcrumbSeparator />
              </>
            )}
            <BreadcrumbItem>
              {index === last ? (
                <BreadcrumbPage>{item.label}</BreadcrumbPage>
              ) : item.href !== undefined ? (
                <BreadcrumbLink href={item.href} render={renderLink?.(item)}>
                  {item.label}
                </BreadcrumbLink>
              ) : (
                item.label
              )}
            </BreadcrumbItem>
          </React.Fragment>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  )
}
