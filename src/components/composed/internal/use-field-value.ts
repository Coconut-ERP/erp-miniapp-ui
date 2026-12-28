import * as React from "react"

/**
 * Value state that survives the switch between popup and sheet, which remounts the control. Once
 * `value` has been given it stays controlled: a later `undefined` means empty.
 */
export function useFieldValue<T>(
  value: T | undefined,
  defaultValue: T,
  emptyValue: T,
  onChange: ((value: T) => void) | undefined
) {
  const [inner, setInner] = React.useState(defaultValue)
  const [wasControlled, setWasControlled] = React.useState(value !== undefined)
  const controlled = wasControlled || value !== undefined
  if (controlled !== wasControlled) setWasControlled(controlled)
  const setValue = (next: T) => {
    if (!controlled) setInner(next)
    onChange?.(next)
  }
  const current = !controlled ? inner : value === undefined ? emptyValue : value
  return [current, setValue] as const
}
