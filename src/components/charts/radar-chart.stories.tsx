import preview from "../../../.storybook/preview"
import { expect } from "storybook/test"
import type { ChartConfig } from "@/components/ui/chart"
import { RadarChart } from "./radar-chart"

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
 * RadarChart draws a radar (spider) chart from plain props: pass `data`, a `ChartConfig` (one key per series,
 * with label and color) and the `categoryKey` of the field that names each axis. Series are the `config` keys except
 * `categoryKey`, colored `var(--color-<key>)`. Use `showDots` to mark values, `gridShape` for polygon or circle
 * rings, `fillOpacity` (0 = outlines only), and the formatters for axis labels and tooltip. For anything the props do
 * not cover, pass Recharts elements as `children`, or compose [ChartContainer](?path=/docs/ui-chart--docs) by hand.
 *
 * @summary Radar chart from data + config props; dots, grid shape, fill opacity, legend and formatters
 */
const meta = preview.meta({
  title: "Charts/Radar Chart",
  component: RadarChart,
  args: {
    data,
    config: desktopOnly,
    categoryKey: "month",
    categoryFormatter: (value) => value.slice(0, 3),
  },
})

/**
 * Compare one series across several dimensions at a glance.
 *
 * @summary one filled series on a polygon grid
 */
export const Default = meta.story({
  name: "Default",
  play: async ({ canvasElement, canvas }) => {
    await expect(canvasElement.querySelectorAll(".recharts-radar").length).toBe(
      1
    )
    await expect(await canvas.findByText("Feb")).toBeInTheDocument()
  },
})

/**
 * Overlay several series to compare their profiles; the legend names each one.
 *
 * @summary two series overlaid, with a legend
 */
export const Multiple = meta.story({
  name: "Multiple",
  args: { config, showLegend: true },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText("Desktop")).toBeVisible()
    await expect(canvas.getByText("Mobile")).toBeVisible()
  },
})

/**
 * Mark each value with a dot so single points are easy to read.
 *
 * @summary dots on every value
 */
export const Dots = meta.story({
  name: "Dots",
  args: { showDots: true },
  play: async ({ canvasElement }) => {
    await expect(
      canvasElement.querySelectorAll(".recharts-radar-dot").length
    ).toBe(data.length)
  },
})

/**
 * Draw the grid as circles for a softer look.
 *
 * @summary grid rings as circles
 */
export const CircleGrid = meta.story({
  name: "Circle Grid",
  args: { gridShape: "circle" },
})

/**
 * Draw outlines only, so overlapping series stay readable.
 *
 * @summary two series as outlines without fill
 */
export const LinesOnly = meta.story({
  name: "Lines Only",
  args: { config, fillOpacity: 0 },
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
