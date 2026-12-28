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

/**
 * On screens below 768px the field opens a bottom sheet with a search box and the list. It stays open
 * while the user picks; the Done button, a swipe down or a tap outside closes it.
 *
 * @summary on small screens, where the list opens as a bottom sheet
 */
export const Mobile = meta.story({
  name: "Mobile",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    items: labels,
    label: "Labels",
    placeholder: "Add label",
    className: "w-80",
    onBlur: fn(),
    onValueChange: fn(),
  },
  play: async ({ canvas, userEvent, args }) => {
    const input = await canvas.findByRole("combobox", { name: "Labels" })
    await waitFor(() => expect(input).toHaveAttribute("readonly"))
    await userEvent.pointer({ keys: "[TouchA]", target: input })
    const sheet = await screen.findByRole("dialog", { name: "Labels" })
    await waitFor(() => {
      const box = sheet.getBoundingClientRect()
      expect(Math.abs(box.bottom - window.innerHeight)).toBeLessThan(1)
      expect(Math.abs(box.height - window.innerHeight * 0.85)).toBeLessThan(1)
    })
    await userEvent.click(screen.getByRole("option", { name: "Bug" }))
    const search = screen.getByRole("combobox", { name: "Search" })
    await userEvent.type(search, "doc")
    await waitFor(() => expect(screen.getAllByRole("option")).toHaveLength(1))
    await userEvent.click(screen.getByRole("option", { name: "Docs" }))
    await waitFor(() => expect(search).toHaveValue(""))
    await expect(sheet).toBeVisible()
    await expect(args.onValueChange).toHaveBeenLastCalledWith(["bug", "docs"])
    await expect(args.onBlur).not.toHaveBeenCalled()

    await userEvent.click(screen.getByRole("button", { name: "Done" }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
    await expect(input).toHaveFocus()
    // removing a chip does not open the sheet
    await userEvent.click(canvas.getByRole("button", { name: "Remove Bug" }))
    await waitFor(() =>
      expect(args.onValueChange).toHaveBeenLastCalledWith(["docs"])
    )
    await expect(canvas.queryByText("Bug")).not.toBeInTheDocument()
    await expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
  },
})

/**
 * Many chips wrap and the field grows with them. Clear in the sheet removes them all at once.
 *
 * @summary with many values on a small screen
 */
export const ManyChipsOnMobile = meta.story({
  name: "Many Chips On Mobile",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    items: Array.from({ length: 10 }, (_, i) => ({
      value: `w${i + 1}`,
      label: `Warehouse ${i + 1}`,
    })),
    label: "Warehouses",
    defaultValue: Array.from({ length: 10 }, (_, i) => `w${i + 1}`),
    className: "w-72",
    onValueChange: fn(),
  },
  play: async ({ canvas, userEvent, args }) => {
    const input = await canvas.findByRole("combobox", { name: "Warehouses" })
    await waitFor(() => expect(input).toHaveAttribute("readonly"))
    const box = input.closest("[data-slot=combobox-chips]")!
    await expect(box.scrollWidth).toBeLessThanOrEqual(box.clientWidth)
    await userEvent.click(input)
    const sheet = await screen.findByRole("dialog", { name: "Warehouses" })
    await userEvent.click(await screen.findByRole("button", { name: "Clear" }))
    await expect(args.onValueChange).toHaveBeenLastCalledWith([])
    await expect(sheet).toBeVisible()
    await waitFor(() =>
      expect(
        screen.queryByRole("button", { name: "Clear" })
      ).not.toBeInTheDocument()
    )
    await waitFor(() =>
      expect(sheet.contains(document.activeElement)).toBe(true)
    )
    await userEvent.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
    await expect(canvas.queryByText("Warehouse 1")).not.toBeInTheDocument()
  },
})

/**
 * `sheetHeight="full"` gives the list the whole screen and adds an X button, as on every full sheet.
 * `searchLabel`, `clearLabel`, `doneLabel`, `closeLabel` and `removeLabel` translate the texts.
 *
 * @summary for a long list on mobile, or an app in another language
 */
