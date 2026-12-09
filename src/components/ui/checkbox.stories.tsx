import preview from "../../../.storybook/preview"
import { expect, fn } from "storybook/test"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field"

/**
 * Checkbox toggles one independent yes/no option, or one item in a list where several can be
 * picked. Put it in a horizontal [Field](?path=/docs/ui-field--docs) with a `FieldLabel` after it.
 * For a setting that applies at once use [Switch](?path=/docs/ui-switch--docs); for exactly one
 * choice out of several use [Radio Group](?path=/docs/ui-radio-group--docs).
 *
 * @summary a yes/no choice or one pick in a multi-select list
 */
const meta = preview.meta({
  title: "UI/Checkbox",
  component: Checkbox,
})

/**
 * A single opt-in, such as accepting terms. Clicking the label toggles it too.
 *
 * @summary for a single opt-in, such as accepting the terms
 */
export const Default = meta.story({
  name: "Default",
  args: { onCheckedChange: fn() },
  render: (args) => (
    <Field orientation="horizontal">
      <Checkbox id="checkbox-default-terms" {...args} />
      <FieldLabel htmlFor="checkbox-default-terms">
        Accept terms and conditions
      </FieldLabel>
    </Field>
  ),
  play: async ({ canvas, userEvent, args }) => {
    const checkbox = canvas.getByRole("checkbox", {
      name: "Accept terms and conditions",
    })
    await expect(checkbox).not.toBeChecked()
    await userEvent.click(checkbox)
    await expect(checkbox).toBeChecked()
    await expect(args.onCheckedChange).toHaveBeenCalledOnce()
  },
})

/**
 * An option that is on by default, such as a recommended notification.
 *
 * @summary for an option that is on by default, such as a recommended setting
 */
export const Checked = meta.story({
  name: "Checked",
  render: () => (
    <Field orientation="horizontal">
      <Checkbox id="checkbox-checked-updates" defaultChecked />
      <FieldLabel htmlFor="checkbox-checked-updates">
        Email me product updates
      </FieldLabel>
    </Field>
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("checkbox", { name: "Email me product updates" })
    ).toBeChecked()
  },
})

/**
 * When the label alone does not explain the consequence, add a description in a `FieldContent`.
 *
 * @summary when the label alone does not explain the consequence
 */
export const WithDescription = meta.story({
  name: "With Description",
  render: () => (
    <Field orientation="horizontal" className="w-80">
      <Checkbox
        id="checkbox-description-share"
        aria-describedby="checkbox-description-share-help"
      />
      <FieldContent>
        <FieldLabel htmlFor="checkbox-description-share">
          Share usage data
        </FieldLabel>
        <FieldDescription id="checkbox-description-share-help">
          Anonymous statistics help us improve the product.
        </FieldDescription>
      </FieldContent>
    </Field>
  ),
})

/**
 * A required checkbox left unticked on submit: set `aria-invalid` and explain in a `FieldError`.
 *
 * @summary when a required checkbox was left unticked on submit
 */
export const Invalid = meta.story({
  name: "Invalid",
  render: () => (
    <Field orientation="horizontal" data-invalid className="w-80">
      <Checkbox
        id="checkbox-invalid-terms"
        aria-invalid
        aria-describedby="checkbox-invalid-terms-error"
      />
      <FieldContent>
        <FieldLabel htmlFor="checkbox-invalid-terms">
          Accept terms and conditions
        </FieldLabel>
        <FieldError id="checkbox-invalid-terms-error">
          You must accept the terms to continue.
        </FieldError>
      </FieldContent>
    </Field>
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("checkbox", { name: "Accept terms and conditions" })
    ).toHaveAttribute("aria-invalid", "true")
  },
})

/**
 * An option the user cannot change, for example one included in every plan.
 *
 * @summary when an option is locked, such as one included in every plan
 */
export const Disabled = meta.story({
  name: "Disabled",
  render: () => (
    <Field orientation="horizontal" data-disabled>
      <Checkbox id="checkbox-disabled-backups" defaultChecked disabled />
      <FieldLabel htmlFor="checkbox-disabled-backups">Daily backups</FieldLabel>
    </Field>
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("checkbox", { name: "Daily backups" })
    ).toHaveAttribute("aria-disabled", "true")
  },
})

/**
 * A disabled checkbox outside a `Field` is dimmed on its own, for example in a table row.
 *
 * @summary when a locked checkbox stands alone, such as in a table row
 */
export const DisabledStandalone = meta.story({
  name: "Disabled Standalone",
  render: () => <Checkbox aria-label="Select row" disabled />,
  play: async ({ canvas }) => {
    const checkbox = canvas.getByRole("checkbox", { name: "Select row" })
    await expect(checkbox).toHaveAttribute("data-disabled")
    await expect(Number(getComputedStyle(checkbox).opacity)).toBeLessThan(1)
  },
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
