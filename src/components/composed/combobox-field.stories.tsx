import preview from "../../../.storybook/preview"
import { zodResolver } from "@hookform/resolvers/zod"
import { useRef, useState } from "react"
import { useForm } from "react-hook-form"
import { expect, fireEvent, fn, screen, waitFor, within } from "storybook/test"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { ComboboxField } from "./combobox-field"
import { FormField } from "./form-field"
import { DatePickerField } from "./date-picker-field"
import { MultiSelect } from "./multi-select"
import { ResponsiveDialog } from "./responsive-dialog"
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

/**
 * On screens below 768px the field opens a bottom sheet with a search box and the list, with `label`
 * as its heading. A tap leaves the search box alone, so the keyboard does not cover the list.
 *
 * @summary on small screens, where the list opens as a bottom sheet
 */
export const Mobile = meta.story({
  name: "Mobile",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    items: cities,
    label: "City",
    placeholder: "Search cities",
    className: "w-64",
    onBlur: fn(),
    onValueChange: fn(),
  },
  play: async ({ canvas, userEvent, args }) => {
    const input = await canvas.findByRole("combobox", { name: "City" })
    await waitFor(() => expect(input).toHaveAttribute("readonly"))
    await userEvent.pointer({ keys: "[TouchA]", target: input })
    const sheet = await screen.findByRole("dialog", { name: "City" })
    const height = window.innerHeight * 0.85
    await waitFor(() => {
      const box = sheet.getBoundingClientRect()
      expect(box.width).toBe(window.innerWidth)
      expect(Math.abs(box.bottom - window.innerHeight)).toBeLessThan(1)
      expect(Math.abs(box.height - height)).toBeLessThan(1)
      expect(sheet.contains(document.activeElement)).toBe(true)
    })
    const search = screen.getByRole("combobox", { name: "Search" })
    await expect(search).not.toHaveFocus()
    // opening the sheet does not count as leaving the field
    await expect(args.onBlur).not.toHaveBeenCalled()

    await userEvent.type(search, "zzz")
    await expect(await screen.findByText("No results.")).toBeVisible()
    await expect(
      Math.abs(sheet.getBoundingClientRect().height - height)
    ).toBeLessThan(1)
    await userEvent.clear(search)
    await userEvent.type(search, "par")
    await waitFor(() => expect(screen.getAllByRole("option")).toHaveLength(1))
    const option = screen.getByRole("option", { name: "Paris" })
    // 44px, less a sub-pixel rounding error
    await expect(option.getBoundingClientRect().height).toBeGreaterThan(43.9)
    await userEvent.click(option)
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
    await expect(input).toHaveValue("Paris")
    await expect(input).toHaveFocus()
    await expect(args.onValueChange).toHaveBeenCalledTimes(1)
    await userEvent.tab()
    await expect(args.onBlur).toHaveBeenCalledTimes(1)
  },
})

/**
 * With a keyboard, Enter opens the sheet in the search box, so typing filters at once. Escape closes
 * it and keeps the value.
 *
 * @summary for keyboard use in a narrow window
 */
export const KeyboardOnMobile = meta.story({
  name: "Keyboard On Mobile",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    items: cities,
    label: "City",
    defaultValue: "london",
    className: "w-64",
  },
  play: async ({ canvas, userEvent }) => {
    const input = await canvas.findByRole("combobox", { name: "City" })
    await waitFor(() => expect(input).toHaveAttribute("readonly"))
    input.focus()
    await userEvent.keyboard("{Enter}")
    const search = await screen.findByRole("combobox", { name: "Search" })
    await waitFor(() => expect(search).toHaveFocus())
    await userEvent.keyboard("tok")
    await waitFor(() => expect(screen.getAllByRole("option")).toHaveLength(1))
    await userEvent.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
    await expect(input).toHaveValue("London")
    await userEvent.keyboard("{Enter}")
    await waitFor(() =>
      expect(screen.getByRole("combobox", { name: "Search" })).toHaveFocus()
    )
    await userEvent.keyboard("tok{ArrowDown}{Enter}")
    await waitFor(() => expect(input).toHaveValue("Tokyo"))
  },
})

