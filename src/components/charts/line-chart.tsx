"use client"

import {
  CartesianGrid,
  Line,
  LineChart as RechartsLineChart,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

import {
  ChartContainer,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"

interface LineChartProps {
  data: Record<string, unknown>[]
  xKey: string
  lines: { key: string; label: string; color?: string }[]
  height?: number
}

export function LineChart({
  data,
  xKey,
  lines,
  height = 300,
}: LineChartProps) {
  const config: ChartConfig = {}
  lines.forEach((l) => {
    config[l.key] = {
      label: l.label,
      color: l.color ?? `var(--chart-${(Object.keys(config).length % 5) + 1})`,
    }
  })

  return (
    <ChartContainer config={config} className="w-full" style={{ height }}>
      <RechartsLineChart data={data} margin={{ left: 12, right: 12, top: 8, bottom: 8 }}>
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
        {lines.map((line) => (
          <Line
            key={line.key}
            type="monotone"
            dataKey={line.key}
            stroke={`var(--color-${line.key})`}
            strokeWidth={2}
            dot={false}
          />
        ))}
      </RechartsLineChart>
    </ChartContainer>
  )
}