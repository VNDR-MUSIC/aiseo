"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { LegalDocumentForm } from "./_components/legal-document-form"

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
          <Card key={doc.title}>
            <CardHeader>
              <CardTitle className="font-headline">{doc.title}</CardTitle>
              <CardDescription>{doc.description}</CardDescription>
            </CardHeader>
            <CardContent>
                <LegalDocumentForm documentType={doc.title} />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
