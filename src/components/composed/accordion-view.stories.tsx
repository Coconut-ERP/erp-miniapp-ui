import preview from "../../../.storybook/preview"
import { useState } from "react"
import { expect, fn, waitFor } from "storybook/test"
import { AccordionView, type AccordionViewItem } from "./accordion-view"

/**
 * AccordionView renders an Accordion from an `items` list, so each heading and its content are
 * declared once. One section is open at a time (`null` when all are closed); with `multiple` the
 * value is a list.
 * Use when the sections come from data, such as an FAQ; for custom layouts use [Accordion](?path=/docs/ui-accordion--docs).
 *
 * @summary an accordion built from an items list, single or multiple open sections
 */
const meta = preview.meta({
  title: "Composed/AccordionView",
  component: AccordionView,
})

export default meta

const faq: AccordionViewItem[] = [
  {
    value: "refunds",
    label: "Can I get a refund?",
    content: "Yes, within 30 days of purchase.",
  },
  {
    value: "seats",
    label: "Can I add seats later?",
    content: "Add seats any time from Billing.",
  },
  {
    value: "sso",
    label: "Do you support SSO?",
    content: "On the Enterprise plan.",
    disabled: true,
  },
]

/**
 * Opening a section closes the one open before; a `disabled` section cannot be opened.
 *
 * @summary for an FAQ or settings sections, one open at a time
 */
export const Default = meta.story({
  name: "Default",
  args: { items: faq, defaultValue: "refunds", className: "w-80" },
  play: async ({ canvas, userEvent }) => {
    await expect(
      canvas.getByText("Yes, within 30 days of purchase.")
    ).toBeVisible()
    await expect(
      canvas.getByRole("button", { name: "Do you support SSO?" })
    ).toBeDisabled()
    await userEvent.click(
      canvas.getByRole("button", { name: "Can I add seats later?" })
    )
    await waitFor(() =>
      expect(canvas.getByText("Add seats any time from Billing.")).toBeVisible()
    )
    await waitFor(() =>
      expect(
        canvas.getByRole("button", { name: "Can I get a refund?" })
      ).toHaveAttribute("aria-expanded", "false")
    )
  },
})

/**
 * `multiple` keeps several sections open; `value` and `onValueChange` then use a list.
 *
 * @summary for comparing several sections at once
 */
export const Multiple = meta.story({
  name: "Multiple",
  args: { items: faq, multiple: true, className: "w-80", onValueChange: fn() },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Can I get a refund?" })
    )
    await userEvent.click(
      canvas.getByRole("button", { name: "Can I add seats later?" })
    )
    await waitFor(() =>
      expect(canvas.getByText("Add seats any time from Billing.")).toBeVisible()
    )
    await expect(
      canvas.getByText("Yes, within 30 days of purchase.")
    ).toBeVisible()
    await expect(args.onValueChange).toHaveBeenLastCalledWith([
      "refunds",
      "seats",
    ])
  },
})

/**
 * The parent owns the open section through `value` and `onValueChange`; closing it reports `null`.
 *
 * @summary when the parent owns the open section
 */
export const Controlled = meta.story({
  name: "Controlled",
  args: { items: faq, className: "w-80", onValueChange: fn() },
  render: function ControlledRender(args) {
    const [open, setOpen] = useState<string | null>("seats")
    return (
      <div className="flex flex-col gap-2">
        <AccordionView
          items={args.items}
          className={args.className}
          value={open}
          onValueChange={(value) => {
            setOpen(value)
            ;(
              args.onValueChange as ((value: string | null) => void) | undefined
            )?.(value)
          }}
        />
        <p className="text-sm text-muted-foreground">Open: {open ?? "none"}</p>
      </div>
    )
  },
  play: async ({ canvas, userEvent, args }) => {
    await expect(
      canvas.getByText("Add seats any time from Billing.")
    ).toBeVisible()
    await userEvent.click(
      canvas.getByRole("button", { name: "Can I add seats later?" })
    )
    await waitFor(() =>
      expect(canvas.getByText("Open: none")).toBeInTheDocument()
    )
    await expect(args.onValueChange).toHaveBeenLastCalledWith(null)
    await userEvent.click(
      canvas.getByRole("button", { name: "Can I get a refund?" })
    )
    await waitFor(() =>
      expect(canvas.getByText("Open: refunds")).toBeInTheDocument()
    )
  },
})

/**
 * Every section is `disabled`, such as while the content loads.
 *
 * @summary when no section can be opened right now
 */
export const Disabled = meta.story({
  name: "Disabled",
  args: {
    items: [
      {
        value: "refunds",
        label: "Can I get a refund?",
        content: "Yes, within 30 days of purchase.",
        disabled: true,
      },
      {
        value: "seats",
        label: "Can I add seats later?",
        content: "Add seats any time from Billing.",
        disabled: true,
      },
    ],
    className: "w-80",
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("button", { name: "Can I get a refund?" })
    ).toBeDisabled()
  },
})
