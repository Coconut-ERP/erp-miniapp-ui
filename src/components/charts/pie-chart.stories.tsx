import preview from "../../../.storybook/preview"
import { expect, waitFor } from "storybook/test"
import type { ChartConfig } from "@/components/ui/chart"
import { PieChart } from "./pie-chart"

const data = [
  { browser: "chrome", visitors: 275 },
  { browser: "safari", visitors: 200 },
  { browser: "firefox", visitors: 187 },
  { browser: "edge", visitors: 173 },
  { browser: "other", visitors: 90 },
]

const config = {
  chrome: { label: "Chrome", color: "var(--chart-1)" },
  safari: { label: "Safari", color: "var(--chart-2)" },
  firefox: { label: "Firefox", color: "var(--chart-3)" },
  edge: { label: "Edge", color: "var(--chart-4)" },
  other: { label: "Other", color: "var(--chart-5)" },
} satisfies ChartConfig

/**
 * PieChart draws a pie or donut from plain props: pass `data`, the `categoryKey` that names each slice, the
 * `valueKey` with its size, and a `ChartConfig` keyed by category value (slice `chrome` is colored
 * `var(--color-chrome)`; a `fill` field in the row wins). Use `donut` with `centerValue`/`centerLabel` for a total
 * in the hole, `showValueLabels` to print values, and `valueFormatter` for labels and tooltip. For anything the
 * props do not cover, pass Recharts elements as `children`, or compose [ChartContainer](?path=/docs/ui-chart--docs) by hand.
 *
 * @summary Pie or donut chart from data + config props; center value, value labels, legend and formatter
 */
const meta = preview.meta({
  title: "Charts/Pie Chart",
  component: PieChart,
  args: { data, config, categoryKey: "browser", valueKey: "visitors" },
})

/**
 * Show how a whole splits into a few parts.
 *
 * @summary one slice per row
 */
export const Default = meta.story({
  name: "Default",
  play: async ({ canvasElement }) => {
    await waitFor(() =>
      expect(
        canvasElement.querySelectorAll(".recharts-pie-sector").length
      ).toBe(data.length)
    )
  },
})

/**
 * A ring instead of a full pie; easier to compare slice lengths and leaves room in the middle.
 *
 * @summary pie with a hole in the middle
 */
export const Donut = meta.story({ name: "Donut", args: { donut: true } })

/**
 * Put the total (or any key figure) in the donut hole with a caption under it.
 *
 * @summary donut with a total and caption in the middle
 */
export const DonutWithCenterValue = meta.story({
  name: "Donut With Center Value",
  args: { donut: true, centerValue: 925, centerLabel: "Visitors" },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText("925")).toBeInTheDocument()
    await expect(canvas.getByText("Visitors")).toBeInTheDocument()
  },
})

/**
 * Print each slice's value next to it when exact numbers matter; `valueFormatter` formats them.
 *
 * @summary values printed outside each slice
 */
export const ValueLabels = meta.story({
  name: "Value Labels",
  args: { showValueLabels: true, valueFormatter: (value) => `${value}` },
  play: async ({ canvas }) => {
    await expect(
      await canvas.findByText("275", {}, { timeout: 5000 })
    ).toBeInTheDocument()
  },
})

/**
 * Name the slices in a legend below the chart.
 *
 * @summary pie with a legend of the categories
 */
export const Legend = meta.story({
  name: "Legend",
  args: { showLegend: true },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText("Chrome")).toBeVisible()
    await expect(canvas.getByText("Other")).toBeVisible()
  },
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
