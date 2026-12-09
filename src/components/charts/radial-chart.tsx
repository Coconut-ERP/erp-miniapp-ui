"use client"

import * as Recharts from "recharts"
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart"
import { cn } from "@/lib/utils"
import { renderCenterLabel, renderTooltip, type ChartBaseProps } from "./shared"

export type RadialChartProps = Omit<
  ChartBaseProps,
  "categoryFormatter" | "config" | "categoryKey"
> & {
  /** Label and color per ring, keyed by category value: ring `chrome` is drawn as `var(--color-chrome)`. Keys must be CSS-safe. */
  config: ChartBaseProps["config"]
  /** Field in each row that names the ring; its value picks the ring color from `config`. A `fill` field in the row wins. */
  categoryKey: string
  /** Field in each row that holds the ring's value. */
  valueKey: string
  /** Big value in the middle; numbers go through `valueFormatter`. */
  centerValue?: string | number
  /** Caption under `centerValue` in the middle. */
  centerLabel?: string
  /** Gauge mode: each ring fills `value / maxValue` of a full circle over a muted track. Without it the largest value spans the full circle. */
  maxValue?: number
}

/** Radial bar chart from plain props: one ring per row, colored from `config` by category value; `maxValue` makes a gauge. */
export function RadialChart({
  data,
  config,
  categoryKey,
  valueKey,
  centerValue,
  centerLabel,
  maxValue,
  showTooltip = true,
  showLegend = false,
  tooltipIndicator = "dot",
  valueFormatter,
  className,
  children,
  title,
  desc,
}: RadialChartProps) {
  const rings = data.map((row) => ({
    fill: `var(--color-${String(row[categoryKey])})`,
    ...row,
  }))
  const hasCenter = centerValue != null || centerLabel != null
  const gauge = maxValue != null

  return (
    <ChartContainer
      config={config}
      className={cn("mx-auto aspect-square h-64", className)}
    >
      <Recharts.RadialBarChart
        title={title}
        desc={desc}
        data={rings}
        // Start at 12 o'clock and run clockwise.
        startAngle={90}
        endAngle={-270}
        innerRadius={hasCenter ? "70%" : "25%"}
        outerRadius="90%"
      >
        {/* Without maxValue the largest value closes its ring; Recharts' auto domain would round up past it. */}
        <Recharts.PolarAngleAxis
          type="number"
          domain={[0, gauge ? maxValue : "dataMax"]}
          tick={false}
          axisLine={false}
        />
        {showTooltip &&
          renderTooltip({
            config,
            categoryKey,
            tooltipIndicator,
            valueFormatter,
            nameKey: categoryKey,
            hideLabel: true,
          })}
        <Recharts.RadialBar
          dataKey={valueKey}
          background
          cornerRadius={gauge ? 10 : 0}
        />
        {hasCenter && (
          <Recharts.PolarRadiusAxis
            tick={false}
            tickLine={false}
            axisLine={false}
          >
            {renderCenterLabel({
              value: centerValue,
              label: centerLabel,
              valueFormatter,
            })}
          </Recharts.PolarRadiusAxis>
        )}
        {showLegend && (
          <ChartLegend
            itemSorter={null}
            content={<ChartLegendContent nameKey={categoryKey} />}
          />
        )}
        {children}
      </Recharts.RadialBarChart>
    </ChartContainer>
  )
}
