import preview from "../../../.storybook/preview"
import { zodResolver } from "@hookform/resolvers/zod"
import { useRef, useState } from "react"
import { useForm } from "react-hook-form"
import { expect, fn, screen, waitFor } from "storybook/test"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { FieldGroup } from "@/components/ui/field"
import { ComboboxField } from "./combobox-field"
import { FormField } from "./form-field"
import type { ComposedTextItem } from "./shared"

/**
 * ComboboxField renders a Combobox from an `items` list: the user types to filter, then picks one
 * value. It shows an optional `label` and `description` laid out by Field and does not depend on
 * react-hook-form: pass `value`/`onValueChange`/`invalid`, or render it inside `FormField`. For a
 * server search pass `onInputValueChange` and `loading`, and give the results as `items`.
 * Use when the list is long and the user knows the option by name; for custom layouts use
 * [Combobox](?path=/docs/ui-combobox--docs).
 *
 * @summary a searchable single select built from an items list, with label and help text
 */
const meta = preview.meta({
  title: "Composed/ComboboxField",
  component: ComboboxField,
})

export default meta

const cities: ComposedTextItem[] = [
  { value: "london", label: "London" },
  { value: "berlin", label: "Berlin" },
  { value: "paris", label: "Paris" },
  { value: "tokyo", label: "Tokyo" },
  { value: "hanoi", label: "Hanoi" },
]

/**
 * A labelled combobox with help text; typing narrows the list.
 *
 * @summary for one value from a long list
 */
export const Default = meta.story({
  name: "Default",
  args: {
    items: cities,
    label: "City",
    description: "Where the office is.",
    placeholder: "Search cities",
    className: "w-64",
  },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("combobox", { name: "City" })
    await userEvent.type(input, "par")
    const option = await screen.findByRole("option", { name: "Paris" })
    await waitFor(() => expect(option).toBeVisible())
    await expect(
      screen.queryByRole("option", { name: "London" })
    ).not.toBeInTheDocument()
    await userEvent.click(option)
    await waitFor(() => expect(input).toHaveValue("Paris"))
  },
})

/**
 * The parent owns the value through `value` and `onValueChange`, such as a filter in a toolbar.
 *
 * @summary when the parent owns the selected value
 */
export const Controlled = meta.story({
  name: "Controlled",
  args: {
    items: cities,
    label: "City",
    className: "w-64",
    onValueChange: fn(),
  },
  render: function ControlledRender(args) {
    const [city, setCity] = useState<string | null>("london")
    return (
      <div className="flex flex-col gap-2">
        <ComboboxField
          {...args}
          value={city}
          onValueChange={(value) => {
            setCity(value)
            args.onValueChange?.(value)
          }}
        />
        <p className="text-sm text-muted-foreground">Selected: {city}</p>
      </div>
    )
  },
  play: async ({ canvas, userEvent, args }) => {
    const input = canvas.getByRole("combobox", { name: "City" })
    await expect(input).toHaveValue("London")
    await userEvent.clear(input)
    await userEvent.type(input, "tok")
    const option = await screen.findByRole("option", { name: "Tokyo" })
    await waitFor(() => expect(option).toBeVisible())
    await userEvent.click(option)
    await waitFor(() =>
      expect(canvas.getByText("Selected: tokyo")).toBeInTheDocument()
    )
    await expect(args.onValueChange).toHaveBeenCalledWith("tokyo")
  },
})

/**
 * A search on the server: `onInputValueChange` starts it, `loading` shows a spinner, and the
 * results come back as new `items`. The picked city keeps its label when later results no longer
 * contain it.
 *
 * @summary when the options come from a server search
 */
export const AsyncSearch = meta.story({
  name: "Async Search",
  args: { items: [] },
  render: function AsyncSearchRender() {
    const cities = [
      { value: "london", label: "London" },
      { value: "berlin", label: "Berlin" },
      { value: "paris", label: "Paris" },
      { value: "tokyo", label: "Tokyo" },
      { value: "hanoi", label: "Hanoi" },
    ]
    const [results, setResults] = useState(cities)
    const [value, setValue] = useState<string | null>(null)
    const [loading, setLoading] = useState(false)
    const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
    return (
      <div className="flex w-64 flex-col gap-2">
        <ComboboxField
          label="City"
          placeholder="Search cities"
          emptyText="No city found."
          items={results}
          loading={loading}
          onValueChange={setValue}
          onInputValueChange={(query) => {
            // stands in for a server search: filter after a delay
            setLoading(true)
            clearTimeout(timer.current)
            timer.current = setTimeout(() => {
              setResults(
                cities.filter((city) =>
                  city.label.toLowerCase().includes(query.toLowerCase())
                )
              )
              setLoading(false)
            }, 300)
          }}
        />
        <p className="text-sm text-muted-foreground">
          Selected: {value ?? "none"}
        </p>
      </div>
    )
  },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("combobox", { name: "City" })
    await userEvent.type(input, "ber")
    await expect(
      await screen.findByRole("status", { name: "Loading" })
    ).toBeInTheDocument()
    const option = await screen.findByRole("option", { name: "Berlin" })
    await waitFor(() =>
      expect(
        screen.queryByRole("option", { name: "London" })
      ).not.toBeInTheDocument()
    )
    await userEvent.click(option)
    await waitFor(() => expect(input).toHaveValue("Berlin"))
    await expect(canvas.getByText("Selected: berlin")).toBeInTheDocument()
    // a new search whose results lack Berlin; closing restores the selected label
    await userEvent.tripleClick(input)
    await userEvent.keyboard("tok")
    await screen.findByRole("option", { name: "Tokyo" })
    await waitFor(() =>
      expect(
        screen.queryByRole("option", { name: "Berlin" })
      ).not.toBeInTheDocument()
    )
    await userEvent.keyboard("{Escape}")
    await waitFor(() => expect(input).toHaveValue("Berlin"))
  },
})

