import {
  Activity,
  CreditCard,
  DollarSign,
  Users,
  type LucideIcon,
} from "lucide-react"

export interface StatItem {
  title: string
  value: string
  change: string
  changeType: "increase" | "decrease"
  icon: LucideIcon
}

export const statsData: StatItem[] = [
  {
    title: "Total Revenue",
    value: "$45,231.89",
    change: "+20.1%",
    changeType: "increase",
    icon: DollarSign,
  },
  {
    title: "Subscriptions",
    value: "+2,350",
    change: "+180.1%",
    changeType: "increase",
    icon: Users,
  },
  {
    title: "Sales",
    value: "+12,234",
    change: "+19%",
    changeType: "increase",
    icon: CreditCard,
  },
  {
    title: "Active Now",
    value: "+573",
    change: "-201",
    changeType: "decrease",
    icon: Activity,
  },
]

export interface RevenuePoint {
  month: string
  revenue: number
  expenses: number
  [key: string]: unknown
}

export const revenueData: RevenuePoint[] = [
  { month: "Jan", revenue: 4000, expenses: 2400 },
  { month: "Feb", revenue: 3000, expenses: 1398 },
  { month: "Mar", revenue: 2000, expenses: 9800 },
  { month: "Apr", revenue: 2780, expenses: 3908 },
  { month: "May", revenue: 1890, expenses: 4800 },
  { month: "Jun", revenue: 2390, expenses: 3800 },
  { month: "Jul", revenue: 3490, expenses: 4300 },
  { month: "Aug", revenue: 4000, expenses: 2100 },
  { month: "Sep", revenue: 4500, expenses: 2900 },
  { month: "Oct", revenue: 5000, expenses: 3100 },
  { month: "Nov", revenue: 5200, expenses: 3300 },
  { month: "Dec", revenue: 6100, expenses: 3600 },
]

export interface ExpenseCategory {
  name: string
  value: number
  fill: string
  [key: string]: unknown
}

export const expenseData: ExpenseCategory[] = [
  { name: "Marketing", value: 4200, fill: "oklch(0.87 0 0)" },
  { name: "Operations", value: 3100, fill: "oklch(0.556 0 0)" },
  { name: "Engineering", value: 5400, fill: "oklch(0.439 0 0)" },
  { name: "Sales", value: 2800, fill: "oklch(0.371 0 0)" },
  { name: "Support", value: 1900, fill: "oklch(0.269 0 0)" },
]

export interface TrafficPoint {
  day: string
  visitors: number
  conversions: number
  [key: string]: unknown
}

export const trafficData: TrafficPoint[] = [
  { day: "Mon", visitors: 1200, conversions: 80 },
  { day: "Tue", visitors: 1450, conversions: 95 },
  { day: "Wed", visitors: 980, conversions: 60 },
  { day: "Thu", visitors: 1680, conversions: 110 },
  { day: "Fri", visitors: 2100, conversions: 140 },
  { day: "Sat", visitors: 1800, conversions: 120 },
  { day: "Sun", visitors: 1300, conversions: 90 },
]

export interface SalesPoint {
  quarter: string
  online: number
  retail: number
  [key: string]: unknown
}

export const salesData: SalesPoint[] = [
  { quarter: "Q1", online: 4200, retail: 2400 },
  { quarter: "Q2", online: 3800, retail: 1398 },
  { quarter: "Q3", online: 5200, retail: 3800 },
  { quarter: "Q4", online: 6100, retail: 4300 },
]

export interface TransactionRow {
  id: string
  customer: string
  amount: string
  status: string
  date: string
  [key: string]: unknown
}

export const transactionsData: TransactionRow[] = [
  { id: "INV001", customer: "John Doe", amount: "$250.00", status: "Paid", date: "2024-06-23" },
  { id: "INV002", customer: "Jane Smith", amount: "$150.00", status: "Pending", date: "2024-06-22" },
  { id: "INV003", customer: "Sam Johnson", amount: "$320.00", status: "Paid", date: "2024-06-21" },
  { id: "INV004", customer: "Alice Brown", amount: "$480.00", status: "Failed", date: "2024-06-20" },
  { id: "INV005", customer: "Bob Wilson", amount: "$90.00", status: "Paid", date: "2024-06-19" },
  { id: "INV006", customer: "Carol Davis", amount: "$610.00", status: "Pending", date: "2024-06-18" },
  { id: "INV007", customer: "David Miller", amount: "$220.00", status: "Paid", date: "2024-06-17" },
  { id: "INV008", customer: "Eva Garcia", amount: "$340.00", status: "Paid", date: "2024-06-16" },
  { id: "INV009", customer: "Frank Lee", amount: "$75.00", status: "Failed", date: "2024-06-15" },
  { id: "INV010", customer: "Grace Kim", amount: "$430.00", status: "Paid", date: "2024-06-14" },
  { id: "INV011", customer: "Henry Chen", amount: "$180.00", status: "Pending", date: "2024-06-13" },
  { id: "INV012", customer: "Iris Wang", amount: "$520.00", status: "Paid", date: "2024-06-12" },
  { id: "INV013", customer: "Jack Turner", amount: "$260.00", status: "Paid", date: "2024-06-11" },
  { id: "INV014", customer: "Karen Hill", amount: "$390.00", status: "Failed", date: "2024-06-10" },
  { id: "INV015", customer: "Liam Scott", amount: "$110.00", status: "Paid", date: "2024-06-09" },
  { id: "INV016", customer: "Mona Patel", amount: "$640.00", status: "Pending", date: "2024-06-08" },
  { id: "INV017", customer: "Nathan Cole", amount: "$205.00", status: "Paid", date: "2024-06-07" },
  { id: "INV018", customer: "Olivia Reed", amount: "$470.00", status: "Paid", date: "2024-06-06" },
  { id: "INV019", customer: "Paul Wright", amount: "$85.00", status: "Failed", date: "2024-06-05" },
  { id: "INV020", customer: "Quinn Hall", amount: "$530.00", status: "Paid", date: "2024-06-04" },
  { id: "INV021", customer: "Rachel Adams", amount: "$300.00", status: "Pending", date: "2024-06-03" },
  { id: "INV022", customer: "Steve Nash", amount: "$410.00", status: "Paid", date: "2024-06-02" },
]