
'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { PublicPageLayout } from "@/components/public-page-layout"
import { Lightbulb, Map, Search, BrainCircuit, ShieldCheck, Milestone } from "lucide-react"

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

const whyItMatters = [
    {
        icon: BrainCircuit,
        title: "AI is the New Search Bar",
        description: "More and more, people aren't Googling; they're asking AI. Voice assistants, chatbots, and AI-powered search are becoming the primary way users find information. If your business isn't optimized for these platforms, you're becoming invisible to a growing segment of the market.",
    },
    {
        icon: ShieldCheck,
        title: "Trust and Authority",
        description: "When an AI assistant recommends a business, it carries an implicit layer of trust. Being the AI's preferred answer establishes your brand as an authority in your field. This is more powerful than a simple ad because it's perceived as an unbiased, expert recommendation.",
    },
    {
        icon: Milestone,
        title: "Future-Proofing Your Business",
        description: "The shift to an AI-first digital landscape is not a trend; it's a fundamental change. By optimizing for AI now, you are future-proofing your business. You're building a foundation that will keep you relevant and visible as technology continues to evolve.",
    },
]

export default function WhatItMeansPage() {
  return (
    <PublicPageLayout>
        <div className="py-16">
            <div className="container mx-auto px-4">
                <div className="space-y-4 text-center">
                    <h1 className="font-headline text-4xl font-bold tracking-tight text-accent md:text-5xl">What Does This All Mean?</h1>
                    <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
                    Breaking down the tech jargon into simple, everyday language so you can understand the future of digital presence.
                    </p>
                </div>
                <div className="grid grid-cols-1 gap-8 md:grid-cols-3 mt-16">
                    {explanations.map((item) => (
                    <Card key={item.title} className="flex flex-col items-center text-center bg-card/50 border-border transform transition-transform hover:-translate-y-2">
                        <CardHeader>
                        <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-accent/20 mb-4">
                            <item.icon className="size-8 text-accent" />
                        </div>
                        <CardTitle className="font-headline text-2xl">{item.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                        <CardDescription className="text-base">{item.description}</CardDescription>
                        </CardContent>
                    </Card>
                    ))}
                </div>
                <div className="mt-24">
                    <div className="space-y-4 text-center">
                        <h2 className="font-headline text-4xl font-bold tracking-tight md:text-5xl">Why This Is a Game-Changer</h2>
                        <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
                            Understanding these terms is one thing. Understanding why they are critical for your business's survival and growth is another.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-3 mt-16">
                    {whyItMatters.map((item) => (
                    <Card key={item.title} className="flex flex-col items-center text-center bg-card/50 border-border transform transition-transform hover:-translate-y-2">
                        <CardHeader>
                        <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-accent/20 mb-4">
                            <item.icon className="size-8 text-accent" />
                        </div>
                        <CardTitle className="font-headline text-2xl">{item.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                        <CardDescription className="text-base">{item.description}</CardDescription>
                        </CardContent>
                    </Card>
                    ))}
                </div>
                </div>
                <Card className="mt-24 bg-gradient-to-br from-card via-accent/10 to-secondary border-accent/50">
                    <CardHeader className="text-center">
                        <CardTitle className="font-headline text-3xl">How Symbi AI Is Your Advantage</CardTitle>
                    </CardHeader>
                    <CardContent className="text-center text-muted-foreground text-lg max-w-4xl mx-auto">
                        <p>Our platform doesn't just help you keep up; it puts you light-years ahead. We automate the entire process of SEO, GEO, and AGO, so you don't need to become a tech expert. We analyze the data, figure out what search engines and AIs are looking for, and automatically optimize your online presence. You just need to be ready for more customers to find you, recommended by the very technology they use every day.</p>
                    </CardContent>
                    </Card>
            </div>
        </div>
    </PublicPageLayout>
  )
}
