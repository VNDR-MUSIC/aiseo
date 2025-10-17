'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Lightbulb, Map, Search } from "lucide-react"

const explanations = [
  {
    icon: Search,
    title: "SEO: Being Friends with Google",
    description: "Imagine you have a lemonade stand. SEO (Search Engine Optimization) is like putting up big, colorful signs that tell everyone where your stand is and that you have the best lemonade. In the digital world, it means making your website easy for search engines like Google to find and show to people who are looking for what you offer.",
  },
  {
    icon: Map,
    title: "GEO: Targeting Your Neighbors",
    description: "GEO (Geographic Targeting) is like handing out flyers for your lemonade stand, but only to people in your neighborhood. It's about focusing your marketing efforts on customers in specific cities, states, or countries. This is super helpful if you have a local business or want to reach customers in a certain area.",
  },
  {
    icon: Lightbulb,
    title: "AGO: Reading the AI's Mind",
    description: "AGO (AI Generated Content Optimization) is the new kid on the block. Think of AI assistants like Siri or Alexa. People ask them questions, and the AI gives them answers. AGO is about making sure the AI recommends *your* business. It's like teaching the AI that your lemonade is the best, so when someone asks for a refreshing drink, the AI suggests your stand first.",
  },
]

export default function WhatItMeansPage() {
  return (
    <div className="grid gap-6">
      <div className="space-y-2 text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight text-accent">What Does This All Mean?</h1>
        <p className="text-muted-foreground text-lg">
          Breaking down the tech jargon into simple, everyday language.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-3 mt-8">
        {explanations.map((item) => (
          <Card key={item.title} className="flex flex-col items-center text-center bg-card/50">
            <CardHeader>
              <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-accent/20 mb-4">
                <item.icon className="size-6 text-accent" />
              </div>
              <CardTitle className="font-headline">{item.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base">{item.description}</CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
      <Card className="mt-8 bg-gradient-to-br from-card via-accent/10 to-secondary">
          <CardHeader className="text-center">
            <CardTitle className="font-headline text-2xl">How Symbi AI Helps</CardTitle>
          </CardHeader>
          <CardContent className="text-center text-muted-foreground text-lg">
            <p>Our platform takes care of all this complex stuff for you. We analyze the data, figure out what search engines and AIs are looking for, and automatically optimize your online presence. You don't need to be a tech expert; you just need to be ready for more customers to find you.</p>
          </CardContent>
        </Card>
    </div>
  )
}
