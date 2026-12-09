import preview from "../../../.storybook/preview"
import { expect } from "storybook/test"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field"
import { Textarea } from "@/components/ui/textarea"

/**
 * Textarea is a multi-line text control for comments, messages and descriptions. It grows with
 * its content (`field-sizing-content`). Label it with [Field](?path=/docs/ui-field--docs).
 * For a single line use [Input](?path=/docs/ui-input--docs); for a send button or toolbar inside
 * the box use `InputGroupTextarea` from [Input Group](?path=/docs/ui-input-group--docs).
 *
 * Props: every native `<textarea>` attribute (plus `className`, merged with the default classes); there are no custom props.
 *
 * @summary a multi-line text control that grows with its content
 */
const meta = preview.meta({
  title: "UI/Textarea",
  component: Textarea,
})

/**
 * Free-form text of more than one line, such as a comment.
 *
 * @summary for free-form text of more than one line, such as a comment
 */
export const Default = meta.story({
  name: "Default",
  render: () => (
    <Field className="w-80">
      <FieldLabel htmlFor="textarea-default-comment">Comment</FieldLabel>
      <Textarea id="textarea-default-comment" placeholder="Write a comment…" />
    </Field>
  ),
  play: async ({ canvas, userEvent }) => {
    const textarea = canvas.getByLabelText("Comment")
    await userEvent.type(textarea, "Looks good to me.")
    await expect(textarea).toHaveValue("Looks good to me.")
  },
})

/**
 * A description tells the user what to write and where it will appear.
 *
 * @summary to tell users what to write and where it will appear
 */
export const WithDescription = meta.story({
  name: "With Description",
  render: () => (
    <Field className="w-80">
      <FieldLabel htmlFor="textarea-description-bio">Bio</FieldLabel>
      <Textarea
        id="textarea-description-bio"
        placeholder="Tell us about yourself"
        aria-describedby="textarea-description-bio-help"
      />
      <FieldDescription id="textarea-description-bio-help">
        Shown on your public profile. Max 160 characters.
      </FieldDescription>
    </Field>
  ),
})

/**
 * After validation fails, set `aria-invalid` and show the reason in a `FieldError`.
 *
 * @summary when the text fails validation and users must fix it
 */
export const Invalid = meta.story({
  name: "Invalid",
  render: () => (
    <Field className="w-80" data-invalid>
      <FieldLabel htmlFor="textarea-invalid-reason">Reason</FieldLabel>
      <Textarea
        id="textarea-invalid-reason"
        aria-invalid
        aria-describedby="textarea-invalid-reason-error"
      />
      <FieldError id="textarea-invalid-reason-error">
        Tell us why you are leaving.
      </FieldError>
    </Field>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText("Reason")).toHaveAttribute(
      "aria-invalid",
      "true"
    )
  },
})

/**
 * Text that cannot be edited right now, for example while a submission is being reviewed.
 *
 * @summary when the text is locked, such as while it is being reviewed
 */
export const Disabled = meta.story({
  name: "Disabled",
  render: () => (
    <Field className="w-80" data-disabled>
      <FieldLabel htmlFor="textarea-disabled-notes">Notes</FieldLabel>
      <Textarea
        id="textarea-disabled-notes"
        defaultValue="Submitted for review."
        disabled
      />
    </Field>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText("Notes")).toBeDisabled()
  },
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
