"use client"

import {
  Cell,
  Pie,
  PieChart as RechartsPieChart,
  Tooltip,
} from "recharts"

import {
  ChartContainer,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"

interface PieChartProps {
  data: { name: string; value: number; fill?: string }[]
  height?: number
  innerRadius?: number
  outerRadius?: number
}

export function PieChart({
  data,
  height = 300,
  innerRadius = 60,
  outerRadius = 90,
}: PieChartProps) {
  const config: ChartConfig = {}
  data.forEach((d, i) => {
    config[d.name] = {
      label: d.name,
      color: d.fill ?? `var(--chart-${(i % 5) + 1})`,
    }
  })

  return (
    <ChartContainer config={config} className="w-full" style={{ height }}>
      <RechartsPieChart margin={{ left: 12, right: 12, top: 8, bottom: 8 }}>
        <Tooltip content={<ChartTooltipContent />} />
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          innerRadius={innerRadius}
          outerRadius={outerRadius}
          paddingAngle={2}
        >
          {data.map((entry, index) => (
            <Cell
              key={index}
              fill={entry.fill ?? `var(--chart-${(index % 5) + 1})`}
            />
          ))}
        </Pie>
      </RechartsPieChart>
    </ChartContainer>
  )
}