export const TranslatedFullHeightOnMobile = meta.story({
  name: "Translated Full Height On Mobile",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    items: [
      { value: "north", label: "Kho Bắc" },
      { value: "south", label: "Kho Nam" },
    ],
    label: "Kho hàng",
    placeholder: "Chọn kho",
    emptyText: "Không có kết quả.",
    defaultValue: ["north"],
    sheetHeight: "full",
    searchLabel: "Tìm kiếm",
    clearLabel: "Xóa",
    doneLabel: "Xong",
    closeLabel: "Đóng",
    removeLabel: (label: string) => `Bỏ ${label}`,
    className: "w-72",
  },
  play: async ({ canvas, userEvent }) => {
    const input = await canvas.findByRole("combobox", { name: "Kho hàng" })
    await waitFor(() => expect(input).toHaveAttribute("readonly"))
    await expect(
      canvas.getByRole("button", { name: "Bỏ Kho Bắc" })
    ).toBeInTheDocument()
    await userEvent.click(input)
    const sheet = await screen.findByRole("dialog", { name: "Kho hàng" })
    await waitFor(() =>
      expect(sheet.getBoundingClientRect().height).toBe(window.innerHeight)
    )
    await expect(screen.getByRole("button", { name: "Xóa" })).toBeVisible()
    await expect(screen.getByRole("button", { name: "Xong" })).toBeVisible()
    await userEvent.click(screen.getByRole("button", { name: "Đóng" }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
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
    items: labels,
    label: "Labels",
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
    const field = await canvas.findByRole("combobox", { name: "Labels" })
    await waitFor(() => expect(field).toHaveAttribute("readonly"))
    field.focus()
    await userEvent.keyboard("{ArrowDown}")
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
 * Clear, the heading and the X share one row: a long heading wraps and a long `clearLabel` is cut.
 * A long `doneLabel` wraps.
 * `sheetTitle` names the sheet.
 *
 * @summary long texts in the sheet
 */
export const LongHeadingOnMobile = meta.story({
  name: "Long Heading On Mobile",
  globals: { viewport: { value: "mobile1", isRotated: false } },
  args: {
    items: [{ value: "north", label: "Kho Bắc" }],
    label: "Kho hàng",
    sheetTitle:
      "Chọn các kho hàng nhận phiếu chuyển kho nội bộ trong tháng này",
    defaultValue: ["north"],
    sheetHeight: "full",
    clearLabel: "Xóa toàn bộ lựa chọn đã chọn",
    doneLabel: "Áp dụng các kho hàng đã chọn cho toàn bộ phiếu chuyển kho",
    closeLabel: "Đóng",
    className: "w-64",
  },
  play: async ({ canvas, userEvent }) => {
    const input = await canvas.findByRole("combobox", { name: "Kho hàng" })
    await waitFor(() => expect(input).toHaveAttribute("readonly"))
    await userEvent.click(input)
    await screen.findByRole("dialog", {
      name: "Chọn các kho hàng nhận phiếu chuyển kho nội bộ trong tháng này",
    })
    const clear = screen
      .getByRole("button", { name: "Xóa toàn bộ lựa chọn đã chọn" })
      .getBoundingClientRect()
    const title = screen.getByText(/^Chọn các kho hàng/).getBoundingClientRect()
    const close = screen
      .getByRole("button", { name: "Đóng" })
      .getBoundingClientRect()
    await expect(clear.right).toBeLessThanOrEqual(title.left)
    await expect(title.right).toBeLessThanOrEqual(close.left)
    await expect(clear.width).toBeLessThanOrEqual(window.innerWidth * 0.4 + 1)
    const done = screen.getByRole("button", { name: /^Áp dụng/ })
    await expect(done.scrollWidth).toBeLessThanOrEqual(done.clientWidth)
  },
})
