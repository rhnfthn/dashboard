"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  ChevronLeft,
  LayoutDashboard,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { navItems, bottomNavItems, type NavItem } from "@/lib/navigation"
import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

interface SidebarProps {
  isCollapsed: boolean
  onToggle: () => void
}

function NavItemLink({
  item,
  isCollapsed,
  isActive,
}: {
  item: NavItem
  isCollapsed: boolean
  isActive: boolean
}) {
  const Icon = item.icon

  const link = (
    <Link
      href={item.href}
      data-active={isActive}
      className={cn(
        "flex h-9 items-center gap-3 rounded-lg px-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground data-[active=true]:bg-sidebar-accent data-[active=true]:text-sidebar-accent-foreground",
        isCollapsed && "justify-center px-0"
      )}
    >
      <Icon className="size-4 shrink-0" />
      {!isCollapsed && <span className="truncate">{item.title}</span>}
    </Link>
  )

  if (isCollapsed) {
    return (
      <Tooltip>
        <TooltipTrigger
          render={link as React.ReactElement}
        />
        <TooltipContent side="right">{item.title}</TooltipContent>
      </Tooltip>
    )
  }

  return link
}

export function Sidebar({ isCollapsed, onToggle }: SidebarProps) {
  const pathname = usePathname()

  const isActive = (href: string) => {
    if (href === "/dashboard") return pathname === "/dashboard"
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  return (
    <aside
      data-collapsed={isCollapsed}
      className="flex h-full flex-col border-r bg-sidebar text-sidebar-foreground data-[collapsed=true]:w-[70px] data-[collapsed=false]:w-60 transition-[width] duration-200"
    >
      <div
        className={cn(
          "flex h-14 items-center gap-2 border-b px-4",
          isCollapsed && "justify-center px-0"
        )}
      >
        <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <LayoutDashboard className="size-4" />
        </div>
        {!isCollapsed && (
          <div className="flex flex-col leading-none">
            <span className="text-sm font-semibold">Acme Inc.</span>
            <span className="text-xs text-muted-foreground">Dashboard</span>
          </div>
        )}
      </div>

      <nav className="flex flex-1 flex-col gap-1 p-2">
        {navItems.map((item) => (
          <NavItemLink
            key={item.href}
            item={item}
            isCollapsed={isCollapsed}
            isActive={isActive(item.href)}
          />
        ))}
      </nav>

      <div className="flex flex-col gap-1 p-2">
        {bottomNavItems.map((item) => (
          <NavItemLink
            key={item.href}
            item={item}
            isCollapsed={isCollapsed}
            isActive={isActive(item.href)}
          />
        ))}
        <Button
          variant="ghost"
          size="sm"
          onClick={onToggle}
          className={cn(
            "mt-1 h-9 justify-start gap-3 px-2.5 text-muted-foreground",
            isCollapsed && "justify-center px-0"
          )}
        >
          <ChevronLeft
            className={cn(
              "size-4 transition-transform",
              isCollapsed && "rotate-180"
            )}
          />
          {!isCollapsed && <span>Collapse</span>}
        </Button>
      </div>
    </aside>
  )
}