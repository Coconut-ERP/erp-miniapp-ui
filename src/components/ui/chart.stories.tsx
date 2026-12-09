import preview from "../../../.storybook/preview"
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  Pie,
  PieChart,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  XAxis,
} from "recharts"
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"

/**
 * Chart themes [Recharts](https://recharts.org) charts with the design tokens. Describe each series in
 * a `ChartConfig` (label and `color`, or `theme` with light/dark colors) and wrap any Recharts chart
 * in `ChartContainer config={…}`; it exposes each key as `var(--color-<key>)` for fills and strokes.
 * Add `ChartTooltip`/`ChartTooltipContent` and `ChartLegend`/`ChartLegendContent` for themed tooltips
 * and legends. Give the container a height or `aspect-*` class. For exact numbers that users read
 * one by one, use [Table](?path=/docs/ui-table--docs) instead.
 *
 * @summary Recharts charts themed with tokens via ChartContainer and ChartConfig
 */
const meta = preview.meta({
  title: "UI/Chart",
  component: ChartContainer,
  subcomponents: {
    ChartTooltip,
    ChartTooltipContent,
    ChartLegend,
    ChartLegendContent,
  },
  // Each story passes the chart as JSX children; this only satisfies the required prop.
  args: { children: null },
})

/**
 * Compare amounts across categories, such as visitors per month on two devices.
 *
 * @summary to compare amounts across categories; the default is a grouped bar chart
 */
export const Default = meta.story({
  name: "Default",
  args: {
    config: {
      desktop: { label: "Desktop", color: "var(--chart-1)" },
      mobile: { label: "Mobile", color: "var(--chart-2)" },
    } satisfies ChartConfig,
  },
  render: (args) => (
    <ChartContainer {...args} className="h-64 w-full max-w-lg">
      <BarChart
        accessibilityLayer
        data={[
          { month: "January", desktop: 186, mobile: 80 },
          { month: "February", desktop: 305, mobile: 200 },
          { month: "March", desktop: 237, mobile: 120 },
          { month: "April", desktop: 73, mobile: 190 },
          { month: "May", desktop: 209, mobile: 130 },
          { month: "June", desktop: 214, mobile: 140 },
        ]}
      >
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="month"
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => value.slice(0, 3)}
        />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="desktop" fill="var(--color-desktop)" radius={4} />
        <Bar dataKey="mobile" fill="var(--color-mobile)" radius={4} />
      </BarChart>
    </ChartContainer>
  ),
})

/**
 * Show a trend over time, such as daily active users.
 *
 * @summary to show a trend over time, such as daily active users
 */
export const LineStory = meta.story({
  name: "Line",
  args: {
    config: {
      users: { label: "Active users", color: "var(--chart-1)" },
    } satisfies ChartConfig,
  },
  render: (args) => (
    <ChartContainer {...args} className="h-64 w-full max-w-lg">
      <LineChart
        accessibilityLayer
        data={[
          { day: "Mon", users: 1240 },
          { day: "Tue", users: 1380 },
          { day: "Wed", users: 1310 },
          { day: "Thu", users: 1520 },
          { day: "Fri", users: 1610 },
          { day: "Sat", users: 990 },
          { day: "Sun", users: 870 },
        ]}
        margin={{ left: 12, right: 12 }}
      >
        <CartesianGrid vertical={false} />
        <XAxis dataKey="day" tickLine={false} axisLine={false} />
        <ChartTooltip content={<ChartTooltipContent hideLabel />} />
        <Line
          dataKey="users"
          type="monotone"
          stroke="var(--color-users)"
          strokeWidth={2}
          dot={false}
        />
      </LineChart>
    </ChartContainer>
  ),
})

/**
 * Show how parts add up to a total over time, with a legend to name the stacked series.
 *
 * @summary to show how parts add up to a total over time
 */
export const AreaStory = meta.story({
  name: "Area",
  args: {
    config: {
      organic: { label: "Organic", color: "var(--chart-1)" },
      paid: { label: "Paid", color: "var(--chart-2)" },
    } satisfies ChartConfig,
  },
  render: (args) => (
    <ChartContainer {...args} className="h-64 w-full max-w-lg">
      <AreaChart
        accessibilityLayer
        data={[
          { month: "Jan", organic: 420, paid: 180 },
          { month: "Feb", organic: 460, paid: 210 },
          { month: "Mar", organic: 510, paid: 260 },
          { month: "Apr", organic: 490, paid: 300 },
          { month: "May", organic: 580, paid: 280 },
          { month: "Jun", organic: 640, paid: 320 },
        ]}
        margin={{ left: 12, right: 12 }}
      >
        <CartesianGrid vertical={false} />
        <XAxis dataKey="month" tickLine={false} axisLine={false} />
        <ChartTooltip content={<ChartTooltipContent indicator="dot" />} />
        <Area
          dataKey="paid"
          type="natural"
          stackId="a"
          fill="var(--color-paid)"
          fillOpacity={0.4}
          stroke="var(--color-paid)"
        />
        <Area
          dataKey="organic"
          type="natural"
          stackId="a"
          fill="var(--color-organic)"
          fillOpacity={0.4}
          stroke="var(--color-organic)"
        />
        <ChartLegend content={<ChartLegendContent />} />
      </AreaChart>
    </ChartContainer>
  ),
})

