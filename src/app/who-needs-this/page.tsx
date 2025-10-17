
'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { PublicPageLayout } from "@/components/public-page-layout"
import { Building, Store, Handshake, Newspaper, Target, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Who Needs This?',
  description: 'Find out if Symbi AI is the right fit for your business. We help SaaS companies, e-commerce brands, local businesses, publishers, and marketing agencies dominate AI search.',
}


const heroImage = PlaceHolderImages.find(p => p.id === 'about-us-hero');
const saasImage = PlaceHolderImages.find(p => p.id === 'persona-saas');
const ecommerceImage = PlaceHolderImages.find(p => p.id === 'persona-ecommerce');
const localImage = PlaceHolderImages.find(p => p.id === 'persona-local');
const publisherImage = PlaceHolderImages.find(p => p.id === 'persona-publisher');
const agencyImage = PlaceHolderImages.find(p => p.id === 'persona-agency');


const personas = [
    {
        icon: Building,
        title: "SaaS Companies",
        image: saasImage,
        description: "You've built an incredible product, but when potential customers ask an AI for the 'best tool for X,' your competitor gets mentioned. Your feature comparison pages and documentation are getting ignored, and you're losing high-intent leads before they ever reach your site.",
        solution: "Symbi ingests your entire knowledge base and product documentation, positioning you as the definitive authority. We ensure that when a user's query matches your solution, your platform is the one the AI trusts and recommends."
    },
    {
        icon: Store,
        title: "E-commerce Brands",
        image: ecommerceImage,
        description: "AI-powered shopping assistants and recommendation engines are becoming the new storefront. If your products aren't optimized for this channel, you're invisible. Your brand's unique story and product benefits are lost in generic, AI-generated summaries.",
        solution: "We help you dominate the AI-driven retail space. Symbi ensures your product details, brand voice, and unique selling propositions are fed directly to AI shopping models, making your products the top suggestion."
    },
    {
        icon: Handshake,
        title: "Local Service Businesses",
        image: localImage,
        description: "Customers looking for services 'near me' are now asking their phones or car assistants. If your plumbing, legal, or consulting business isn't the top AI suggestion, you're losing local customers to the competition that is.",
        solution: "Symbi amplifies your local digital presence for AI. We optimize your service descriptions, location data, and customer reviews to make you the go-to recommendation for voice and text-based local search."
    },
    {
        icon: Newspaper,
        title: "Content Publishers & Media",
        image: publisherImage,
        description: "Your well-researched articles and reports are being used by AIs to generate answers, but you're not getting the credit or the traffic. You're effectively providing free research for companies that are replacing you as the source of information.",
        solution: "We help you reclaim your authority. Symbi structures your content to be credited as a primary source, driving visibility back to your brand and establishing you as a thought leader in the new information economy."
    },
    {
        icon: Target,
        title: "Marketing Agencies",
        image: agencyImage,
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
                    <div className="container mx-auto px-4 space-y-24">
                        {personas.map((persona, index) => (
                            <div key={persona.title} className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                                <div className={`relative h-96 rounded-2xl overflow-hidden shadow-lg ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                                    {persona.image && (
                                        <Image
                                            src={persona.image.imageUrl}
                                            alt={persona.title}
                                            fill
                                            style={{ objectFit: 'cover' }}
                                            className="transform transition-transform duration-500 hover:scale-105"
                                            data-ai-hint={persona.image.imageHint}
                                        />
                                    )}
                                     <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                                </div>

                                <div className={`space-y-6 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                                     <div className="flex items-center gap-4">
                                        <div className="flex size-14 items-center justify-center rounded-lg bg-accent/20 border border-accent/30 shadow-inner">
                                            <persona.icon className="size-8 text-accent" />
                                        </div>
                                        <h2 className="font-headline text-4xl font-bold">{persona.title}</h2>
                                    </div>
                                    
                                    <div>
                                        <h3 className="font-headline text-xl font-semibold text-destructive mb-2">The Problem:</h3>
                                        <p className="text-muted-foreground text-lg">{persona.description}</p>
                                    </div>
                                    <div className="relative rounded-lg bg-secondary/50 p-6 border-l-4 border-accent shadow-inner">
                                        <h3 className="font-headline text-xl font-semibold text-accent mb-2">The Symbi Solution:</h3>
                                        <p className="text-muted-foreground text-lg">{persona.solution}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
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
