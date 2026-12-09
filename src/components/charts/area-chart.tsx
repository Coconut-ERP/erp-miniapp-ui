"use client"

import { useId } from "react"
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
  seriesKeys,
  type CartesianChartProps,
} from "./shared"

export type AreaChartProps = CartesianChartProps & {
  /** `normal` stacks series on top of each other; `percent` stacks them to fill 100%. */
  stackMode?: "none" | "normal" | "percent"
  /** Line shape between points. */
  curve?: "natural" | "linear" | "step" | "monotone"
  /** Fill each area with a vertical fade instead of a flat color. */
  gradient?: boolean
}

/** Area chart from plain props: one area per `config` series, themed with the chart tokens. */
export function AreaChart({
  data,
  config,
  categoryKey,
  stackMode = "none",
  curve = "natural",
  gradient = false,
  showGrid = true,
  showXAxis = true,
  showYAxis = false,
  showTooltip = true,
  showLegend = false,
  tooltipIndicator = "dot",
  categoryFormatter,
  valueFormatter,
  className,
  children,
  title,
  desc,
}: AreaChartProps) {
  const series = seriesKeys(config, categoryKey)
  const stacked = stackMode !== "none"
  // Unique per chart so two gradient charts on one page do not share <linearGradient> ids.
  const gradientId = useId().replace(/[^\w-]/g, "")

  return (
    <ChartContainer config={config} className={cn("h-64 w-full", className)}>
      <Recharts.AreaChart
        title={title}
        desc={desc}
        data={data}
        margin={{ left: 12, right: 12 }}
        stackOffset={stackMode === "percent" ? "expand" : undefined}
      >
        {gradient && (
          <defs>
            {series.map((key) => (
              <linearGradient
                key={key}
                id={`${gradientId}-${key}`}
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="5%"
                  stopColor={`var(--color-${key})`}
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor={`var(--color-${key})`}
                  stopOpacity={0.1}
                />
              </linearGradient>
            ))}
          </defs>
        )}
        {showGrid && <Recharts.CartesianGrid vertical={false} />}
        <Recharts.XAxis
          dataKey={categoryKey}
          hide={!showXAxis}
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tickFormatter={
            categoryFormatter
              ? (value) => categoryFormatter(String(value))
              : undefined
          }
        />
        <Recharts.YAxis
          hide={!showYAxis}
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tickFormatter={
            stackMode === "percent" ? formatPercentTick : valueFormatter
          }
        />
        {showTooltip &&
          renderTooltip({
            config,
            categoryKey,
            tooltipIndicator,
            categoryFormatter,
            valueFormatter,
          })}
        {series.map((key) => (
          <Recharts.Area
            key={key}
            dataKey={key}
            type={curve}
            stackId={stacked ? "a" : undefined}
            fill={
              gradient ? `url(#${gradientId}-${key})` : `var(--color-${key})`
            }
            fillOpacity={0.4}
            stroke={`var(--color-${key})`}
          />
        ))}
        {showLegend && (
          <ChartLegend itemSorter={null} content={<ChartLegendContent />} />
        )}
        {children}
      </Recharts.AreaChart>
    </ChartContainer>
  )
}