/**
 * Show shares of a whole with a few slices. Key each slice's config by the value of `nameKey` and set
 * `fill` per row.
 *
 * @summary to show the shares of a whole with a few slices
 */
export const PieStory = meta.story({
  name: "Pie",
  args: {
    config: {
      visitors: { label: "Visitors" },
      chrome: { label: "Chrome", color: "var(--chart-1)" },
      safari: { label: "Safari", color: "var(--chart-2)" },
      firefox: { label: "Firefox", color: "var(--chart-3)" },
      other: { label: "Other", color: "var(--chart-4)" },
    } satisfies ChartConfig,
  },
  render: (args) => (
    <ChartContainer {...args} className="aspect-square h-64">
      <PieChart>
        <ChartTooltip
          content={<ChartTooltipContent nameKey="browser" hideLabel />}
        />
        <Pie
          data={[
            { browser: "chrome", visitors: 275, fill: "var(--color-chrome)" },
            { browser: "safari", visitors: 200, fill: "var(--color-safari)" },
            { browser: "firefox", visitors: 187, fill: "var(--color-firefox)" },
            { browser: "other", visitors: 90, fill: "var(--color-other)" },
          ]}
          dataKey="visitors"
          nameKey="browser"
          innerRadius={60}
        />
        <ChartLegend content={<ChartLegendContent nameKey="browser" />} />
      </PieChart>
    </ChartContainer>
  ),
})

/**
 * Compare several metrics of one subject at a glance, such as skill scores.
 *
 * @summary to compare several metrics of one subject, such as skill scores
 */
export const RadarStory = meta.story({
  name: "Radar",
  args: {
    config: {
      score: { label: "Score", color: "var(--chart-1)" },
    } satisfies ChartConfig,
  },
  render: (args) => (
    <ChartContainer {...args} className="aspect-square h-64">
      <RadarChart
        data={[
          { skill: "Speed", score: 80 },
          { skill: "Quality", score: 92 },
          { skill: "Docs", score: 64 },
          { skill: "Tests", score: 71 },
          { skill: "Support", score: 88 },
        ]}
      >
        <ChartTooltip content={<ChartTooltipContent />} />
        <PolarGrid />
        <PolarAngleAxis dataKey="skill" />
        <Radar dataKey="score" fill="var(--color-score)" fillOpacity={0.6} />
      </RadarChart>
    </ChartContainer>
  ),
})

/**
 * `indicator="line"` or `"dashed"` on `ChartTooltipContent` changes the series marker; here the
 * tooltip is pinned open with `defaultIndex` to show it without hovering.
 *
 * @summary to change how the tooltip marks each series
 */
export const TooltipIndicator = meta.story({
  name: "Tooltip Indicator",
  args: {
    config: {
      desktop: { label: "Desktop", color: "var(--chart-1)" },
      mobile: { label: "Mobile", color: "var(--chart-2)" },
    } satisfies ChartConfig,
  },
  render: (args) => (
    <ChartContainer {...args} className="h-64 w-full max-w-lg">
      <BarChart
        accessibilityLayer
        data={[
          { month: "Jan", desktop: 186, mobile: 80 },
          { month: "Feb", desktop: 305, mobile: 200 },
          { month: "Mar", desktop: 237, mobile: 120 },
        ]}
      >
        <XAxis dataKey="month" tickLine={false} axisLine={false} />
        <ChartTooltip
          defaultIndex={1}
          content={<ChartTooltipContent indicator="line" />}
        />
        <Bar dataKey="desktop" fill="var(--color-desktop)" radius={4} />
        <Bar dataKey="mobile" fill="var(--color-mobile)" radius={4} />
      </BarChart>
    </ChartContainer>
  ),
})

/**
 * `theme` instead of `color` sets a separate color for light and dark mode when a token does not fit.
 *
 * @summary when a series needs its own color in light and dark mode
 */
export const ThemeColors = meta.story({
  name: "Theme Colors",
  args: {
    config: {
      revenue: {
        label: "Revenue",
        theme: { light: "#2563eb", dark: "#60a5fa" },
      },
    } satisfies ChartConfig,
  },
  render: (args) => (
    <ChartContainer {...args} className="h-64 w-full max-w-lg">
      <BarChart
        accessibilityLayer
        data={[
          { quarter: "Q1", revenue: 12000 },
          { quarter: "Q2", revenue: 15500 },
          { quarter: "Q3", revenue: 14200 },
          { quarter: "Q4", revenue: 18900 },
        ]}
      >
        <XAxis dataKey="quarter" tickLine={false} axisLine={false} />
        <Bar dataKey="revenue" fill="var(--color-revenue)" radius={4} />
      </BarChart>
    </ChartContainer>
  ),
})

// shortcut: Storybook 11.0.3 reads the meta JSDoc only through a default export; drop once CSF factories pick it up
export default meta
