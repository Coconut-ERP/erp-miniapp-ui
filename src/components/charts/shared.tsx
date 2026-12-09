"use client"

import type * as React from "react"
import { Label, LabelList, type LabelListProps } from "recharts"
import {
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { cn } from "@/lib/utils"

/** Props every chart preset shares. */
export type ChartBaseProps = {
  /** Rows to plot, one object per category (e.g. one per month). */
  data: Record<string, unknown>[]
  /** Label and color per series; each key with a `color` or `theme` (except `categoryKey`) is drawn as `var(--color-<key>)`. Label-only keys only name things. Keys must be CSS-safe. */
  config: ChartConfig
  /** Field in each row that holds the category (x-axis label). */
  categoryKey: string
  /** Show the tooltip on hover. */
  showTooltip?: boolean
  /** Show the series legend below the chart. */
  showLegend?: boolean
  /** Tooltip marker per series; `none` hides it. */
  tooltipIndicator?: "dot" | "line" | "dashed" | "none"
  /** Formats category values in axis ticks and the tooltip label. */
  categoryFormatter?: (value: string) => string
  /** Formats numbers in value-axis ticks (percent stacks show 0–100% instead) and tooltip values. */
  valueFormatter?: (value: number) => string
  /** Classes for the chart container; give it a height or `aspect-*` class. */
  className?: string
  /** Extra Recharts elements rendered inside the chart, such as `<ReferenceLine />`. */
  children?: React.ReactNode
  /** Accessible name of the chart (the svg's `<title>`), e.g. "Visitors per month". Screen readers announce it. */
  title?: string
  /** Longer accessible description of the chart (the svg's `<desc>`), e.g. the trend it shows. */
  desc?: string
}

/** Props of presets with an x and y axis (Area, Bar, Line). */
export type CartesianChartProps = ChartBaseProps & {
  /** Show horizontal grid lines. */
  showGrid?: boolean
  /** Show the category axis. */
  showXAxis?: boolean
  /** Show the value axis. */
  showYAxis?: boolean
}

/** Value-axis ticks for `stackMode="percent"` (Recharts `stackOffset="expand"` gives fractions 0..1). */
export function formatPercentTick(value: number) {
  return `${Math.round(value * 100)}%`
}

/** Series keys: the `config` keys with a `color` or `theme`, except `categoryKey` (label-only keys are not series). */
export function seriesKeys(config: ChartConfig, categoryKey: string) {
  return Object.keys(config).filter(
    (key) =>
      key !== categoryKey && ("color" in config[key] || "theme" in config[key])
  )
}

/**
 * Themed tooltip for a preset. Render it as a function call (`{renderTooltip(props)}`) inside the
 * Recharts chart. With `valueFormatter` it builds the row itself, because `ChartTooltipContent`'s
 * `formatter` replaces the whole row (indicator and series label included).
 */
export function renderTooltip({
  config,
  categoryKey,
  tooltipIndicator = "dot",
  categoryFormatter,
  valueFormatter,
  nameKey,
  hideLabel = false,
}: Pick<
  ChartBaseProps,
  | "config"
  | "categoryKey"
  | "tooltipIndicator"
  | "categoryFormatter"
  | "valueFormatter"
> & {
  /** Row field that names each tooltip row (Pie, Radial: the category), instead of the series key. */
  nameKey?: string
  /** Hide the label above the rows (Pie, Radial: the row already names the category). */
  hideLabel?: boolean
}) {
  const indicator = tooltipIndicator === "none" ? "dot" : tooltipIndicator
  const hideIndicator = tooltipIndicator === "none"
  const formatCategory = (value: unknown) =>
    categoryFormatter ? categoryFormatter(String(value)) : String(value)

  return (
    <ChartTooltip
      cursor={false}
      content={
        <ChartTooltipContent
          indicator={indicator}
          hideIndicator={hideIndicator}
          hideLabel={hideLabel}
          nameKey={nameKey}
          labelFormatter={
            categoryFormatter ? (label) => formatCategory(label) : undefined
          }
          formatter={
            valueFormatter
              ? (value, name, item) => {
                  // ChartTooltipContent nests the label in the row (and skips it above) for one series with line/dashed.
                  // shortcut: counts config series, not the live payload; differs only if a series has null values.
                  const nestLabel =
                    !hideLabel &&
                    seriesKeys(config, categoryKey).length === 1 &&
                    indicator !== "dot"
                  const rowName = String(
                    nameKey ? (item.payload?.[nameKey] ?? name) : name
                  )
                  const color =
                    (item.payload as { fill?: string } | undefined)?.fill ??
                    item.color
                  const Icon = config[rowName]?.icon
                  // Mirrors ChartTooltipContent's default row (src/components/ui/chart.tsx).
                  return (
                    <>
                      {Icon ? (
                        <Icon />
                      ) : (
                        !hideIndicator && (
                          <div
                            className={cn("shrink-0 rounded-[2px]", {
                              "h-2.5 w-2.5": indicator === "dot",
                              "w-1": indicator === "line",
                              "w-0 border-[1.5px] border-dashed":
                                indicator === "dashed",
                              "my-0.5": nestLabel && indicator === "dashed",
                            })}
                            style={{
                              backgroundColor:
                                indicator === "dashed" ? "transparent" : color,
                              borderColor: color,
                            }}
                          />
                        )
                      )}
                      <div
                        className={cn(
                          "flex flex-1 justify-between leading-none",
                          nestLabel ? "items-end" : "items-center"
                        )}
                      >
                        <div className="grid gap-1.5">
                          {nestLabel && (
                            <div className="font-medium">
                              {formatCategory(item.payload?.[categoryKey])}
                            </div>
                          )}
                          <span className="text-muted-foreground">
                            {config[rowName]?.label ?? rowName}
                          </span>
                        </div>
                        {value != null && (
                          <span className="font-mono font-medium text-foreground tabular-nums">
                            {typeof value === "number"
                              ? valueFormatter(value)
                              : String(value)}
                          </span>
                        )}
                      </div>
                    </>
                  )
                }
              : undefined
          }
        />
      }
    />
  )
}

/**
 * Value labels for one series (Bar, Line). Render it as a function call (`{renderValueLabels(...)}`) inside
 * a Recharts `<Bar>` or `<Line>`; values go through `valueFormatter` when set.
 */
export function renderValueLabels({
  dataKey,
  position = "top",
  valueFormatter,
  className = "fill-foreground",
}: {
  /** The series' own field; without it stacked bars label the running total (Recharts uses the stack top). */
  dataKey?: string
  position?: LabelListProps["position"]
  valueFormatter?: (value: number) => string
  className?: string
}) {
  return (
    <LabelList
      dataKey={dataKey}
      position={position}
      offset={position === "inside" ? 0 : 8}
      className={className}
      fontSize={12}
      formatter={
        valueFormatter
          ? (value) =>
              typeof value === "number" ? valueFormatter(value) : value
          : undefined
      }
    />
  )
}

/**
 * Big value with a small caption in the middle of a polar chart (Pie donut, Radial). Render it as a function
 * call inside a Recharts `<Pie>` or `<PolarRadiusAxis>`; a number `value` goes through `valueFormatter` when set.
 */
export function renderCenterLabel({
  value,
  label,
  valueFormatter,
}: {
  value?: string | number
  label?: string
  valueFormatter?: (value: number) => string
}) {
  const text =
    typeof value === "number"
      ? valueFormatter
        ? valueFormatter(value)
        : value.toLocaleString()
      : value
  return (
    <Label
      content={({ viewBox }) => {
        if (!viewBox || !("cx" in viewBox) || !("cy" in viewBox)) return null
        const cx = viewBox.cx ?? 0
        const cy = viewBox.cy ?? 0
        const hasBoth = text != null && label != null
        return (
          <text x={cx} y={cy} textAnchor="middle" dominantBaseline="middle">
            {text != null && (
              <tspan
                x={cx}
                y={hasBoth ? cy - 8 : cy}
                className="fill-foreground text-3xl font-bold"
              >
                {text}
              </tspan>
            )}
            {label != null && (
              <tspan
                x={cx}
                y={hasBoth ? cy + 18 : cy}
                className="fill-muted-foreground"
              >
                {label}
              </tspan>
            )}
          </text>
        )
      }}
    />
  )
}
