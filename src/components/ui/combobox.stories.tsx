import preview from "../../../.storybook/preview"
import { expect, fn, screen, waitFor } from "storybook/test"
import { Field, FieldLabel } from "@/components/ui/field"
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxSeparator,
  ComboboxValue,
  useComboboxAnchor,
} from "@/components/ui/combobox"

/**
 * Combobox is a text input that filters a list as the user types, then picks one or more values.
 * Pass the options as `items` to `Combobox`, render them in `ComboboxList` with a function child,
 * and add `ComboboxEmpty` for the no-match case. Use `multiple` with `ComboboxChips` for tags.
 * For a short list without typing use [Select](?path=/docs/ui-select--docs); for a menu of actions
 * and search across commands use [Command](?path=/docs/ui-command--docs).
 *
 * Props (Base UI `Combobox.Root`, passed through unchanged; https://base-ui.com/react/components/combobox):
 * - `items`: the options (strings, objects, or groups `{ value, items }`); `ComboboxList` renders them with a function child.
 * - `value` / `defaultValue` / `onValueChange(value, details)`: controlled or uncontrolled selection (an array with `multiple`).
 * - `multiple`: pick several values; render them with `ComboboxChips` + `ComboboxValue`.
 * - `name`, `required`, `disabled`, `readOnly`: form behaviour; with `name` the value is submitted in a hidden input.
 * - `itemToStringLabel` / `itemToStringValue` / `isItemEqualToValue`: how object items are shown, submitted and compared.
 * - `inputValue` / `onInputValueChange`, `filter`, `autoHighlight`, `open` / `onOpenChange`: control typing, filtering and the popup.
 *
 * @summary a text input that filters a list to pick one or more values
 */
const meta = preview.meta({
  title: "UI/Combobox",
  component: Combobox,
  subcomponents: {
    ComboboxInput,
    ComboboxContent,
    ComboboxList,
    ComboboxItem,
    ComboboxEmpty,
    ComboboxGroup,
    ComboboxLabel,
    ComboboxSeparator,
    ComboboxChips,
    ComboboxChip,
    ComboboxChipsInput,
    ComboboxValue,
  },
})

/**
 * A long list the user knows by name, such as a framework or a country: typing narrows it down.
 *
 * @summary for a long list users know by name, such as a country
 */
