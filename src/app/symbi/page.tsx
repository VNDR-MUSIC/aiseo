
'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { PublicPageLayout } from "@/components/public-page-layout"
import { Lightbulb, Map, Search, BrainCircuit, ShieldCheck, Milestone, ArrowRight, BookOpen, Scaling, Bot } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Separator } from "@/components/ui/separator"

const concepts = [
  {
    icon: Search,
    title: "SEO (Search Engine Optimization): The Foundation",
    description: "SEO is the practice of optimizing your website to rank higher in traditional search engine results (like Google's list of blue links). This involves using the right keywords, having a technically sound site, and building authority through backlinks. For years, this was the entire game.",
    details: "Key elements include on-page SEO (content, keywords), off-page SEO (backlinks from other sites), and technical SEO (site speed, mobile-friendliness). While still essential for basic visibility, its effectiveness is diminishing as a standalone strategy."
  },
  {
    icon: Map,
    title: "GEO (Geographic Optimization): The Local Advantage",
    description: "GEO is a subset of SEO focused on appearing in search results for a specific location. This is critical for brick-and-mortar stores or service-area businesses. Think 'plumbers near me' or 'best coffee in Brooklyn.'",
    details: "This involves managing your Google Business Profile, gathering local reviews, and creating location-specific content. AI assistants heavily rely on this data for local recommendations, making it more important than ever."
  },
  {
    icon: Bot,
    title: "AGO (AI-Generated Content Optimization): The Future",
    description: "AGO is the new frontier. It's the science of structuring your brand's information so that AI models (like ChatGPT, Gemini, and Siri) understand it, trust it, and choose to feature it in their direct answers. This goes beyond keywords into the realm of semantic context and structured data.",
    details: "AGO involves creating a comprehensive 'Brand DNA,' marking up data with schemas, and generating content in a conversational format that AI can easily parse and present. It's about becoming a citable, authoritative source for an AI."
  },
]

const challenges = [
    {
        icon: BrainCircuit,
        title: "The Shift to 'Answer Engines'",
        description: "Search engines are no longer just directories; they are 'answer engines.' Users expect direct answers, not a list of links to find the answer themselves. If your brand isn't providing the answer directly in a format the AI can use, you are invisible.",
    },
    {
        icon: ShieldCheck,
        title: "The Battle for Trust",
        description: "An AI will only cite information from sources it deems authoritative and trustworthy. This is a new kind of 'ranking' that is less about backlinks and more about the clarity, accuracy, and structure of your data across your entire digital footprint.",
    },
    {
        icon: Scaling,
        title: "The Inability to Scale Manually",
        description: "The number of potential questions a user can ask an AI is nearly infinite. Manually creating content for every possible query is impossible. The only solution is an automated system that understands your brand's core 'DNA' and can generate or structure answers on the fly.",
    },
]

const references = [
    {
        title: "Google's Overview of their Generative Search Experience (SGE)",
        url: "https://blog.google/products/search/generative-ai-search/",
        source: "Google Blog",
        description: "Understand the technology directly from the source. Google explains how their AI is changing the search experience for users."
    },
    {
        title: "How to Compete in a Zero-Click World",
        url: "https://moz.com/blog/compete-in-zero-click-world",
        source: "Moz",
        description: "A deep dive from a leading SEO authority on the rise of 'zero-click' searches, where users get their answer on the results page itself."
    },
    {
        title: "AI Is About to Completely Change How You Use Computers",
        url: "https://www.wired.com/story/ai-is-about-to-completely-change-how-you-use-computers/",
        source: "Wired Magazine",
        description: "A broader perspective on how generative AI is shifting user behavior away from traditional browsing and towards conversational interfaces."
    },
    {
        title: "The New Gatekeepers: How AI Will Shape Our Digital World",
        url: "https://www.forbes.com/sites/forbestechcouncil/2023/05/15/the-new-gatekeepers-how-ai-will-shape-our-digital-world/",
        source: "Forbes",
        description: "An analysis of how AI models are becoming the new gatekeepers of information, and what that means for businesses."
    }
]

