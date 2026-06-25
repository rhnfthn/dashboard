import * as React from "react"
import { ArrowDown, ArrowUp, type LucideIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Card, CardContent } from "@/components/ui/card"

export interface StatCardProps {
  title: string
  value: string
  change: string
  changeType?: "increase" | "decrease"
  icon: LucideIcon
  className?: string
}

export function StatCard({
  title,
  value,
  change,
  changeType = "increase",
  icon: Icon,
  className,
}: StatCardProps) {
  return (
    <Card className={cn("gap-0", className)}>
      <CardContent className="flex flex-col gap-4 py-5">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-muted-foreground">
            {title}
          </span>
          <span className="flex size-8 items-center justify-center rounded-lg bg-muted text-muted-foreground">
            <Icon className="size-4" />
          </span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-2xl font-semibold tracking-tight">{value}</span>
          <div className="flex items-center gap-1.5 text-xs">
            <span
              className={cn(
                "inline-flex items-center gap-0.5 font-medium",
                changeType === "increase"
                  ? "text-emerald-600 dark:text-emerald-500"
                  : "text-red-600 dark:text-red-500"
              )}
            >
              {changeType === "increase" ? (
                <ArrowUp className="size-3" />
              ) : (
                <ArrowDown className="size-3" />
              )}
              {change}
            </span>
            <span className="text-muted-foreground">from last month</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}