export const Default = meta.story({
  name: "Default",
  args: { onValueChange: fn() },
  render: (args) => (
    <Field className="w-64">
      <FieldLabel htmlFor="combobox-default-framework">Framework</FieldLabel>
      <Combobox
        {...args}
        items={["Next.js", "Remix", "Astro", "SvelteKit", "Nuxt"]}
      >
        <ComboboxInput
          id="combobox-default-framework"
          placeholder="Search frameworks"
        />
        <ComboboxContent>
          <ComboboxEmpty>No framework found.</ComboboxEmpty>
          <ComboboxList>
            {(item: string) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>
  ),
  play: async ({ canvas, userEvent, args }) => {
    const input = canvas.getByRole("combobox", { name: "Framework" })
    await userEvent.type(input, "as")
    const option = await screen.findByRole("option", { name: "Astro" })
    await waitFor(() => expect(option).toBeVisible())
    await expect(
      screen.queryByRole("option", { name: "Remix" })
    ).not.toBeInTheDocument()
    await userEvent.click(option)
    await waitFor(() => expect(input).toHaveValue("Astro"))
    await expect(args.onValueChange).toHaveBeenCalledWith(
      "Astro",
      expect.anything()
    )
  },
})

/**
 * Pick several values, such as labels on an issue. Chosen values show as removable chips; anchor
 * the popup to the chips with `useComboboxAnchor`.
 *
 * @summary to pick several values from a long list, such as labels on an issue
 */
export const Multiple = meta.story({
  name: "Multiple",
  render: function MultipleRender() {
    const anchor = useComboboxAnchor()
    return (
      <Field className="w-80">
        <FieldLabel htmlFor="combobox-multiple-labels">Labels</FieldLabel>
        <Combobox
          multiple
          defaultValue={["Bug"]}
          items={["Bug", "Feature", "Docs", "Question"]}
        >
          <ComboboxChips ref={anchor}>
            <ComboboxValue>
              {(values: string[]) =>
                values.map((value) => (
                  <ComboboxChip key={value}>{value}</ComboboxChip>
                ))
              }
            </ComboboxValue>
            <ComboboxChipsInput
              id="combobox-multiple-labels"
              placeholder="Add label"
            />
          </ComboboxChips>
          <ComboboxContent anchor={anchor}>
            <ComboboxEmpty>No label found.</ComboboxEmpty>
            <ComboboxList>
              {(item: string) => (
                <ComboboxItem key={item} value={item}>
                  {item}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </Field>
    )
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(
      canvas.getByRole("combobox", { name: "Labels" }),
      "Doc"
    )
    const option = await screen.findByRole("option", { name: "Docs" })
    await waitFor(() => expect(option).toBeVisible())
    await userEvent.click(option)
    await waitFor(() => expect(canvas.getByText("Docs")).toBeInTheDocument())
    await expect(canvas.getByText("Bug")).toBeInTheDocument()
    await expect(
      canvas.getAllByRole("button", { name: "Remove" })
    ).toHaveLength(2)
  },
})

/**
 * Group options under headings, such as time zones by region. Pass groups as `items` and render
 * each with `ComboboxGroup` + `ComboboxLabel`.
 *
 * @summary when options fall into groups, such as time zones by region
 */
export const WithGroups = meta.story({
  name: "With Groups",
  render: () => (
    <Field className="w-64">
      <FieldLabel htmlFor="combobox-groups-timezone">Time zone</FieldLabel>
      <Combobox
        items={[
          { value: "Europe", items: ["London", "Berlin", "Paris"] },
          { value: "Asia", items: ["Tokyo", "Hanoi", "Singapore"] },
        ]}
      >
        <ComboboxInput
          id="combobox-groups-timezone"
          placeholder="Search cities"
        />
        <ComboboxContent>
          <ComboboxEmpty>No city found.</ComboboxEmpty>
          <ComboboxList>
            {(group: { value: string; items: string[] }, index: number) => (
              <ComboboxGroup key={group.value} items={group.items}>
                {index > 0 && <ComboboxSeparator />}
                <ComboboxLabel>{group.value}</ComboboxLabel>
                {group.items.map((item) => (
                  <ComboboxItem key={item} value={item}>
                    {item}
                  </ComboboxItem>
                ))}
              </ComboboxGroup>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>
  ),
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("combobox", { name: "Time zone" })
    await userEvent.click(input)
    const option = await screen.findByRole("option", { name: "Hanoi" })
    await waitFor(() => expect(option).toBeVisible())
    await userEvent.click(option)
    await waitFor(() => expect(input).toHaveValue("Hanoi"))
  },
})

/**
 * An optional field the user may want to empty again. `showClear` adds a clear button.
 *
 * @summary for an optional field users may want to empty again
 */
export const WithClear = meta.story({
  name: "With Clear",
  render: () => (
    <Field className="w-64">
      <FieldLabel htmlFor="combobox-clear-assignee">Assignee</FieldLabel>
      <Combobox
        defaultValue="Ada Lovelace"
        items={["Ada Lovelace", "Alan Turing", "Grace Hopper"]}
      >
        <ComboboxInput
          id="combobox-clear-assignee"
          placeholder="Unassigned"
          showClear
        />
        <ComboboxContent>
          <ComboboxEmpty>No person found.</ComboboxEmpty>
          <ComboboxList>
            {(item: string) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>
  ),
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("combobox", { name: "Assignee" })
    await expect(input).toHaveValue("Ada Lovelace")
    await userEvent.click(canvas.getByRole("button", { name: "Clear" }))
    await waitFor(() => expect(input).toHaveValue(""))
  },
})

/**
 * The value cannot change right now, for example while the form is saving.
 *
 * @summary when the value cannot change right now, such as while the form saves
 */
export const Disabled = meta.story({
  name: "Disabled",
  render: () => (
    <Field className="w-64" data-disabled>
      <FieldLabel htmlFor="combobox-disabled-framework">Framework</FieldLabel>
      <Combobox disabled defaultValue="Astro" items={["Next.js", "Astro"]}>
        <ComboboxInput id="combobox-disabled-framework" disabled />
        <ComboboxContent>
          <ComboboxList>
            {(item: string) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("combobox", { name: "Framework" })
    ).toBeDisabled()
  },
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
