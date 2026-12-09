import preview from "../../../.storybook/preview"
import { expect } from "storybook/test"
import { ArrowUpIcon, CopyIcon, SearchIcon } from "lucide-react"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from "@/components/ui/input-group"
import { Kbd } from "@/components/ui/kbd"

/**
 * Input Group puts icons, text, keyboard hints or buttons inside the border of a text field:
 * a search icon, a `https://` prefix, a copy button, a send button under a textarea. Use
 * `InputGroupInput` or `InputGroupTextarea` as the control and `InputGroupAddon` (with `align`)
 * for the extras. Clicking an addon focuses the input. Label the control with `FieldLabel`
 * (see [Field](?path=/docs/ui-field--docs)) or an `aria-label`. For a plain field use
 * [Input](?path=/docs/ui-input--docs).
 *
 * Props: every native `<div>` attribute (plus `className`, merged with the default classes); there are no custom props.
 *
 * @summary a text field with icons, text or buttons inside its border
 */
const meta = preview.meta({
  title: "UI/Input Group",
  component: InputGroup,
  subcomponents: {
    InputGroupAddon,
    InputGroupButton,
    InputGroupInput,
    InputGroupText,
    InputGroupTextarea,
  },
})

/**
 * A search field with a leading icon and a keyboard shortcut hint.
 *
 * @summary for a search field with a shortcut hint
 */
export const Default = meta.story({
  name: "Default",
  render: () => (
    <InputGroup className="w-72">
      <InputGroupInput placeholder="Search…" aria-label="Search" />
      <InputGroupAddon>
        <SearchIcon />
      </InputGroupAddon>
      <InputGroupAddon align="inline-end">
        <Kbd>⌘K</Kbd>
      </InputGroupAddon>
    </InputGroup>
  ),
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: "Search" })
    await userEvent.type(input, "invoices")
    await expect(input).toHaveValue("invoices")
  },
})

/**
 * Fixed text before or after the value, such as a protocol and domain, so the user types only
 * the variable part.
 *
 * @summary when users type only the variable part, such as a subdomain
 */
export const WithText = meta.story({
  name: "With Text",
  render: () => (
    <Field className="w-80">
      <FieldLabel htmlFor="input-group-text-subdomain">Subdomain</FieldLabel>
      <InputGroup>
        <InputGroupInput id="input-group-text-subdomain" placeholder="acme" />
        <InputGroupAddon>
          <InputGroupText>https://</InputGroupText>
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">
          <InputGroupText>.example.com</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
    </Field>
  ),
})

/**
 * An action on the value, such as copy. Icon-only `InputGroupButton`s need an `aria-label`.
 *
 * @summary for an action on the value, such as copy
 */
export const WithButton = meta.story({
  name: "With Button",
  render: () => (
    <Field className="w-80">
      <FieldLabel htmlFor="input-group-button-key">API key</FieldLabel>
      <InputGroup>
        <InputGroupInput
          id="input-group-button-key"
          defaultValue="key_demo_8f2a9c41"
          readOnly
        />
        <InputGroupAddon align="inline-end">
          <InputGroupButton size="icon-xs" aria-label="Copy API key">
            <CopyIcon />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </Field>
  ),
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: "Copy API key" })
    await userEvent.click(button)
    await expect(button).toHaveFocus()
  },
})

/**
 * A message composer: `InputGroupTextarea` with a `block-end` addon for the toolbar and send
 * button below the text.
 *
 * @summary for a message composer with a toolbar and send button
 */
export const WithTextarea = meta.story({
  name: "With Textarea",
  render: () => (
    <InputGroup className="w-96">
      <InputGroupTextarea placeholder="Ask anything…" aria-label="Message" />
      <InputGroupAddon align="block-end">
        <InputGroupText>Shift + Enter for a new line</InputGroupText>
        <InputGroupButton
          size="icon-xs"
          variant="default"
          className="ml-auto"
          aria-label="Send message"
        >
          <ArrowUpIcon />
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
})

/**
 * A label above the value inside the border, using a `block-start` addon.
 *
 * @summary when the label belongs inside the field's border
 */
export const BlockStart = meta.story({
  name: "Block Start",
  render: () => (
    <InputGroup className="w-80">
      <InputGroupInput
        id="input-group-block-email"
        placeholder="you@example.com"
      />
      <InputGroupAddon align="block-start">
        <label htmlFor="input-group-block-email" className="text-foreground">
          Email
        </label>
      </InputGroupAddon>
    </InputGroup>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("textbox", { name: "Email" })).toBeVisible()
  },
})

/**
 * Set `aria-invalid` on the control: the whole group gets the error border.
 *
 * @summary when the grouped value fails validation
 */
export const Invalid = meta.story({
  name: "Invalid",
  render: () => (
    <Field className="w-80" data-invalid>
      <FieldLabel htmlFor="input-group-invalid-subdomain">Subdomain</FieldLabel>
      <InputGroup>
        <InputGroupInput
          id="input-group-invalid-subdomain"
          defaultValue="acme inc"
          aria-invalid
          aria-describedby="input-group-invalid-subdomain-error"
        />
        <InputGroupAddon align="inline-end">
          <InputGroupText>.example.com</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
      <FieldError id="input-group-invalid-subdomain-error">
        Use letters, digits and dashes only.
      </FieldError>
    </Field>
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("textbox", { name: "Subdomain" })
    ).toHaveAttribute("aria-invalid", "true")
  },
})

/**
 * Disable the control and the whole group dims.
 *
 * @summary when the grouped field is locked, such as by plan or role
 */
export const Disabled = meta.story({
  name: "Disabled",
  render: () => (
    <InputGroup className="w-72">
      <InputGroupInput placeholder="Search…" aria-label="Search" disabled />
      <InputGroupAddon>
        <SearchIcon />
      </InputGroupAddon>
    </InputGroup>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("textbox", { name: "Search" })).toBeDisabled()
  },
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
