"use client"

import * as React from "react"
import { usePathname } from "next/navigation"
import { Menu, User, Settings, LogOut } from "lucide-react"

import { navItems } from "@/lib/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ThemeToggle } from "@/components/dashboard/theme-toggle"

interface HeaderProps {
  onMenuClick: () => void
}

function getBreadcrumb(pathname: string): { label: string }[] {
  const crumbs: { label: string }[] = [{ label: "Home" }]
  if (pathname === "/dashboard") {
    return [{ label: "Overview" }]
  }
  const segments = pathname.split("/").filter(Boolean)
  for (const segment of segments) {
    const match = navItems.find(
      (item) => item.href === `/${segment}` || item.href === segment || item.href.endsWith(`/${segment}`)
    )
    crumbs.push({ label: match ? match.title : segment.charAt(0).toUpperCase() + segment.slice(1) })
  }
  return crumbs
}

export function Header({ onMenuClick }: HeaderProps) {
  const pathname = usePathname()
  const crumbs = getBreadcrumb(pathname)

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-2 border-b bg-background/95 px-4 backdrop-blur supports-backdrop-filter:bg-background/60 md:px-6">
      <Button
        variant="ghost"
        size="icon"
        className="md:hidden"
        onClick={onMenuClick}
        aria-label="Toggle menu"
      >
        <Menu className="size-5" />
      </Button>

      <nav className="flex items-center gap-1.5 text-sm">
        {crumbs.map((crumb, index) => (
          <React.Fragment key={index}>
            {index > 0 && <span className="text-muted-foreground">/</span>}
            <span
              className={
                index === crumbs.length - 1
                  ? "font-medium text-foreground"
                  : "text-muted-foreground"
              }
            >
              {crumb.label}
            </span>
          </React.Fragment>
        ))}
      </nav>

      <div className="ml-auto flex items-center gap-2">
        <div className="relative hidden md:block">
          <Input
            type="search"
            placeholder="Search..."
            className="h-8 w-48 lg:w-64"
          />
        </div>
        <ThemeToggle />
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button variant="ghost" size="icon" aria-label="User menu">
                <Avatar size="sm">
                  <AvatarImage src="/avatar.svg" alt="User" />
                  <AvatarFallback>JD</AvatarFallback>
                </Avatar>
              </Button>
            }
          />
          <DropdownMenuContent align="end" sideOffset={8}>
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <User className="size-4" />
              Profile
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Settings className="size-4" />
              Settings
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive">
              <LogOut className="size-4" />
              Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}