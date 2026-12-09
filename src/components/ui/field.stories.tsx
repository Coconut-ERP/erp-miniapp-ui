import preview from "../../../.storybook/preview"
import { expect } from "storybook/test"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Switch } from "@/components/ui/switch"

/**
 * Field lays out one form control with its `FieldLabel`, `FieldDescription` and `FieldError`.
 * Set `data-invalid` on the Field (and `aria-invalid` on the control) to turn the label red, and
 * `data-disabled` to dim it. `orientation` is `vertical` (label above), `horizontal` (control
 * beside the label, for checkboxes and switches) or `responsive` (horizontal from the `md`
 * container width of a `FieldGroup`). Group fields with `FieldGroup`, and related controls with
 * `FieldSet` + `FieldLegend`. For a bare label without layout use [Label](?path=/docs/ui-label--docs).
 *
 * @summary the layout of a form control with its label, description and error
 */
const meta = preview.meta({
  title: "UI/Field",
  component: Field,
  subcomponents: {
    FieldLabel,
    FieldDescription,
    FieldError,
    FieldGroup,
    FieldSet,
    FieldLegend,
    FieldSeparator,
    FieldContent,
    FieldTitle,
  },
})

/**
 * The basic vertical field: label, control and a help text.
 *
 * @summary for any labelled form control with help text
 */
export const Default = meta.story({
  name: "Default",
  render: () => (
    <Field className="w-72">
      <FieldLabel htmlFor="field-default-username">Username</FieldLabel>
      <Input
        id="field-default-username"
        placeholder="ada"
        aria-describedby="field-default-username-help"
      />
      <FieldDescription id="field-default-username-help">
        Choose a unique name of 3 to 20 characters.
      </FieldDescription>
    </Field>
  ),
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: "Username" })
    await userEvent.type(input, "ada")
    await expect(input).toHaveValue("ada")
  },
})

/**
 * A whole form: `FieldSet` and `FieldLegend` for a section, `FieldGroup` to space the fields,
 * `FieldSeparator` between sections and a submit Button in a horizontal Field.
 *
 * @summary to lay out a whole form with sections and a submit button
 */
export const Form = meta.story({
  name: "Form",
  render: () => (
    <form className="w-96" onSubmit={(event) => event.preventDefault()}>
      <FieldGroup>
        <FieldSet>
          <FieldLegend>Shipping address</FieldLegend>
          <FieldDescription>Where should we send your order?</FieldDescription>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="field-form-street">Street</FieldLabel>
              <Input id="field-form-street" autoComplete="street-address" />
            </Field>
            <div className="grid grid-cols-2 gap-4">
              <Field>
                <FieldLabel htmlFor="field-form-city">City</FieldLabel>
                <Input id="field-form-city" autoComplete="address-level2" />
              </Field>
              <Field>
                <FieldLabel htmlFor="field-form-zip">Postal code</FieldLabel>
                <Input id="field-form-zip" autoComplete="postal-code" />
              </Field>
            </div>
          </FieldGroup>
        </FieldSet>
        <FieldSeparator />
        <Field orientation="horizontal">
          <Checkbox id="field-form-billing" defaultChecked />
          <FieldLabel htmlFor="field-form-billing">
            Use as billing address
          </FieldLabel>
        </Field>
        <Field orientation="horizontal">
          <Button type="submit">Continue</Button>
          <Button type="button" variant="outline">
            Back
          </Button>
        </Field>
      </FieldGroup>
    </form>
  ),
})

/**
 * After validation fails: `data-invalid` on the Field, `aria-invalid` on the control and the
 * message in `FieldError` (rendered as `role="alert"`).
 *
 * @summary when a value fails validation and users must fix it
 */
export const Invalid = meta.story({
  name: "Invalid",
  render: () => (
    <Field className="w-72" data-invalid>
      <FieldLabel htmlFor="field-invalid-email">Email</FieldLabel>
      <Input
        id="field-invalid-email"
        type="email"
        defaultValue="ada@"
        aria-invalid
        aria-describedby="field-invalid-email-error"
      />
      <FieldError id="field-invalid-email-error">
        Enter a complete email address.
      </FieldError>
    </Field>
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("textbox", { name: "Email" })
    ).toHaveAttribute("aria-invalid", "true")
    await expect(canvas.getByRole("alert")).toHaveTextContent(
      "Enter a complete email address."
    )
  },
})

/**
 * Pass validator output to `errors`: duplicates are removed and several messages become a list.
 * This fits form libraries that return `{ message }` objects.
 *
 * @summary when a validator returns several messages for one field
 */
export const MultipleErrors = meta.story({
  name: "Multiple Errors",
  render: () => (
    <Field className="w-72" data-invalid>
      <FieldLabel htmlFor="field-errors-password">Password</FieldLabel>
      <Input
        id="field-errors-password"
        type="password"
        defaultValue="abc"
        aria-invalid
        aria-describedby="field-errors-password-error"
      />
      <FieldError
        id="field-errors-password-error"
        errors={[
          { message: "Use at least 8 characters." },
          { message: "Include a number." },
          { message: "Include a number." },
        ]}
      />
    </Field>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("listitem")).toHaveLength(2)
  },
})

