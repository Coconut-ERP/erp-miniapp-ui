import * as React from "react"

/** One entry of an `items` list (select, combobox, radio group, tabs, ...); matches Base UI's `{ value, label }` shape. */
export type ComposedItem<Value extends string = string> = {
  /** Value reported by `onValueChange` and matched against `value`. */
  value: Value
  /** Text or node shown for the item. */
  label: React.ReactNode
  /** Shows the item but blocks selecting it. */
  disabled?: boolean
}

/** Props every composed form-control wrapper (`*Field`) shares. */
export type ComposedFieldProps = {
  /** Label shown above the control and linked to it. */
  label?: React.ReactNode
  /** Help text shown below the control. */
  description?: React.ReactNode
  /** Marks the control invalid (red border, `aria-invalid`). */
  invalid?: boolean
  /** Classes for the root element. */
  className?: string
  /** Id of the control; generated with `useId` when omitted. */
  id?: string
}

/** An `items` entry whose label is text, for controls that type and match against it (combobox, multi-select). */
export type ComposedTextItem<Value extends string = string> =
  ComposedItem<Value> & {
    /** Text shown for the item, matched while typing. */
    label: string
  }

/** Value props of a group that holds one value, or a list of values with `multiple` (toggle group, accordion). */
export type ComposedSelectionProps<Value extends string = string> =
  | {
      /** Allows several values at once; `value` is then a list. */
      multiple?: false
      /** Selected value, `null` for none. Use when controlled. */
      value?: Value | null
      /** Value selected on first render. Use when uncontrolled. */
      defaultValue?: Value | null
      /** Called with the new value, `null` when the user clears it. */
      onValueChange?: (value: Value | null) => void
    }
  | {
      /** Allows several values at once; `value` is then a list. */
      multiple: true
      /** Selected values. Use when controlled. */
      value?: readonly Value[]
      /** Values selected on first render. Use when uncontrolled. */
      defaultValue?: readonly Value[]
      /** Called with the new list of values. */
      onValueChange?: (value: Value[]) => void
    }

/** An action of a menu; `type` may be omitted. */
export type MenuActionEntry = {
  type?: "item"
  /** Text or node shown for the action. */
  label: React.ReactNode
  /** Icon shown before the label, such as a lucide icon. */
  icon?: React.ReactNode
  /** Keyboard shortcut hint shown on the right; bind the keys yourself. */
  shortcut?: React.ReactNode
  /** Shows the action but blocks running it. */
  disabled?: boolean
  /** Shows the action in red, for deleting or losing data. */
  destructive?: boolean
  /** Called when the user picks the action; the menu then closes. */
  onSelect?: () => void
}

/** One entry of a menu `items` list, discriminated by `type` (default `item`). */
export type MenuEntry =
  | MenuActionEntry
  | {
      type: "checkbox"
      /** Text or node shown for the option. */
      label: React.ReactNode
      /** Whether the option is on. */
      checked: boolean
      /** Called with the new state when the user toggles it; the menu stays open. */
      onCheckedChange: (checked: boolean) => void
      /** Shows the option but blocks toggling it. */
      disabled?: boolean
    }
  | {
      type: "radio-group"
      /** Selected option. */
      value: string
      /** Called with the new value when the user picks an option; the menu stays open. */
      onValueChange: (value: string) => void
      /** Options, rendered in this order. */
      items: readonly ComposedItem[]
    }
  | { type: "separator" }
  | {
      type: "label"
      /** Muted heading text. */
      label: React.ReactNode
    }
  | {
      type: "group"
      /** Muted heading shown above the entries. */
      heading?: React.ReactNode
      /** Entries of the group. */
      items: readonly MenuEntry[]
    }
  | {
      type: "submenu"
      /** Text or node of the entry that opens the submenu. */
      label: React.ReactNode
      /** Icon shown before the label. */
      icon?: React.ReactNode
      /** Shows the entry but blocks opening it. */
      disabled?: boolean
      /** Entries of the submenu. */
      items: readonly MenuEntry[]
    }
