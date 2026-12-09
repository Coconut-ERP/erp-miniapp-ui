import preview from "../../../.storybook/preview"
import { useState } from "react"
import { expect, fn, waitFor } from "storybook/test"
import { TabsView, type TabsViewItem } from "./tabs-view"

/**
 * TabsView renders Tabs from an `items` list, so each tab and its panel are declared once. Give an
 * item `content` for its panel; when no item has `content` only the tab list renders, for tabs that
 * switch state or a URL param while the page renders the view itself.
 * Use when the tabs come from data; for custom layouts use [Tabs](?path=/docs/ui-tabs--docs).
 *
 * @summary tabs built from an items list, with or without panels
 */
const meta = preview.meta({
  title: "Composed/TabsView",
  component: TabsView,
})

export default meta

const settings: TabsViewItem[] = [
  {
    value: "account",
    label: "Account",
    content: "Change your name and email.",
  },
  { value: "password", label: "Password", content: "Change your password." },
  {
    value: "billing",
    label: "Billing",
    content: "Plan and invoices.",
    disabled: true,
  },
]

/**
 * Each item shows its `content` when active; the first enabled tab is active by default and a
 * `disabled` item cannot be picked.
 *
 * @summary for views of related content in one place
 */
export const Default = meta.story({
  name: "Default",
  args: { items: settings, className: "w-80" },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByText("Change your name and email.")).toBeVisible()
    await expect(canvas.getByRole("tab", { name: "Billing" })).toHaveAttribute(
      "aria-disabled",
      "true"
    )
    await userEvent.click(canvas.getByRole("tab", { name: "Password" }))
    await waitFor(() =>
      expect(canvas.getByText("Change your password.")).toBeVisible()
    )
    await expect(canvas.getByRole("tab", { name: "Password" })).toHaveAttribute(
      "aria-selected",
      "true"
    )
  },
})

const ranges: TabsViewItem[] = [
  { value: "7d", label: "7 days" },
  { value: "30d", label: "30 days" },
  { value: "90d", label: "90 days" },
]

/**
 * Items without `content` render only the tab list, here a date-range switch above a chart the
 * page renders; `variant="line"` underlines the active tab.
 *
 * @summary when the tabs only switch state or a URL param
 */
export const TriggerOnly = meta.story({
  name: "Trigger Only",
  args: {
    items: ranges,
    defaultValue: "30d",
    variant: "line",
    onValueChange: fn(),
  },
  play: async ({ canvas, userEvent, args }) => {
    await expect(canvas.queryByRole("tabpanel")).not.toBeInTheDocument()
    await expect(canvas.getByRole("tab", { name: "30 days" })).toHaveAttribute(
      "aria-selected",
      "true"
    )
    await userEvent.click(canvas.getByRole("tab", { name: "90 days" }))
    await expect(args.onValueChange).toHaveBeenCalledWith("90d")
  },
})

/**
 * The parent owns the active tab through `value` and `onValueChange`, such as one synced to the URL.
 *
 * @summary when the parent owns the active tab
 */
export const Controlled = meta.story({
  name: "Controlled",
  args: { items: settings, className: "w-80", onValueChange: fn() },
  render: function ControlledRender(args) {
    const [tab, setTab] = useState("password")
    return (
      <div className="flex flex-col gap-2">
        <TabsView
          {...args}
          value={tab}
          onValueChange={(value) => {
            setTab(value)
            args.onValueChange?.(value)
          }}
        />
        <p className="text-sm text-muted-foreground">Active: {tab}</p>
      </div>
    )
  },
  play: async ({ canvas, userEvent, args }) => {
    await expect(canvas.getByText("Change your password.")).toBeVisible()
    await expect(args.onValueChange).not.toHaveBeenCalled()
    await userEvent.click(canvas.getByRole("tab", { name: "Account" }))
    await waitFor(() =>
      expect(canvas.getByText("Active: account")).toBeInTheDocument()
    )
    await expect(args.onValueChange).toHaveBeenCalledWith("account")
  },
})
