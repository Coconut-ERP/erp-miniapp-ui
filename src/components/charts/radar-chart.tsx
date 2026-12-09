"use client"

import * as Recharts from "recharts"
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart"
import { cn } from "@/lib/utils"
import { renderTooltip, seriesKeys, type ChartBaseProps } from "./shared"

export type RadarChartProps = ChartBaseProps & {
  /** Mark each value with a dot. */
  showDots?: boolean
  /** Show the web of grid lines behind the shapes. */
  showGrid?: boolean
  /** Shape of the grid rings. */
  gridShape?: "polygon" | "circle"
  /** Opacity of each series' fill, 0–1; `0` draws outlines only. */
  fillOpacity?: number
}

/** Radar chart from plain props: one shape per `config` series, one axis per row, themed with the chart tokens. */
export function RadarChart({
  data,
  config,
  categoryKey,
  showDots = false,
  showGrid = true,
  gridShape = "polygon",
  fillOpacity = 0.6,
  showTooltip = true,
  showLegend = false,
  tooltipIndicator = "dot",
  categoryFormatter,
  valueFormatter,
  className,
  children,
  title,
  desc,
}: RadarChartProps) {
  const series = seriesKeys(config, categoryKey)
  const linesOnly = fillOpacity === 0

  return (
    <ChartContainer
      config={config}
      className={cn("mx-auto aspect-square h-64", className)}
    >
      {/* Recharts does not keep the bottom angle tick clear of the legend; shrink the web to leave room. */}
      <Recharts.RadarChart
        title={title}
        desc={desc}
        data={data}
        outerRadius={showLegend ? "65%" : "80%"}
      >
        {showTooltip &&
          renderTooltip({
            config,
            categoryKey,
            tooltipIndicator,
            categoryFormatter,
            valueFormatter,
          })}
        <Recharts.PolarAngleAxis
          dataKey={categoryKey}
          tickFormatter={
            categoryFormatter
              ? (value) => categoryFormatter(String(value))
              : undefined
          }
        />
        {showGrid && <Recharts.PolarGrid gridType={gridShape} />}
        {series.map((key) => (
          <Recharts.Radar
            key={key}
            dataKey={key}
            fill={`var(--color-${key})`}
            fillOpacity={fillOpacity}
            stroke={linesOnly ? `var(--color-${key})` : undefined}
            strokeWidth={linesOnly ? 2 : undefined}
            dot={showDots ? { r: 4, fillOpacity: 1 } : false}
          />
        ))}
        {showLegend && (
          <ChartLegend itemSorter={null} content={<ChartLegendContent />} />
        )}
        {children}
      </Recharts.RadarChart>
    </ChartContainer>
  )
}
