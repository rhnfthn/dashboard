"use client"

import {
  Bar,
  BarChart as RechartsBarChart,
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

interface BarChartProps {
  data: Record<string, unknown>[]
  xKey: string
  bars: { key: string; label: string; color?: string }[]
  height?: number
}

export function BarChart({
  data,
  xKey,
  bars,
  height = 300,
}: BarChartProps) {
  const config: ChartConfig = {}
  bars.forEach((b) => {
    config[b.key] = {
      label: b.label,
      color: b.color ?? `var(--chart-${(Object.keys(config).length % 5) + 1})`,
    }
  })

  return (
    <ChartContainer config={config} className="w-full" style={{ height }}>
      <RechartsBarChart data={data} margin={{ left: 12, right: 12, top: 8, bottom: 8 }}>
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
        <Tooltip content={<ChartTooltipContent />} cursor={{ fill: "var(--muted)", opacity: 0.4 }} />
        {bars.map((bar) => (
          <Bar
            key={bar.key}
            dataKey={bar.key}
            fill={`var(--color-${bar.key})`}
            radius={4}
          />
        ))}
      </RechartsBarChart>
    </ChartContainer>
  )
}