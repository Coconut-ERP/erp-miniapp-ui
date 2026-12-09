import preview from "../../../.storybook/preview"
import { expect, fn, waitFor } from "storybook/test"
import { CodeIcon, EyeIcon } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

/**
 * Tabs switch between views of related content in the same place, such as Account and Password
 * settings or Preview and Code. Only one panel shows at a time; arrow keys move between tabs. For
 * navigating to another page use [Navigation Menu](?path=/docs/ui-navigation-menu--docs); for sections a
 * user may open several at once use [Accordion](?path=/docs/ui-accordion--docs); for a value in a form
 * use [Toggle Group](?path=/docs/ui-toggle-group--docs).
 *
 * @summary switches between views of related content in one place
 */
const meta = preview.meta({
  title: "UI/Tabs",
  component: Tabs,
  subcomponents: { TabsList, TabsTrigger, TabsContent },
})

/**
 * Settings split into views. Set `defaultValue` for the first view; `onValueChange` reports a switch.
 *
 * @summary to split settings or content into views on one page
 */
export const Default = meta.story({
  name: "Default",
  args: { defaultValue: "account", onValueChange: fn() },
  render: (args) => (
    <Tabs {...args} className="w-80">
      <TabsList>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
      </TabsList>
      <TabsContent value="account">Change your name and email.</TabsContent>
      <TabsContent value="password">Change your password.</TabsContent>
    </Tabs>
  ),
  play: async ({ canvas, userEvent, args }) => {
    const password = canvas.getByRole("tab", { name: "Password" })
    await expect(password).toHaveAttribute("aria-selected", "false")
    await userEvent.click(password)
    await expect(password).toHaveAttribute("aria-selected", "true")
    await waitFor(() =>
      expect(canvas.getByText("Change your password.")).toBeVisible()
    )
    await expect(args.onValueChange).toHaveBeenCalledOnce()
  },
})

/**
 * `variant="line"` on the list underlines the active tab: lighter, for page sections under a header.
 *
 * @summary for page sections under a header, lighter than filled tabs
 */
export const Line = meta.story({
  name: "Line",
  render: (args) => (
    <Tabs {...args} defaultValue="overview" className="w-80">
      <TabsList variant="line">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="activity">Activity</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">Project summary.</TabsContent>
      <TabsContent value="activity">Recent changes.</TabsContent>
      <TabsContent value="settings">Project settings.</TabsContent>
    </Tabs>
  ),
})

/**
 * `orientation="vertical"` puts the tabs in a column beside the panel, for many sections such as a
 * settings page.
 *
 * @summary for many sections, such as a settings page
 */
export const Vertical = meta.story({
  name: "Vertical",
  render: (args) => (
    <Tabs
      {...args}
      defaultValue="general"
      orientation="vertical"
      className="w-96"
    >
      <TabsList>
        <TabsTrigger value="general">General</TabsTrigger>
        <TabsTrigger value="members">Members</TabsTrigger>
        <TabsTrigger value="billing">Billing</TabsTrigger>
      </TabsList>
      <TabsContent value="general">Workspace name and URL.</TabsContent>
      <TabsContent value="members">Invite and remove people.</TabsContent>
      <TabsContent value="billing">Plan and invoices.</TabsContent>
    </Tabs>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("tablist")).toHaveAttribute(
      "aria-orientation",
      "vertical"
    )
    await userEvent.click(canvas.getByRole("tab", { name: "General" }))
    await userEvent.keyboard("{ArrowDown}")
    await expect(canvas.getByRole("tab", { name: "Members" })).toHaveFocus()
    await userEvent.click(canvas.getByRole("tab", { name: "Billing" }))
    await waitFor(() =>
      expect(canvas.getByText("Plan and invoices.")).toBeVisible()
    )
  },
})

/**
 * Icons help users scan the tabs. Mark them with `data-icon` so the padding adjusts.
 *
 * @summary when icons help users scan the tabs
 */
export const WithIcons = meta.story({
  name: "With Icons",
  render: (args) => (
    <Tabs {...args} defaultValue="preview" className="w-80">
      <TabsList>
        <TabsTrigger value="preview">
          <EyeIcon data-icon="inline-start" />
          Preview
        </TabsTrigger>
        <TabsTrigger value="code">
          <CodeIcon data-icon="inline-start" />
          Code
        </TabsTrigger>
      </TabsList>
      <TabsContent value="preview">The rendered component.</TabsContent>
      <TabsContent value="code">The source code.</TabsContent>
    </Tabs>
  ),
})

/**
 * Keep a view that is not available yet visible but `disabled`, such as a section of a higher plan.
 *
 * @summary when a view is not available yet, such as on a higher plan
 */
export const Disabled = meta.story({
  name: "Disabled",
  render: (args) => (
    <Tabs {...args} defaultValue="usage" className="w-80">
      <TabsList>
        <TabsTrigger value="usage">Usage</TabsTrigger>
        <TabsTrigger value="audit" disabled>
          Audit log
        </TabsTrigger>
      </TabsList>
      <TabsContent value="usage">Requests this month.</TabsContent>
      <TabsContent value="audit">Every change by every member.</TabsContent>
    </Tabs>
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("tab", { name: "Audit log" })
    ).toHaveAttribute("aria-disabled", "true")
  },
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
