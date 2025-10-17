
'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { PublicPageLayout } from "@/components/public-page-layout"
import { ScanText, Lightbulb, Workflow, TestTubeDiagonal, Database, Bot, CheckCircle } from "lucide-react"
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";


const processSteps = [
    {
        icon: ScanText,
        title: "Data Ingestion & Analysis",
        description: "Symbi connects to your existing digital assets—your website, social media, product listings, and more. Our AI then performs a comprehensive analysis, understanding your brand's voice, key offerings, and current market positioning. We create a 'Brand DNA' that becomes the foundation for all optimizations."
    },
    {
        icon: Lightbulb,
        title: "Opportunity Identification",
        description: "Using the Brand DNA, our predictive models scan the digital ecosystem. We identify high-potential keywords, trending user questions on AI assistants, and gaps in your content strategy. We don't just look at what people are searching for now; we predict what they will be asking for tomorrow."
    },
    {
        icon: Workflow,
        title: "Automated Optimization (AGO)",
        description: "This is where the magic happens. Symbi automatically generates and refines content, metadata, and structured data snippets tailored for AI consumption. This can range from updating your FAQs to be more conversational for voice search, to generating new blog posts that target emerging trends."
    },
    {
        icon: TestTubeDiagonal,
        title: "Performance Tracking & Iteration",
        description: "Through your real-time dashboard, you can monitor your brand's visibility across different AI platforms. See which questions are driving traffic and how your authority is growing. Our system learns from this feedback, continuously refining its strategy to keep you ahead of the competition."
    }
]

const underTheHoodImage = PlaceHolderImages.find(p => p.id === 'under-the-hood');


export default function HowItWorksPage() {
    const targetRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
        offset: ['start start', 'end start']
    });

    const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.8]);
    const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8], [1, 0.5, 0]);

    const cardsY = useTransform(scrollYProgress, [0.3, 0.9, 1], ['100vh', '0vh', '-100vh']);


    return (
        <PublicPageLayout>
            <div className="bg-background text-foreground">
                
                <div ref={targetRef} className="h-[400vh] relative">
                    <div className="sticky top-0 h-screen flex flex-col items-center justify-center">
                        {/* Hero Content */}
                        <motion.div style={{scale, opacity}} className="text-center px-4">
                            <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-background via-accent to-background">The Engine of AI Dominance</h1>
                            <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
                                Symbi is more than a tool—it's an automated intelligence layer for your brand. Discover the four-step process that transforms your digital presence from invisible to indispensable.
                            </p>
                        </motion.div>

                         {/* Animated Cards */}
                        <motion.div style={{y: cardsY, opacity: useTransform(scrollYProgress, [0.3, 0.4, 0.9, 1], [0, 1, 1, 0])}} className="absolute top-0 left-0 w-full h-full flex flex-col items-center justify-center gap-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 container">
                            {processSteps.map((step, index) => (
                                <Card key={index} className="bg-card/80 backdrop-blur-sm border-accent/20">
                                    <CardHeader>
                                        <div className="flex items-center gap-4">
                                            <div className="bg-accent/20 text-accent p-3 rounded-lg">
                                                <step.icon className="size-6" />
                                            </div>
                                            <CardTitle className="font-headline text-xl text-accent">{step.title}</CardTitle>
                                        </div>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-muted-foreground">{step.description}</p>
                                    </CardContent>
                                </Card>
                            ))}
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Technology Deep Dive */}
                <section className="py-24 bg-secondary">
                    <div className="container mx-auto px-4">
                         <div className="text-center mb-16">
                            <h2 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">Under the Hood</h2>
                            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                                Our platform is built on three core pillars of cutting-edge technology.
                            </p>
                        </div>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                            <div className="space-y-8">
                                <Card className="bg-card/50 border-border">
                                    <CardHeader className="flex flex-row items-center gap-4">
                                        <div className="flex-shrink-0 flex size-14 items-center justify-center rounded-full bg-accent/20">
                                            <Database className="size-8 text-accent" />
                                        </div>
                                        <div>
                                            <CardTitle className="font-headline text-2xl">Proprietary Data Models</CardTitle>
                                            <CardDescription>We utilize large-scale data models trained on petabytes of search and interaction data.</CardDescription>
                                        </div>
                                    </CardHeader>
                                </Card>
                                <Card className="bg-card/50 border-border">
                                    <CardHeader className="flex flex-row items-center gap-4">
                                        <div className="flex-shrink-0 flex size-14 items-center justify-center rounded-full bg-accent/20">
                                            <Bot className="size-8 text-accent" />
                                        </div>
                                        <div>
                                            <CardTitle className="font-headline text-2xl">Generative AI Engine</CardTitle>
                                            <CardDescription>Our engine crafts information in the precise format that AI assistants prefer.</CardDescription>
                                        </div>
                                    </CardHeader>
                                </Card>
                                <Card className="bg-card/50 border-border">
                                    <CardHeader className="flex flex-row items-center gap-4">
                                        <div className="flex-shrink-0 flex size-14 items-center justify-center rounded-full bg-accent/20">
                                            <CheckCircle className="size-8 text-accent" />
                                        </div>
                                        <div>
                                            <CardTitle className="font-headline text-2xl">Real-Time Feedback Loop</CardTitle>
                                            <CardDescription>Symbi constantly monitors and learns, creating a 'flywheel effect' of continuous improvement.</CardDescription>
                                        </div>
d                                    </CardHeader>
                                </Card>
                            </div>
                            <div className="relative h-[600px] rounded-2xl overflow-hidden shadow-lg">
                                {underTheHoodImage && (
                                    <Image
                                        src={underTheHoodImage.imageUrl}
                                        alt="Under the hood technology"
                                        fill
                                        style={{objectFit: 'cover'}}
                                        className="transform transition-transform duration-500 hover:scale-105"
                                        data-ai-hint={underTheHoodImage.imageHint}
                                    />
                                )}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </PublicPageLayout>
    );
}

