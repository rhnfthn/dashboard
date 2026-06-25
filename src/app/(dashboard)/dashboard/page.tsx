import {
  DataTable,
  type DataTableColumn,
} from "@/components/dashboard/data-table"
import { ChartCard } from "@/components/dashboard/chart-card"
import { StatCard } from "@/components/dashboard/stat-card"
import { AreaChart } from "@/components/charts/area-chart"
import { BarChart } from "@/components/charts/bar-chart"
import {
  expenseData,
  revenueData,
  statsData,
  transactionsData,
  type TransactionRow,
} from "@/lib/data"

const transactionColumns: DataTableColumn<TransactionRow>[] = [
  { key: "id", label: "Invoice", sortable: true },
  { key: "customer", label: "Customer", sortable: true },
  { key: "amount", label: "Amount", sortable: true },
  { key: "status", label: "Status", sortable: true },
  { key: "date", label: "Date", sortable: true },
]

export default function OverviewPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight">Overview</h1>
        <p className="text-sm text-muted-foreground">
          Welcome back! Here&apos;s what&apos;s happening with your business today.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statsData.map((stat) => (
          <StatCard
            key={stat.title}
            title={stat.title}
            value={stat.value}
            change={stat.change}
            changeType={stat.changeType}
            icon={stat.icon}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <ChartCard
          title="Revenue Overview"
          description="Monthly revenue vs expenses"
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

        <ChartCard
          title="Expenses by Category"
          description="Breakdown of expenses per department"
          showPeriodFilter={false}
        >
          <BarChart
            data={expenseData}
            xKey="name"
            bars={[{ key: "value", label: "Expenses", color: "var(--chart-3)" }]}
            height={300}
          />
        </ChartCard>
      </div>

      <div className="flex flex-col gap-2">
        <h2 className="text-lg font-semibold tracking-tight">
          Recent Transactions
        </h2>
        <DataTable<TransactionRow>
          columns={transactionColumns}
          rows={transactionsData}
          searchable
          searchPlaceholder="Search transactions..."
          pageSize={10}
        />
      </div>
    </div>
  )
}