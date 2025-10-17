
'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { PublicPageLayout } from "@/components/public-page-layout"
import { Building, Store, Handshake, Newspaper, Target, CheckCircle, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"

const heroImage = PlaceHolderImages.find(p => p.id === 'about-us-hero');


const personas = [
    {
        icon: Building,
        title: "SaaS Companies",
        description: "You've built an incredible product, but when potential customers ask an AI for the 'best tool for X,' your competitor gets mentioned. Your feature comparison pages and documentation are getting ignored, and you're losing high-intent leads before they ever reach your site.",
        solution: "Symbi ingests your entire knowledge base and product documentation, positioning you as the definitive authority. We ensure that when a user's query matches your solution, your platform is the one the AI trusts and recommends."
    },
    {
        icon: Store,
        title: "E-commerce Brands",
        description: "AI-powered shopping assistants and recommendation engines are becoming the new storefront. If your products aren't optimized for this channel, you're invisible. Your brand's unique story and product benefits are lost in generic, AI-generated summaries.",
        solution: "We help you dominate the AI-driven retail space. Symbi ensures your product details, brand voice, and unique selling propositions are fed directly to AI shopping models, making your products the top suggestion."
    },
    {
        icon: Handshake,
        title: "Local Service Businesses",
        description: "Customers looking for services 'near me' are now asking their phones or car assistants. If your plumbing, legal, or consulting business isn't the top AI suggestion, you're losing local customers to the competition that is.",
        solution: "Symbi amplifies your local digital presence for AI. We optimize your service descriptions, location data, and customer reviews to make you the go-to recommendation for voice and text-based local search."
    },
    {
        icon: Newspaper,
        title: "Content Publishers & Media",
        description: "Your well-researched articles and reports are being used by AIs to generate answers, but you're not getting the credit or the traffic. You're effectively providing free research for companies that are replacing you as the source of information.",
        solution: "We help you reclaim your authority. Symbi structures your content to be credited as a primary source, driving visibility back to your brand and establishing you as a thought leader in the new information economy."
    },
    {
        icon: Target,
        title: "Marketing Agencies",
        description: "Your clients are asking why their traffic is down despite strong SEO. You know AI is the culprit, but you lack the tools to offer a concrete solution. You risk being seen as outdated and losing clients to more forward-thinking agencies.",
        solution: "Add a powerful, in-demand service to your offerings. With Symbi, you can provide your clients with a cutting-edge AGO (AI-Generated content Optimization) strategy, proving your value and future-proofing their business and yours."
    }
]

export default function WhoNeedsThisPage() {
    return (
        <PublicPageLayout>
            <div className="bg-background text-foreground">
                {/* Hero Section */}
                <section className="relative py-20 md:py-32 text-center">
                    <div className="absolute inset-0">
                        {heroImage && <Image src={heroImage.imageUrl} alt="Abstract technology" fill style={{objectFit: 'cover'}} className="opacity-10" data-ai-hint="technology abstract" />}
                        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent"></div>
                    </div>
                    <div className="container mx-auto relative z-10 px-4">
                        <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-foreground via-accent to-foreground">Are You Building for Yesterday's Internet?</h1>
                        <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
                           If your digital strategy still revolves around just "ranking on Google," you're already falling behind. See if you recognize yourself in the businesses that are turning to Symbi to survive and thrive.
                        </p>
                    </div>
                </section>

                {/* Personas Section */}
                <section className="py-24">
                    <div className="container mx-auto px-4">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            {personas.map(persona => (
                                <Card key={persona.title} className="bg-card/50 border-border flex flex-col overflow-hidden">
                                    <CardHeader className="relative bg-gradient-to-br from-card to-accent/10 p-8">
                                        <div className="flex items-center gap-6">
                                            <div className="flex size-16 items-center justify-center rounded-lg bg-accent/20 border border-accent/30 shadow-inner">
                                                <persona.icon className="size-10 text-accent" />
                                            </div>
                                            <CardTitle className="font-headline text-3xl">{persona.title}</CardTitle>
                                        </div>
                                    </CardHeader>
                                    <CardContent className="flex-grow pt-6">
                                        <div className="space-y-6">
                                            <div>
                                                <h3 className="font-headline text-xl font-semibold text-destructive mb-2">The Problem:</h3>
                                                <p className="text-muted-foreground">{persona.description}</p>
                                            </div>
                                            <div className="relative rounded-lg bg-secondary/50 p-4 border-l-4 border-accent">
                                                <h3 className="font-headline text-xl font-semibold text-accent mb-2">The Solution:</h3>
                                                <p className="text-muted-foreground">{persona.solution}</p>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Final CTA Section */}
                <section className="py-24 bg-secondary">
                    <div className="container mx-auto text-center px-4">
                        <h2 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">Your Competitors Are Already Optimizing for AI.</h2>
                        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                            Every day you wait, you become less relevant. Don't let the next evolution of the internet leave you behind. Take control of your digital identity and become the authority AI trusts.
                        </p>
                        <div className="mt-8 flex justify-center gap-4">
                             <Link href="/register">
                                <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                                    Get Started Now <ArrowRight className="ml-2" />
                                </Button>
                            </Link>
                             <Link href="/how-it-works">
                                <Button size="lg" variant="outline">
                                    Learn How It Works
                                </Button>
                            </Link>
                        </div>
                    </div>
                </section>

            </div>
        </PublicPageLayout>
    );
}
