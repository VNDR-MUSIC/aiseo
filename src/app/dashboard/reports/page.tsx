import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText } from "lucide-react"

export default function ReportsPage() {
  return (
    <div className="grid gap-6">
      <div className="space-y-2">
        <h1 className="font-headline text-3xl font-bold tracking-tight">Automated Reports</h1>
        <p className="text-muted-foreground">
          Generate and schedule automated PDF reports sent directly via email.
        </p>
      </div>
      <Card className="flex h-[50vh] flex-col items-center justify-center text-center bg-card/50 border-dashed">
        <CardHeader>
            <div className="mx-auto bg-primary/20 p-4 rounded-full mb-4">
                <FileText className="size-12 text-accent" />
            </div>
          <CardTitle className="font-headline">Feature Coming Soon</CardTitle>
          <CardDescription className="max-w-md">
            Our team is currently developing the automated report generation system. Soon, you&apos;ll be able to create custom PDF reports from your dashboard data and have them automatically emailed to your clients or team members.
          </CardDescription>
        </CardHeader>
        <CardContent>
        </CardContent>
      </Card>
    </div>
  )
}
