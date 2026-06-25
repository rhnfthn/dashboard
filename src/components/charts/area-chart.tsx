"use client"

import {
  Area,
  AreaChart as RechartsAreaChart,
  CartesianGrid,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

import {
  ChartContainer,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"

interface AreaChartProps {
  data: Record<string, unknown>[]
  xKey: string
  areas: { key: string; label: string; color?: string }[]
  height?: number
}

export function AreaChart({
  data,
  xKey,
  areas,
  height = 300,
}: AreaChartProps) {
  const config: ChartConfig = {}
  areas.forEach((a) => {
    config[a.key] = {
      label: a.label,
      color: a.color ?? `var(--chart-${(Object.keys(config).length % 5) + 1})`,
    }
  })

  return (
    <ChartContainer config={config} className="w-full" style={{ height }}>
      <RechartsAreaChart data={data} margin={{ left: 12, right: 12, top: 8, bottom: 8 }}>
        <CartesianGrid vertical={false} strokeDasharray="3 3" className="stroke-border" />
        <XAxis
          dataKey={xKey}
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          className="text-muted-foreground"
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          className="text-muted-foreground"
        />
        <Tooltip content={<ChartTooltipContent />} />
        {areas.map((area) => (
          <Area
            key={area.key}
            dataKey={area.key}
            type="monotone"
            stroke={`var(--color-${area.key})`}
            fill={`var(--color-${area.key})`}
            fillOpacity={0.2}
            strokeWidth={2}
          />
        ))}
      </RechartsAreaChart>
    </ChartContainer>
  )
}