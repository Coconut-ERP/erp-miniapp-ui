import preview from "../../../.storybook/preview"
import { expect } from "storybook/test"
import { ReferenceLine } from "recharts"
import type { ChartConfig } from "@/components/ui/chart"
import { AreaChart } from "./area-chart"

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

/**
 * AreaChart draws an area chart from plain props: pass `data`, a `ChartConfig` (one key per series,
 * with label and color) and the `categoryKey` of the x-axis field. Series are the `config` keys except
 * `categoryKey`, colored `var(--color-<key>)`. Use `stackMode` to stack, `curve` for the line shape,
 * `gradient` for a faded fill, and the formatters for ticks and tooltip. For anything the props do not
 * cover, pass Recharts elements as `children`, or compose [ChartContainer](?path=/docs/ui-chart--docs)
 * by hand.
 *
 * @summary Area chart from data + config props; stack, curve, gradient, legend and formatters
 */
const meta = preview.meta({
  title: "Charts/Area Chart",
  component: AreaChart,
  args: {
    data,
    config,
    categoryKey: "month",
    categoryFormatter: (value) => value.slice(0, 3),
    className: "max-w-lg",
  },
})

/**
 * Show how one or more series change over time, with overlapping translucent areas.
 *
 * @summary the default overlapping area chart with natural curves
 */
export const Default = meta.story({
  name: "Default",
  play: async ({ canvasElement }) => {
    await expect(
      canvasElement.querySelectorAll(".recharts-area-area").length
    ).toBeGreaterThan(0)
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
 * Stack the series to show how parts add up to a total.
 *
 * @summary series stacked on top of each other to show a total
 */
export const Stacked = meta.story({
  name: "Stacked",
  args: { stackMode: "normal" },
})

/**
 * Stack the series to fill 100% to compare their shares, not their amounts; the value axis shows percents.
 *
 * @summary stacked to 100% to compare each series' share
 */
export const Percent = meta.story({
  name: "Percent",
  args: { stackMode: "percent", showYAxis: true },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText("100%")).toBeInTheDocument()
  },
})

/**
 * Fade the fill from top to bottom for a lighter look, often on dashboards with one or two series.
 *
 * @summary areas with a vertical gradient fill
 */
export const Gradient = meta.story({
  name: "Gradient",
  args: { gradient: true, stackMode: "normal" },
})

/**
 * Name the series below the chart when the colors alone do not say which is which.
 *
 * @summary a legend that names each series
 */
export const Legend = meta.story({
  name: "Legend",
  args: { showLegend: true, stackMode: "normal" },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText("Desktop")).toBeVisible()
    await expect(canvas.getByText("Mobile")).toBeVisible()
  },
})

/**
 * A `config` key without `color` or `theme` only names things (shadcn's `visitors: { label }`); it is not drawn
 * as a series, and gets no legend or tooltip row.
 *
 * @summary label-only config keys are not series
 */
export const LabelOnlyConfigKey = meta.story({
  name: "Label-only Config Key",
  args: {
    showLegend: true,
    config: { visitors: { label: "Visitors" }, ...config },
  },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText("Desktop")).toBeVisible()
    await expect(canvas.getByText("Mobile")).toBeVisible()
    await expect(canvas.queryByText("Visitors")).toBeNull()
  },
})

/**
 * Show the value axis when readers need the scale; `valueFormatter` formats its ticks and the tooltip values.
 *
 * @summary a y-axis with formatted values, such as currency
 */
export const YAxisValueFormatter = meta.story({
  name: "Y Axis + valueFormatter",
  args: { showYAxis: true, valueFormatter: (value) => `$${value}` },
  play: async ({ canvas }) => {
    await expect(
      (await canvas.findAllByText(/^\$\d+$/)).length
    ).toBeGreaterThan(0)
  },
})

/**
 * Pass Recharts elements as `children` for what the props do not cover, such as a target line.
 *
 * @summary children escape hatch: a ReferenceLine marks a target
 */
export const Children = meta.story({
  name: "Children escape hatch",
  args: {
    children: (
      <ReferenceLine
        y={200}
        stroke="var(--muted-foreground)"
        strokeDasharray="4 4"
        label="Target"
      />
    ),
  },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText("Target")).toBeInTheDocument()
  },
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
