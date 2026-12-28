"use client"

import * as React from "react"
import { flushSync } from "react-dom"
import { cn } from "cn"

import { useIsMobile } from "@/hooks/use-mobile"

// What select and dropdown-menu share to look and swipe like the bottom sheet of `ui/drawer`.
// Base UI's popups cannot sit in its Drawer, and it does not export the Drawer's swipe handling.

/** `"full"` or a CSS height. */
export type SheetHeight = "full" | (string & {})

type SheetActions = React.RefObject<{ close: () => void } | null>

/** The root (select, menu or submenu) that a swipe on the sheet closes. */
export const SheetActionsContext = React.createContext<SheetActions | null>(
  null
)

export function sheetHeightStyle(height: SheetHeight | undefined) {
  if (height === undefined) return undefined
  const full = height === "full"
  return {
    "--sheet-height": full ? "100dvh" : height,
    "--sheet-inset-top": full ? "env(safe-area-inset-top)" : undefined,
  } as React.CSSProperties
}

export const sheetBackdropClass =
  "fixed inset-0 z-50 bg-black/10 transition-opacity duration-450 data-ending-style:opacity-0 data-starting-style:opacity-0 supports-backdrop-filter:backdrop-blur-xs md:hidden"

// The X beside the heading; a full sheet keeps it below the notch.
export const sheetCloseClass =
  "absolute top-[calc(var(--sheet-inset-top,0px)+1.375rem)] right-3"

// `!` beats the inline position Base UI writes here
export const sheetPositionerClass =
  "max-md:fixed! max-md:inset-x-0! max-md:top-auto! max-md:bottom-0! max-md:w-full! max-md:transform-none! max-md:motion-reduce:transition-none!"

export function sheetPopupClass(height: SheetHeight | undefined) {
  return cn(
    "max-md:flex max-md:h-(--sheet-height,auto) max-md:max-h-(--sheet-height,var(--sheet-max-height,85dvh)) max-md:w-full! max-md:max-w-none! max-md:flex-col max-md:overflow-hidden max-md:rounded-t-xl max-md:rounded-b-none max-md:p-0 max-md:pb-[env(safe-area-inset-bottom)] max-md:duration-450 max-md:ease-[cubic-bezier(0.22,1,0.36,1)] max-md:zoom-in-100! max-md:zoom-out-100! max-md:slide-in-from-bottom-full! max-md:slide-out-to-bottom-full! max-md:motion-reduce:duration-0",
    height === "full" &&
      "max-md:rounded-none max-md:pt-[env(safe-area-inset-top)]"
  )
}

export const sheetListClass =
  "max-md:min-h-0 max-md:flex-1 max-md:scroll-py-2 max-md:overflow-y-auto max-md:overscroll-contain max-md:p-2"

/** Grab bar and heading. Hidden from screen readers: the trigger already names the popup. */
export function BottomSheetHeader({ title }: { title?: React.ReactNode }) {
  return (
    <div
      data-slot="bottom-sheet-header"
      aria-hidden="true"
      className="shrink-0 cursor-grab touch-none pt-1.5 text-center text-sm font-medium select-none active:cursor-grabbing md:hidden"
    >
      <div className="mx-auto h-1.5 w-[100px] rounded-full bg-muted-foreground/40" />
      {title !== undefined ? (
        <div className="px-12 pt-4 pb-2">{title}</div>
      ) : (
        <div className="h-2" />
      )}
    </div>
  )
}

/**
 * Lets the user swipe the sheet down to close it: by touch anywhere the content is not scrolled, by
 * mouse on the header. Give the returned ref to the Positioner, which nothing else moves with
 * `translate`.
 */
export function useSheetSwipe(enabled: boolean) {
  const isMobile = useIsMobile()
  const actionsRef = React.useContext(SheetActionsContext)
  const [sheet, setSheet] = React.useState<HTMLElement | null>(null)

  React.useEffect(() => {
    if (!enabled || !isMobile || !sheet || !actionsRef) return
    return attachSwipe(sheet, () => actionsRef.current?.close())
  }, [enabled, isMobile, sheet, actionsRef])

  return setSheet
}

// Less than this is a shaky tap: taking it over makes iOS drop the click. It must stay below the
// ~10px after which iOS starts to scroll by itself.
const TAP_SLOP = 6

