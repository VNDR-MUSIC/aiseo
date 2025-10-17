
'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { PublicPageLayout } from "@/components/public-page-layout"
import { Building, Lightbulb, Users, Heart, Zap, Handshake } from "lucide-react"
import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about the mission, vision, and core principles of Symbi AI. We are dedicated to building the future of digital identity in an AI-first world.',
}


const heroImage = PlaceHolderImages.find(p => p.id === 'about-us-hero');

const principles = [
    {
        icon: Zap,
        title: "Relentless Innovation",
        description: "The AI landscape changes by the second. We are committed to staying at the absolute forefront, ensuring our platform isn't just current, but predictive of what's next."
    },
    {
        icon: Handshake,
        title: "Radical Partnership",
        description: "We view our clients as partners on a shared journey. Your success is our success, and we're dedicated to providing the tools and insights you need to win."
    },
    {
        icon: Heart,
        title: "Unwavering Integrity",
        description: "Trust is the currency of the new digital age. We operate with complete transparency and an unwavering commitment to ethical AI and data practices."
    }
]


export default function AboutPage() {
    return (
        <PublicPageLayout>
            <div className="bg-background text-foreground">
                {/* Hero Section */}
                <section className="relative py-20 md:py-32 text-center">
                     <div className="absolute inset-0">
                        {heroImage && <Image src={heroImage.imageUrl} alt="About us hero" fill style={{objectFit: 'cover'}} className="opacity-10" data-ai-hint={heroImage.imageHint} />}
                        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent"></div>
                    </div>
                    <div className="container mx-auto relative z-10 px-4">
                        <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-foreground via-accent to-foreground">We're Building the Future of Digital Identity</h1>
                        <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
                            Our mission is to empower every business to be seen, heard, and chosen in an AI-first world.
                        </p>
                    </div>
                </section>

                {/* Our Story */}
                <section className="py-24">
                    <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-16 items-center px-4">
                        <div className="md:col-span-1">
                            <h2 className="font-headline text-4xl font-bold mb-4">Our Story</h2>
                        </div>
                        <div className="md:col-span-2 text-lg text-muted-foreground space-y-6">
                            <p>Symbi was born from a simple observation: the way people find information is fundamentally changing. The traditional keyword-stuffed webpage is becoming irrelevant. Instead, users are turning to AI assistants for direct, authoritative answers.</p>
                            <p>We saw that countless businesses, despite having excellent products and services, were becoming invisible in this new paradigm. We founded Symbi to solve this problem, creating a platform that bridges the gap between great businesses and the AI systems that are now the gatekeepers of information.</p>
                        </div>
                    </div>
                </section>

                {/* Mission & Vision */}
                 <section className="py-24 bg-secondary">
                    <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 px-4">
                        <Card className="border-0 border-l-4 border-accent bg-transparent shadow-none">
                            <CardHeader>
                                <Lightbulb className="w-10 h-10 text-accent mb-2" />
                                <CardTitle className="font-headline text-3xl">Our Mission</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-lg text-muted-foreground">To democratize access to AI-driven visibility, ensuring that the best businesses, not just the biggest, are the ones that get discovered.</p>
                            </CardContent>
                        </Card>
                        <Card className="border-0 border-l-4 border-accent bg-transparent shadow-none">
                            <CardHeader>
                                <Building className="w-10 h-10 text-accent mb-2" />
                                <CardTitle className="font-headline text-3xl">Our Vision</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-lg text-muted-foreground">To create a digital ecosystem where AI serves as a fair and accurate conduit between consumers and businesses, fostering a more efficient and trustworthy marketplace.</p>
                            </CardContent>
                        </Card>
                    </div>
                </section>

                {/* Core Principles Section */}
                <section className="py-24">
                    <div className="container mx-auto px-4">
                        <div className="text-center mb-16">
                             <h2 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">Our Core Principles</h2>
                            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                                Our values guide every decision we make, every line of code we write, and every partnership we form.
                            </p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {principles.map(principle => (
                                <Card key={principle.title} className="bg-card/50 border-border text-center transform transition-transform hover:-translate-y-2">
                                    <CardHeader>
                                         <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-accent/20 mb-4">
                                            <principle.icon className="size-8 text-accent" />
                                        </div>
                                        <CardTitle className="font-headline text-2xl">{principle.title}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-muted-foreground">{principle.description}</p>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                </section>
            </div>
        </PublicPageLayout>
    );
}
