import preview from "../../../.storybook/preview"
import { expect, fn, waitFor } from "storybook/test"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

/**
 * Accordion is a vertical list of headings that each expand a section, such as an FAQ or the groups of a
 * long settings form. It saves space when users need only some sections. For one show/hide region use
 * [Collapsible](?path=/docs/ui-collapsible--docs); to switch between views where exactly one is shown use
 * [Tabs](?path=/docs/ui-tabs--docs).
 *
 * @summary a list of headings that each expand a section, such as an FAQ
 */
const meta = preview.meta({
  title: "UI/Accordion",
  component: Accordion,
  subcomponents: { AccordionItem, AccordionTrigger, AccordionContent },
})

/**
 * An FAQ where opening one answer closes the other. `onValueChange` reports the open items.
 *
 * @summary for FAQs where reading one answer at a time keeps the page short
 */
export const Default = meta.story({
  name: "Default",
  args: { onValueChange: fn() },
  render: (args) => (
    <Accordion {...args} className="w-80">
      <AccordionItem value="refunds">
        <AccordionTrigger>Can I get a refund?</AccordionTrigger>
        <AccordionContent>Yes, within 30 days of purchase.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="seats">
        <AccordionTrigger>Can I add more seats?</AccordionTrigger>
        <AccordionContent>
          Add seats any time from the billing page.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
  play: async ({ canvas, userEvent, args }) => {
    const refunds = canvas.getByRole("button", { name: "Can I get a refund?" })
    const seats = canvas.getByRole("button", { name: "Can I add more seats?" })
    await userEvent.click(refunds)
    await expect(refunds).toHaveAttribute("aria-expanded", "true")
    await waitFor(() =>
      expect(canvas.getByText("Yes, within 30 days of purchase.")).toBeVisible()
    )
    await userEvent.click(seats)
    await expect(seats).toHaveAttribute("aria-expanded", "true")
    await expect(refunds).toHaveAttribute("aria-expanded", "false")
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      ["seats"],
      expect.anything()
    )
  },
})

/**
 * `multiple` lets users keep several sections open, for comparing answers or filling several form groups.
 *
 * @summary when users compare answers or fill several sections side by side
 */
export const Multiple = meta.story({
  name: "Multiple",
  render: (args) => (
    <Accordion {...args} multiple className="w-80">
      <AccordionItem value="shipping">
        <AccordionTrigger>Shipping</AccordionTrigger>
        <AccordionContent>Ships in 2–3 business days.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="returns">
        <AccordionTrigger>Returns</AccordionTrigger>
        <AccordionContent>Free returns within 30 days.</AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
  play: async ({ canvas, userEvent }) => {
    const shipping = canvas.getByRole("button", { name: "Shipping" })
    const returns = canvas.getByRole("button", { name: "Returns" })
    await userEvent.click(shipping)
    await userEvent.click(returns)
    await expect(shipping).toHaveAttribute("aria-expanded", "true")
    await expect(returns).toHaveAttribute("aria-expanded", "true")
  },
})

/**
 * Open the most relevant section on load with `defaultValue`, such as the answer the user came for.
 *
 * @summary when one section is what most users came for, such as the top question
 */
export const DefaultOpen = meta.story({
  name: "Default Open",
  render: (args) => (
    <Accordion {...args} defaultValue={["plan"]} className="w-80">
      <AccordionItem value="plan">
        <AccordionTrigger>Which plan am I on?</AccordionTrigger>
        <AccordionContent>You are on the Pro plan.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="cancel">
        <AccordionTrigger>How do I cancel?</AccordionTrigger>
        <AccordionContent>Cancel from the billing page.</AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("button", { name: "Which plan am I on?" })
    ).toHaveAttribute("aria-expanded", "true")
  },
})

/**
 * Keep a section that does not apply visible but `disabled`, such as options of a plan the user lacks.
 *
 * @summary when a section does not apply, such as options locked by plan or role
 */
export const Disabled = meta.story({
  name: "Disabled",
  render: (args) => (
    <Accordion {...args} className="w-80">
      <AccordionItem value="general">
        <AccordionTrigger>General</AccordionTrigger>
        <AccordionContent>Name, language and time zone.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="sso" disabled>
        <AccordionTrigger>Single sign-on</AccordionTrigger>
        <AccordionContent>Available on the Enterprise plan.</AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole("button", { name: "Single sign-on" })
    await expect(trigger).toBeDisabled()
    await expect(trigger).toHaveAttribute("data-disabled")
    await expect(Number(getComputedStyle(trigger).opacity)).toBeLessThan(1)
  },
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
