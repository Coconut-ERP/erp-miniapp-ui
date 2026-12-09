import type { ComposedSelectionProps } from "../shared"

const toList = <Value extends string>(
  value: Value | null | readonly Value[] | undefined
) =>
  value === undefined
    ? undefined
    : value === null
      ? []
      : typeof value === "string"
        ? [value]
        : value

/** Maps `ComposedSelectionProps` to the array-valued `multiple`/`value`/`defaultValue`/`onValueChange` of Base UI groups. */
export function toSelectionProps<Value extends string>(
  props: ComposedSelectionProps<Value>
) {
  // Base UI reports only the item values passed in, so the cast is safe
  const onValueChange = (raw: string[]) => {
    const next = raw as Value[]
    if (props.multiple) props.onValueChange?.(next)
    else props.onValueChange?.(next[0] ?? null)
  }
  return {
    multiple: props.multiple ?? false,
    value: toList(props.value),
    defaultValue: toList(props.defaultValue),
    onValueChange: props.onValueChange ? onValueChange : undefined,
  }
}
