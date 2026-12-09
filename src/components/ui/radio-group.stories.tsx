import preview from "../../../.storybook/preview"
import { expect, fn } from "storybook/test"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

/**
 * Radio Group picks exactly one option out of a short, visible list (2 to ~5 options).
 * Wrap it in a `FieldSet` with a `FieldLegend` and give each `RadioGroupItem` a `FieldLabel`
 * (see [Field](?path=/docs/ui-field--docs)). For many options use
 * [Native Select](?path=/docs/ui-native-select--docs); for independent yes/no options use
 * [Checkbox](?path=/docs/ui-checkbox--docs); for a compact segmented control use
 * [Toggle Group](?path=/docs/ui-toggle-group--docs).
 *
 * @summary a single choice out of a short visible list
 */
const meta = preview.meta({
  title: "UI/Radio Group",
  component: RadioGroup,
  subcomponents: { RadioGroupItem },
})

/**
 * A required single choice with a sensible default, such as a plan or a delivery speed.
 *
 * @summary for a required single choice with a sensible default
 */
export const Default = meta.story({
  name: "Default",
  args: { onValueChange: fn() },
  render: (args) => (
    <FieldSet>
      <FieldLegend variant="label">Delivery</FieldLegend>
      <RadioGroup defaultValue="standard" {...args}>
        <Field orientation="horizontal">
          <RadioGroupItem value="standard" id="radio-default-standard" />
          <FieldLabel htmlFor="radio-default-standard">Standard</FieldLabel>
        </Field>
        <Field orientation="horizontal">
          <RadioGroupItem value="express" id="radio-default-express" />
          <FieldLabel htmlFor="radio-default-express">Express</FieldLabel>
        </Field>
        <Field orientation="horizontal">
          <RadioGroupItem value="pickup" id="radio-default-pickup" />
          <FieldLabel htmlFor="radio-default-pickup">
            Pick up in store
          </FieldLabel>
        </Field>
      </RadioGroup>
    </FieldSet>
  ),
  play: async ({ canvas, userEvent, args }) => {
    await expect(canvas.getByRole("radio", { name: "Standard" })).toBeChecked()
    await userEvent.click(canvas.getByRole("radio", { name: "Express" }))
    await expect(canvas.getByRole("radio", { name: "Express" })).toBeChecked()
    await expect(
      canvas.getByRole("radio", { name: "Standard" })
    ).not.toBeChecked()
    await expect(args.onValueChange).toHaveBeenCalledOnce()
  },
})

/**
 * When options need explaining, put a description under each label in a `FieldContent`.
 *
 * @summary when the options need explaining, such as plans
 */
export const WithDescription = meta.story({
  name: "With Description",
  render: () => (
    <FieldSet className="w-80">
      <FieldLegend variant="label">Plan</FieldLegend>
      <RadioGroup defaultValue="pro">
        <Field orientation="horizontal">
          <RadioGroupItem value="free" id="radio-description-free" />
          <FieldContent>
            <FieldLabel htmlFor="radio-description-free">Free</FieldLabel>
            <FieldDescription>
              For personal projects, up to 3 members.
            </FieldDescription>
          </FieldContent>
        </Field>
        <Field orientation="horizontal">
          <RadioGroupItem value="pro" id="radio-description-pro" />
          <FieldContent>
            <FieldLabel htmlFor="radio-description-pro">Pro</FieldLabel>
            <FieldDescription>For teams, unlimited members.</FieldDescription>
          </FieldContent>
        </Field>
      </RadioGroup>
    </FieldSet>
  ),
})

/**
 * Bigger click targets for a prominent choice: wrap each `Field` in a `FieldLabel` to get a
 * bordered card that highlights when selected.
 *
 * @summary for a prominent choice that deserves big click targets
 */
export const ChoiceCards = meta.story({
  name: "Choice Cards",
  render: () => (
    <FieldSet className="w-80">
      <FieldLegend variant="label">Compute</FieldLegend>
      <RadioGroup defaultValue="cpu">
        <FieldLabel htmlFor="radio-cards-cpu">
          <Field orientation="horizontal">
            <FieldContent>
              <span>CPU</span>
              <FieldDescription>General workloads.</FieldDescription>
            </FieldContent>
            <RadioGroupItem value="cpu" id="radio-cards-cpu" />
          </Field>
        </FieldLabel>
        <FieldLabel htmlFor="radio-cards-gpu">
          <Field orientation="horizontal">
            <FieldContent>
              <span>GPU</span>
              <FieldDescription>Training and inference.</FieldDescription>
            </FieldContent>
            <RadioGroupItem value="gpu" id="radio-cards-gpu" />
          </Field>
        </FieldLabel>
      </RadioGroup>
    </FieldSet>
  ),
})

/**
 * No option chosen on submit: set `aria-invalid` on the items and explain in a `FieldError`.
 *
 * @summary when no option was chosen on submit
 */
export const Invalid = meta.story({
  name: "Invalid",
  render: () => (
    <FieldSet>
      <FieldLegend variant="label">Size</FieldLegend>
      <RadioGroup aria-describedby="radio-invalid-error">
        <Field orientation="horizontal" data-invalid>
          <RadioGroupItem value="s" id="radio-invalid-s" aria-invalid />
          <FieldLabel htmlFor="radio-invalid-s">Small</FieldLabel>
        </Field>
        <Field orientation="horizontal" data-invalid>
          <RadioGroupItem value="m" id="radio-invalid-m" aria-invalid />
          <FieldLabel htmlFor="radio-invalid-m">Medium</FieldLabel>
        </Field>
      </RadioGroup>
      <FieldError id="radio-invalid-error">Pick a size.</FieldError>
    </FieldSet>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("radio", { name: "Small" })).toHaveAttribute(
      "aria-invalid",
      "true"
    )
  },
})

/**
 * Disable a single option that is unavailable, or the whole group with `disabled`.
 *
 * @summary when an option is unavailable, such as locked by plan
 */
export const Disabled = meta.story({
  name: "Disabled",
  render: () => (
    <FieldSet>
      <FieldLegend variant="label">Region</FieldLegend>
      <RadioGroup defaultValue="eu">
        <Field orientation="horizontal">
          <RadioGroupItem value="eu" id="radio-disabled-eu" />
          <FieldLabel htmlFor="radio-disabled-eu">Europe</FieldLabel>
        </Field>
        <Field orientation="horizontal" data-disabled>
          <RadioGroupItem value="us" id="radio-disabled-us" disabled />
          <FieldLabel htmlFor="radio-disabled-us">
            United States (full)
          </FieldLabel>
        </Field>
      </RadioGroup>
    </FieldSet>
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("radio", { name: "United States (full)" })
    ).toHaveAttribute("aria-disabled", "true")
  },
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
