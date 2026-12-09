import preview from "../../../.storybook/preview"
import { expect, fn } from "storybook/test"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Slider } from "@/components/ui/slider"

/**
 * Slider picks a number, or a range with two thumbs, where the rough position matters more than
 * the exact value: volume, price range, zoom. Name it with a `FieldLabel` that has an `id` and
 * pass that id as `aria-labelledby` (see [Field](?path=/docs/ui-field--docs)). When the exact
 * number matters, use a number [Input](?path=/docs/ui-input--docs). For a read-only bar use
 * [Progress](?path=/docs/ui-progress--docs). Always pass `value`/`defaultValue` as an array
 * (`[50]`): a plain number renders two thumbs.
 *
 * @summary picks a number or a range by dragging a thumb
 */
const meta = preview.meta({
  title: "UI/Slider",
  component: Slider,
})

/**
 * A single value with one thumb. Arrow keys step the value; Page Up/Down step faster.
 *
 * @summary to pick one value on a scale, such as volume
 */
export const Default = meta.story({
  name: "Default",
  args: { onValueChange: fn() },
  render: (args) => (
    <Field className="w-64">
      <FieldLabel id="slider-default-label">Volume</FieldLabel>
      <Slider
        defaultValue={[50]}
        max={100}
        aria-labelledby="slider-default-label"
        {...args}
      />
    </Field>
  ),
  play: async ({ canvas, userEvent, args }) => {
    const thumb = canvas.getByRole("slider", { name: "Volume" })
    await expect(thumb).toHaveAttribute("aria-valuenow", "50")
    thumb.focus()
    await userEvent.keyboard("{ArrowRight}")
    await expect(thumb).toHaveAttribute("aria-valuenow", "51")
    await expect(args.onValueChange).toHaveBeenCalledOnce()
  },
})

/**
 * Pass an array as `defaultValue` (or `value`) to get one thumb per entry, for a min/max filter.
 *
 * @summary to filter by a minimum and maximum, such as a price range
 */
export const Range = meta.story({
  name: "Range",
  render: () => (
    <Field className="w-64">
      <FieldLabel id="slider-range-label">Price</FieldLabel>
      <Slider
        defaultValue={[20, 80]}
        max={100}
        aria-labelledby="slider-range-label"
      />
      <FieldDescription>From $20 to $80.</FieldDescription>
    </Field>
  ),
  play: async ({ canvas }) => {
    const thumbs = canvas.getAllByRole("slider", { name: "Price" })
    await expect(thumbs).toHaveLength(2)
    await expect(thumbs[0]).toHaveAttribute("aria-valuenow", "20")
    await expect(thumbs[1]).toHaveAttribute("aria-valuenow", "80")
  },
})

/**
 * `step` snaps the value to fixed increments, such as 10% zoom levels.
 *
 * @summary when only fixed increments make sense, such as zoom levels
 */
export const Step = meta.story({
  name: "Step",
  render: () => (
    <Field className="w-64">
      <FieldLabel id="slider-step-label">Zoom</FieldLabel>
      <Slider
        defaultValue={[100]}
        min={50}
        max={200}
        step={10}
        aria-labelledby="slider-step-label"
      />
    </Field>
  ),
  play: async ({ canvas, userEvent }) => {
    const thumb = canvas.getByRole("slider", { name: "Zoom" })
    thumb.focus()
    await userEvent.keyboard("{ArrowRight}")
    await expect(thumb).toHaveAttribute("aria-valuenow", "110")
  },
})

/**
 * `orientation="vertical"` for equalizers or a narrow side panel. The slider fills the height of
 * its container (at least 10rem).
 *
 * @summary for equalizers or a narrow side panel
 */
export const Vertical = meta.story({
  name: "Vertical",
  render: () => (
    <div className="flex h-48 flex-col items-center gap-2">
      <Slider
        defaultValue={[30]}
        orientation="vertical"
        aria-labelledby="slider-vertical-label"
      />
      <FieldLabel id="slider-vertical-label">Bass</FieldLabel>
    </div>
  ),
})

/**
 * A value the user cannot change right now.
 *
 * @summary when the value is locked, such as by plan or role
 */
export const Disabled = meta.story({
  name: "Disabled",
  render: () => (
    <Field className="w-64" data-disabled>
      <FieldLabel id="slider-disabled-label">Brightness</FieldLabel>
      <Slider
        defaultValue={[70]}
        disabled
        aria-labelledby="slider-disabled-label"
      />
    </Field>
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("slider", { name: "Brightness" })
    ).toBeDisabled()
  },
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
