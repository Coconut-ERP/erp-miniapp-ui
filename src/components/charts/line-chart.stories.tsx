import preview from "../../../.storybook/preview"
import { expect, waitFor } from "storybook/test"
import type { ChartConfig } from "@/components/ui/chart"
import { LineChart } from "./line-chart"

const data = [
  { month: "January", desktop: 186, mobile: 80 },
  { month: "February", desktop: 305, mobile: 200 },
  { month: "March", desktop: 237, mobile: 120 },
  { month: "April", desktop: 73, mobile: 190 },
  { month: "May", desktop: 209, mobile: 130 },
  { month: "June", desktop: 214, mobile: 140 },
]

const config = {
  desktop: { label: "Desktop", color: "var(--chart-1)" },
  mobile: { label: "Mobile", color: "var(--chart-2)" },
} satisfies ChartConfig

const desktopOnly = {
  desktop: { label: "Desktop", color: "var(--chart-1)" },
} satisfies ChartConfig

/**
 * LineChart draws a line chart from plain props: pass `data`, a `ChartConfig` (one key per series,
 * with label and color) and the `categoryKey` of the x-axis field. Series are the `config` keys except
 * `categoryKey`, colored `var(--color-<key>)`. Use `curve` for the line shape, `showDots` to mark points,
 * `showValueLabels` to print values, and the formatters for ticks, labels and tooltip. For anything the
 * props do not cover, pass Recharts elements as `children`, or compose
 * [ChartContainer](?path=/docs/ui-chart--docs) by hand.
 *
 * @summary Line chart from data + config props; curve, dots, value labels, legend and formatters
 */
const meta = preview.meta({
  title: "Charts/Line Chart",
  component: LineChart,
  args: {
    data,
    config: desktopOnly,
    categoryKey: "month",
    categoryFormatter: (value) => value.slice(0, 3),
    className: "max-w-lg",
  },
})

/**
 * Show how one value changes over time with a smooth line.
 *
 * @summary one series with a natural curve
 */
export const Default = meta.story({
  name: "Default",
  args: {
    title: "Desktop visitors per month",
    desc: "Visitors peak in February and dip in April.",
  },
  play: async ({ canvas, canvasElement }) => {
    await expect(
      canvasElement.querySelectorAll(".recharts-line-curve").length
    ).toBe(1)
    const svg = canvas.getByRole("application", {
      name: "Desktop visitors per month",
    })
    // Browsers read <desc> as the description (SVG-AAM); dom-accessibility-api does not, so check the element.
    await expect(svg.querySelector(":scope > desc")).toHaveTextContent(
      "Visitors peak in February and dip in April."
    )
  },
})

/**
 * Use straight segments when points are discrete measurements and smoothing would suggest values in between.
 *
 * @summary straight lines between points
 */
export const Linear = meta.story({ name: "Linear", args: { curve: "linear" } })

/**
 * Use steps when the value holds until the next point, such as a price or plan tier.
 *
 * @summary step lines for values that hold until the next change
 */
export const Step = meta.story({ name: "Step", args: { curve: "step" } })

/**
 * Compare several series over the same categories; the legend names each line.
 *
 * @summary two series with a legend
 */
export const Multiple = meta.story({
  name: "Multiple",
  args: { config, showLegend: true },
  play: async ({ canvas, canvasElement }) => {
    await expect(await canvas.findByText("Mobile")).toBeVisible()
    await expect(
      canvasElement.querySelectorAll(".recharts-line-curve").length
    ).toBe(2)
  },
})

/**
 * Mark each data point when readers compare single months, not only the trend.
 *
 * @summary a dot on every data point
 */
export const Dots = meta.story({
  name: "Dots",
  args: { curve: "linear", showDots: true },
  play: async ({ canvasElement }) => {
    await expect(
      canvasElement.querySelectorAll(".recharts-line-dot").length
    ).toBe(data.length)
  },
})

/**
 * Print each value above its point when exact numbers matter; `valueFormatter` formats them.
 *
 * @summary values printed above each point
 */
export const ValueLabels = meta.story({
  name: "Value Labels",
  args: { showValueLabels: true, valueFormatter: (value) => `${value} visits` },
  play: async ({ canvas }) => {
    // Recharts draws line labels only after the 1.5 s line animation.
    await expect(
      await canvas.findByText("305 visits", {}, { timeout: 5000 })
    ).toBeInTheDocument()
  },
})

/**
 * Numbers work as categories too, such as hours, including 0; the tooltip header shows the number itself.
 *
 * @summary numeric categories (hours from 0) on the x-axis
 */
export const NumericCategories = meta.story({
  name: "Numeric Categories",
  args: {
    data: [
      { hour: 0, desktop: 186 },
      { hour: 6, desktop: 305 },
      { hour: 12, desktop: 237 },
      { hour: 18, desktop: 273 },
    ],
    categoryKey: "hour",
    categoryFormatter: undefined,
    title: "Desktop visitors per hour",
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    // Keyboard instead of hover: Recharts' accessibility layer moves the tooltip with the arrow keys.
    canvas
      .getByRole("application", { name: "Desktop visitors per hour" })
      .focus()
    // the first ArrowRight lands on the second point; ArrowLeft goes back to category 0, which must still get a header
    await userEvent.keyboard("{ArrowRight}{ArrowLeft}")
    const tooltip = canvasElement.querySelector<HTMLElement>(
      ".recharts-tooltip-wrapper"
    )!
    await waitFor(() =>
      expect(tooltip.querySelector(".font-medium")).toHaveTextContent(/^0$/)
    )
    await expect(tooltip.querySelector(".font-medium")).not.toHaveTextContent(
      "Desktop"
    )
  },
})

/**
 * A `config` entry without `label` still gets a legend entry, named by its key.
 *
 * @summary legend falls back to the series key without a label
 */
export const UnlabeledSeries = meta.story({
  name: "Unlabeled Series",
  args: { config: { desktop: { color: "var(--chart-1)" } }, showLegend: true },
  play: async ({ canvasElement }) => {
    await expect(
      canvasElement.querySelector(".recharts-legend-wrapper")
    ).toHaveTextContent("desktop")
  },
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