/**
 * `orientation="horizontal"` puts the control beside its label, for checkboxes and switches.
 * Wrap label and description in `FieldContent` to stack them.
 *
 * @summary for checkboxes and switches that sit beside their label
 */
export const Horizontal = meta.story({
  name: "Horizontal",
  render: () => (
    <Field orientation="horizontal" className="w-80">
      <FieldContent>
        <FieldLabel htmlFor="field-horizontal-notifications">
          Push notifications
        </FieldLabel>
        <FieldDescription id="field-horizontal-notifications-help">
          Get notified about mentions and replies.
        </FieldDescription>
      </FieldContent>
      <Switch
        id="field-horizontal-notifications"
        aria-describedby="field-horizontal-notifications-help"
      />
    </Field>
  ),
})

/**
 * `orientation="responsive"` stacks on narrow containers and goes horizontal once the parent
 * `FieldGroup` is at least `md` wide, for settings pages that also render in a sidebar.
 *
 * @summary for settings forms that render in both narrow and wide containers
 */
export const Responsive = meta.story({
  name: "Responsive",
  render: () => (
    <FieldGroup className="max-w-2xl">
      <Field orientation="responsive">
        <FieldContent>
          <FieldLabel htmlFor="field-responsive-name">Display name</FieldLabel>
          <FieldDescription>
            Shown on your profile and in comments.
          </FieldDescription>
        </FieldContent>
        <Input
          id="field-responsive-name"
          className="md:w-64"
          defaultValue="Ada Lovelace"
        />
      </Field>
    </FieldGroup>
  ),
})

/**
 * A set of related choices: `FieldSet` + `FieldLegend` name the group, each option is a
 * horizontal Field.
 *
 * @summary for a set of related choices under one name
 */
export const CheckboxGroup = meta.story({
  name: "Checkbox Group",
  render: () => (
    <FieldSet>
      <FieldLegend variant="label">Notify me about</FieldLegend>
      <FieldDescription>
        We will email you for the selected events.
      </FieldDescription>
      <FieldGroup data-slot="checkbox-group">
        <Field orientation="horizontal">
          <Checkbox id="field-checkbox-comments" defaultChecked />
          <FieldLabel htmlFor="field-checkbox-comments">Comments</FieldLabel>
        </Field>
        <Field orientation="horizontal">
          <Checkbox id="field-checkbox-mentions" />
          <FieldLabel htmlFor="field-checkbox-mentions">Mentions</FieldLabel>
        </Field>
      </FieldGroup>
    </FieldSet>
  ),
})

/**
 * A `FieldLabel` that wraps a whole Field becomes a selectable card; use `FieldTitle` for the
 * card heading so there is only one `<label>`.
 *
 * @summary for a prominent choice, such as a plan, shown as cards
 */
export const ChoiceCard = meta.story({
  name: "Choice Card",
  render: () => (
    <FieldSet className="w-80">
      <FieldLegend variant="label">Billing period</FieldLegend>
      <RadioGroup defaultValue="yearly">
        <FieldLabel htmlFor="field-card-monthly">
          <Field orientation="horizontal">
            <FieldContent>
              <FieldTitle>Monthly</FieldTitle>
              <FieldDescription>$12 per month.</FieldDescription>
            </FieldContent>
            <RadioGroupItem value="monthly" id="field-card-monthly" />
          </Field>
        </FieldLabel>
        <FieldLabel htmlFor="field-card-yearly">
          <Field orientation="horizontal">
            <FieldContent>
              <FieldTitle>Yearly</FieldTitle>
              <FieldDescription>
                $120 per year, two months free.
              </FieldDescription>
            </FieldContent>
            <RadioGroupItem value="yearly" id="field-card-yearly" />
          </Field>
        </FieldLabel>
      </RadioGroup>
    </FieldSet>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Monthly"))
    await expect(canvas.getByRole("radio", { name: /Monthly/ })).toBeChecked()
  },
})

/**
 * `FieldSeparator` with text splits alternatives, such as social sign-in versus email.
 *
 * @summary to split alternative ways to fill a form, such as social vs. email
 */
export const Separator = meta.story({
  name: "Separator",
  render: () => (
    <FieldGroup className="w-72">
      <Field>
        <Button variant="outline">Continue with Google</Button>
      </Field>
      <FieldSeparator>Or</FieldSeparator>
      <Field>
        <FieldLabel htmlFor="field-separator-email">Email</FieldLabel>
        <Input id="field-separator-email" type="email" />
      </Field>
    </FieldGroup>
  ),
})

/**
 * `data-disabled` on the Field dims the label together with the disabled control.
 *
 * @summary when a field is locked, such as by plan or role
 */
export const Disabled = meta.story({
  name: "Disabled",
  render: () => (
    <Field className="w-72" data-disabled>
      <FieldLabel htmlFor="field-disabled-plan">Plan</FieldLabel>
      <Input id="field-disabled-plan" defaultValue="Enterprise" disabled />
      <FieldDescription>
        Contact your admin to change the plan.
      </FieldDescription>
    </Field>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("textbox", { name: "Plan" })).toBeDisabled()
  },
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
