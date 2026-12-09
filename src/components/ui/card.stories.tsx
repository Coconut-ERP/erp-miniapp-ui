import preview from "../../../.storybook/preview"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

/**
 * Card groups one piece of content and its actions on a raised surface: a settings section, a plan,
 * a summary tile on a dashboard. Compose `CardHeader` (title, description, optional `CardAction`),
 * `CardContent` and `CardFooter`. For a row in a list use [Item](?path=/docs/ui-item--docs); for a
 * message that interrupts the flow use [Alert](?path=/docs/ui-alert--docs).
 *
 * @summary a surface that groups related content and its actions
 */
const meta = preview.meta({
  title: "UI/Card",
  component: Card,
  subcomponents: {
    CardHeader,
    CardTitle,
    CardDescription,
    CardAction,
    CardContent,
    CardFooter,
  },
})

/**
 * A self-contained section with a heading, its body and the actions that apply to it.
 *
 * @summary for a self-contained section with its own heading and actions
 */
export const Default = meta.story({
  name: "Default",
  render: (args) => (
    <Card {...args} className="w-80">
      <CardHeader>
        <CardTitle>Create project</CardTitle>
        <CardDescription>Deploy your new project in one click.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-2">
          <Label htmlFor="card-default-name">Name</Label>
          <Input id="card-default-name" placeholder="my-app" />
        </div>
      </CardContent>
      <CardFooter className="justify-end gap-2">
        <Button variant="outline">Cancel</Button>
        <Button>Deploy</Button>
      </CardFooter>
    </Card>
  ),
})

/**
 * `CardAction` pins a control to the top-right of the header, such as a link to see all or a menu.
 *
 * @summary when a section needs one control in its corner, such as "See all"
 */
export const WithAction = meta.story({
  name: "With Action",
  render: (args) => (
    <Card {...args} className="w-80">
      <CardHeader>
        <CardTitle>Recent sales</CardTitle>
        <CardDescription>You made 265 sales this month.</CardDescription>
        <CardAction>
          <Button variant="link" size="sm">
            View all
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <p>Olivia Martin bought the Pro plan for $1,999.00.</p>
      </CardContent>
    </Card>
  ),
})

/**
 * `size="sm"` tightens the spacing for dense grids such as dashboard stat tiles.
 *
 * @summary for dense grids such as dashboard stat tiles
 */
export const Small = meta.story({
  name: "Small",
  render: (args) => (
    <Card {...args} size="sm" className="w-56">
      <CardHeader>
        <CardDescription>Total revenue</CardDescription>
        <CardTitle className="text-2xl tabular-nums">$45,231.89</CardTitle>
      </CardHeader>
      <CardContent className="text-muted-foreground">
        +20.1% from last month
      </CardContent>
    </Card>
  ),
})

/**
 * An image as the first child goes edge to edge at the top, for products or articles.
 *
 * @summary for products or articles led by a picture
 */
export const WithImage = meta.story({
  name: "With Image",
  render: (args) => (
    <Card {...args} className="w-72">
      <img
        src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 9'%3E%3Crect width='16' height='9' fill='%23d4d4d8'/%3E%3C/svg%3E"
        alt="Mountain lake at sunrise"
        className="aspect-video w-full object-cover"
      />
      <CardHeader>
        <CardTitle>Lake Louise</CardTitle>
        <CardDescription>
          A 3-day guided hike in Banff National Park.
        </CardDescription>
      </CardHeader>
    </Card>
  ),
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
