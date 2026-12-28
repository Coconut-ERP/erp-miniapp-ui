import preview from "../../../.storybook/preview"
import { useState } from "react"
import { expect, fn, screen, waitFor } from "storybook/test"
import {
  BellIcon,
  CreditCardIcon,
  GlobeIcon,
  LockIcon,
  PaletteIcon,
  SettingsIcon,
  UsersIcon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { Switch } from "@/components/ui/switch"
import { SectionDialog } from "./section-dialog"

/**
 * SectionDialog is a dialog whose body is a side nav of `items` and the panel of the selected
 * one. The selection is `value` / `defaultValue` / `onValueChange`; the dialog opens from `trigger`
 * or through `open` / `defaultOpen` / `onOpenChange`. Below 768px it is a full-height bottom
 * sheet with an X and swipe down to close; it shows the list of sections, then the picked one with
 * a back button.
 * Use when one dialog holds several related pages, such as settings; for custom layouts use [Dialog](?path=/docs/ui-dialog--docs).
 *
 * @summary a dialog split into sections by a side nav, such as settings
 */
const meta = preview.meta({
  title: "Composed/SectionDialog",
  // element and function props: an object control would dump their source
  argTypes: {
    items: { control: false },
    trigger: { control: false },
    title: { control: false },
    description: { control: false },
  },
  component: SectionDialog,
  // A fixed desktop width keeps the side nav (it becomes a list below 768px).
  globals: { viewport: { value: "desktop", isRotated: false } },
  // each story in its own iframe on the Docs page: open dialogs otherwise all portal over the page
  parameters: { docs: { story: { inline: false, height: "600px" } } },
})

export default meta

const items = [
  {
    value: "general",
    label: "General",
    icon: <SettingsIcon />,
    content: <p>Company name, address and fiscal year.</p>,
  },
  {
    value: "billing",
    label: "Billing",
    icon: <CreditCardIcon />,
    content: <p>Plan, payment method and invoices.</p>,
  },
  {
    value: "team",
    label: "Team",
    icon: <UsersIcon />,
    content: <p>Members, roles and pending invites.</p>,
  },
]

const openDialog = async () => {
  const dialog = await screen.findByRole("dialog")
  await waitFor(() => expect(dialog).toBeVisible())
  return dialog
}

/**
 * The `trigger` opens the dialog on the first section; a nav entry switches the panel.
 *
 * @summary to open sections from a button
 */
export const Default = meta.story({
  name: "Default",
  args: {
    trigger: <Button variant="outline">Company settings</Button>,
    title: "Company settings",
    description: "Changes apply to every member of the company.",
    items,
  },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Company settings" })
    await userEvent.click(trigger)
    await openDialog()
    await expect(
      screen.getByText("Company name, address and fiscal year.")
    ).toBeVisible()
    const billing = screen.getByRole("tab", { name: "Billing" })
    await userEvent.click(billing)
    await expect(
      await screen.findByText("Plan, payment method and invoices.")
    ).toBeVisible()
    await expect(billing).toHaveAttribute("aria-selected", "true")
    await expect(billing).toHaveFocus()
    await waitFor(() =>
      expect(screen.getByRole("tabpanel")).toHaveAccessibleName("Billing")
    )
    await expect(
      screen.queryByText("Company name, address and fiscal year.")
    ).not.toBeInTheDocument()
    // arrow keys move focus between sections; Enter opens the focused one
    await userEvent.keyboard("{ArrowDown}{Enter}")
    await expect(screen.getByRole("tab", { name: "Team" })).toHaveFocus()
    await expect(
      await screen.findByText("Members, roles and pending invites.")
    ).toBeVisible()
    // the close button and Escape both close it; focus goes back to the trigger
    await userEvent.click(screen.getByRole("button", { name: "Close" }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
    await userEvent.click(trigger)
    await openDialog()
    await userEvent.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
    await waitFor(() => expect(trigger).toHaveFocus())
  },
})

/**
 * The parent owns the section through `value` / `onValueChange`, such as to sync it with a URL
 * param.
 *
 * @summary when the parent owns the selected section
 */
export const Controlled = meta.story({
  name: "Controlled",
  args: {
    title: "Company settings",
    items,
    defaultOpen: true,
    onValueChange: fn(),
  },
  render: function ControlledRender(args) {
    const [value, setValue] = useState("billing")
    return (
      <SectionDialog
        {...args}
        value={value}
        onValueChange={(next) => {
          setValue(next)
          args.onValueChange?.(next)
        }}
      />
    )
  },
  play: async ({ userEvent, args }) => {
    await openDialog()
    await expect(
      screen.getByText("Plan, payment method and invoices.")
    ).toBeVisible()
    await userEvent.click(screen.getByRole("tab", { name: "Team" }))
    await expect(args.onValueChange).toHaveBeenCalledWith("team")
    await expect(
      await screen.findByText("Members, roles and pending invites.")
    ).toBeVisible()
  },
})

/**
 * `defaultOpen` shows the dialog on first render and `defaultValue` picks its first section, such
 * as when a link deep-links into one section.
 *
 * @summary when the dialog starts open on a given section
 */
export const DefaultOpen = meta.story({
  name: "Default Open",
  args: {
    title: "Company settings",
    items,
    defaultOpen: true,
    defaultValue: "team",
  },
  play: async () => {
    await openDialog()
    await expect(
      screen.getByText("Members, roles and pending invites.")
    ).toBeVisible()
    await expect(screen.getByRole("tab", { name: "Team" })).toHaveAttribute(
      "aria-selected",
      "true"
    )
  },
})

/**
 * `disabled` on an item keeps it in the nav but blocks opening it, such as a section the plan
 * does not include.
 *
 * @summary when a section is not available
 */
export const DisabledItem = meta.story({
  name: "Disabled Item",
  args: {
    title: "Company settings",
    defaultOpen: true,
    items: [
      {
        value: "general",
        label: "General",
        icon: <SettingsIcon />,
        content: <p>Company name, address and fiscal year.</p>,
      },
      {
        value: "billing",
        label: "Billing",
        icon: <CreditCardIcon />,
        disabled: true,
        content: <p>Plan, payment method and invoices.</p>,
      },
    ],
  },
  play: async () => {
    await openDialog()
    await expect(screen.getByRole("tab", { name: "Billing" })).toHaveAttribute(
      "aria-disabled",
      "true"
    )
  },
})

/**
 * On a phone it is a full-height bottom sheet that opens on the list of sections; a picked section
 * takes its place, with a back button.
 *
 * @summary on small screens, where the nav becomes a list
 */
export const Mobile = meta.story({
  name: "Mobile",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    title: "Company settings",
    description: "Changes apply to every member of the company.",
    items,
    defaultOpen: true,
  },
  play: async ({ userEvent }) => {
    const dialog = await openDialog()
    await expect(
      screen.queryByRole("tab", { name: "Billing" })
    ).not.toBeInTheDocument()
    await expect(
      screen.getByRole("navigation", { name: "Company settings" })
    ).toBeVisible()
    await expect(
      screen.queryByRole("button", { name: "Back" })
    ).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole("button", { name: "Billing" }))
    await expect(
      await screen.findByText("Plan, payment method and invoices.")
    ).toBeVisible()
    await expect(screen.getByRole("heading", { name: "Billing" })).toBeVisible()
    await expect(dialog).toHaveAccessibleName("Billing")
    await expect(
      screen.getByText("Changes apply to every member of the company.")
    ).not.toBeVisible()
    const back = screen.getByRole("button", { name: "Back" })
    await waitFor(() => expect(back).toHaveFocus())
    await userEvent.click(back)
    await expect(dialog).toHaveAccessibleName("Company settings")
    const row = screen.getByRole("button", { name: "Billing" })
    await expect(row).toHaveAttribute("aria-current", "true")
    await waitFor(() => expect(row).toHaveFocus())
  },
})