/**
 * The sheet has a Clear button while a value is set, because emptying its search box does not clear
 * the value. `clearLabel`, `searchLabel` and `closeLabel` translate its texts.
 *
 * @summary to take back a choice on a small screen
 */
export const ClearOnMobile = meta.story({
  name: "Clear On Mobile",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    items: cities,
    label: "City",
    placeholder: "Any city",
    defaultValue: "paris",
    sheetHeight: "full",
    className: "w-64",
    onValueChange: fn(),
  },
  play: async ({ canvas, userEvent, args }) => {
    const input = await canvas.findByRole("combobox", { name: "City" })
    await waitFor(() => expect(input).toHaveAttribute("readonly"))
    await userEvent.click(input)
    const sheet = await screen.findByRole("dialog", { name: "City" })
    await waitFor(() =>
      expect(sheet.getBoundingClientRect().height).toBe(window.innerHeight)
    )
    await userEvent.click(screen.getByRole("button", { name: "Clear" }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
    await expect(input).toHaveValue("")
    await expect(args.onValueChange).toHaveBeenLastCalledWith(null)
    await userEvent.click(input)
    // a full sheet leaves no backdrop to tap, so it shows the X button
    const close = await screen.findByRole("button", { name: "Close" })
    await expect(close.getBoundingClientRect().width).toBeGreaterThan(20)
    await expect(
      screen.queryByRole("button", { name: "Clear" })
    ).not.toBeInTheDocument()
    await userEvent.click(close)
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  },
})

/**
 * A disabled field shows its value and does not open the sheet.
 *
 * @summary when the value cannot change on a small screen
 */
export const DisabledOnMobile = meta.story({
  name: "Disabled On Mobile",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    items: cities,
    label: "City",
    defaultValue: "paris",
    disabled: true,
    className: "w-64",
  },
  play: async ({ canvas }) => {
    const input = await canvas.findByRole("combobox", { name: "City" })
    await waitFor(() => expect(input).toHaveAttribute("readonly"))
    await expect(input).toBeDisabled()
    await expect(input).toHaveValue("Paris")
    // `userEvent` refuses to touch a disabled field, so send the events themselves
    fireEvent.click(input)
    fireEvent.keyDown(input, { key: "ArrowDown" })
    await new Promise((resolve) => setTimeout(resolve, 100))
    await expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
  },
})

/**
 * The value stays when the window crosses 768px, such as when a tablet is turned.
 *
 * @summary when the screen size changes with a value picked
 */
export const Resize = meta.story({
  name: "Resize",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    items: cities,
    label: "City",
    className: "w-64",
    onValueChange: fn(),
  },
  play: async ({ canvas, userEvent, args }) => {
    const field = () => canvas.getByRole("combobox", { name: "City" })
    await waitFor(() => expect(field()).toHaveAttribute("readonly"))
    await userEvent.click(field())
    await userEvent.click(await screen.findByRole("option", { name: "Hanoi" }))
    await waitFor(() => expect(field()).toHaveValue("Hanoi"))
    const frame = window.frameElement as HTMLElement
    const { width, maxWidth } = frame.style
    try {
      frame.style.width = "1000px"
      frame.style.maxWidth = "none"
      await waitFor(() => expect(field()).not.toHaveAttribute("readonly"))
      await expect(field()).toHaveValue("Hanoi")
    } finally {
      frame.style.width = width
      frame.style.maxWidth = maxWidth
    }
    await waitFor(() => expect(field()).toHaveAttribute("readonly"))
    await expect(field()).toHaveValue("Hanoi")
    await expect(args.onValueChange).toHaveBeenCalledTimes(1)
  },
})

