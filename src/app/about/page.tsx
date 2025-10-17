
'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { PublicPageLayout } from "@/components/public-page-layout"
import { Building, Lightbulb, Users } from "lucide-react"
import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"

const heroImage = PlaceHolderImages.find(p => p.id === 'about-us-hero');
const teamMember1 = PlaceHolderImages.find(p => p.id === 'team-member-1');
const teamMember2 = PlaceHolderImages.find(p => p.id === 'team-member-2');
const teamMember3 = PlaceHolderImages.find(p => p.id === 'team-member-3');


const team = [
    {
        name: "Alex Chen",
        role: "Founder & CEO",
        bio: "An AI visionary with a passion for leveling the playing field for businesses in the new digital age.",
        avatar: teamMember1?.imageUrl || ""
    },
    {
        name: "Brenda Rodriguez",
        role: "Chief Technology Officer",
        bio: "The architect of our core technology, Brenda leads our engineering team with over a decade of experience in machine learning.",
        avatar: teamMember2?.imageUrl || ""
    },
    {
        name: "Charles Miller",
        role: "Head of Product",
        bio: "Dedicated to creating an intuitive and powerful platform, Charles ensures our product solves real-world problems for our users.",
        avatar: teamMember3?.imageUrl || ""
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
                    <div className="container mx-auto relative z-10">
                        <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-foreground via-accent to-foreground">We're Building the Future of Digital Identity</h1>
                        <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
                            Our mission is to empower every business to be seen, heard, and chosen in an AI-first world.
                        </p>
                    </div>
                </section>

                {/* Our Story */}
                <section className="py-24">
                    <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-16 items-center">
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
                    <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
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

                {/* Team Section */}
                <section className="py-24">
                    <div className="container mx-auto">
                        <div className="text-center mb-16">
                             <h2 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">Meet the Innovators</h2>
                            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                                We are a passionate team of engineers, data scientists, and product visionaries dedicated to solving the biggest challenge in modern marketing.
                            </p>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                            {team.map(member => (
                                <Card key={member.name} className="text-center border-border hover:border-accent transition-colors hover:shadow-xl hover:shadow-accent/10">
                                    <CardContent className="p-6">
                                        <Image src={member.avatar} alt={member.name} width={128} height={128} className="rounded-full mx-auto mb-4 border-4 border-secondary" data-ai-hint="person portrait" />
                                        <CardTitle className="font-headline text-xl">{member.name}</CardTitle>
                                        <CardDescription className="text-accent font-medium">{member.role}</CardDescription>
                                        <p className="text-muted-foreground mt-2 text-sm">{member.bio}</p>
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