/**
 * With `defaultValue` the sheet opens in that section, and again after it was closed from the list.
 * What was typed stays when the user goes back and picks the same section.
 *
 * @summary on small screens, opened on a given section
 */
export const MobileDefaultValue = meta.story({
  name: "Mobile Default Value",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    trigger: <Button variant="outline">Company settings</Button>,
    title: "Company settings",
    defaultValue: "billing",
    onValueChange: fn(),
    items: items.map((item) =>
      item.value === "billing"
        ? { ...item, content: <Input aria-label="Tax code" /> }
        : item
    ),
  },
  play: async ({ canvas, userEvent, args }) => {
    const trigger = canvas.getByRole("button", { name: "Company settings" })
    await userEvent.click(trigger)
    const dialog = await openDialog()
    await expect(dialog).toHaveAccessibleName("Billing")
    await userEvent.type(screen.getByRole("textbox"), "0101")
    await userEvent.click(screen.getByRole("button", { name: "Back" }))
    await expect(screen.queryByRole("textbox")).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole("button", { name: "Billing" }))
    await expect(screen.getByRole("textbox")).toHaveValue("0101")
    await expect(args.onValueChange).not.toHaveBeenCalled()
    await userEvent.click(screen.getByRole("button", { name: "Back" }))
    await userEvent.click(screen.getByRole("button", { name: "Close" }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
    await waitFor(() => expect(trigger).toHaveFocus())
    await userEvent.click(trigger)
    await expect(await openDialog()).toHaveAccessibleName("Billing")
  },
})

/**
 * A controlled parent may refuse a pick, such as to keep unsaved changes: the list stays. A new
 * `value` from the app opens that section.
 *
 * @summary controlled, on small screens
 */
