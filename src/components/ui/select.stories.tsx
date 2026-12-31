import preview from "../../../.storybook/preview"
import { expect, fn, screen, waitFor } from "storybook/test"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

/**
 * Select picks one value from a list in a styled popup that matches the rest of the UI.
 * Compose `Select` > `SelectTrigger` (with `SelectValue`) + `SelectContent` > `SelectItem`, and pass
 * `items` to `Select` so the trigger shows the label instead of the raw value.
 * For the browser's own picker (best on mobile, works without JavaScript) use
 * [Native Select](?path=/docs/ui-native-select--docs); for a long list the user should type to filter
 * use [Combobox](?path=/docs/ui-combobox--docs); for 2–5 always-visible options use
 * [Radio Group](?path=/docs/ui-radio-group--docs).
 *
 * @summary a styled dropdown to pick one value from a list
 */
const meta = preview.meta({
  title: "UI/Select",
  component: Select,
  subcomponents: {
    SelectTrigger,
    SelectValue,
    SelectContent,
    SelectItem,
    SelectGroup,
    SelectLabel,
    SelectSeparator,
  },
})

/**
 * One value from a short list, such as a role in a form. Label the trigger with `FieldLabel`.
 *
 * @summary for one value from a short list in a styled form
 */
export const Default = meta.story({
  name: "Default",
  args: { onValueChange: fn() },
  render: (args) => (
    <Field className="w-64">
      <FieldLabel htmlFor="select-default-role">Role</FieldLabel>
      <Select
        {...args}
        items={[
          { value: "viewer", label: "Viewer" },
          { value: "editor", label: "Editor" },
          { value: "admin", label: "Admin" },
        ]}
      >
        <SelectTrigger id="select-default-role" className="w-full">
          <SelectValue placeholder="Select a role" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="viewer">Viewer</SelectItem>
          <SelectItem value="editor">Editor</SelectItem>
          <SelectItem value="admin">Admin</SelectItem>
        </SelectContent>
      </Select>
    </Field>
  ),
  play: async ({ canvas, userEvent, args }) => {
    const trigger = canvas.getByRole("combobox", { name: "Role" })
    await expect(trigger).toHaveTextContent("Select a role")
    await userEvent.click(trigger)
    const option = await screen.findByRole("option", { name: "Editor" })
    await waitFor(() => expect(option).toBeVisible())
    await userEvent.click(option)
    await waitFor(() => expect(trigger).toHaveTextContent("Editor"))
    await expect(args.onValueChange).toHaveBeenCalledOnce()
  },
})

/**
 * Long lists read faster in groups, such as time zones by region. `SelectLabel` names each
 * `SelectGroup`, `SelectSeparator` divides them.
 *
 * @summary when a long list falls into groups, such as time zones by region
 */
export const WithGroups = meta.story({
  name: "With Groups",
  render: () => (
    <Field className="w-64">
      <FieldLabel htmlFor="select-groups-timezone">Time zone</FieldLabel>
      <Select
        defaultValue="europe-berlin"
        items={{
          "europe-london": "London",
          "europe-berlin": "Berlin",
          "america-new-york": "New York",
          "america-los-angeles": "Los Angeles",
        }}
      >
        <SelectTrigger id="select-groups-timezone" className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Europe</SelectLabel>
            <SelectItem value="europe-london">London</SelectItem>
            <SelectItem value="europe-berlin">Berlin</SelectItem>
          </SelectGroup>
          <SelectSeparator />
          <SelectGroup>
            <SelectLabel>America</SelectLabel>
            <SelectItem value="america-new-york">New York</SelectItem>
            <SelectItem value="america-los-angeles">Los Angeles</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </Field>
  ),
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("combobox", { name: "Time zone" })
    await expect(trigger).toHaveTextContent("Berlin")
    await userEvent.click(trigger)
    const option = await screen.findByRole("option", { name: "New York" })
    await waitFor(() => expect(option).toBeVisible())
    await userEvent.click(option)
    await waitFor(() => expect(trigger).toHaveTextContent("New York"))
  },
})

/**
 * Pick several values, such as notification channels. The trigger lists the chosen labels.
 *
 * @summary to pick several values, such as notification channels
 */
export const Multiple = meta.story({
  name: "Multiple",
  render: () => (
    <Field className="w-64">
      <FieldLabel htmlFor="select-multiple-channels">Notify me by</FieldLabel>
      <Select
        multiple
        defaultValue={["email"]}
        items={{ email: "Email", sms: "SMS", push: "Push" }}
      >
        <SelectTrigger id="select-multiple-channels" className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="email">Email</SelectItem>
          <SelectItem value="sms">SMS</SelectItem>
          <SelectItem value="push">Push</SelectItem>
        </SelectContent>
      </Select>
    </Field>
  ),
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("combobox", { name: "Notify me by" })
    await userEvent.click(trigger)
    const option = await screen.findByRole("option", { name: "Push" })
    await waitFor(() => expect(option).toBeVisible())
    await userEvent.click(option)
    await waitFor(() => expect(option).toHaveAttribute("aria-selected", "true"))
    await expect(screen.getByRole("option", { name: "Email" })).toHaveAttribute(
      "aria-selected",
      "true"
    )
  },
})

