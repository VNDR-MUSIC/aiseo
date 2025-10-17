"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

const legalDocs = [
  {
    title: "Terms of Service",
    description: "Define the rules and guidelines for using your services.",
  },
  {
    title: "Privacy Policy",
    description: "Outline how you collect, use, and protect user data.",
  },
  {
    title: "Refund Policy",
    description: "Establish the terms and conditions for refunds.",
  },
  {
    title: "Service Agreement",
    description: "Create a formal agreement for the services you provide.",
  },
]

export default function LegalPage() {
  return (
    <div className="grid gap-6">
      <div className="space-y-2">
        <h1 className="font-headline text-3xl font-bold tracking-tight">Legal Document Generation</h1>
        <p className="text-muted-foreground">
          Auto-generate essential legal documents for your business.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {legalDocs.map((doc) => (
          <Dialog key={doc.title}>
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">{doc.title}</CardTitle>
                <CardDescription>{doc.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <DialogTrigger asChild>
                  <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">Generate Document</Button>
                </DialogTrigger>
              </CardContent>
            </Card>
            <DialogContent className="sm:max-w-2xl">
              <DialogHeader>
                <DialogTitle className="font-headline text-accent">{doc.title}</DialogTitle>
                <DialogDescription>
                  This is a placeholder for the auto-generated legal document. The full generation logic will be implemented soon.
                </DialogDescription>
              </DialogHeader>
              <div className="prose prose-invert max-w-none mt-4 h-96 overflow-auto rounded-md border bg-secondary/50 p-4">
                <h3 className="font-headline">1. Introduction</h3>
                <p>Welcome to Symbi AI Ranking. This is a sample document. Please consult with a legal professional before using any auto-generated legal documents for your business.</p>
                <h3 className="font-headline">2. Sample Clause</h3>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
              </div>
            </DialogContent>
          </Dialog>
        ))}
      </div>
    </div>
  )
}
