
'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { PublicPageLayout } from "@/components/public-page-layout"
import { ScanText, ArrowRight, Bot, Target, CheckCircle, Database, Milestone } from "lucide-react"
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'How It Works',
  description: 'Discover the four-step process behind Symbi AI. Learn how we use data ingestion, opportunity identification, and automated optimization to transform your digital presence.',
}


const processSteps = [
    {
        icon: ScanText,
        title: "Data Ingestion & Analysis",
        description: "Symbi connects to your existing digital assets—your website, social media, product listings, and more. Our AI then performs a comprehensive analysis, understanding your brand's voice, key offerings, and current market positioning. We create a 'Brand DNA' that becomes the foundation for all optimizations."
    },
    {
        icon: Target,
        title: "Opportunity Identification",
        description: "Using the Brand DNA, our predictive models scan the digital ecosystem. We identify high-potential keywords, trending user questions on AI assistants, and gaps in your content strategy. We don't just look at what people are searching for now; we predict what they will be asking for tomorrow."
    },
    {
        icon: Bot,
        title: "Automated Optimization (AGO)",
        description: "This is where the magic happens. Symbi automatically generates and refines content, metadata, and structured data snippets tailored for AI consumption. This can range from updating your FAQs to be more conversational for voice search, to generating new blog posts that target emerging trends."
    },
    {
        icon: Milestone,
        title: "Performance Tracking & Iteration",
        description: "Through your real-time dashboard, you can monitor your brand's visibility across different AI platforms. See which questions are driving traffic and how your authority is growing. Our system learns from this feedback, continuously refining its strategy to keep you ahead of the competition."
    }
]

export default function HowItWorksPage() {
    return (
        <PublicPageLayout>
            <div className="bg-background text-foreground">
                {/* Hero Section */}
                <section className="relative min-h-screen flex flex-col justify-center items-center text-center px-4">
                    <div className="absolute inset-0 w-full h-full overflow-hidden z-0">
                        <video 
                            autoPlay 
                            loop 
                            muted 
                            playsInline
                            className="w-full h-full object-cover"
                            src="https://adilo.bigcommand.com/a72bb922-ffa8-44d9-9d44-6ca122d078fc.mp4"
                        />
                        <div className="absolute inset-0 bg-black/70"></div>
                    </div>
                    <div className="container mx-auto relative z-10 px-4">
                        <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-background via-accent to-background">The Engine of AI Dominance</h1>
                        <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
                            Symbi is more than a tool—it's an automated intelligence layer for your brand. Discover the four-step process that transforms your digital presence from invisible to indispensable.
                        </p>
                    </div>
                </section>

                {/* Process Section */}
                <section className="py-24">
                    <div className="container mx-auto px-4">
                        <div className="relative max-w-2xl mx-auto">
                            {/* The vertical line */}
                            <div className="absolute left-10 top-0 h-full w-0.5 bg-border -translate-x-1/2"></div>
                            
                            <ul className="space-y-12">
                                {processSteps.map((step, index) => (
                                    <li key={index} className="relative pl-20">
                                        <div className="absolute left-10 top-0 flex items-center justify-center size-20 bg-background border-4 border-border rounded-full -translate-x-1/2">
                                            <div className="flex items-center justify-center size-14 bg-accent/20 rounded-full">
                                                <step.icon className="size-8 text-accent" />
                                            </div>
                                        </div>
                                        <Card className="bg-card/50 border-border transform transition-transform hover:-translate-y-1 hover:shadow-lg">
                                            <CardHeader>
                                                <CardTitle className="font-headline text-2xl text-accent">0{index + 1}. {step.title}</CardTitle>
                                            </CardHeader>
                                            <CardContent>
                                                <p className="text-muted-foreground text-lg">{step.description}</p>
                                            </CardContent>
                                        </Card>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </section>


                {/* Technology Deep Dive */}
                <section className="py-24 bg-secondary">
                    <div className="container mx-auto text-center px-4">
                        <h2 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">Under the Hood</h2>
                        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                            Our platform is built on three core pillars of cutting-edge technology.
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
                            <Card className="bg-card/50 border-border">
                                <CardHeader>
                                    <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-accent/20 mb-4">
                                        <Database className="size-8 text-accent" />
                                    </div>
                                    <CardTitle className="font-headline text-2xl">Proprietary Data Models</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-muted-foreground">We utilize large-scale data models trained on petabytes of search and interaction data, allowing us to understand the subtle nuances of AI algorithms.</p>
                                </CardContent>
                            </Card>
                             <Card className="bg-card/50 border-border">
                                <CardHeader>
                                    <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-accent/20 mb-4">
                                        <Bot className="size-8 text-accent" />
                                    </div>
                                    <CardTitle className="font-headline text-2xl">Generative AI Engine</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-muted-foreground">Our generative engine doesn't just write content; it crafts information in the precise format that AI assistants and search engines prefer, maximizing your chances of being featured.</p>
                                </CardContent>
                            </Card>
                             <Card className="bg-card/50 border-border">
                                <CardHeader>
                                    <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-accent/20 mb-4">
                                        <CheckCircle className="size-8 text-accent" />
                                    </div>
                                    <CardTitle className="font-headline text-2xl">Real-Time Feedback Loop</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-muted-foreground">Symbi constantly monitors the impact of its optimizations and feeds that data back into the system, creating a powerful 'flywheel effect' of continuous improvement.</p>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </section>
            </div>
        </PublicPageLayout>
    );
}
