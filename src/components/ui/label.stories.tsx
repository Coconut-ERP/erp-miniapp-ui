import preview from "../../../.storybook/preview"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

/**
 * Label names a form control. Link it with `htmlFor` to the control's `id` so clicking the
 * label focuses the control and screen readers announce it. In full forms with descriptions
 * and errors, prefer `Field` and `FieldLabel` from [Field](?path=/docs/ui-field--docs).
 *
 * Props: every native `<label>` attribute (plus `className`, merged with the default classes); there are no custom props.
 *
 * @summary an accessible name for a single form control
 */
const meta = preview.meta({
  title: "UI/Label",
  component: Label,
})

/**
 * A label above a text input, the most common form pattern.
 *
 * @summary to name a text input in a form
 */
export const Default = meta.story({
  name: "Default",
  render: () => (
    <div className="grid w-64 gap-2">
      <Label htmlFor="label-default-email">Email</Label>
      <Input
        id="label-default-email"
        type="email"
        placeholder="you@example.com"
      />
    </div>
  ),
})

/**
 * Next to a checkbox the label sits after the control and enlarges the click target.
 *
 * @summary to name a checkbox and enlarge its click target
 */
export const WithCheckbox = meta.story({
  name: "With Checkbox",
  render: () => (
    <div className="flex items-center gap-2">
      <Checkbox id="label-checkbox-terms" />
      <Label htmlFor="label-checkbox-terms">Accept terms and conditions</Label>
    </div>
  ),
})

/**
 * When the control is disabled the label dims too (via the `peer` class on the input).
 *
 * @summary when the control is locked, such as by plan or role
 */
export const Disabled = meta.story({
  name: "Disabled",
  render: () => (
    <div className="grid w-64 gap-2">
      <Input
        id="label-disabled-name"
        className="peer"
        disabled
        defaultValue="Acme Inc."
      />
      <Label htmlFor="label-disabled-name">Company</Label>
    </div>
  ),
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
