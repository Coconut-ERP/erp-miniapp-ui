import preview from "../../../.storybook/preview"
import { expect, screen, waitFor } from "storybook/test"
import { Button } from "@/components/ui/button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"

/**
 * Drawer is a panel that slides in from a screen edge and can be swiped away, built for touch screens:
 * mobile menus, action sheets, a record's details on a phone. `swipeDirection` (down by default) sets
 * the edge, `showSwipeHandle` adds a grab bar, `snapPoints` lets it rest at several heights.
 * On desktop prefer [Sheet](?path=/docs/ui-sheet--docs) for side panels or [Dialog](?path=/docs/ui-dialog--docs)
 * for a centered modal. Always give it a `DrawerTitle`.
 *
 * @summary a swipeable panel from a screen edge for touch screens
 */
const meta = preview.meta({
  title: "UI/Drawer",
  component: Drawer,
  subcomponents: {
    DrawerTrigger,
    DrawerContent,
    DrawerHeader,
    DrawerTitle,
    DrawerDescription,
    DrawerFooter,
    DrawerClose,
  },
})

/**
 * A bottom sheet of choices on mobile. Swipe down, Escape or a `DrawerClose` dismisses it.
 *
 * @summary for a set of choices on mobile that users can swipe away
 */
export const Default = meta.story({
  name: "Default",
  render: (args) => (
    <Drawer {...args}>
      <DrawerTrigger render={<Button variant="outline" />}>
        Move to folder
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Move 3 files</DrawerTitle>
          <DrawerDescription>
            The files keep their sharing settings.
          </DrawerDescription>
        </DrawerHeader>
        <DrawerFooter className="pt-4">
          <Button>Move here</Button>
          <DrawerClose render={<Button variant="outline" />}>
            Cancel
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Move to folder" })
    )
    const drawer = await screen.findByRole("dialog", { name: "Move 3 files" })
    await waitFor(() => expect(drawer).toBeVisible())
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  },
})

/**
 * `showSwipeHandle` draws a grab bar so touch users see that the panel can be swiped away.
 *
 * @summary to show touch users that the panel can be swiped away
 */
export const WithSwipeHandle = meta.story({
  name: "With Swipe Handle",
  args: { showSwipeHandle: true },
  render: (args) => (
    <Drawer {...args}>
      <DrawerTrigger render={<Button variant="outline" />}>Share</DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Share photo</DrawerTitle>
          <DrawerDescription>Send a link or copy it.</DrawerDescription>
        </DrawerHeader>
        <DrawerFooter className="pt-4">
          <Button>Copy link</Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Share" }))
    const drawer = await screen.findByRole("dialog", { name: "Share photo" })
    await waitFor(() => expect(drawer).toBeVisible())
    await userEvent.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  },
})

/**
 * `swipeDirection` picks the edge: `left` or `right` for side menus, `up` for a top panel. The
 * drawer opens from the edge it is swiped back to.
 *
 * @summary for side menus or top panels on touch devices
 */
export const SwipeDirections = meta.story({
  name: "Swipe Directions",
  render: (args) => (
    <div className="flex gap-2">
      <Drawer {...args} swipeDirection="up">
        <DrawerTrigger render={<Button variant="outline" />}>Up</DrawerTrigger>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Top drawer</DrawerTitle>
            <DrawerDescription>Swipe up to close.</DrawerDescription>
          </DrawerHeader>
          <DrawerFooter className="pt-4">
            <DrawerClose render={<Button variant="outline" />}>
              Close
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
      <Drawer {...args} swipeDirection="right">
        <DrawerTrigger render={<Button variant="outline" />}>
          Right
        </DrawerTrigger>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Right drawer</DrawerTitle>
            <DrawerDescription>Swipe right to close.</DrawerDescription>
          </DrawerHeader>
          <DrawerFooter className="pt-4">
            <DrawerClose render={<Button variant="outline" />}>
              Close
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
      <Drawer {...args} swipeDirection="down">
        <DrawerTrigger render={<Button variant="outline" />}>
          Down
        </DrawerTrigger>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Bottom drawer</DrawerTitle>
            <DrawerDescription>Swipe down to close.</DrawerDescription>
          </DrawerHeader>
          <DrawerFooter className="pt-4">
            <DrawerClose render={<Button variant="outline" />}>
              Close
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
      <Drawer {...args} swipeDirection="left">
        <DrawerTrigger render={<Button variant="outline" />}>
          Left
        </DrawerTrigger>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Left drawer</DrawerTitle>
            <DrawerDescription>Swipe left to close.</DrawerDescription>
          </DrawerHeader>
          <DrawerFooter className="pt-4">
            <DrawerClose render={<Button variant="outline" />}>
              Close
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Left" }))
    const drawer = await screen.findByRole("dialog", { name: "Left drawer" })
    await waitFor(() => expect(drawer).toBeVisible())
    await userEvent.click(screen.getByRole("button", { name: "Close" }))
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  },
})

/**
 * `snapPoints` lets a long drawer rest half open and be dragged to full height, like a map's
 * results list. Values are fractions of the viewport (0–1) or CSS lengths.
 *
 * @summary for long content that rests half open, like a map's results list
 */
export const SnapPoints = meta.story({
  name: "Snap Points",
  args: { snapPoints: [0.5, 1], showSwipeHandle: true },
  render: (args) => (
    <Drawer {...args}>
      <DrawerTrigger render={<Button variant="outline" />}>
        Show results
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>12 places nearby</DrawerTitle>
          <DrawerDescription>Drag up to see the full list.</DrawerDescription>
        </DrawerHeader>
        <ul className="grid gap-2 p-4 text-sm">
          <li>Blue Bottle Coffee · 0.2 km</li>
          <li>Tartine Bakery · 0.4 km</li>
          <li>Mission Dolores Park · 0.6 km</li>
        </ul>
      </DrawerContent>
    </Drawer>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Show results" }))
    const drawer = await screen.findByRole("dialog", {
      name: "12 places nearby",
    })
    await waitFor(() => expect(drawer).toBeVisible())
    await userEvent.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    )
  },
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta

/**
 * `desktop="dialog"` shows the same drawer as a centered dialog from 768px up, so its content stays
 * mounted when the screen size changes.
 * [ResponsiveDialog](?path=/docs/composed-responsivedialog--docs) adds the usual title, body and footer.
 *
 * @summary to show the drawer as a centered dialog on desktop
 */
export const DialogOnDesktop = meta.story({
  name: "Dialog On Desktop",
  render: () => (
    <Drawer showSwipeHandle>
      <DrawerTrigger render={<Button variant="outline" />}>
        Move to folder
      </DrawerTrigger>
      <DrawerContent desktop="dialog">
        <DrawerHeader>
          <DrawerTitle>Move 3 files</DrawerTitle>
          <DrawerDescription>
            The files keep their sharing settings.
          </DrawerDescription>
        </DrawerHeader>
        <DrawerFooter className="pt-4">
          <DrawerClose render={<Button />}>Move here</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Move to folder" })
    )
    const dialog = await screen.findByRole("dialog", { name: "Move 3 files" })
    await waitFor(() => {
      const box = dialog.getBoundingClientRect()
      expect(box.width).toBeLessThanOrEqual(448)
      expect(
        Math.abs(box.top + box.height / 2 - window.innerHeight / 2)
      ).toBeLessThan(2)
    })
    await expect(screen.getByText("Move 3 files")).toHaveStyle({
      textAlign: "left",
    })
  },
})