/**
 * The same server search as [Async Search](?path=/story/composed-comboboxfield--async-search): the
 * spinner and `emptyText` show inside the sheet, and the field keeps the label of the picked city.
 *
 * @summary for a server search on a small screen
 */
export const AsyncSearchOnMobile = meta.story({
  name: "Async Search On Mobile",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: { items: [] },
  render: AsyncSearch.input.render,
  play: async ({ canvas, userEvent }) => {
    const input = await canvas.findByRole("combobox", { name: "City" })
    await waitFor(() => expect(input).toHaveAttribute("readonly"))
    await userEvent.click(input)
    await userEvent.type(
      await screen.findByRole("combobox", { name: "Search" }),
      "ber"
    )
    await expect(
      await screen.findByRole("status", { name: "Loading" })
    ).toBeVisible()
    await waitFor(() => expect(screen.getAllByRole("option")).toHaveLength(1))
    await userEvent.click(screen.getByRole("option", { name: "Berlin" }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
    await userEvent.click(input)
    await userEvent.type(
      await screen.findByRole("combobox", { name: "Search" }),
      "zzz"
    )
    await expect(await screen.findByText("No city found.")).toBeVisible()
    await userEvent.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
    await expect(input).toHaveValue("Berlin")
  },
})

/**
 * Inside `FormField` the sheet takes the label of FormField as its heading.
 *
 * @summary inside a react-hook-form form on a small screen
 */
export const InFormFieldOnMobile = meta.story({
  name: "In Form Field On Mobile",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: { items: cities },
  render: () => <OfficeForm />,
  play: async ({ canvas, userEvent }) => {
    const input = await canvas.findByRole("combobox", { name: "City" })
    await waitFor(() => expect(input).toHaveAttribute("readonly"))
    await userEvent.click(canvas.getByRole("button", { name: "Save" }))
    await expect(await canvas.findByText("Choose a city.")).toBeInTheDocument()
    await waitFor(() => expect(input).toHaveFocus())
    await expect(input).toHaveAttribute("aria-invalid", "true")
    await userEvent.click(input)
    await screen.findByRole("dialog", { name: "City" })
    await userEvent.click(await screen.findByRole("option", { name: "Hanoi" }))
    await waitFor(() =>
      expect(canvas.queryByText("Choose a city.")).not.toBeInTheDocument()
    )
    await expect(input).toHaveValue("Hanoi")
  },
})

/**
 * Inside a `ResponsiveDialog` the field opens a second sheet on top. Escape or a swipe closes only that
 * one, and the text typed in the dialog stays.
 *
 * @summary in a form that is itself a sheet on small screens
 */
export const InDialogOnMobile = meta.story({
  name: "In Dialog On Mobile",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: { items: cities },
  render: () => (
    <ResponsiveDialog title="New office" trigger={<Button>New office</Button>}>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="new-office-name">Name</FieldLabel>
          <Input id="new-office-name" />
        </Field>
        <ComboboxField items={cities} label="City" placeholder="Pick a city" />
        <MultiSelect items={cities} label="Also serves" />
        <DatePickerField label="Opens on" defaultValue="2026-01-15" />
      </FieldGroup>
    </ResponsiveDialog>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "New office" }))
    const dialog = await screen.findByRole("dialog", { name: "New office" })
    const name = within(dialog).getByLabelText("Name")
    await userEvent.type(name, "North")
    const city = within(dialog).getByRole("combobox", { name: "City" })
    const { width, height } = dialog.getBoundingClientRect()
    await userEvent.click(city)
    await screen.findByRole("dialog", { name: "City" })
    // the sheet on top dims this one, which keeps its size and content
    await new Promise((resolve) => setTimeout(resolve, 600))
    const overlays = document.querySelectorAll("[data-slot=drawer-overlay]")
    await expect(overlays).toHaveLength(2)
    await expect(overlays[1]).toBeVisible()
    await expect(
      dialog.compareDocumentPosition(overlays[1]) &
        Node.DOCUMENT_POSITION_FOLLOWING
    ).toBeTruthy()
    await expect(dialog.getBoundingClientRect().width).toBeCloseTo(width, 0)
    await expect(dialog.getBoundingClientRect().height).toBeCloseTo(height, 0)
    await expect(
      dialog.querySelector("[data-slot=drawer-content]")
    ).toHaveStyle({ opacity: "1" })
    await userEvent.keyboard("{Escape}")
    await waitFor(() =>
      expect(
        screen.queryByRole("dialog", { name: "City" })
      ).not.toBeInTheDocument()
    )
    await expect(dialog).toBeVisible()
    await userEvent.click(city)
    await userEvent.click(await screen.findByRole("option", { name: "Hanoi" }))
    await waitFor(() => expect(city).toHaveValue("Hanoi"))
    await userEvent.click(
      within(dialog).getByRole("button", { name: "Opens on" })
    )
    await userEvent.click(
      await screen.findByRole("button", { name: /January 20th/ })
    )
    await waitFor(() =>
      expect(
        screen.queryByRole("dialog", { name: "Opens on" })
      ).not.toBeInTheDocument()
    )
    await expect(dialog).toBeVisible()
    await expect(name).toHaveValue("North")
  },
})

