import preview from "../../../.storybook/preview"
import { expect } from "storybook/test"
import type { ChartConfig } from "@/components/ui/chart"
import { BarChart } from "./bar-chart"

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
 * BarChart draws a bar chart from plain props: pass `data`, a `ChartConfig` (one key per series,
 * with label and color) and the `categoryKey` of the category field. Series are the `config` keys except
 * `categoryKey`, colored `var(--color-<key>)`. Use `orientation` for horizontal bars, `stackMode` to stack,
 * `radius` for the corners, `showValueLabels` to print values, and the formatters for ticks, labels and
 * tooltip. `showXAxis`/`showYAxis` always mean the screen axes; by default
 * the category axis is shown and the value axis hidden, in both orientations. For anything the props do not cover, pass
 * Recharts elements as `children`, or compose [ChartContainer](?path=/docs/ui-chart--docs) by hand.
 *
 * @summary Bar chart from data + config props; orientation, stack, radius, value labels, legend and formatters
 */
const meta = preview.meta({
  title: "Charts/Bar Chart",
  component: BarChart,
  args: {
    data,
    config: desktopOnly,
    categoryKey: "month",
    categoryFormatter: (value) => value.slice(0, 3),
    className: "max-w-lg",
  },
})

/**
 * Compare one amount across categories, such as visitors per month.
 *
 * @summary one series of vertical bars
 */
export const Default = meta.story({
  name: "Default",
  play: async ({ canvasElement }) => {
    await expect(
      canvasElement.querySelectorAll(".recharts-bar-rectangle").length
    ).toBe(data.length)
  },
})

/**
 * Put bars of several series side by side to compare them per category.
 *
 * @summary two series grouped per category
 */
export const Multiple = meta.story({
  name: "Multiple",
  args: { config, tooltipIndicator: "dashed" },
})

/**
 * Lay bars horizontally when category names are long or there are many categories; the categories move
 * to the y-axis, which is shown by default while the value axis is hidden.
 *
 * @summary horizontal bars with the categories on the y-axis
 */
export const Horizontal = meta.story({
  name: "Horizontal",
  args: { orientation: "horizontal" },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText("Feb")).toBeVisible()
  },
})

/**
 * Stack the series to show how parts add up to a total; the legend names each part.
 *
 * @summary series stacked into one bar per category, with a legend
 */
export const Stacked = meta.story({
  name: "Stacked",
  args: { config, stackMode: "normal", showLegend: true },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText("Desktop")).toBeVisible()
    await expect(canvas.getByText("Mobile")).toBeVisible()
  },
})

/**
 * Stack the series to fill 100% to compare their shares, not their amounts; the value axis shows percents.
 *
 * @summary stacked to 100% to compare each series' share
 */
export const Percent = meta.story({
  name: "Percent",
  args: { config, stackMode: "percent", showYAxis: true },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText("100%")).toBeInTheDocument()
  },
})

/**
 * Print each value at the end of its bar when exact numbers matter; `valueFormatter` formats them.
 *
 * @summary values printed above each bar
 */
export const ValueLabels = meta.story({
  name: "Value Labels",
  args: { showValueLabels: true, valueFormatter: (value) => `${value} visits` },
  play: async ({ canvas }) => {
    await expect(
      await canvas.findByText("305 visits", {}, { timeout: 5000 })
    ).toBeInTheDocument()
  },
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
