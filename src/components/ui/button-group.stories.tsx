import preview from "../../../.storybook/preview"
import { expect } from "storybook/test"
import {
  ArchiveIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  SearchIcon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
} from "@/components/ui/button-group"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

/**
 * Button Group joins related controls into one bar with shared borders: toolbars, split buttons,
 * an input with its action, pagination arrows. It renders `role="group"`, so give it an
 * `aria-label`. It only lays out; for buttons that keep a pressed/selected state use
 * [Toggle Group](?path=/docs/ui-toggle-group--docs). For icons or text inside one text field use
 * [Input Group](?path=/docs/ui-input-group--docs).
 *
 * @summary joins related buttons, inputs and selects into one bar
 */
const meta = preview.meta({
  title: "UI/Button Group",
  component: ButtonGroup,
  subcomponents: { ButtonGroupSeparator, ButtonGroupText },
})

/**
 * A toolbar of related actions on the same object, such as an email's Archive, Report and Snooze.
 *
 * @summary for a toolbar of related actions on one object, such as an email
 */
export const Default = meta.story({
  name: "Default",
  args: { "aria-label": "Message actions" },
  render: (args) => (
    <ButtonGroup {...args}>
      <Button variant="outline">Archive</Button>
      <Button variant="outline">Report</Button>
      <Button variant="outline">Snooze</Button>
    </ButtonGroup>
  ),
  play: async ({ canvas }) => {
    const group = canvas.getByRole("group", { name: "Message actions" })
    await expect(group).toContainElement(
      canvas.getByRole("button", { name: "Report" })
    )
  },
})

/**
 * A text field with its action attached, such as a search box with a Search button.
 * The input stretches; the button keeps its size.
 *
 * @summary for a field with its action attached, such as search
 */
export const WithInput = meta.story({
  name: "With Input",
  render: () => (
    <ButtonGroup aria-label="Search">
      <Input aria-label="Search query" placeholder="Search..." />
      <Button variant="outline" aria-label="Search">
        <SearchIcon />
      </Button>
    </ButtonGroup>
  ),
})

/**
 * A main action with a menu of related ones, such as Archive plus a dropdown. Filled buttons need a
 * `ButtonGroupSeparator` because they have no border to divide them.
 *
 * @summary when a main action has related alternatives in a menu
 */
export const SplitButton = meta.story({
  name: "Split Button",
  render: () => (
    <ButtonGroup aria-label="Archive">
      <Button variant="secondary">
        <ArchiveIcon data-icon="inline-start" />
        Archive
      </Button>
      <ButtonGroupSeparator />
      <Button variant="secondary" size="icon" aria-label="More archive options">
        <ChevronDownIcon />
      </Button>
    </ButtonGroup>
  ),
})

/**
 * A label or unit attached to a control, such as a URL prefix before an input.
 *
 * @summary for a fixed prefix or unit attached to a field, such as a URL prefix
 */
export const WithText = meta.story({
  name: "With Text",
  render: () => (
    <ButtonGroup aria-label="Website">
      <ButtonGroupText>https://</ButtonGroupText>
      <Input aria-label="Website domain" placeholder="example.com" />
    </ButtonGroup>
  ),
})

/**
 * A value picker attached to an input, such as a currency next to an amount.
 *
 * @summary when a value needs a unit picker, such as an amount and its currency
 */
export const WithSelect = meta.story({
  name: "With Select",
  render: () => (
    <ButtonGroup aria-label="Price">
      <Select defaultValue="usd" items={{ usd: "USD", eur: "EUR", vnd: "VND" }}>
        <SelectTrigger aria-label="Currency">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="usd">USD</SelectItem>
          <SelectItem value="eur">EUR</SelectItem>
          <SelectItem value="vnd">VND</SelectItem>
        </SelectContent>
      </Select>
      <Input aria-label="Amount" placeholder="10.00" />
    </ButtonGroup>
  ),
})

/**
 * Groups nested in a group sit apart with a gap, such as page numbers next to Previous/Next arrows.
 *
 * @summary to keep related groups apart in one toolbar, such as pages and arrows
 */
export const Nested = meta.story({
  name: "Nested",
  render: () => (
    <ButtonGroup aria-label="Pagination">
      <ButtonGroup aria-label="Pages">
        <Button variant="outline" size="sm">
          1
        </Button>
        <Button variant="outline" size="sm">
          2
        </Button>
        <Button variant="outline" size="sm">
          3
        </Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Previous and next">
        <Button variant="outline" size="icon-sm" aria-label="Previous page">
          <ChevronLeftIcon />
        </Button>
        <Button variant="outline" size="icon-sm" aria-label="Next page">
          <ChevronRightIcon />
        </Button>
      </ButtonGroup>
    </ButtonGroup>
  ),
})

/**
 * A narrow side panel or a stepper that stacks controls: `orientation="vertical"`.
 *
 * @summary for narrow side panels or steppers
 */
export const Vertical = meta.story({
  name: "Vertical",
  render: () => (
    <ButtonGroup orientation="vertical" aria-label="Zoom">
      <Button variant="outline">Zoom in</Button>
      <Button variant="outline">Reset</Button>
      <Button variant="outline">Zoom out</Button>
    </ButtonGroup>
  ),
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
