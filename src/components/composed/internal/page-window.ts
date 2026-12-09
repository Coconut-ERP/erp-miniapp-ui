/**
 * Pages `PageNav` shows for `page` of `pageCount`: the first and last page, `siblingCount` pages on
 * each side of `page`, and `"ellipsis"` for each gap. The list always has the same length once the
 * pages do not all fit, so the buttons do not jump while paging.
 */
export function getPageWindow(
  page: number,
  pageCount: number,
  siblingCount = 1
): (number | "ellipsis")[] {
  const range = (from: number, to: number) =>
    Array.from({ length: to - from + 1 }, (_, i) => from + i)
  // first, last, current, two ellipses, and the siblings
  const slots = 2 * siblingCount + 5
  if (pageCount <= slots) return range(1, pageCount)
  const current = Math.min(Math.max(page, 1), pageCount)
  const left = Math.max(current - siblingCount, 1)
  const right = Math.min(current + siblingCount, pageCount)
  if (left <= 3) return [...range(1, slots - 2), "ellipsis", pageCount]
  if (right >= pageCount - 2)
    return [1, "ellipsis", ...range(pageCount - slots + 3, pageCount)]
  return [1, "ellipsis", ...range(left, right), "ellipsis", pageCount]
}
