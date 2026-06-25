"use client"

import * as React from "react"

type ChartConfig = Record<
  string,
  { label: string; color?: string; icon?: React.ComponentType<{ className?: string }> }
>

interface ChartContextValue {
  config: ChartConfig
}

const ChartContext = React.createContext<ChartContextValue | null>(null)

function useChart() {
  const ctx = React.useContext(ChartContext)
  if (!ctx) {
    throw new Error("useChart must be used within a ChartContainer")
  }
  return ctx
}

function ChartContainer({
  config,
  className,
  style,
  children,
}: {
  config: ChartConfig
  className?: string
  style?: React.CSSProperties
  children: React.ReactElement<Record<string, unknown>>
}) {
  const value = React.useMemo(() => ({ config }), [config])
  return (
    <ChartContext.Provider value={value}>
      <div className={className} style={style}>
        {children}
      </div>
    </ChartContext.Provider>
  )
}

interface ChartTooltipContentProps {
  active?: boolean
  payload?: Array<{
    name?: string
    value?: number | string
    color?: string
    dataKey?: string | number
  }>
  label?: string | number
  labelFormatter?: (label: unknown) => string
  formatter?: (value: number | string, name: string) => [string, string]
}

function ChartTooltipContent({
  active,
  payload,
  label,
  labelFormatter,
  formatter,
}: ChartTooltipContentProps) {
  const { config } = useChart()
  if (!active || !payload || payload.length === 0) return null

  return (
    <div className="grid min-w-32 gap-1.5 rounded-lg border bg-popover p-2.5 text-xs shadow-md ring-1 ring-foreground/10">
      {label !== undefined && (
        <div className="font-medium text-foreground">
          {labelFormatter ? labelFormatter(label) : String(label)}
        </div>
      )}
      <div className="grid gap-1">
        {payload.map((item, index) => {
          const key = String(item.dataKey ?? item.name ?? "")
          const cfg = config[key]
          const name = cfg?.label ?? item.name ?? key
          const [valueText, nameText] = formatter
            ? formatter(item.value ?? "", name)
            : [String(item.value ?? ""), name]
          return (
            <div
              key={index}
              className="flex items-center justify-between gap-2"
            >
              <span className="flex items-center gap-1.5 text-muted-foreground">
                <span
                  className="size-2 rounded-full"
                  style={{ backgroundColor: item.color ?? cfg?.color }}
                />
                {nameText}
              </span>
              <span className="font-medium text-foreground">{valueText}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export { ChartContainer, ChartTooltipContent, useChart }
export type { ChartConfig }