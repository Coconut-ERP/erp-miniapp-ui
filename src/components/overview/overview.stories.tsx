import preview from "../../../.storybook/preview"
import { expect } from "storybook/test"
import PreviewExample from "./preview"

/**
 * The shadcn `/create` preview grid, rendered with this library's components.
 * Switch light and dark with the theme toolbar.
 */
const meta = preview.meta({
  title: "Overview/Showcase",
  component: PreviewExample,
  parameters: { layout: "fullscreen" },
  // Storybook showcase only, not in the package: keep it out of the agent manifest
  tags: ["!autodocs", "!manifest"],
})

export const Default = meta.story({
  name: "Default",
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Traffic channels")).toBeVisible()
    await expect(
      canvas.getByRole("button", { name: "Book Appointment" })
    ).toBeVisible()
  },
})