/**
 * A required choice left empty: `invalid` turns the label and input red.
 *
 * @summary when a required choice was left empty
 */
export const Invalid = meta.story({
  name: "Invalid",
  args: {
    items: cities,
    label: "City",
    placeholder: "Search cities",
    invalid: true,
    className: "w-64",
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("combobox", { name: "City" })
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
    items: cities,
    label: "City",
    defaultValue: "paris",
    disabled: true,
    className: "w-64",
  },
  play: async ({ canvas }) => {
    const input = canvas.getByRole("combobox", { name: "City" })
    await expect(input).toBeDisabled()
    await expect(input).toHaveValue("Paris")
  },
})

const people: ComposedTextItem[] = [
  { value: "ada", label: "Ada Lovelace" },
  { value: "alan", label: "Alan Turing" },
  { value: "grace", label: "Grace Hopper", disabled: true },
]

/**
 * `renderItem` customises each option, here with an email under the name; a `disabled` item stays
 * visible but cannot be picked.
 *
 * @summary when options need more than their label
 */
export const CustomItem = meta.story({
  name: "Custom Item",
  args: {
    items: people,
    label: "Assignee",
    placeholder: "Search people",
    className: "w-64",
    renderItem: (item) => {
      const emails: Record<string, string> = {
        ada: "ada@example.com",
        alan: "alan@example.com",
        grace: "grace@example.com",
      }
      return (
        <span className="flex flex-col">
          {item.label}
          <span className="text-xs text-muted-foreground">
            {emails[item.value]}
          </span>
        </span>
      )
    },
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(
      canvas.getByRole("combobox", { name: "Assignee" }),
      "a"
    )
    const option = await screen.findByRole("option", { name: /Alan Turing/ })
    await waitFor(() => expect(option).toBeVisible())
    await expect(option).toHaveTextContent("alan@example.com")
    await expect(
      screen.getByRole("option", { name: /Grace Hopper/ })
    ).toHaveAttribute("aria-disabled", "true")
  },
})

const schema = z.object({
  city: z
    .string()
    .nullable()
    .refine((city) => city !== null, "Choose a city."),
})

function OfficeForm() {
  const form = useForm<
    z.input<typeof schema>,
    unknown,
    z.output<typeof schema>
  >({
    resolver: zodResolver(schema),
    defaultValues: { city: null },
  })
  return (
    <form className="w-64" noValidate onSubmit={form.handleSubmit(() => {})}>
      <FieldGroup>
        <FormField
          control={form.control}
          name="city"
          label="City"
          render={({ field, id, invalid, describedBy }) => (
            <ComboboxField
              id={id}
              invalid={invalid}
              aria-describedby={describedBy}
              items={cities}
              placeholder="Search cities"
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
 * and `ref` through; RHF and zod own the value and the error.
 *
 * @summary inside a react-hook-form form via FormField
 */
export const InFormField = meta.story({
  name: "In Form Field",
  args: { items: cities },
  render: () => <OfficeForm />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Save" }))
    await expect(await canvas.findByText("Choose a city.")).toBeInTheDocument()
    const input = canvas.getByRole("combobox", { name: "City" })
    await expect(input).toHaveAttribute("aria-invalid", "true")
    // RHF shouldFocusError focuses the first invalid field through field.ref
    await waitFor(() => expect(input).toHaveFocus())
    await userEvent.type(input, "han")
    const option = await screen.findByRole("option", { name: "Hanoi" })
    await waitFor(() => expect(option).toBeVisible())
    await userEvent.click(option)
    await waitFor(() =>
      expect(canvas.queryByText("Choose a city.")).not.toBeInTheDocument()
    )
  },
})
