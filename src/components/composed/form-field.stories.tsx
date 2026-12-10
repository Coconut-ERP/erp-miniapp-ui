import preview from "../../../.storybook/preview"
import { zodResolver } from "@hookform/resolvers/zod"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { expect, screen, waitFor } from "storybook/test"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { FormField } from "./form-field"
import { SelectField } from "./select-field"

/**
 * FormField connects one react-hook-form field to the Field layout: it links the label to the
 * control with a generated id, shows the help text, and shows the validation error from RHF in
 * `FieldError`. Render the control with `render={({ field, id, invalid, describedBy }) => ...}`.
 * Use when a form is managed by react-hook-form; for custom layouts use [Field](?path=/docs/ui-field--docs).
 *
 * @summary a react-hook-form field with label, help text and validation error
 */
const meta = preview.meta({
  title: "Composed/FormField",
  component: FormField,
})

export default meta

/**
 * An input validated with a zod schema: submitting it empty shows the error, typing a valid
 * address clears it.
 *
 * @summary for one validated input in a react-hook-form form
 */
export const Default = meta.story({
  name: "Default",
  render: function DefaultRender() {
    const emailSchema = z.object({
      email: z.email("Enter a valid email address."),
    })
    const form = useForm<
      z.input<typeof emailSchema>,
      unknown,
      z.output<typeof emailSchema>
    >({
      resolver: zodResolver(emailSchema),
      defaultValues: { email: "" },
    })
    return (
      <form className="w-72" noValidate onSubmit={form.handleSubmit(() => {})}>
        <FieldGroup>
          <FormField
            control={form.control}
            name="email"
            label="Email"
            description="We send the receipt here."
            render={({ field, id, invalid, describedBy }) => (
              <Input
                id={id}
                type="email"
                aria-invalid={invalid}
                aria-describedby={describedBy}
                {...field}
              />
            )}
          />
          <Button type="submit">Save</Button>
        </FieldGroup>
      </form>
    )
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Save" }))
    await expect(
      await canvas.findByText("Enter a valid email address.")
    ).toBeInTheDocument()
    const input = canvas.getByLabelText("Email")
    await expect(input).toHaveAttribute("aria-invalid", "true")
    // the error is linked to the input, so screen readers announce it with the help text
    await expect(input).toHaveAccessibleDescription(
      "We send the receipt here. Enter a valid email address."
    )
    await userEvent.type(input, "ada@example.com")
    await waitFor(() =>
      expect(
        canvas.queryByText("Enter a valid email address.")
      ).not.toBeInTheDocument()
    )
    await expect(input).toHaveAccessibleDescription("We send the receipt here.")
  },
})

/**
 * An invite form with text inputs and a `SelectField`: every field shows its own error, and the
 * submit handler gets the parsed values once all of them are valid.
 *
 * @summary for a whole form with inputs and a select, validated by zod
 */
export const InviteMember = meta.story({
  name: "Invite Member",
  render: function InviteMemberRender() {
    const inviteSchema = z.object({
      name: z.string().trim().min(1, "Enter a name."),
      email: z.email("Enter a valid email address."),
      role: z
        .string()
        .nullable()
        .refine((role) => role !== null, "Choose a role."),
    })
    const [invited, setInvited] = useState<z.output<
      typeof inviteSchema
    > | null>(null)
    const form = useForm<
      z.input<typeof inviteSchema>,
      unknown,
      z.output<typeof inviteSchema>
    >({
      resolver: zodResolver(inviteSchema),
      defaultValues: { name: "", email: "", role: null },
    })
    return (
      <form
        className="w-80"
        noValidate
        onSubmit={form.handleSubmit(setInvited)}
      >
        <FieldGroup>
          <FormField
            control={form.control}
            name="name"
            label="Name"
            render={({ field, id, invalid, describedBy }) => (
              <Input
                id={id}
                aria-invalid={invalid}
                aria-describedby={describedBy}
                {...field}
              />
            )}
          />
          <FormField
            control={form.control}
            name="email"
            label="Email"
            render={({ field, id, invalid, describedBy }) => (
              <Input
                id={id}
                type="email"
                aria-invalid={invalid}
                aria-describedby={describedBy}
                {...field}
              />
            )}
          />
          <FormField
            control={form.control}
            name="role"
            label="Role"
            description="Editors can change content; admins also manage members."
            render={({ field, id, invalid, describedBy }) => (
              <SelectField
                id={id}
                invalid={invalid}
                aria-describedby={describedBy}
                items={[
                  { value: "viewer", label: "Viewer" },
                  { value: "editor", label: "Editor" },
                  { value: "admin", label: "Admin" },
                ]}
                placeholder="Select a role"
                name={field.name}
                value={field.value}
                onValueChange={field.onChange}
                onBlur={field.onBlur}
                ref={field.ref}
              />
            )}
          />
          <Button type="submit">Send invite</Button>
          {invited && (
            <p role="status">
              Invited {invited.name} ({invited.email}) as {invited.role}.
            </p>
          )}
        </FieldGroup>
      </form>
    )
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Send invite" }))
    await expect(await canvas.findByText("Enter a name.")).toBeInTheDocument()
    await expect(canvas.getByText("Choose a role.")).toBeInTheDocument()
    await expect(canvas.queryByRole("status")).not.toBeInTheDocument()

    await userEvent.type(canvas.getByLabelText("Name"), "Ada Lovelace")
    await userEvent.type(canvas.getByLabelText("Email"), "ada@example.com")
    await userEvent.click(canvas.getByRole("combobox", { name: "Role" }))
    const option = await screen.findByRole("option", { name: "Editor" })
    await waitFor(() => expect(option).toBeVisible())
    await userEvent.click(option)
    await waitFor(() =>
      expect(canvas.queryByText("Choose a role.")).not.toBeInTheDocument()
    )
    await userEvent.click(canvas.getByRole("button", { name: "Send invite" }))
    await expect(await canvas.findByRole("status")).toHaveTextContent(
      "Invited Ada Lovelace (ada@example.com) as editor."
    )
  },
})
