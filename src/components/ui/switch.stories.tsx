import preview from "../../../.storybook/preview"
import { expect, fn } from "storybook/test"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
} from "@/components/ui/field"
import { Switch } from "@/components/ui/switch"

/**
 * Switch turns a setting on or off with immediate effect, like a light switch. Put it in a
 * horizontal [Field](?path=/docs/ui-field--docs) with a `FieldLabel`. When the choice only takes
 * effect on submit, use [Checkbox](?path=/docs/ui-checkbox--docs); for a pressed toolbar button
 * use [Toggle](?path=/docs/ui-toggle--docs).
 *
 * @summary an on/off setting that applies immediately
 */
const meta = preview.meta({
  title: "UI/Switch",
  component: Switch,
})

/**
 * A setting that takes effect as soon as it is flipped.
 *
 * @summary for a setting that takes effect as soon as it is flipped
 */
export const Default = meta.story({
  name: "Default",
  args: { onCheckedChange: fn() },
  render: (args) => (
    <Field orientation="horizontal">
      <Switch id="switch-default-airplane" {...args} />
      <FieldLabel htmlFor="switch-default-airplane">Airplane mode</FieldLabel>
    </Field>
  ),
  play: async ({ canvas, userEvent, args }) => {
    const control = canvas.getByRole("switch", { name: "Airplane mode" })
    await expect(control).not.toBeChecked()
    await userEvent.click(control)
    await expect(control).toBeChecked()
    await expect(args.onCheckedChange).toHaveBeenCalledOnce()
  },
})

/**
 * A row in a settings list: label and description on the left, switch on the right.
 *
 * @summary for a row in a settings list that needs explaining
 */
export const WithDescription = meta.story({
  name: "With Description",
  render: () => (
    <Field orientation="horizontal" className="w-80">
      <FieldContent>
        <FieldLabel htmlFor="switch-description-marketing">
          Marketing emails
        </FieldLabel>
        <FieldDescription id="switch-description-marketing-help">
          News about products and features.
        </FieldDescription>
      </FieldContent>
      <Switch
        id="switch-description-marketing"
        defaultChecked
        aria-describedby="switch-description-marketing-help"
      />
    </Field>
  ),
})

/**
 * `size="sm"` for dense lists and tables; `default` everywhere else.
 *
 * @summary to match the density: sm in lists and tables
 */
export const Sizes = meta.story({
  name: "Sizes",
  render: () => (
    <div className="flex flex-col gap-3">
      <Field orientation="horizontal">
        <Switch id="switch-sizes-sm" size="sm" />
        <FieldLabel htmlFor="switch-sizes-sm">Small</FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <Switch id="switch-sizes-default" size="default" />
        <FieldLabel htmlFor="switch-sizes-default">Default</FieldLabel>
      </Field>
    </div>
  ),
})

/**
 * Mark the switch with `aria-invalid` when the current value is not allowed.
 *
 * @summary when the current value is not allowed
 */
export const Invalid = meta.story({
  name: "Invalid",
  render: () => (
    <Field orientation="horizontal" data-invalid>
      <Switch id="switch-invalid-2fa" aria-invalid />
      <FieldLabel htmlFor="switch-invalid-2fa">
        Two-factor authentication (required)
      </FieldLabel>
    </Field>
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("switch", {
        name: "Two-factor authentication (required)",
      })
    ).toHaveAttribute("aria-invalid", "true")
  },
})

/**
 * A setting the user cannot change, for example one enforced by an admin.
 *
 * @summary when a setting is enforced, such as by an admin
 */
export const Disabled = meta.story({
  name: "Disabled",
  render: () => (
    <Field orientation="horizontal" data-disabled>
      <Switch id="switch-disabled-sso" defaultChecked disabled />
      <FieldLabel htmlFor="switch-disabled-sso">Single sign-on</FieldLabel>
    </Field>
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("switch", { name: "Single sign-on" })
    ).toHaveAttribute("aria-disabled", "true")
  },
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
