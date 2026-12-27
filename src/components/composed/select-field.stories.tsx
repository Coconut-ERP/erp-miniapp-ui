import preview from "../../../.storybook/preview"
import { zodResolver } from "@hookform/resolvers/zod"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { expect, fn, screen, waitFor, fireEvent } from "storybook/test"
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

/**
 * On screens below 768px the list opens as a sheet on the bottom edge, with `label` as its heading.
 * Nothing to set: it is the same component.
 *
 * @summary on small screens, where the list opens as a bottom sheet
 */
export const Mobile = meta.story({
  name: "Mobile",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    items: roles,
    label: "Role",
    placeholder: "Select a role",
    className: "w-64",
  },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("combobox", { name: "Role" })
    await userEvent.click(trigger)
    const option = await screen.findByRole("option", { name: "Editor" })
    const popup = option.closest("[data-slot=select-content]")!
    await waitFor(() => {
      const box = popup.getBoundingClientRect()
      expect(box.width).toBe(window.innerWidth)
      expect(Math.abs(box.bottom - window.innerHeight)).toBeLessThan(1)
    })
    // a short drag springs back, a long one closes the sheet without picking
    const handle = popup.querySelector("[data-slot=bottom-sheet-header]")!
    const { height } = popup.getBoundingClientRect()
    fireEvent.mouseDown(handle, { clientY: 0 })
    fireEvent.mouseMove(handle, { clientY: 8 })
    await expect(popup.getBoundingClientRect().bottom).toBeGreaterThan(
      window.innerHeight + 7
    )
    fireEvent.mouseUp(handle, { clientY: 8 })
    await waitFor(() =>
      expect(
        Math.abs(popup.getBoundingClientRect().bottom - window.innerHeight)
      ).toBeLessThan(1)
    )
    fireEvent.mouseDown(handle, { clientY: 0 })
    fireEvent.mouseMove(handle, { clientY: height * 0.7 })
    fireEvent.mouseUp(handle, { clientY: height * 0.7 })
    await waitFor(() =>
      expect(screen.queryByRole("listbox")).not.toBeInTheDocument()
    )
    await expect(trigger).toHaveTextContent("Select a role")
    await userEvent.click(trigger)
    // it opens again at the bottom edge, not where the swipe left it
    await waitFor(() => {
      const reopened = document.querySelector(
        "[data-slot=select-content][data-open]"
      )!
      expect(
        Math.abs(reopened.getBoundingClientRect().bottom - window.innerHeight)
      ).toBeLessThan(1)
    })
    await userEvent.click(await screen.findByRole("option", { name: "Editor" }))
    await waitFor(() => expect(trigger).toHaveTextContent("Editor"))
  },
})

/**
 * A list taller than the sheet scrolls inside it and opens at the selected item.
 *
 * @summary for a long list on a small screen
 */
export const LongListOnMobile = meta.story({
  name: "Long List On Mobile",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    items: Array.from({ length: 40 }, (_, i) => ({
      value: `w${i + 1}`,
      label: `Warehouse ${i + 1}`,
    })),
    label: "Warehouse",
    defaultValue: "w30",
    className: "w-64",
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("combobox", { name: "Warehouse" }))
    const option = await screen.findByRole("option", { name: "Warehouse 30" })
    const popup = option.closest("[data-slot=select-content]")!
    await waitFor(() => {
      const box = option.getBoundingClientRect()
      expect(popup.getBoundingClientRect().height).toBeLessThanOrEqual(
        window.innerHeight * 0.85 + 1
      )
      expect(box.top).toBeGreaterThan(popup.getBoundingClientRect().top)
      expect(box.bottom).toBeLessThan(window.innerHeight)
    })
    // Base UI focuses the popup when the pointer leaves an item
    ;(popup as HTMLElement).focus()
    await expect(popup).toHaveStyle({ outlineStyle: "none" })
  },
})

/**
 * `sheetHeight` fixes the height of the sheet: `"full"` for the whole screen, or a CSS height such as
 * `"60dvh"`. Without it the sheet is as tall as its list, up to `--sheet-max-height`.
 *
 * @summary to give a long list the whole screen on mobile
 */
export const FullHeightOnMobile = meta.story({
  name: "Full Height On Mobile",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    items: roles,
    label: "Role",
    placeholder: "Select a role",
    sheetHeight: "full",
    className: "w-64",
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("combobox", { name: "Role" }))
    const option = await screen.findByRole("option", { name: "Editor" })
    const popup = option.closest("[data-slot=select-content]")!
    await waitFor(() => {
      const box = popup.getBoundingClientRect()
      expect(Math.abs(box.top)).toBeLessThan(1)
      expect(box.height).toBe(window.innerHeight)
    })
  },
})
