import preview from "../../../.storybook/preview"
import { expect } from "storybook/test"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

/**
 * Input is a single-line text control: names, emails, passwords, numbers, files.
 * Always give it a label: wrap it in [Field](?path=/docs/ui-field--docs) with `FieldLabel`
 * (or use [Label](?path=/docs/ui-label--docs) with `htmlFor`). For multi-line text use
 * [Textarea](?path=/docs/ui-textarea--docs); for icons, prefixes or buttons inside the box use
 * [Input Group](?path=/docs/ui-input-group--docs); for one-time codes use
 * [Input OTP](?path=/docs/ui-input-otp--docs).
 *
 * Props: every native `<input>` attribute (plus `className`, merged with the default classes); there are no custom props.
 *
 * @summary a single-line text control for forms
 */
const meta = preview.meta({
  title: "UI/Input",
  component: Input,
})

/**
 * The basic labelled text field of a form.
 *
 * @summary for a single line of text in a form
 */
export const Default = meta.story({
  name: "Default",
  render: () => (
    <Field className="w-64">
      <FieldLabel htmlFor="input-default-name">Full name</FieldLabel>
      <Input id="input-default-name" placeholder="Ada Lovelace" />
    </Field>
  ),
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByLabelText("Full name")
    await userEvent.type(input, "Grace Hopper")
    await expect(input).toHaveValue("Grace Hopper")
  },
})

/**
 * Add a description when the expected format or the use of the value is not obvious.
 *
 * @summary when the expected format or use of the value is not obvious
 */
export const WithDescription = meta.story({
  name: "With Description",
  render: () => (
    <Field className="w-64">
      <FieldLabel htmlFor="input-description-email">Email</FieldLabel>
      <Input
        id="input-description-email"
        type="email"
        placeholder="you@example.com"
        aria-describedby="input-description-email-help"
      />
      <FieldDescription id="input-description-email-help">
        We only use it to send receipts.
      </FieldDescription>
    </Field>
  ),
})

/**
 * After validation fails, set `aria-invalid` on the input and `data-invalid` on the Field,
 * and show the reason in a `FieldError`.
 *
 * @summary when the value fails validation and users must fix it
 */
export const Invalid = meta.story({
  name: "Invalid",
  render: () => (
    <Field className="w-64" data-invalid>
      <FieldLabel htmlFor="input-invalid-email">Email</FieldLabel>
      <Input
        id="input-invalid-email"
        type="email"
        defaultValue="ada@"
        aria-invalid
        aria-describedby="input-invalid-email-error"
      />
      <FieldError id="input-invalid-email-error">
        Enter a complete email address.
      </FieldError>
    </Field>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText("Email")).toHaveAttribute(
      "aria-invalid",
      "true"
    )
    await expect(canvas.getByRole("alert")).toHaveTextContent(
      "Enter a complete email address."
    )
  },
})

/**
 * `type="file"` styles the native file picker button to match the other fields.
 *
 * @summary for a simple file upload in a form
 */
export const FileInput = meta.story({
  name: "File",
  render: () => (
    <Field className="w-64">
      <FieldLabel htmlFor="input-file-avatar">Avatar</FieldLabel>
      <Input id="input-file-avatar" type="file" accept="image/*" />
    </Field>
  ),
})

/**
 * A value the user cannot change right now, such as a field locked by a plan or a role.
 *
 * @summary when a setting is locked by plan or role and cannot be edited
 */
export const Disabled = meta.story({
  name: "Disabled",
  render: () => (
    <Field className="w-64" data-disabled>
      <FieldLabel htmlFor="input-disabled-workspace">Workspace</FieldLabel>
      <Input id="input-disabled-workspace" defaultValue="acme-inc" disabled />
    </Field>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText("Workspace")).toBeDisabled()
  },
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
