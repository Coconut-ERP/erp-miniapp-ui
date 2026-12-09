import preview from "../../../.storybook/preview"
import { zodResolver } from "@hookform/resolvers/zod"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { expect, fn, screen, waitFor } from "storybook/test"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { FieldGroup } from "@/components/ui/field"
import { FormField } from "./form-field"
import { SelectField } from "./select-field"
import type { ComposedItem } from "./shared"

/**
 * SelectField renders a Select from an `items` list, so each option is declared once, with an
 * optional `label` and `description` laid out by Field. It does not depend on react-hook-form:
 * pass `value`/`onValueChange`/`invalid`, or render it inside `FormField`.
 * Use when the options come from data; for custom layouts use [Select](?path=/docs/ui-select--docs).
 *
 * @summary a select built from an items list, with label and help text
 */
const meta = preview.meta({
  title: "Composed/SelectField",
  component: SelectField,
})

export default meta

const roles: ComposedItem[] = [
  { value: "viewer", label: "Viewer" },
  { value: "editor", label: "Editor" },
  { value: "admin", label: "Admin" },
]

/**
 * A labelled select with help text; the trigger shows the placeholder until the user picks.
 *
 * @summary for one value from a short list
 */
export const Default = meta.story({
  name: "Default",
  args: {
    items: roles,
    label: "Role",
    description: "Editors can change content.",
    placeholder: "Select a role",
    className: "w-64",
  },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("combobox", { name: "Role" })
    await expect(trigger).toHaveTextContent("Select a role")
    await userEvent.click(trigger)
    const option = await screen.findByRole("option", { name: "Editor" })
    await waitFor(() => expect(option).toBeVisible())
    await userEvent.click(option)
    await waitFor(() => expect(trigger).toHaveTextContent("Editor"))
  },
})

/**
 * The parent owns the value through `value` and `onValueChange`, such as a filter in a toolbar.
 *
 * @summary when the parent owns the selected value
 */
export const Controlled = meta.story({
  name: "Controlled",
  args: { items: roles, label: "Role", className: "w-64", onValueChange: fn() },
  render: function ControlledRender(args) {
    const [role, setRole] = useState<string | null>("viewer")
    return (
      <div className="flex flex-col gap-2">
        <SelectField
          {...args}
          value={role}
          onValueChange={(value) => {
            setRole(value)
            args.onValueChange?.(value)
          }}
        />
        <p className="text-sm text-muted-foreground">Selected: {role}</p>
      </div>
    )
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("combobox", { name: "Role" }))
    const option = await screen.findByRole("option", { name: "Admin" })
    await waitFor(() => expect(option).toBeVisible())
    await userEvent.click(option)
    await waitFor(() =>
      expect(canvas.getByText("Selected: admin")).toBeInTheDocument()
    )
    await expect(args.onValueChange).toHaveBeenCalledWith("admin")
  },
})

/**
 * A required choice left empty: `invalid` turns the label and trigger red.
 *
 * @summary when a required choice was left empty
 */
export const Invalid = meta.story({
  name: "Invalid",
  args: {
    items: roles,
    label: "Role",
    placeholder: "Select a role",
    invalid: true,
    className: "w-64",
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("combobox", { name: "Role" })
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
    items: roles,
    label: "Role",
    defaultValue: "editor",
    disabled: true,
    className: "w-64",
  },
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole("combobox", { name: "Role" })
    await expect(trigger).toBeDisabled()
    await expect(trigger).toHaveTextContent("Editor")
  },
})

const plans: ComposedItem[] = [
  { value: "free", label: "Free" },
  { value: "pro", label: "Pro" },
  { value: "enterprise", label: "Enterprise", disabled: true },
]

/**
 * `renderItem` customises each option, here with a price beside the plan name; a `disabled`
 * item stays visible but cannot be picked.
 *
 * @summary when options need more than their label
 */
export const CustomItem = meta.story({
  name: "Custom Item",
  args: {
    items: plans,
    label: "Plan",
    defaultValue: "free",
    className: "w-64",
    renderItem: (item) => {
      const prices: Record<string, string> = {
        free: "$0",
        pro: "$12 / mo",
        enterprise: "Contact sales",
      }
      return (
        <span className="flex w-full justify-between gap-4">
          {item.label}
          <span className="text-muted-foreground">{prices[item.value]}</span>
        </span>
      )
    },
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("combobox", { name: "Plan" }))
    const option = await screen.findByRole("option", { name: /Pro/ })
    await waitFor(() => expect(option).toBeVisible())
    await expect(option).toHaveTextContent("$12 / mo")
    await expect(
      screen.getByRole("option", { name: /Enterprise/ })
    ).toHaveAttribute("aria-disabled", "true")
  },
})

const schema = z.object({
  role: z
    .string()
    .nullable()
    .refine((role) => role !== null, "Choose a role."),
})

function RoleForm() {
  const form = useForm<
    z.input<typeof schema>,
    unknown,
    z.output<typeof schema>
  >({
    resolver: zodResolver(schema),
    defaultValues: { role: null },
  })
  return (
    <form className="w-64" noValidate onSubmit={form.handleSubmit(() => {})}>
      <FieldGroup>
        <FormField
          control={form.control}
          name="role"
          label="Role"
          render={({ field, id, invalid, describedBy }) => (
            <SelectField
              id={id}
              invalid={invalid}
              aria-describedby={describedBy}
              items={roles}
              placeholder="Select a role"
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
 * Inside `FormField`, leave `label` to FormField and pass `id`, `invalid`, `describedBy`, `onBlur` and `ref` through; RHF and zod
 * own the value and the error.
 *
 * @summary inside a react-hook-form form via FormField
 */
export const InFormField = meta.story({
  name: "In Form Field",
  args: { items: roles },
  render: () => <RoleForm />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Save" }))
    await expect(await canvas.findByText("Choose a role.")).toBeInTheDocument()
    const trigger = canvas.getByRole("combobox", { name: "Role" })
    await expect(trigger).toHaveAttribute("aria-invalid", "true")
    // RHF shouldFocusError focuses the first invalid field through field.ref
    await waitFor(() => expect(trigger).toHaveFocus())
    await userEvent.click(trigger)
    const option = await screen.findByRole("option", { name: "Admin" })
    await waitFor(() => expect(option).toBeVisible())
    await userEvent.click(option)
    await waitFor(() =>
      expect(canvas.queryByText("Choose a role.")).not.toBeInTheDocument()
    )
  },
})
