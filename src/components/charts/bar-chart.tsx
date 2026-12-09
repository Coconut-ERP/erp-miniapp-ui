"use client"

import * as Recharts from "recharts"
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart"
import { cn } from "@/lib/utils"
import {
  formatPercentTick,
  renderTooltip,
  renderValueLabels,
  seriesKeys,
  type CartesianChartProps,
} from "./shared"

export type BarChartProps = Omit<
  CartesianChartProps,
  "showXAxis" | "showYAxis"
> & {
  /** Show the screen x-axis. Default: shown for `vertical` (categories), hidden for `horizontal` (values). */
  showXAxis?: boolean
  /** Show the screen y-axis. Default: hidden for `vertical` (values), shown for `horizontal` (categories). */
  showYAxis?: boolean
  /** `normal` stacks series on top of each other; `percent` stacks them to fill 100%. */
  stackMode?: "none" | "normal" | "percent"
  /** `vertical` bars grow up from the x-axis; `horizontal` bars grow right, with the categories on the y-axis. */
  orientation?: "vertical" | "horizontal"
  /** Corner radius of the bars in px; stacked bars round only the two outer ends of the stack. */
  radius?: number
  /** Print each bar's value at its end (inside the segment when stacked), formatted with `valueFormatter`. */
  showValueLabels?: boolean
}

/** Bar chart from plain props: one bar per `config` series and category, themed with the chart tokens. */
export function BarChart({
  data,
  config,
  categoryKey,
  stackMode = "none",
  orientation = "vertical",
  radius = 4,
  showValueLabels = false,
  showGrid = true,
  showXAxis,
  showYAxis,
  showTooltip = true,
  showLegend = false,
  tooltipIndicator = "dot",
  categoryFormatter,
  valueFormatter,
  className,
  children,
  title,
  desc,
}: BarChartProps) {
  const series = seriesKeys(config, categoryKey)
  const stacked = stackMode !== "none"
  const horizontal = orientation === "horizontal"
  // Defaults follow the data role: category axis shown, value axis hidden.
  const xAxisShown = showXAxis ?? !horizontal
  const yAxisShown = showYAxis ?? horizontal
  const formatCategory = categoryFormatter
    ? (value: unknown) => categoryFormatter(String(value))
    : undefined
  const formatValue =
    stackMode === "percent" ? formatPercentTick : valueFormatter
  // Recharts layout names the direction of the category axis, the opposite of the bars' direction.
  const categoryAxis = {
    type: "category" as const,
    dataKey: categoryKey,
    tickFormatter: formatCategory,
  }
  const valueAxis = { type: "number" as const, tickFormatter: formatValue }
  const axisStyle = { tickLine: false, axisLine: false, tickMargin: 8 }

  // [top-left, top-right, bottom-right, bottom-left]; the stack's base and its far end get the rounded corners.
  const r = radius
  const barRadius = (
    index: number
  ): number | [number, number, number, number] => {
    if (!stacked || series.length === 1) return r
    const isLast = index === series.length - 1
    if (index !== 0 && !isLast) return 0
    if (horizontal) return isLast ? [0, r, r, 0] : [r, 0, 0, r]
    return isLast ? [r, r, 0, 0] : [0, 0, r, r]
  }

  return (
    <ChartContainer config={config} className={cn("h-64 w-full", className)}>
      <Recharts.BarChart
        title={title}
        desc={desc}
        data={data}
        layout={horizontal ? "vertical" : "horizontal"}
        margin={
          showValueLabels && !stacked
            ? horizontal
              ? { right: 40 }
              : { top: 20 }
            : undefined
        }
        stackOffset={stackMode === "percent" ? "expand" : undefined}
      >
        {showGrid && (
          <Recharts.CartesianGrid
            vertical={horizontal}
            horizontal={!horizontal}
          />
        )}
        <Recharts.XAxis
          hide={!xAxisShown}
          {...axisStyle}
          {...(horizontal ? valueAxis : categoryAxis)}
        />
        <Recharts.YAxis
          hide={!yAxisShown}
          {...axisStyle}
          {...(horizontal ? categoryAxis : valueAxis)}
        />
        {showTooltip &&
          renderTooltip({
            config,
            categoryKey,
            tooltipIndicator,
            categoryFormatter,
            valueFormatter,
          })}
        {series.map((key, index) => (
          <Recharts.Bar
            key={key}
            dataKey={key}
            fill={`var(--color-${key})`}
            radius={barRadius(index)}
            stackId={stacked ? "a" : undefined}
          >
            {showValueLabels &&
              renderValueLabels({
                dataKey: key,
                valueFormatter,
                position: stacked ? "inside" : horizontal ? "right" : "top",
                // Inside a colored segment: a background halo keeps the text readable on any chart token.
                className: stacked
                  ? "fill-foreground stroke-background stroke-3 [paint-order:stroke]"
                  : "fill-foreground",
              })}
          </Recharts.Bar>
        ))}
        {showLegend && (
          <ChartLegend itemSorter={null} content={<ChartLegendContent />} />
        )}
        {children}
      </Recharts.BarChart>
    </ChartContainer>
  )
}