export const MobileControlled = meta.story({
  name: "Mobile Controlled",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    title: "Company settings",
    items,
    defaultOpen: true,
    onValueChange: fn(),
  },
  render: function MobileControlledRender(args) {
    const [value, setValue] = useState("general")
    return (
      <SectionDialog
        {...args}
        value={value}
        onValueChange={(next) => {
          if (next !== "billing") setValue(next)
          args.onValueChange?.(next)
        }}
      />
    )
  },
  play: async ({ userEvent, args }) => {
    const dialog = await openDialog()
    await expect(dialog).toHaveAccessibleName("General")
    await userEvent.click(screen.getByRole("button", { name: "Back" }))
    await userEvent.click(screen.getByRole("button", { name: "Billing" }))
    await expect(args.onValueChange).toHaveBeenLastCalledWith("billing")
    await expect(dialog).toHaveAccessibleName("Company settings")
    await userEvent.click(screen.getByRole("button", { name: "Team" }))
    await expect(args.onValueChange).toHaveBeenLastCalledWith("team")
    await expect(dialog).toHaveAccessibleName("Team")
    await expect(args.onValueChange).toHaveBeenCalledTimes(2)
  },
})

/**
 * `backLabel` and `closeLabel` translate the built-in texts. A section label may be a node, such as
 * a name with a badge; the list and the heading show it as is.
 *
 * @summary translated, with node section labels, on small screens
 */
export const Translated = meta.story({
  name: "Translated",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  args: {
    title: "Cài đặt công ty",
    closeLabel: "Đóng",
    backLabel: "Quay lại",
    defaultOpen: true,
    items: [
      {
        value: "general",
        label: "Chung",
        icon: <SettingsIcon />,
        content: <p>Tên công ty, địa chỉ và năm tài chính.</p>,
      },
      {
        value: "billing",
        label: (
          <span>
            Thanh toán <strong>(mới)</strong>
          </span>
        ),
        icon: <CreditCardIcon />,
        content: <p>Gói dịch vụ và hóa đơn.</p>,
      },
    ],
  },
  play: async ({ userEvent }) => {
    const dialog = await openDialog()
    await expect(screen.getByRole("button", { name: "Đóng" })).toBeDefined()
    await userEvent.click(screen.getByRole("button", { name: /Thanh toán/ }))
    await expect(dialog).toHaveAccessibleName("Thanh toán (mới)")
    await expect(
      await screen.findByText("Gói dịch vụ và hóa đơn.")
    ).toBeVisible()
    await userEvent.click(screen.getByRole("button", { name: "Quay lại" }))
    await expect(dialog).toHaveAccessibleName("Cài đặt công ty")
  },
})

/**
 * A realistic settings dialog: notifications, appearance, language and privacy, each with its own
 * controls.
 *
 * @summary user settings split into sections
 */
export const Settings = meta.story({
  name: "Settings",
  args: {
    trigger: <Button variant="outline">Settings</Button>,
    title: "Settings",
    description: "Preferences for your account on this device.",
    items: [
      {
        value: "notifications",
        label: "Notifications",
        icon: <BellIcon />,
        content: (
          <FieldGroup>
            <Field orientation="horizontal">
              <FieldContent>
                <FieldLabel htmlFor="settings-orders">New orders</FieldLabel>
                <FieldDescription>
                  When a customer places an order.
                </FieldDescription>
              </FieldContent>
              <Switch id="settings-orders" defaultChecked />
            </Field>
            <Field orientation="horizontal">
              <FieldContent>
                <FieldLabel htmlFor="settings-stock">Low stock</FieldLabel>
                <FieldDescription>
                  When an item drops below its reorder level.
                </FieldDescription>
              </FieldContent>
              <Switch id="settings-stock" />
            </Field>
          </FieldGroup>
        ),
      },
      {
        value: "appearance",
        label: "Appearance",
        icon: <PaletteIcon />,
        content: (
          <Field>
            <FieldLabel htmlFor="settings-theme">Theme</FieldLabel>
            <NativeSelect id="settings-theme" defaultValue="system">
              <NativeSelectOption value="system">System</NativeSelectOption>
              <NativeSelectOption value="light">Light</NativeSelectOption>
              <NativeSelectOption value="dark">Dark</NativeSelectOption>
            </NativeSelect>
          </Field>
        ),
      },
      {
        value: "language",
        label: "Language",
        icon: <GlobeIcon />,
        content: (
          <Field>
            <FieldLabel htmlFor="settings-language">Language</FieldLabel>
            <NativeSelect id="settings-language" defaultValue="en">
              <NativeSelectOption value="en">English</NativeSelectOption>
              <NativeSelectOption value="vi">Tiếng Việt</NativeSelectOption>
            </NativeSelect>
            <FieldDescription>
              Used for menus, emails and PDFs.
            </FieldDescription>
          </Field>
        ),
      },
      {
        value: "privacy",
        label: "Privacy",
        icon: <LockIcon />,
        content: (
          <Field orientation="horizontal">
            <FieldContent>
              <FieldLabel htmlFor="settings-analytics">
                Usage analytics
              </FieldLabel>
              <FieldDescription>
                Share anonymous usage data to improve the app.
              </FieldDescription>
            </FieldContent>
            <Switch id="settings-analytics" />
          </Field>
        ),
      },
    ],
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Settings" }))
    await openDialog()
    await expect(
      screen.getByRole("switch", { name: "New orders" })
    ).toBeChecked()
    await userEvent.click(screen.getByRole("tab", { name: "Appearance" }))
    await expect(
      await screen.findByRole("combobox", { name: "Theme" })
    ).toHaveValue("system")
  },
})
