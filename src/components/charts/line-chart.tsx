"use client"

import * as Recharts from "recharts"
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart"
import { cn } from "@/lib/utils"
import {
  renderTooltip,
  renderValueLabels,
  seriesKeys,
  type CartesianChartProps,
} from "./shared"

export type LineChartProps = CartesianChartProps & {
  /** Line shape between points. */
  curve?: "natural" | "linear" | "step" | "monotone"
  /** Mark each data point with a dot. */
  showDots?: boolean
  /** Print each point's value above it (formatted with `valueFormatter`). */
  showValueLabels?: boolean
}

/** Line chart from plain props: one line per `config` series, themed with the chart tokens. */
export function LineChart({
  data,
  config,
  categoryKey,
  curve = "natural",
  showDots = false,
  showValueLabels = false,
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
}: LineChartProps) {
  const series = seriesKeys(config, categoryKey)

  return (
    <ChartContainer config={config} className={cn("h-64 w-full", className)}>
      <Recharts.LineChart
        title={title}
        desc={desc}
        data={data}
        margin={{
          left: showValueLabels ? 32 : 12,
          right: showValueLabels ? 32 : 12,
          top: showValueLabels ? 20 : 5,
        }}
      >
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
          tickFormatter={valueFormatter}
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
          <Recharts.Line
            key={key}
            dataKey={key}
            type={curve}
            stroke={`var(--color-${key})`}
            strokeWidth={2}
            dot={
              showDots || showValueLabels
                ? { fill: `var(--color-${key})` }
                : false
            }
            activeDot={{ r: 6 }}
          >
            {showValueLabels && renderValueLabels({ valueFormatter })}
          </Recharts.Line>
        ))}
        {showLegend && (
          <ChartLegend itemSorter={null} content={<ChartLegendContent />} />
        )}
        {children}
      </Recharts.LineChart>
    </ChartContainer>
  )
}
