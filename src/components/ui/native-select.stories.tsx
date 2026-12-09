import preview from "../../../.storybook/preview"
import { expect, fn } from "storybook/test"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import {
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
} from "@/components/ui/native-select"

/**
 * Native Select is a styled browser `<select>`: one value from a list, with the platform's own
 * picker (best on mobile and in plain forms, works without JavaScript). Label it with
 * [Field](?path=/docs/ui-field--docs) and `FieldLabel`. For a short list that should stay
 * visible use [Radio Group](?path=/docs/ui-radio-group--docs).
 * Use [Select](?path=/docs/ui-select--docs) instead when the popup must match the app's styling or show rich items.
 *
 * @summary a styled browser select for one value from a list
 */
const meta = preview.meta({
  title: "UI/Native Select",
  component: NativeSelect,
  subcomponents: { NativeSelectOption, NativeSelectOptGroup },
})

/**
 * One value from a list, such as a country or a role.
 *
 * @summary for one value from a short list in a plain form, such as a role
 */
export const Default = meta.story({
  name: "Default",
  args: { onChange: fn() },
  render: (args) => (
    <Field className="w-64">
      <FieldLabel htmlFor="native-select-default-role">Role</FieldLabel>
      <NativeSelect
        id="native-select-default-role"
        defaultValue="viewer"
        {...args}
      >
        <NativeSelectOption value="viewer">Viewer</NativeSelectOption>
        <NativeSelectOption value="editor">Editor</NativeSelectOption>
        <NativeSelectOption value="admin">Admin</NativeSelectOption>
      </NativeSelect>
    </Field>
  ),
  play: async ({ canvas, userEvent, args }) => {
    const select = canvas.getByRole("combobox", { name: "Role" })
    await expect(select).toHaveValue("viewer")
    await userEvent.selectOptions(select, "editor")
    await expect(select).toHaveValue("editor")
    await expect(args.onChange).toHaveBeenCalledOnce()
  },
})

/**
 * `NativeSelectOptGroup` groups a long list under headings, such as time zones by region.
 *
 * @summary when a long list falls into groups, such as time zones by region
 */
export const WithGroups = meta.story({
  name: "With Groups",
  render: () => (
    <Field className="w-64">
      <FieldLabel htmlFor="native-select-groups-timezone">Time zone</FieldLabel>
      <NativeSelect
        id="native-select-groups-timezone"
        defaultValue="europe-berlin"
      >
        <NativeSelectOptGroup label="Europe">
          <NativeSelectOption value="europe-london">London</NativeSelectOption>
          <NativeSelectOption value="europe-berlin">Berlin</NativeSelectOption>
        </NativeSelectOptGroup>
        <NativeSelectOptGroup label="America">
          <NativeSelectOption value="america-new-york">
            New York
          </NativeSelectOption>
          <NativeSelectOption value="america-los-angeles">
            Los Angeles
          </NativeSelectOption>
        </NativeSelectOptGroup>
      </NativeSelect>
    </Field>
  ),
})

/**
 * A placeholder option with an empty value forces an explicit choice instead of a default.
 *
 * @summary when users must make an explicit choice instead of a default
 */
export const WithPlaceholder = meta.story({
  name: "With Placeholder",
  render: () => (
    <Field className="w-64">
      <FieldLabel htmlFor="native-select-placeholder-size">Size</FieldLabel>
      <NativeSelect id="native-select-placeholder-size" defaultValue="">
        <NativeSelectOption value="" disabled>
          Choose a size
        </NativeSelectOption>
        <NativeSelectOption value="s">Small</NativeSelectOption>
        <NativeSelectOption value="m">Medium</NativeSelectOption>
        <NativeSelectOption value="l">Large</NativeSelectOption>
      </NativeSelect>
    </Field>
  ),
})

/**
 * `size="sm"` for dense filters and toolbars; `default` in forms.
 *
 * @summary to match the density: sm in filters and toolbars
 */
export const Sizes = meta.story({
  name: "Sizes",
  render: () => (
    <div className="flex items-end gap-4">
      <Field className="w-40">
        <FieldLabel htmlFor="native-select-sizes-sm">Small</FieldLabel>
        <NativeSelect id="native-select-sizes-sm" size="sm">
          <NativeSelectOption value="10">10 per page</NativeSelectOption>
          <NativeSelectOption value="25">25 per page</NativeSelectOption>
        </NativeSelect>
      </Field>
      <Field className="w-40">
        <FieldLabel htmlFor="native-select-sizes-default">Default</FieldLabel>
        <NativeSelect id="native-select-sizes-default" size="default">
          <NativeSelectOption value="10">10 per page</NativeSelectOption>
          <NativeSelectOption value="25">25 per page</NativeSelectOption>
        </NativeSelect>
      </Field>
    </div>
  ),
})

/**
 * No valid choice on submit: set `aria-invalid` and explain in a `FieldError`.
 *
 * @summary when no valid choice was made on submit
 */
export const Invalid = meta.story({
  name: "Invalid",
  render: () => (
    <Field className="w-64" data-invalid>
      <FieldLabel htmlFor="native-select-invalid-country">Country</FieldLabel>
      <NativeSelect
        id="native-select-invalid-country"
        defaultValue=""
        aria-invalid
        aria-describedby="native-select-invalid-country-error"
      >
        <NativeSelectOption value="" disabled>
          Choose a country
        </NativeSelectOption>
        <NativeSelectOption value="de">Germany</NativeSelectOption>
        <NativeSelectOption value="fr">France</NativeSelectOption>
      </NativeSelect>
      <FieldError id="native-select-invalid-country-error">
        Choose your country.
      </FieldError>
    </Field>
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("combobox", { name: "Country" })
    ).toHaveAttribute("aria-invalid", "true")
  },
})

/**
 * A choice that is fixed right now, for example a currency set by the account.
 *
 * @summary when the choice is locked, such as a currency set by the account
 */
export const Disabled = meta.story({
  name: "Disabled",
  render: () => (
    <Field className="w-64" data-disabled>
      <FieldLabel htmlFor="native-select-disabled-currency">
        Currency
      </FieldLabel>
      <NativeSelect
        id="native-select-disabled-currency"
        defaultValue="eur"
        disabled
      >
        <NativeSelectOption value="eur">EUR</NativeSelectOption>
        <NativeSelectOption value="usd">USD</NativeSelectOption>
      </NativeSelect>
    </Field>
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("combobox", { name: "Currency" })
    ).toBeDisabled()
  },
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