function attachSwipe(sheet: HTMLElement, close: () => void) {
  let state: "idle" | "pending" | "dragging" = "idle"
  let canStart = () => false
  let startX = 0
  let startY = 0
  let lastY = 0
  // where the drag that is judged began
  let origin: { y: number; time: number } | null = null

  function begin(target: Element, x: number, y: number, time: number) {
    const onHeader = target.closest("[data-slot=bottom-sheet-header]") !== null
    const scroller = findScroller(target, sheet)
    canStart = () => onHeader || !scroller || scroller.scrollTop <= 0
    startX = x
    startY = lastY = y
    origin = { y, time }
    state = "pending"
  }

  /** Returns whether the sheet follows the finger, so the browser must not scroll. */
  function move(x: number, y: number, time: number) {
    // like Base UI: a touch counts from its first move, as iOS reports that one already far off
    origin ??= { y, time }
    if (state === "pending") {
      const dx = Math.abs(x - startX)
      const dy = y - startY
      if (Math.max(dx, Math.abs(dy)) < TAP_SLOP) return false
      if (dy <= dx || !canStart()) {
        state = "idle"
        return false
      }
      state = "dragging"
      sheet.style.transition = "none"
    }
    if (state !== "dragging") return false
    lastY = y
    sheet.style.translate = `0 ${Math.max(y - origin.y, 0)}px`
    return true
  }

  function end(time: number, cancelled = false) {
    const dragged = state === "dragging"
    state = "idle"
    if (!dragged || !origin) return
    // the thresholds of Base UI's Drawer
    const distance = lastY - origin.y
    const velocity = distance / Math.max(time - origin.time, 50)
    if (
      !cancelled &&
      distance > 0 &&
      (velocity >= 0.5 || distance > Math.max(sheet.offsetHeight / 2, 10))
    ) {
      flushSync(close)
    }
    // also when a controlled parent refuses to close
    if (sheet.hasAttribute("data-open")) {
      sheet.style.transition = "translate 450ms cubic-bezier(0.22,1,0.36,1)"
      sheet.style.translate = ""
    }
  }

  function onTouchStart(event: TouchEvent) {
    if (event.touches.length > 1) return end(event.timeStamp, true)
    const touch = event.touches[0]
    begin(
      event.target as Element,
      touch.clientX,
      touch.clientY,
      event.timeStamp
    )
    origin = null
  }
  function onTouchMove(event: TouchEvent) {
    const touch = event.touches[0]
    if (move(touch.clientX, touch.clientY, event.timeStamp)) {
      event.preventDefault()
    }
  }
  function onTouchEnd(event: TouchEvent) {
    end(event.timeStamp)
  }
  function onTouchCancel(event: TouchEvent) {
    end(event.timeStamp, true)
  }

  const doc = sheet.ownerDocument
  function onMouseDown(event: MouseEvent) {
    const target = event.target as Element
    if (event.button !== 0) return
    if (!target.closest("[data-slot=bottom-sheet-header]")) return
    event.preventDefault()
    begin(target, event.clientX, event.clientY, event.timeStamp)
    doc.addEventListener("mousemove", onMouseMove)
    doc.addEventListener("mouseup", onMouseUp)
  }
  function onMouseMove(event: MouseEvent) {
    move(event.clientX, event.clientY, event.timeStamp)
  }
  function onMouseUp(event: MouseEvent) {
    removeMouseListeners()
    end(event.timeStamp)
  }
  function removeMouseListeners() {
    doc.removeEventListener("mousemove", onMouseMove)
    doc.removeEventListener("mouseup", onMouseUp)
  }

  // a select stays mounted while closed: open it again where it belongs, not where the swipe left it
  const observer = new MutationObserver(() => {
    if (sheet.hasAttribute("data-open")) resetPosition()
  })
  observer.observe(sheet, { attributeFilter: ["data-open"] })

  function resetPosition() {
    sheet.style.transition = ""
    sheet.style.translate = ""
  }

  sheet.addEventListener("touchstart", onTouchStart, { passive: true })
  sheet.addEventListener("touchmove", onTouchMove, { passive: false })
  sheet.addEventListener("touchend", onTouchEnd)
  sheet.addEventListener("touchcancel", onTouchCancel)
  sheet.addEventListener("mousedown", onMouseDown)
  return () => {
    sheet.removeEventListener("touchstart", onTouchStart)
    sheet.removeEventListener("touchmove", onTouchMove)
    sheet.removeEventListener("touchend", onTouchEnd)
    sheet.removeEventListener("touchcancel", onTouchCancel)
    sheet.removeEventListener("mousedown", onMouseDown)
    removeMouseListeners()
    observer.disconnect()
    resetPosition()
  }
}

function findScroller(target: Element, sheet: HTMLElement) {
  for (let el = target; el !== sheet; el = el.parentElement!) {
    if (
      el.scrollHeight > el.clientHeight &&
      /auto|scroll/.test(getComputedStyle(el).overflowY)
    ) {
      return el
    }
    if (!el.parentElement) break
  }
  return null
}
