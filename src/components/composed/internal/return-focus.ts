/**
 * For `onOpenChangeComplete` of a popup: gives focus back to the field when closing left it on
 * `<body>`, as after an outside press where Base UI cannot focus without scrolling.
 */
export function returnFocusOnClose(fieldId: string) {
  return (open: boolean) => {
    if (open) return
    // after Base UI's own return focus, a microtask once the popup is gone
    setTimeout(() => {
      if (document.activeElement === document.body) {
        document.getElementById(fieldId)?.focus({ preventScroll: true })
      }
    })
  }
}
