import preview from "../../../.storybook/preview"
import { zodResolver } from "@hookform/resolvers/zod"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { expect, fn, screen, waitFor } from "storybook/test"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { FieldGroup } from "@/components/ui/field"
import { FormField } from "./form-field"
import { MultiSelect } from "./multi-select"
import type { ComposedTextItem } from "./shared"

/**
 * MultiSelect renders a Combobox in `multiple` mode from an `items` list: the user types to filter,
 * picks several values, and each shows as a removable chip. It shows an optional `label` and
 * `description` laid out by Field and does not depend on react-hook-form: pass
 * `value`/`onValueChange`/`invalid`, or render it inside `FormField`.
 * Use when the user picks several values, such as labels or assignees; for custom layouts use
 * [Combobox](?path=/docs/ui-combobox--docs).
 *
 * @summary a searchable multi-select with chips, built from an items list
 */
const meta = preview.meta({
  title: "Composed/MultiSelect",
  component: MultiSelect,
})

export default meta

const labels: ComposedTextItem[] = [
  { value: "bug", label: "Bug" },
  { value: "feature", label: "Feature" },
  { value: "docs", label: "Docs" },
  { value: "question", label: "Question" },
  { value: "wontfix", label: "Won't fix", disabled: true },
]

/**
 * A labelled multi-select with help text; typing narrows the list and each pick adds a chip.
 *
 * @summary for several values from a list
 */
export const Default = meta.story({
  name: "Default",
  args: {
    items: labels,
    label: "Labels",
    description: "Pick all that apply.",
    placeholder: "Add label",
    className: "w-80",
  },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("combobox", { name: "Labels" })
    await userEvent.type(input, "fea")
    const option = await screen.findByRole("option", { name: "Feature" })
    await waitFor(() => expect(option).toBeVisible())
    await expect(
      screen.queryByRole("option", { name: "Bug" })
    ).not.toBeInTheDocument()
    await userEvent.click(option)
    await waitFor(() => expect(canvas.getByText("Feature")).toBeInTheDocument())
  },
})

/**
 * The parent owns the values through `value` and `onValueChange`; removing a chip reports the rest.
 *
 * @summary when the parent owns the selected values
 */
export const Controlled = meta.story({
  name: "Controlled",
  args: {
    items: labels,
    label: "Labels",
    className: "w-80",
    onValueChange: fn(),
  },
  render: function ControlledRender(args) {
    const [selected, setSelected] = useState<string[]>(["bug"])
    return (
      <div className="flex flex-col gap-2">
        <MultiSelect
          {...args}
          value={selected}
          onValueChange={(value) => {
            setSelected(value)
            args.onValueChange?.(value)
          }}
        />
        <p className="text-sm text-muted-foreground">
          Selected: {selected.join(", ")}
        </p>
      </div>
    )
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.type(
      canvas.getByRole("combobox", { name: "Labels" }),
      "doc"
    )
    const option = await screen.findByRole("option", { name: "Docs" })
    await waitFor(() => expect(option).toBeVisible())
    await userEvent.click(option)
    await waitFor(() =>
      expect(canvas.getByText("Selected: bug, docs")).toBeInTheDocument()
    )
    await expect(args.onValueChange).toHaveBeenCalledWith(["bug", "docs"])
  },
})

/**
 * A required choice left empty: `invalid` turns the label and chips box red.
 *
 * @summary when a required choice was left empty
 */
export const Invalid = meta.story({
  name: "Invalid",
  args: {
    items: labels,
    label: "Labels",
    placeholder: "Add label",
    invalid: true,
    className: "w-80",
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("combobox", { name: "Labels" })
    ).toHaveAttribute("aria-invalid", "true")
  },
})

/**
 * The values cannot change right now, such as while saving.
 *
 * @summary when the values cannot change right now
 */
export const Disabled = meta.story({
  name: "Disabled",
  args: {
    items: labels,
    label: "Labels",
    defaultValue: ["bug", "docs"],
    disabled: true,
    className: "w-80",
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("combobox", { name: "Labels" })
    ).toBeDisabled()
    await expect(canvas.getByText("Bug")).toBeInTheDocument()
    await expect(canvas.getByText("Docs")).toBeInTheDocument()
    // each chip's remove button names its item
    await expect(
      canvas.getByRole("button", { name: "Remove Bug" })
    ).toBeInTheDocument()
  },
})