/**
 * Chrome on Android cannot focus without scrolling, so Base UI leaves focus on `<body>` after a tap
 * outside the sheet; the field takes it back, and `onBlur` runs when the user leaves.
 *
 * @summary focus after closing on Android
 */
export const FocusAfterOutsidePress = meta.story({
  name: "Focus After Outside Press",
  // replaces `focus` for the whole page, and the docs page runs all stories at once
  tags: ["!autodocs"],
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    items: cities,
    label: "City",
    className: "w-64",
    onBlur: fn(),
  },
  beforeEach() {
    const focus = HTMLElement.prototype.focus
    HTMLElement.prototype.focus = function () {
      focus.call(this)
    }
    return () => {
      HTMLElement.prototype.focus = focus
    }
  },
  play: async ({ canvas, userEvent, args }) => {
    // the first render is the desktop one
    await waitFor(() => expect(window.innerWidth).toBeLessThan(768))
    const field = await canvas.findByRole("combobox", { name: "City" })
    await waitFor(() => expect(field).toHaveAttribute("readonly"))
    field.focus()
    await userEvent.keyboard("{ArrowUp}")
    await waitFor(() =>
      expect(screen.getByRole("combobox", { name: "Search" })).toHaveFocus()
    )
    await expect(args.onBlur).not.toHaveBeenCalled()
    await userEvent.click(document.elementFromPoint(5, 5)!)
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
    await waitFor(() => expect(field).toHaveFocus())
    await userEvent.tab()
    await expect(args.onBlur).toHaveBeenCalledTimes(1)
  },
})

/**
 * A controlled field stays controlled: `value={undefined}` shows it empty, and a pick the parent
 * does not accept never appears.
 *
 * @summary resetting a controlled field
 */
export const ControlledReset = meta.story({
  name: "Controlled Reset",
  args: { items: cities, label: "City", className: "w-64" },
  render: function Render(args) {
    const [value, setValue] = useState<string | null | undefined>("paris")
    return (
      <div className="grid gap-4">
        <ComboboxField {...args} value={value} />
        <Button onClick={() => setValue(undefined)}>Reset</Button>
      </div>
    )
  },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("combobox", { name: "City" })
    await userEvent.click(input)
    // no `onValueChange`, so the pick is refused
    await userEvent.click(await screen.findByRole("option", { name: "London" }))
    await expect(input).toHaveValue("Paris")
    await userEvent.click(canvas.getByRole("button", { name: "Reset" }))
    await waitFor(() => expect(input).toHaveValue(""))
  },
})
