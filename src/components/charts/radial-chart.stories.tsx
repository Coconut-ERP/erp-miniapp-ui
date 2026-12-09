import preview from "../../../.storybook/preview"
import { expect, waitFor } from "storybook/test"
import type { ChartConfig } from "@/components/ui/chart"
import { RadialChart } from "./radial-chart"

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
 * RadialChart draws one ring per row from plain props: pass `data`, the `categoryKey` that names each ring, the
 * `valueKey` with its value, and a `ChartConfig` keyed by category value (ring `chrome` is colored
 * `var(--color-chrome)`; a `fill` field in the row wins). Set `maxValue` for a gauge that fills a fraction of the
 * circle, and `centerValue`/`centerLabel` for a figure in the middle. For anything the props do not cover, pass
 * Recharts elements as `children`, or compose [ChartContainer](?path=/docs/ui-chart--docs) by hand.
 *
 * @summary Radial bar chart from data + config props; gauge via maxValue, center value, legend and formatter
 */
const meta = preview.meta({
  title: "Charts/Radial Chart",
  component: RadialChart,
  args: { data, config, categoryKey: "browser", valueKey: "visitors" },
})

/**
 * Compare a few values as concentric rings; the largest spans the full circle.
 *
 * @summary one ring per row
 */
export const Default = meta.story({
  name: "Default",
  play: async ({ canvasElement }) => {
    await waitFor(() =>
      expect(
        canvasElement.querySelectorAll(".recharts-radial-bar-sector").length
      ).toBe(data.length)
    )
  },
})

/**
 * Show progress toward a target: one value drawn as a share of `maxValue`, with the figure in the middle.
 *
 * @summary one value as a fraction of maxValue, with a center value
 */
export const Gauge = meta.story({
  name: "Gauge",
  args: {
    data: [{ browser: "safari", visitors: 1260 }],
    maxValue: 2000,
    centerValue: 1260,
    centerLabel: "Visitors",
  },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText("1,260")).toBeInTheDocument()
    await expect(canvas.getByText("Visitors")).toBeInTheDocument()
  },
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