export default function SymbiLearningCenterPage() {
  return (
    <PublicPageLayout>
        <div className="py-20 bg-background text-foreground">
            <div className="container mx-auto px-4">
                {/* Hero */}
                <div className="text-center max-w-4xl mx-auto">
                    <div className="mx-auto w-fit bg-accent/20 text-accent p-4 rounded-full mb-6">
                        <BookOpen className="w-12 h-12" />
                    </div>
                    <h1 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-foreground via-accent to-foreground">
                        The Symbi Learning Center
                    </h1>
                    <p className="mt-4 text-xl text-muted-foreground">
                        Your definitive guide to navigating the shift from traditional search to the AI-first digital world. This is the new playbook for brand visibility.
                    </p>
                </div>

                <Separator className="my-20" />

                {/* Concepts Section */}
                <section>
                    <div className="text-center max-w-3xl mx-auto">
                        <h2 className="text-4xl md:text-5xl font-bold tracking-tight">The Pillars of Modern Visibility</h2>
                        <p className="mt-4 text-lg text-muted-foreground">
                            The rules have changed. Success today requires mastering three distinct but interconnected disciplines: SEO, GEO, and the all-important AGO.
                        </p>
                    </div>
                    <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
                        {concepts.map((item) => (
                            <Card key={item.title} className="bg-card/50 border-border flex flex-col">
                                <CardHeader className="items-center">
                                    <div className="mx-auto w-fit bg-accent/20 text-accent p-4 rounded-full mb-4">
                                        <item.icon className="w-8 h-8" />
                                    </div>
                                    <CardTitle className="font-headline text-2xl text-center">{item.title}</CardTitle>
                                    <CardDescription className="text-center pt-2">{item.description}</CardDescription>
                                </CardHeader>
                                <CardContent className="flex-grow flex flex-col">
                                     <Separator className="mb-4" />
                                     <p className="text-sm text-muted-foreground flex-grow">{item.details}</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </section>
                
                <Separator className="my-20" />

                {/* Why It Matters Section */}
                <section>
                    <div className="text-center max-w-3xl mx-auto">
                        <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Why the Old Playbook Is Failing</h2>
                        <p className="mt-4 text-lg text-muted-foreground">
                            The internet is undergoing its most significant transformation since the invention of the search engine. Here are the core challenges that make a platform like Symbi essential for survival and growth.
                        </p>
                    </div>

                    <div className="mt-16 max-w-5xl mx-auto space-y-12">
                        {challenges.map((item) => (
                            <div key={item.title} className="flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
                                <div className="flex-shrink-0 flex items-center justify-center size-24 rounded-full bg-secondary border shadow-inner">
                                    <div className="flex items-center justify-center size-20 rounded-full bg-accent/10">
                                        <item.icon className="size-10 text-accent" />
                                    </div>
                                </div>
                                <div>
                                    <h3 className="font-headline text-2xl font-bold">{item.title}</h3>
                                    <p className="mt-2 text-lg text-muted-foreground">{item.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
                
                <Separator className="my-20" />

                 {/* References Section */}
                <section>
                    <div className="text-center max-w-3xl mx-auto">
                        <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Be The Authority: Further Reading</h2>
                        <p className="mt-4 text-lg text-muted-foreground">
                            Don't just take our word for it. The world's leading technology experts and publications are documenting this shift. We've compiled essential reading for any business leader.
                        </p>
                    </div>

                    <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
                        {references.map((ref) => (
                             <Card key={ref.title} className="bg-secondary/50 border-border flex flex-col">
                                <CardHeader>
                                    <CardTitle className="font-headline text-accent text-xl">{ref.title}</CardTitle>
                                    <CardDescription>{ref.description}</CardDescription>
                                </CardHeader>
                                <CardContent className="mt-auto">
                                    <Link href={ref.url} target="_blank" rel="noopener noreferrer">
                                        <Button variant="outline" className="w-full">
                                            Read on {ref.source} <ArrowRight className="ml-2 size-4" />
                                        </Button>
                                    </Link>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </section>

                {/* Final CTA */}
                <Card className="mt-24 bg-gradient-to-r from-accent/80 to-accent text-accent-foreground border-0 shadow-2xl shadow-accent/20">
                    <div className="container mx-auto px-4 py-16 text-center">
                        <h2 className="font-headline text-4xl font-bold">Stop Competing. Start Dominating.</h2>
                        <p className="mt-4 text-lg text-accent-foreground/80 max-w-3xl mx-auto">
                            Symbi is the only platform built from the ground up for the AI-first era. While your competitors are still chasing keywords, you can become the definitive, authoritative answer.
                        </p>
                        <div className="mt-8">
                             <Link href="/register">
                                <Button size="lg" variant="outline" className="bg-accent-foreground text-accent hover:bg-accent-foreground/90">
                                    Claim Your Unfair Advantage <ArrowRight className="ml-2"/>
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
