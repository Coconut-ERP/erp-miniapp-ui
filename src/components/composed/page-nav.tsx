"use client"

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { getPageWindow } from "./internal/page-window"

export type PageNavProps = {
  /** Current page, starting at 1. */
  page: number
  /** Number of pages; nothing renders when it is 1 or less. */
  pageCount: number
  /** Called with the page the user picks. */
  onPageChange: (page: number) => void
  /** Pages shown on each side of the current one before an ellipsis. */
  siblingCount?: number
  /** Text and accessible name of the previous button. */
  previousLabel?: string
  /** Text and accessible name of the next button. */
  nextLabel?: string
  /** Accessible name of a page button; defaults to `Page 3`. */
  pageLabel?: (page: number) => string
  /** Classes for the root element. */
  className?: string
}

// PaginationLink is an <a>; Button's `disabled:` classes do not apply to it
const disabledClass = "pointer-events-none opacity-50"

/**
 * Page buttons for a list loaded one page at a time: previous/next, the pages around the current
 * one and an ellipsis for each gap. Pages are buttons, so the parent owns the page (state or URL).
 */
export function PageNav({
  page,
  pageCount,
  onPageChange,
  siblingCount = 1,
  previousLabel = "Previous",
  nextLabel = "Next",
  pageLabel = (p) => `Page ${p}`,
  className,
}: PageNavProps) {
  if (pageCount <= 1) return null
  const isFirst = page <= 1
  const isLast = page >= pageCount

  return (
    <Pagination className={className}>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            text={previousLabel}
            aria-label={previousLabel}
            aria-disabled={isFirst || undefined}
            className={isFirst ? disabledClass : undefined}
            onClick={isFirst ? undefined : () => onPageChange(page - 1)}
          />
        </PaginationItem>
        {getPageWindow(page, pageCount, siblingCount).map((entry, index) => (
          <PaginationItem
            key={entry === "ellipsis" ? `ellipsis-${index}` : entry}
          >
            {entry === "ellipsis" ? (
              <PaginationEllipsis />
            ) : (
              <PaginationLink
                isActive={entry === page}
                aria-label={pageLabel(entry)}
                onClick={() => onPageChange(entry)}
              >
                {entry}
              </PaginationLink>
            )}
          </PaginationItem>
        ))}
        <PaginationItem>
          <PaginationNext
            text={nextLabel}
            aria-label={nextLabel}
            aria-disabled={isLast || undefined}
            className={isLast ? disabledClass : undefined}
            onClick={isLast ? undefined : () => onPageChange(page + 1)}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}
