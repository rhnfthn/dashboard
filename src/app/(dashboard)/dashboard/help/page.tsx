import { HelpCircle, Mail, MessageSquare, BookOpen } from "lucide-react"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function HelpPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight">Help & Support</h1>
        <p className="text-sm text-muted-foreground">
          Find answers and get help with your dashboard.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card className="gap-0">
          <CardHeader className="border-b">
            <div className="flex items-center gap-2">
              <BookOpen className="size-4 text-muted-foreground" />
              <CardTitle>Documentation</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="pt-4">
            <CardDescription>
              Browse guides and tutorials to get the most out of your dashboard.
            </CardDescription>
          </CardContent>
        </Card>
        <Card className="gap-0">
          <CardHeader className="border-b">
            <div className="flex items-center gap-2">
              <MessageSquare className="size-4 text-muted-foreground" />
              <CardTitle>Community</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="pt-4">
            <CardDescription>
              Join our community forum to ask questions and share ideas.
            </CardDescription>
          </CardContent>
        </Card>
        <Card className="gap-0">
          <CardHeader className="border-b">
            <div className="flex items-center gap-2">
              <Mail className="size-4 text-muted-foreground" />
              <CardTitle>Contact Us</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="pt-4">
            <CardDescription>
              Reach out to our support team via email for direct assistance.
            </CardDescription>
          </CardContent>
        </Card>
      </div>
      <Card className="gap-0">
        <CardContent className="flex flex-col items-center gap-3 py-12 text-center">
          <div className="flex size-12 items-center justify-center rounded-full bg-muted">
            <HelpCircle className="size-6 text-muted-foreground" />
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-sm font-medium">Need more help?</span>
            <span className="text-xs text-muted-foreground">
              Our team typically responds within 24 hours.
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}