/**
 * `size="sm"` on the trigger fits toolbars, filters and table headers; `default` is for forms.
 *
 * @summary to match the density: sm in toolbars, filters and table headers
 */
export const Sizes = meta.story({
  name: "Sizes",
  render: () => (
    <div className="flex items-center gap-2">
      <Select
        defaultValue="week"
        items={{ day: "Today", week: "This week", month: "This month" }}
      >
        <SelectTrigger size="sm" aria-label="Period, small">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="day">Today</SelectItem>
          <SelectItem value="week">This week</SelectItem>
          <SelectItem value="month">This month</SelectItem>
        </SelectContent>
      </Select>
      <Select
        defaultValue="week"
        items={{ day: "Today", week: "This week", month: "This month" }}
      >
        <SelectTrigger size="default" aria-label="Period, default">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="day">Today</SelectItem>
          <SelectItem value="week">This week</SelectItem>
          <SelectItem value="month">This month</SelectItem>
        </SelectContent>
      </Select>
    </div>
  ),
})

/**
 * An option that exists but cannot be chosen right now, such as a plan the account cannot use.
 *
 * @summary when an option exists but cannot be chosen, such as a locked plan
 */
export const DisabledItem = meta.story({
  name: "Disabled Item",
  render: () => (
    <Field className="w-64">
      <FieldLabel htmlFor="select-disabled-item-plan">Plan</FieldLabel>
      <Select
        defaultValue="free"
        items={{ free: "Free", pro: "Pro", enterprise: "Enterprise" }}
      >
        <SelectTrigger id="select-disabled-item-plan" className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="free">Free</SelectItem>
          <SelectItem value="pro">Pro</SelectItem>
          <SelectItem value="enterprise" disabled>
            Enterprise
          </SelectItem>
        </SelectContent>
      </Select>
    </Field>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("combobox", { name: "Plan" }))
    const option = await screen.findByRole("option", { name: "Enterprise" })
    await expect(option).toHaveAttribute("aria-disabled", "true")
  },
})

/**
 * The value cannot change right now, for example while the form is saving.
 *
 * @summary when the value cannot change right now, such as while saving
 */
export const Disabled = meta.story({
  name: "Disabled",
  render: () => (
    <Field className="w-64" data-disabled>
      <FieldLabel htmlFor="select-disabled-role">Role</FieldLabel>
      <Select
        disabled
        defaultValue="viewer"
        items={{ viewer: "Viewer", editor: "Editor" }}
      >
        <SelectTrigger id="select-disabled-role" className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="viewer">Viewer</SelectItem>
          <SelectItem value="editor">Editor</SelectItem>
        </SelectContent>
      </Select>
    </Field>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("combobox", { name: "Role" })).toBeDisabled()
  },
})

/**
 * A required choice was left empty. Set `aria-invalid` on the trigger and explain with `FieldError`.
 *
 * @summary when a required choice was left empty
 */
export const Invalid = meta.story({
  name: "Invalid",
  render: () => (
    <Field className="w-64" data-invalid>
      <FieldLabel htmlFor="select-invalid-country">Country</FieldLabel>
      <Select items={{ de: "Germany", fr: "France", vn: "Vietnam" }}>
        <SelectTrigger
          id="select-invalid-country"
          className="w-full"
          aria-invalid
        >
          <SelectValue placeholder="Select a country" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="de">Germany</SelectItem>
          <SelectItem value="fr">France</SelectItem>
          <SelectItem value="vn">Vietnam</SelectItem>
        </SelectContent>
      </Select>
      <FieldError>Choose a country.</FieldError>
    </Field>
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("combobox", { name: "Country" })
    ).toHaveAttribute("aria-invalid", "true")
  },
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta

/**
 * `mobile="sheet"` opens the list as a sheet on the bottom edge of screens below 768px, with taller
 * rows and `sheetTitle` as its heading. From 768px up it is the usual dropdown.
 * [SelectField](?path=/docs/composed-selectfield--docs) does this by default.
 *
 * @summary to open the list as a bottom sheet on small screens
 */
export const MobileSheet = meta.story({
  name: "Mobile Sheet",
  globals: { viewport: { value: "mobile2", isRotated: false } },
  render: () => (
    <Field className="w-64">
      <FieldLabel htmlFor="select-sheet-role">Role</FieldLabel>
      <Select items={{ viewer: "Viewer", editor: "Editor" }}>
        <SelectTrigger id="select-sheet-role" className="w-full">
          <SelectValue placeholder="Select a role" />
        </SelectTrigger>
        <SelectContent mobile="sheet" sheetTitle="Role">
          <SelectItem value="viewer">Viewer</SelectItem>
          <SelectItem value="editor">Editor</SelectItem>
        </SelectContent>
      </Select>
    </Field>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("combobox", { name: "Role" }))
    const option = await screen.findByRole("option", { name: "Editor" })
    const popup = option.closest("[data-slot=select-content]")!
    await waitFor(() => {
      const box = popup.getBoundingClientRect()
      expect(box.width).toBe(window.innerWidth)
      expect(Math.abs(box.bottom - window.innerHeight)).toBeLessThan(1)
    })
    // 44px, less a sub-pixel rounding error
    await expect(option.getBoundingClientRect().height).toBeGreaterThan(43.9)
  },
})
