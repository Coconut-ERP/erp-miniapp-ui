import preview from "../../../.storybook/preview"
import { expect, screen, waitFor } from "storybook/test"
import { Button } from "@/components/ui/button"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

/**
 * Sheet is a modal panel that slides in from a screen edge (`side`: right by default, left, top, bottom).
 * Use it for secondary content that needs more room than a [Dialog](?path=/docs/ui-dialog--docs) but should
 * keep the page in view: filters, settings, a record's details, mobile navigation. For a touch panel the user
 * can swipe away use [Drawer](?path=/docs/ui-drawer--docs). Always give it a `SheetTitle`.
 *
 * @summary a modal side panel for settings, filters or details
 */
const meta = preview.meta({
  title: "UI/Sheet",
  component: Sheet,
  subcomponents: {
    SheetTrigger,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetDescription,
    SheetFooter,
    SheetClose,
  },
})

/**
 * Edit settings in a panel on the right while the page stays visible. The corner X closes it.
 *
 * @summary to edit details in a side panel while the page stays visible
 */
export const Default = meta.story({
  name: "Default",
  render: (args) => (
    <Sheet {...args}>
      <SheetTrigger render={<Button variant="outline" />}>
        Edit profile
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Edit profile</SheetTitle>
          <SheetDescription>
            Changes are visible to your team after you save.
          </SheetDescription>
        </SheetHeader>
        <FieldGroup className="px-4">
          <Field>
            <FieldLabel htmlFor="sheet-default-name">Name</FieldLabel>
            <Input id="sheet-default-name" defaultValue="Ada Lovelace" />
          </Field>
          <Field>
            <FieldLabel htmlFor="sheet-default-email">Email</FieldLabel>
            <Input
              id="sheet-default-email"
              type="email"
              defaultValue="ada@example.com"
            />
          </Field>
        </FieldGroup>
        <SheetFooter>
          <Button type="submit">Save changes</Button>
          <SheetClose render={<Button variant="outline" />}>Cancel</SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Edit profile" }))
    const sheet = await screen.findByRole("dialog", { name: "Edit profile" })
    await waitFor(() => expect(sheet).toBeVisible())
    await userEvent.click(screen.getByRole("button", { name: "Close" }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  },
})

/**
 * Pick the edge by content: `left` for navigation, `right` for details, `top`/`bottom` for short
 * full-width panels such as a banner or quick actions.
 *
 * @summary to pick the edge by content: left for navigation, right for details
 */
export const Sides = meta.story({
  name: "Sides",
  render: (args) => (
    <div className="flex gap-2">
      <Sheet {...args}>
        <SheetTrigger render={<Button variant="outline" />}>Top</SheetTrigger>
        <SheetContent side="top">
          <SheetHeader>
            <SheetTitle>Top sheet</SheetTitle>
            <SheetDescription>For a short full-width panel.</SheetDescription>
          </SheetHeader>
        </SheetContent>
      </Sheet>
      <Sheet {...args}>
        <SheetTrigger render={<Button variant="outline" />}>Right</SheetTrigger>
        <SheetContent side="right">
          <SheetHeader>
            <SheetTitle>Right sheet</SheetTitle>
            <SheetDescription>
              For details of the selected item.
            </SheetDescription>
          </SheetHeader>
        </SheetContent>
      </Sheet>
      <Sheet {...args}>
        <SheetTrigger render={<Button variant="outline" />}>
          Bottom
        </SheetTrigger>
        <SheetContent side="bottom">
          <SheetHeader>
            <SheetTitle>Bottom sheet</SheetTitle>
            <SheetDescription>
              For quick actions on small screens.
            </SheetDescription>
          </SheetHeader>
        </SheetContent>
      </Sheet>
      <Sheet {...args}>
        <SheetTrigger render={<Button variant="outline" />}>Left</SheetTrigger>
        <SheetContent side="left">
          <SheetHeader>
            <SheetTitle>Left sheet</SheetTitle>
            <SheetDescription>For navigation menus.</SheetDescription>
          </SheetHeader>
        </SheetContent>
      </Sheet>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Left" }))
    const sheet = await screen.findByRole("dialog", { name: "Left sheet" })
    await waitFor(() => expect(sheet).toBeVisible())
    await userEvent.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  },
})

/**
 * Hide the corner X with `showCloseButton={false}` when footer buttons already close the sheet.
 *
 * @summary when footer buttons already close the sheet
 */
export const WithoutCloseButton = meta.story({
  name: "Without Close Button",
  render: (args) => (
    <Sheet {...args}>
      <SheetTrigger render={<Button variant="outline" />}>Filters</SheetTrigger>
      <SheetContent showCloseButton={false}>
        <SheetHeader>
          <SheetTitle>Filters</SheetTitle>
          <SheetDescription>Narrow the list of orders.</SheetDescription>
        </SheetHeader>
        <Field className="px-4">
          <FieldLabel htmlFor="sheet-no-close-customer">Customer</FieldLabel>
          <Input id="sheet-no-close-customer" placeholder="Search customers" />
        </Field>
        <SheetFooter>
          <SheetClose render={<Button />}>Apply filters</SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Filters" }))
    const sheet = await screen.findByRole("dialog", { name: "Filters" })
    await waitFor(() => expect(sheet).toBeVisible())
    await expect(
      screen.queryByRole("button", { name: "Close" })
    ).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole("button", { name: "Apply filters" }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  },
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
