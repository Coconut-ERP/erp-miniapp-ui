"use client"

import * as React from "react"
import type { ComposedTextItem } from "../shared"

/**
 * Returns `value => label` for every value ever seen in `items`, so a selected value keeps its
 * label after `items` changes (async results that no longer contain it).
 */
export function useItemLabels(items: readonly ComposedTextItem[]) {
  const [labels] = React.useState(() => new Map<string, string>())
  for (const item of items) labels.set(item.value, item.label)
  return React.useCallback(
    (value: string) => labels.get(value) ?? value,
    [labels]
  )
}
