import preview from "../../../.storybook/preview"
import { zodResolver } from "@hookform/resolvers/zod"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { expect, fn, waitFor } from "storybook/test"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { FieldGroup } from "@/components/ui/field"
import { FormField } from "./form-field"
import { RadioGroupField, type RadioGroupFieldItem } from "./radio-group-field"

/**
 * RadioGroupField renders a Radio Group from an `items` list, so each option and its label are
 * declared once, with an optional `label` as the legend and a `description`. It does not depend on
 * react-hook-form: pass `value`/`onValueChange`/`invalid`, or render it inside `FormField`.
 * Use when the options come from data; for custom layouts use [RadioGroup](?path=/docs/ui-radio-group--docs).
 *
 * @summary a radio group built from an items list, with legend and help text
 */
const meta = preview.meta({
  title: "Composed/RadioGroupField",
  component: RadioGroupField,
})

export default meta

const deliveries: RadioGroupFieldItem[] = [
  { value: "standard", label: "Standard" },
  { value: "express", label: "Express" },
  { value: "pickup", label: "Pick up in store" },
]

/**
 * A legend above the options and help text below; clicking a label picks its option.
 *
 * @summary for one value from a short visible list
 */
export const Default = meta.story({
  name: "Default",
  args: {
    items: deliveries,
    label: "Delivery",
    description: "Express arrives the next working day.",
    defaultValue: "standard",
  },
  play: async ({ canvas, userEvent }) => {
    await expect(
      canvas.getByRole("radiogroup", { name: "Delivery" })
    ).toBeInTheDocument()
    await expect(canvas.getByRole("radio", { name: "Standard" })).toBeChecked()
    await userEvent.click(canvas.getByText("Express"))
    await expect(canvas.getByRole("radio", { name: "Express" })).toBeChecked()
    await expect(
      canvas.getByRole("radio", { name: "Standard" })
    ).not.toBeChecked()
  },
})

/**
 * The parent owns the value through `value` and `onValueChange`.
 *
 * @summary when the parent owns the selected value
 */
export const Controlled = meta.story({
  name: "Controlled",
  args: { items: deliveries, label: "Delivery", onValueChange: fn() },
  render: function ControlledRender(args) {
    const [delivery, setDelivery] = useState<string | null>("standard")
    return (
      <div className="flex flex-col gap-2">
        <RadioGroupField
          {...args}
          value={delivery}
          onValueChange={(value) => {
            setDelivery(value)
            args.onValueChange?.(value)
          }}
        />
        <p className="text-sm text-muted-foreground">Selected: {delivery}</p>
      </div>
    )
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(
      canvas.getByRole("radio", { name: "Pick up in store" })
    )
    await waitFor(() =>
      expect(canvas.getByText("Selected: pickup")).toBeInTheDocument()
    )
    await expect(args.onValueChange).toHaveBeenCalledWith("pickup")
  },
})

/**
 * `orientation="horizontal"` puts the options in a row, for two or three short labels.
 *
 * @summary for a few short options in a row
 */
export const Horizontal = meta.story({
  name: "Horizontal",
  args: {
    items: deliveries,
    label: "Delivery",
    defaultValue: "express",
    orientation: "horizontal",
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("radiogroup", { name: "Delivery" })
    ).toHaveAttribute("aria-orientation", "horizontal")
    // all options sit on one row
    const tops = canvas
      .getAllByRole("radio")
      .map((radio) => Math.round(radio.getBoundingClientRect().top))
    await expect(new Set(tops).size).toBe(1)
  },
})

const plans: RadioGroupFieldItem[] = [
  {
    value: "free",
    label: "Free",
    description: "For personal projects, up to 3 members.",
  },
  { value: "pro", label: "Pro", description: "For teams, unlimited members." },
  {
    value: "enterprise",
    label: "Enterprise",
    description: "Talk to sales first.",
    disabled: true,
  },
]

/**
 * An item `description` explains the option under its label; a `disabled` item stays visible but
 * cannot be picked.
 *
 * @summary when the options need explaining, such as plans
 */
export const WithDescriptions = meta.story({
  name: "With Descriptions",
  args: { items: plans, label: "Plan", defaultValue: "pro", className: "w-80" },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByText("For teams, unlimited members.")
    ).toBeVisible()
    await expect(
      canvas.getByRole("radio", { name: "Enterprise" })
    ).toHaveAttribute("aria-disabled", "true")
  },
})

/**
 * A required choice left empty: `invalid` turns the options red.
 *
 * @summary when a required choice was left empty
 */
export const Invalid = meta.story({
  name: "Invalid",
  args: { items: deliveries, label: "Delivery", invalid: true },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("radio", { name: "Standard" })
    ).toHaveAttribute("aria-invalid", "true")
  },
})

/**
 * The value cannot change right now, such as while saving.
 *
 * @summary when the value cannot change right now
 */
export const Disabled = meta.story({
  name: "Disabled",
  args: {
    items: deliveries,
    label: "Delivery",
    defaultValue: "express",
    disabled: true,
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("radio", { name: "Standard" })
    ).toHaveAttribute("aria-disabled", "true")
    await expect(canvas.getByRole("radio", { name: "Express" })).toBeChecked()
  },
})

const schema = z.object({
  delivery: z
    .string()
    .nullable()
    .refine((delivery) => delivery !== null, "Choose a delivery option."),
})

function DeliveryForm() {
  const form = useForm<
    z.input<typeof schema>,
    unknown,
    z.output<typeof schema>
  >({
    resolver: zodResolver(schema),
    defaultValues: { delivery: null },
  })
  return (
    <form className="w-64" noValidate onSubmit={form.handleSubmit(() => {})}>
      <FieldGroup>
        <FormField
          control={form.control}
          name="delivery"
          description="Express arrives the next working day."
          render={({ field, id, invalid, describedBy }) => (
            <RadioGroupField
              id={id}
              label="Delivery"
              invalid={invalid}
              aria-describedby={describedBy}
              items={deliveries}
              name={field.name}
              value={field.value}
              onValueChange={field.onChange}
              onBlur={field.onBlur}
              ref={field.ref}
            />
          )}
        />
        <Button type="submit">Save</Button>
      </FieldGroup>
    </form>
  )
}

/**
 * Inside `FormField`, give the `label` to RadioGroupField (it becomes the legend that names the
 * group; FormField's label would point at no input) and pass `id`, `invalid`, `describedBy`,
 * `onBlur` and `ref` through; RHF and zod own the value and the error.
 *
 * @summary inside a react-hook-form form via FormField
 */
export const InFormField = meta.story({
  name: "In Form Field",
  args: { items: deliveries },
  render: () => <DeliveryForm />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Save" }))
    await expect(
      await canvas.findByText("Choose a delivery option.")
    ).toBeInTheDocument()
    const first = canvas.getByRole("radio", { name: "Standard" })
    await expect(first).toHaveAttribute("aria-invalid", "true")
    // RHF shouldFocusError focuses the first enabled radio through field.ref
    await waitFor(() => expect(first).toHaveFocus())
    await expect(
      canvas.getByRole("radiogroup", { name: "Delivery" })
    ).toHaveAccessibleDescription(
      "Express arrives the next working day. Choose a delivery option."
    )
    await userEvent.click(canvas.getByRole("radio", { name: "Express" }))
    await waitFor(() =>
      expect(
        canvas.queryByText("Choose a delivery option.")
      ).not.toBeInTheDocument()
    )
  },
})
