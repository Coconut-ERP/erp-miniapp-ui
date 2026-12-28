import preview from "../../../.storybook/preview"
import { zodResolver } from "@hookform/resolvers/zod"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { expect, fn, mocked, screen, waitFor, fireEvent } from "storybook/test"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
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
 * `onBlur` is called when focus leaves the field, not when the list opens, so a form with
 * `mode: "onBlur"` does not show an error before the user has picked.
 *
 * @summary for validation on blur
 */
export const BlurEvent = meta.story({
  name: "Blur Event",
  args: {
    items: roles,
    label: "Role",
    placeholder: "Select a role",
    className: "w-64",
    onBlur: fn(),
  },
  render: (args) => (
    <div className="grid gap-4">
      <SelectField {...args} />
      <Input aria-label="Note" placeholder="Note" className="w-64" />
    </div>
  ),
  play: async ({ canvas, userEvent, args }) => {
    const trigger = canvas.getByRole("combobox", { name: "Role" })
    await userEvent.click(trigger)
    const option = await screen.findByRole("option", { name: "Editor" })
    await waitFor(() => expect(option).toBeVisible())
    await userEvent.click(option)
    await waitFor(() => expect(trigger).toHaveFocus())
    await expect(args.onBlur).not.toHaveBeenCalled()
    await userEvent.tab()
    await expect(args.onBlur).toHaveBeenCalledOnce()
    // leaving straight from the open list counts too
    await userEvent.click(trigger)
    const list = await screen.findByRole("listbox")
    await waitFor(() =>
      expect(list).toContainElement(document.activeElement as HTMLElement)
    )
    await userEvent.tab()
    await waitFor(() => expect(args.onBlur).toHaveBeenCalledTimes(2))
    await waitFor(() =>
      expect(screen.queryByRole("listbox")).not.toBeInTheDocument()
    )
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
  args: { items: roles },
  render: () => <RoleForm />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("combobox", { name: "Role" }))
    const popup = (await screen.findByRole("listbox")).closest(
      "[data-slot=select-content]"
    )!
    await expect(
      popup.querySelector("[data-slot=bottom-sheet-header]")
    ).toHaveTextContent("Role")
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
    // a full sheet leaves no backdrop to tap, so it shows the X button
    await userEvent.click(screen.getByRole("button", { name: "Close" }))
    await waitFor(() =>
      expect(screen.queryByRole("listbox")).not.toBeInTheDocument()
    )
    const trigger = canvas.getByRole("combobox", { name: "Role" })
    await expect(trigger).toHaveFocus()
    await expect(trigger).toHaveTextContent("Select a role")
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
    items: roles,
    label: "Role",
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
    const field = await canvas.findByRole("combobox", { name: "Role" })
    await userEvent.click(field)
    await screen.findByRole("option", { name: "Editor" })
    await expect(args.onBlur).not.toHaveBeenCalled()
    await userEvent.click(document.elementFromPoint(5, 5)!)
    await waitFor(() =>
      expect(screen.queryByRole("listbox")).not.toBeInTheDocument()
    )
    await waitFor(() => expect(field).toHaveFocus())
    // the synthetic press may itself move focus off the trigger before it comes back
    mocked(args.onBlur!).mockClear()
    // nothing else in this story can take focus
    field.blur()
    await expect(args.onBlur).toHaveBeenCalledTimes(1)
  },
})

/**
 * A CSS height in `sheetHeight` fixes the height of the sheet; a long list scrolls inside it.
 *
 * @summary a sheet of a set height
 */
export const SheetHeightOnMobile = meta.story({
  name: "Sheet Height On Mobile",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    items: roles,
    label: "Role",
    sheetHeight: "60dvh",
    className: "w-64",
  },
  play: async ({ canvas, userEvent }) => {
    await waitFor(() => expect(window.innerWidth).toBeLessThan(768))
    await userEvent.click(canvas.getByRole("combobox", { name: "Role" }))
    const option = await screen.findByRole("option", { name: "Editor" })
    const popup = option.closest("[data-slot=select-content]")!
    await waitFor(() => {
      const box = popup.getBoundingClientRect()
      expect(Math.abs(box.height - window.innerHeight * 0.6)).toBeLessThan(1)
      expect(Math.abs(box.bottom - window.innerHeight)).toBeLessThan(1)
    })
  },
})

/**
 * A swipe down closes the sheet only from the top of its list: further down it scrolls the list. A shaky
 * tap still picks.
 *
 * @summary swiping a long list
 */
export const SwipeOnMobile = meta.story({
  name: "Swipe On Mobile",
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
    await waitFor(() => expect(window.innerWidth).toBeLessThan(768))
    const trigger = canvas.getByRole("combobox", { name: "Warehouse" })
    await userEvent.click(trigger)
    const option = await screen.findByRole("option", { name: "Warehouse 30" })
    const list = screen.getByRole("listbox")
    const popup = list.closest("[data-slot=select-content]")!
    await waitFor(() =>
      expect(
        Math.abs(popup.getBoundingClientRect().bottom - window.innerHeight)
      ).toBeLessThan(1)
    )
    // returns whether the browser may still act on each move: scroll, or send the click of a tap
    const swipe = async (target: Element, distances: number[]) => {
      const fire = (type: string, y: number) => {
        const touch = new Touch({
          identifier: 1,
          target,
          clientX: 100,
          clientY: y,
        })
        return target.dispatchEvent(
          new TouchEvent(type, {
            bubbles: true,
            cancelable: true,
            touches: type === "touchend" ? [] : [touch],
            changedTouches: [touch],
          })
        )
      }
      fire("touchstart", 100)
      const allowed = []
      for (const distance of distances) {
        await new Promise((resolve) => setTimeout(resolve, 30))
        allowed.push(fire("touchmove", 100 + distance))
      }
      fire("touchend", 100 + distances[distances.length - 1])
      return allowed
    }
    await expect(list.scrollTop).toBeGreaterThan(0)
    await expect(await swipe(option, [20, 250, 500])).toEqual([
      true,
      true,
      true,
    ])
    await expect(popup).toHaveAttribute("data-open")

    list.scrollTop = 0
    const first = screen.getByRole("option", { name: "Warehouse 1" })
    await expect(await swipe(first, [2, 4])).toEqual([true, true])
    await expect(popup).toHaveAttribute("data-open")
    await swipe(first, [20, 250, 500])
    await waitFor(() =>
      expect(screen.queryByRole("listbox")).not.toBeInTheDocument()
    )
    await expect(trigger).toHaveTextContent("Warehouse 30")
  },
})

/**
 * A sheet that leaves a backdrop to tap has its X button for screen readers and keyboards only: it
 * shows when focus reaches it.
 *
 * @summary closing without a swipe
 */
export const CloseButtonOnMobile = meta.story({
  name: "Close Button On Mobile",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    items: roles,
    label: "Role",
    closeLabel: "Dismiss",
    className: "w-64",
  },
  play: async ({ canvas, userEvent }) => {
    await waitFor(() => expect(window.innerWidth).toBeLessThan(768))
    const trigger = canvas.getByRole("combobox", { name: "Role" })
    await userEvent.click(trigger)
    const close = await screen.findByRole("button", { name: "Dismiss" })
    await expect(close.getBoundingClientRect().width).toBeLessThanOrEqual(1)
    await userEvent.click(close)
    await waitFor(() =>
      expect(screen.queryByRole("listbox")).not.toBeInTheDocument()
    )
    await waitFor(() => expect(trigger).toHaveFocus())
  },
})
