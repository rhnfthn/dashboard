import Link from "next/link"
import { ArrowRight, BarChart3, LayoutDashboard, ShieldCheck } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 py-16">
      <main className="flex w-full max-w-2xl flex-col items-center gap-8 text-center">
        <div className="flex size-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
          <LayoutDashboard className="size-8" />
        </div>
        <div className="flex flex-col gap-3">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Dashboard Template
          </h1>
          <p className="text-base text-muted-foreground sm:text-lg">
            A reusable Next.js dashboard template built with TypeScript,
            Tailwind CSS, shadcn/ui, and Recharts. Clone it, connect your data,
            and ship your dashboard.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/dashboard" className={buttonVariants({ size: "lg" })}>
            Open Dashboard
            <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="flex flex-col items-center gap-2 rounded-xl border bg-card p-4">
            <BarChart3 className="size-5 text-muted-foreground" />
            <span className="text-sm font-medium">Charts</span>
            <span className="text-xs text-muted-foreground">
              Area, bar, line, pie
            </span>
          </div>
          <div className="flex flex-col items-center gap-2 rounded-xl border bg-card p-4">
            <LayoutDashboard className="size-5 text-muted-foreground" />
            <span className="text-sm font-medium">Responsive</span>
            <span className="text-xs text-muted-foreground">
              Mobile drawer sidebar
            </span>
          </div>
          <div className="flex flex-col items-center gap-2 rounded-xl border bg-card p-4">
            <ShieldCheck className="size-5 text-muted-foreground" />
            <span className="text-sm font-medium">Typed</span>
            <span className="text-xs text-muted-foreground">
              Strict TypeScript
            </span>
          </div>
        </div>
      </main>
    </div>
  )
}