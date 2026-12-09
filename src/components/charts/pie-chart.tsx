"use client"

import * as Recharts from "recharts"
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart"
import { cn } from "@/lib/utils"
import {
  renderCenterLabel,
  renderTooltip,
  renderValueLabels,
  type ChartBaseProps,
} from "./shared"

export type PieChartProps = Omit<
  ChartBaseProps,
  "categoryFormatter" | "config" | "categoryKey"
> & {
  /** Label and color per slice, keyed by category value: slice `chrome` is drawn as `var(--color-chrome)`. Keys must be CSS-safe. */
  config: ChartBaseProps["config"]
  /** Field in each row that names the slice; its value picks the slice color from `config`. A `fill` field in the row wins. */
  categoryKey: string
  /** Field in each row that holds the slice size. */
  valueKey: string
  /** Cut a hole in the middle (a donut). */
  donut?: boolean
  /** Big value in the donut hole; numbers go through `valueFormatter`. Only drawn when `donut`. */
  centerValue?: string | number
  /** Caption under `centerValue` in the donut hole. Only drawn when `donut`. */
  centerLabel?: string
  /** Print each slice's value outside it, formatted with `valueFormatter`. */
  showValueLabels?: boolean
}

/** Pie or donut chart from plain props: one slice per row, colored from `config` by category value. */
export function PieChart({
  data,
  config,
  categoryKey,
  valueKey,
  donut = false,
  centerValue,
  centerLabel,
  showValueLabels = false,
  showTooltip = true,
  showLegend = false,
  tooltipIndicator = "dot",
  valueFormatter,
  className,
  children,
  title,
  desc,
}: PieChartProps) {
  const slices = data.map((row) => ({
    fill: `var(--color-${String(row[categoryKey])})`,
    ...row,
  }))
  const hasCenter = donut && (centerValue != null || centerLabel != null)

  return (
    <ChartContainer
      config={config}
      className={cn("mx-auto aspect-square h-64", className)}
    >
      <Recharts.PieChart title={title} desc={desc}>
        {showTooltip &&
          renderTooltip({
            config,
            categoryKey,
            tooltipIndicator,
            valueFormatter,
            nameKey: categoryKey,
            hideLabel: true,
          })}
        <Recharts.Pie
          data={slices}
          dataKey={valueKey}
          nameKey={categoryKey}
          innerRadius={donut ? "55%" : 0}
          strokeWidth={donut ? 5 : 1}
        >
          {showValueLabels &&
            renderValueLabels({ position: "outside", valueFormatter })}
          {hasCenter &&
            renderCenterLabel({
              value: centerValue,
              label: centerLabel,
              valueFormatter,
            })}
        </Recharts.Pie>
        {showLegend && (
          <ChartLegend
            itemSorter={null}
            content={<ChartLegendContent nameKey={categoryKey} />}
          />
        )}
        {children}
      </Recharts.PieChart>
    </ChartContainer>
  )
}
