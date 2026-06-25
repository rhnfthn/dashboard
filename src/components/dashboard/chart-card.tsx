"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardAction,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ChevronDown } from "lucide-react"

export type ChartPeriod = "7d" | "30d" | "90d" | "1y"

export interface ChartCardProps {
  title: string
  description?: string
  children: React.ReactNode
  className?: string
  onPeriodChange?: (period: ChartPeriod) => void
  showPeriodFilter?: boolean
}

const PERIODS: { value: ChartPeriod; label: string }[] = [
  { value: "7d", label: "Last 7 days" },
  { value: "30d", label: "Last 30 days" },
  { value: "90d", label: "Last 90 days" },
  { value: "1y", label: "Last year" },
]

export function ChartCard({
  title,
  description,
  children,
  className,
  onPeriodChange,
  showPeriodFilter = true,
}: ChartCardProps) {
  const [period, setPeriod] = React.useState<ChartPeriod>("30d")
  const [open, setOpen] = React.useState(false)

  const handleSelect = (value: ChartPeriod) => {
    setPeriod(value)
    onPeriodChange?.(value)
    setOpen(false)
  }

  const currentLabel =
    PERIODS.find((p) => p.value === period)?.label ?? "Last 30 days"

  return (
    <Card className={cn("gap-0", className)}>
      <CardHeader className="border-b">
        <div className="flex flex-col gap-0.5">
          <CardTitle>{title}</CardTitle>
          {description && <CardDescription>{description}</CardDescription>}
        </div>
        {showPeriodFilter && (
          <CardAction>
            <DropdownMenu open={open} onOpenChange={setOpen}>
              <DropdownMenuTrigger
                render={
                  <Button variant="outline" size="sm" className="gap-1.5">
                    {currentLabel}
                    <ChevronDown className="size-3.5" />
                  </Button>
                }
              />
              <DropdownMenuContent align="end" sideOffset={4}>
                {PERIODS.map((p) => (
                  <DropdownMenuItem
                    key={p.value}
                    onClick={() => handleSelect(p.value)}
                  >
                    {p.label}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </CardAction>
        )}
      </CardHeader>
      <CardContent className="pt-4">{children}</CardContent>
    </Card>
  )
}