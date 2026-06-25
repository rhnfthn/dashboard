import { ChartCard } from "@/components/dashboard/chart-card"
import { LineChart } from "@/components/charts/line-chart"
import { BarChart } from "@/components/charts/bar-chart"
import { PieChart } from "@/components/charts/pie-chart"
import { AreaChart } from "@/components/charts/area-chart"
import {
  expenseData,
  revenueData,
  salesData,
  trafficData,
} from "@/lib/data"

export default function AnalyticsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight">Analytics</h1>
        <p className="text-sm text-muted-foreground">
          Dive deeper into your metrics and performance trends.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <ChartCard
          title="Website Traffic"
          description="Visitors and conversions over the past week"
        >
          <LineChart
            data={trafficData}
            xKey="day"
            lines={[
              { key: "visitors", label: "Visitors", color: "var(--chart-1)" },
              { key: "conversions", label: "Conversions", color: "var(--chart-2)" },
            ]}
            height={300}
          />
        </ChartCard>

        <ChartCard
          title="Sales Channels"
          description="Online vs retail sales by quarter"
        >
          <BarChart
            data={salesData}
            xKey="quarter"
            bars={[
              { key: "online", label: "Online", color: "var(--chart-1)" },
              { key: "retail", label: "Retail", color: "var(--chart-3)" },
            ]}
            height={300}
          />
        </ChartCard>

        <ChartCard
          title="Expense Distribution"
          description="Share of expenses by department"
          showPeriodFilter={false}
        >
          <PieChart data={expenseData} height={300} />
        </ChartCard>

        <ChartCard
          title="Revenue Trend"
          description="Revenue and expenses over the year"
        >
          <AreaChart
            data={revenueData}
            xKey="month"
            areas={[
              { key: "revenue", label: "Revenue", color: "var(--chart-1)" },
              { key: "expenses", label: "Expenses", color: "var(--chart-2)" },
            ]}
            height={300}
          />
        </ChartCard>
      </div>
    </div>
  )
}