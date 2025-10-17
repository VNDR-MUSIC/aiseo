
'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { PublicPageLayout } from "@/components/public-page-layout"
import { Lightbulb, Map, Search, BrainCircuit, ShieldCheck, Milestone, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'What It Means: SEO, GEO, & AGO Explained',
  description: 'Learn the difference between SEO, GEO, and the future of AI-driven optimization (AGO). Understand why optimizing for AI is critical for your business.',
}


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
        <div className="py-20 bg-background text-foreground">
            <div className="container mx-auto px-4">
                {/* Hero */}
                <div className="text-center max-w-4xl mx-auto">
                    <h1 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-foreground via-accent to-foreground">
                        SEO, GEO, & AGO Explained
                    </h1>
                    <p className="mt-4 text-xl text-muted-foreground">
                        Breaking down the tech jargon into simple, everyday language so you can understand the future of digital presence.
                    </p>
                </div>

                {/* Explanations Section */}
                <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
                    {explanations.map((item) => (
                        <Card key={item.title} className="bg-card/50 border-border transform transition-transform hover:-translate-y-2 hover:shadow-lg hover:shadow-accent/10">
                            <CardHeader>
                                <div className="mx-auto w-fit bg-accent/20 text-accent p-4 rounded-full mb-4">
                                    <item.icon className="w-8 h-8" />
                                </div>
                                <CardTitle className="font-headline text-2xl text-center">{item.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground text-center">{item.description}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* Game-Changer Section */}
                <section className="mt-24 py-20 rounded-2xl bg-secondary">
                    <div className="container mx-auto px-4">
                        <div className="text-center max-w-3xl mx-auto">
                            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Why This Is a Game-Changer</h2>
                            <p className="mt-4 text-lg text-muted-foreground">
                                Understanding these terms is one thing. Understanding why they are critical for your business's survival and growth is another.
                            </p>
                        </div>

                        <div className="mt-16 max-w-4xl mx-auto space-y-12">
                            {whyItMatters.map((item) => (
                                <div key={item.title} className="flex flex-col md:flex-row items-center gap-8">
                                    <div className="flex-shrink-0 flex items-center justify-center size-20 rounded-xl bg-background border shadow-md">
                                        <div className="flex items-center justify-center size-16 rounded-lg bg-accent/20">
                                            <item.icon className="size-10 text-accent" />
                                        </div>
                                    </div>
                                    <div className="text-center md:text-left">
                                        <h3 className="font-headline text-2xl font-bold">{item.title}</h3>
                                        <p className="mt-2 text-lg text-muted-foreground">{item.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Final CTA */}
                <Card className="mt-24 bg-gradient-to-r from-accent/80 to-accent text-accent-foreground border-0 shadow-2xl shadow-accent/20">
                    <div className="container mx-auto px-4 py-16 grid md:grid-cols-3 items-center gap-8">
                         <div className="md:col-span-2 text-center md:text-left">
                            <h2 className="font-headline text-4xl font-bold">Ready to Dominate the New Internet?</h2>
                            <p className="mt-2 text-lg text-accent-foreground/80 max-w-2xl">
                                Our platform automates SEO, GEO, and AGO, putting you light-years ahead of the competition. Stop being an expert in jargon and start being an expert in your business—we’ll handle the rest.
                            </p>
                        </div>
                        <div className="text-center md:text-right">
                            <Link href="/how-it-works">
                                <Button size="lg" variant="outline" className="bg-accent-foreground text-accent hover:bg-accent-foreground/90">
                                    See How We Do It <ArrowRight className="ml-2"/>
                                </Button>
                            </Link>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    </PublicPageLayout>
  )
}