/**
 * Without `label` or `description` only the chips box renders, and `className` styles it, such as
 * a filter in a toolbar.
 *
 * @summary as a bare control without label
 */
export const Bare = meta.story({
  name: "Bare",
  args: {
    items: labels,
    placeholder: "Filter by label",
    defaultValue: ["question"],
    className: "w-72",
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("combobox")).toHaveAttribute(
      "placeholder",
      "Filter by label"
    )
    await expect(canvas.getByText("Question")).toBeInTheDocument()
  },
})

const team: ComposedTextItem[] = [
  { value: "u1", label: "Ada Lovelace" },
  { value: "u2", label: "Grace Hopper" },
]

/**
 * `items` can change, such as results loaded for the typed text: a selected value that is no
 * longer in `items` keeps the label it had, so its chip does not fall back to the raw value.
 *
 * @summary when items come from a search that changes
 */
export const ChangingItems = meta.story({
  name: "Changing Items",
  args: {
    items: team,
    label: "Assignees",
    defaultValue: ["u1"],
    className: "w-80",
  },
  render: function ChangingItemsRender(args) {
    const [items, setItems] = useState(args.items)
    return (
      <div className="flex flex-col items-start gap-2">
        <MultiSelect {...args} items={items} />
        <Button
          variant="outline"
          size="sm"
          onClick={() => setItems([{ value: "u3", label: "Alan Turing" }])}
        >
          Load other results
        </Button>
      </div>
    )
  },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByText("Ada Lovelace")).toBeInTheDocument()
    await userEvent.click(
      canvas.getByRole("button", { name: "Load other results" })
    )
    await userEvent.type(
      canvas.getByRole("combobox", { name: "Assignees" }),
      "al"
    )
    const option = await screen.findByRole("option", { name: "Alan Turing" })
    await waitFor(() => expect(option).toBeVisible())
    await expect(
      screen.queryByRole("option", { name: "Ada Lovelace" })
    ).not.toBeInTheDocument()
    await expect(canvas.getByText("Ada Lovelace")).toBeInTheDocument()
    await expect(canvas.queryByText("u1")).not.toBeInTheDocument()
  },
})

const schema = z.object({
  labels: z.array(z.string()).min(1, "Pick at least one label."),
})

function IssueForm() {
  const form = useForm<
    z.input<typeof schema>,
    unknown,
    z.output<typeof schema>
  >({
    resolver: zodResolver(schema),
    defaultValues: { labels: [] },
  })
  return (
    <form className="w-80" noValidate onSubmit={form.handleSubmit(() => {})}>
      <FieldGroup>
        <FormField
          control={form.control}
          name="labels"
          label="Labels"
          render={({ field, id, invalid, describedBy }) => (
            <MultiSelect
              id={id}
              invalid={invalid}
              aria-describedby={describedBy}
              items={labels}
              placeholder="Add label"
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
 * Inside `FormField`, leave `label` to FormField and pass `id`, `invalid`, `describedBy`, `onBlur`
 * and `ref` through; RHF and zod own the values and the error.
 *
 * @summary inside a react-hook-form form via FormField
 */
export const InFormField = meta.story({
  name: "In Form Field",
  args: { items: labels },
  render: () => <IssueForm />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Save" }))
    await expect(
      await canvas.findByText("Pick at least one label.")
    ).toBeInTheDocument()
    const input = canvas.getByRole("combobox", { name: "Labels" })
    await expect(input).toHaveAttribute("aria-invalid", "true")
    // RHF shouldFocusError focuses the first invalid field through field.ref
    await waitFor(() => expect(input).toHaveFocus())
    await userEvent.type(input, "bu")
    const option = await screen.findByRole("option", { name: "Bug" })
    await waitFor(() => expect(option).toBeVisible())
    await userEvent.click(option)
    await waitFor(() =>
      expect(
        canvas.queryByText("Pick at least one label.")
      ).not.toBeInTheDocument()
    )
  },
})
