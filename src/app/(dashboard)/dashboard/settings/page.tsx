"use client"

import * as React from "react"
import { Check } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export default function SettingsPage() {
  const [saved, setSaved] = React.useState(false)
  const [name, setName] = React.useState("John Doe")
  const [email, setEmail] = React.useState("john@example.com")
  const [company, setCompany] = React.useState("Acme Inc.")
  const [timezone, setTimezone] = React.useState("utc")
  const [language, setLanguage] = React.useState("en")
  const [emailNotif, setEmailNotif] = React.useState(true)
  const [pushNotif, setPushNotif] = React.useState(false)
  const [weeklyDigest, setWeeklyDigest] = React.useState(true)

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    setSaved(true)
    const t = setTimeout(() => setSaved(false), 2500)
    return () => clearTimeout(t)
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
        <p className="text-sm text-muted-foreground">
          Manage your account preferences and application settings.
        </p>
      </div>

      <form onSubmit={handleSave} className="flex flex-col gap-6">
        {/* General */}
        <Card className="gap-0">
          <CardHeader className="border-b">
            <CardTitle>General</CardTitle>
            <CardDescription>Update your personal information.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 pt-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="company">Company</Label>
              <Input
                id="company"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Company name"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="timezone">Timezone</Label>
              <Select value={timezone} onValueChange={(v) => setTimezone(v ?? "utc")}>
                <SelectTrigger id="timezone" className="w-full">
                  <SelectValue placeholder="Select timezone" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="utc">UTC</SelectItem>
                  <SelectItem value="est">EST (UTC-5)</SelectItem>
                  <SelectItem value="pst">PST (utc-8)</SelectItem>
                  <SelectItem value="wib">WIB (UTC+7)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col gap-2 sm:col-span-2">
              <Label htmlFor="language">Language</Label>
              <Select value={language} onValueChange={(v) => setLanguage(v ?? "en")}>
                <SelectTrigger id="language" className="w-full">
                  <SelectValue placeholder="Select language" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="id">Bahasa Indonesia</SelectItem>
                  <SelectItem value="es">Español</SelectItem>
                  <SelectItem value="fr">Français</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card className="gap-0">
          <CardHeader className="border-b">
            <CardTitle>Notifications</CardTitle>
            <CardDescription>
              Choose how you want to be notified.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-1 pt-4">
            <div className="flex items-center justify-between gap-4 rounded-lg p-3">
              <div className="flex flex-col gap-0.5">
                <span className="text-sm font-medium">Email notifications</span>
                <span className="text-xs text-muted-foreground">
                  Receive emails about your account activity.
                </span>
              </div>
              <Switch
                checked={emailNotif}
                onCheckedChange={setEmailNotif}
              />
            </div>
            <Separator />
            <div className="flex items-center justify-between gap-4 rounded-lg p-3">
              <div className="flex flex-col gap-0.5">
                <span className="text-sm font-medium">Push notifications</span>
                <span className="text-xs text-muted-foreground">
                  Get push notifications on your devices.
                </span>
              </div>
              <Switch
                checked={pushNotif}
                onCheckedChange={setPushNotif}
              />
            </div>
            <Separator />
            <div className="flex items-center justify-between gap-4 rounded-lg p-3">
              <div className="flex flex-col gap-0.5">
                <span className="text-sm font-medium">Weekly digest</span>
                <span className="text-xs text-muted-foreground">
                  A summary of your metrics every Monday.
                </span>
              </div>
              <Switch
                checked={weeklyDigest}
                onCheckedChange={setWeeklyDigest}
              />
            </div>
          </CardContent>
        </Card>

        {/* Appearance */}
        <Card className="gap-0">
          <CardHeader className="border-b">
            <CardTitle>Appearance</CardTitle>
            <CardDescription>
              Customize the look and feel of your dashboard. Use the theme
              toggle in the header to switch between light and dark mode.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3 pt-4">
            <div className="flex items-center justify-between gap-4 rounded-lg p-3">
              <div className="flex flex-col gap-0.5">
                <span className="text-sm font-medium">Compact mode</span>
                <span className="text-xs text-muted-foreground">
                  Reduce padding and spacing for a denser layout.
                </span>
              </div>
              <Switch defaultChecked={false} />
            </div>
            <Separator />
            <div className="flex items-center justify-between gap-4 rounded-lg p-3">
              <div className="flex flex-col gap-0.5">
                <span className="text-sm font-medium">Animations</span>
                <span className="text-xs text-muted-foreground">
                  Enable transitions and motion effects.
                </span>
              </div>
              <Switch defaultChecked />
            </div>
          </CardContent>
        </Card>

        <div className="flex items-center justify-end gap-3">
          {saved && (
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-600 dark:text-emerald-500">
              <Check className="size-4" />
              Settings saved successfully!
            </span>
          )}
          <Button type="submit">Save changes</Button>
        </div>
      </form>
    </div>
  )
}