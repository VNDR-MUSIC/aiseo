'use client'

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Bot, Target, TrendingUp, CheckCircle, TrafficCone, BarChart as BarChartIcon, EyeOff, ThumbsDown, UserRoundX, LineChart as LineChartIcon } from "lucide-react";
import { PublicPageLayout } from "@/components/public-page-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis, Tooltip, Area, AreaChart, ResponsiveContainer, Legend } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartConfig } from "@/components/ui/chart";

const features = [
  { title: "Real-Time AI Dashboard", desc: "Track SEO, GEO, and AGO mentions live with our intuitive dashboard.", icon: TrendingUp },
  { title: "Predictive Insights", desc: "Leverage AI to know what questions and keywords will trend next.", icon: Bot },
  { title: "Automated Content Optimization", desc: "Your digital content automatically evolves to meet AI criteria.", icon: Target },
];

const trafficData = [
  { year: "2022", clicks: 4500, impressions: 5000 },
  { year: "2023", clicks: 4200, impressions: 5200 },
  { year: "Q1 '24", clicks: 3500, impressions: 5300 },
  { year: "Q2 '24", clicks: 2800, impressions: 5500 },
  { year: "Q3 '24", clicks: 1900, impressions: 5600 },
  { year: "Q4 '24", clicks: 1200, impressions: 5800 },
];
const trafficChartConfig = {
  clicks: { label: "Website Clicks", color: "hsl(var(--destructive))" },
  impressions: { label: "Search Impressions", color: "hsl(var(--chart-1))" },
} satisfies ChartConfig;

const analyticsData = [
  { metric: "Data", traditional: 70, hidden: 30 },
];
const analyticsChartConfig = {
  traditional: { label: "Traditional Analytics", color: "hsl(var(--chart-1))" },
  hidden: { label: "Hidden AI Traffic", color: "hsl(var(--chart-2))" },
} satisfies ChartConfig;

const visibilityData = [
    { year: 2022, "ai-optimized": 10, "not-optimized": 90 },
    { year: 2024, "ai-optimized": 40, "not-optimized": 60 },
    { year: 2026, "ai-optimized": 85, "not-optimized": 15 },
]
const visibilityChartConfig = {
    "ai-optimized": { label: "AI Optimized", color: "hsl(var(--chart-1))" },
    "not-optimized": { label: "Not Optimized", color: "hsl(var(--destructive))" },
} satisfies ChartConfig;


const painPoints = [
    {
        title: "Vanishing Organic Traffic",
        description: "AI search answers questions directly, so users don't click to your site. Your traffic disappears, even if you're rank #1.",
        icon: BarChartIcon,
        chart: (
             <ChartContainer config={trafficChartConfig} className="h-48 w-full">
                <AreaChart accessibilityLayer data={trafficData} margin={{ left: -20, top: 10, right: 10, bottom: -10 }}>
                    <defs>
                        <linearGradient id="fillClicks" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="var(--color-clicks)" stopOpacity={0.8}/>
                            <stop offset="95%" stopColor="var(--color-clicks)" stopOpacity={0.1}/>
                        </linearGradient>
                         <linearGradient id="fillImpressions" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="var(--color-impressions)" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="var(--color-impressions)" stopOpacity={0.0}/>
                        </linearGradient>
                    </defs>
                    <XAxis dataKey="year" tickLine={false} axisLine={false} tickMargin={8} fontSize={12} />
                    <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="line" />} />
                    <Area type="monotone" dataKey="impressions" stroke="var(--color-impressions)" strokeWidth={2} fillOpacity={1} fill="url(#fillImpressions)" />
                    <Area type="monotone" dataKey="clicks" stroke="var(--color-clicks)" strokeWidth={2} fillOpacity={1} fill="url(#fillClicks)" />
                </AreaChart>
            </ChartContainer>
        )
    },
    {
        title: "Losing Brand Control",
        description: "AI summarizes and rephrases your content without your unique brand voice or context, losing what makes you special.",
        icon: TrafficCone,
    },
    {
        title: "The New Invisibility",
        description: "If you're not optimized for AI, you won't be chosen as a source. In the age of AI, not being seen means you don't exist.",
        icon: EyeOff,
        chart: (
            <ChartContainer config={visibilityChartConfig} className="h-48 w-full">
                <BarChart accessibilityLayer data={visibilityData} layout="vertical" stackOffset="expand" margin={{ left: -20, top: 10, right: 10, bottom: -10 }}>
                     <XAxis type="number" hide={true} />
                     <YAxis dataKey="year" type="category" tickLine={false} axisLine={false} tickMargin={8} fontSize={12} />
                     <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="line" />} />
                     <Bar dataKey="not-optimized" fill="var(--color-not-optimized)" stackId="a" />
                     <Bar dataKey="ai-optimized" fill="var(--color-ai-optimized)" stackId="a" />
                </BarChart>
            </ChartContainer>
        )
    },
    {
        title: "Eroding Customer Trust",
        description: "When an AI misrepresents your products, it's a breach of trust with potential customers, damaging your reputation instantly.",
        icon: ThumbsDown,
    },
    {
        title: "Outdated Analytics",
        description: "Traditional tools like Google Analytics are blind to AI interactions, leaving you in the dark about your true digital reach.",
        icon: LineChartIcon,
        chart: (
            <ChartContainer config={analyticsChartConfig} className="h-48 w-full">
                <BarChart accessibilityLayer data={analyticsData} layout="vertical" stackOffset="expand" margin={{ left: 0, top: 10, right: 10, bottom: -10 }}>
                    <XAxis type="number" hide={true} />
                    <YAxis dataKey="metric" type="category" hide={true} />
                    <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel indicator="line" />} />
                    <Bar dataKey="traditional" fill="var(--color-traditional)" stackId="a" />
                    <Bar dataKey="hidden" fill="var(--color-hidden)" stackId="a" />
                </BarChart>
            </ChartContainer>
        )
    },
    {
        title: "The Inhuman Touch",
        description: "AI can strip the personality from your brand's message, turning carefully crafted content into a generic, soulless summary.",
        icon: UserRoundX,
    },
]

const pricing = [
  { name: "Small Business", price: "$99/mo", features: ["1 Dashboard", "Basic Predictive Insights", "Weekly Content Audits"] },
  { name: "Mid-Market", price: "$499/mo", features: ["5 Dashboards", "Advanced Predictive Insights", "Daily Content Audits", "AI Chatbot"] },
  { name: "Enterprise", price: "$1,499/mo", features: ["Unlimited Dashboards", "Full Predictive Suite", "Real-time Content Optimization", "Dedicated Support"] },
];

const testimonials = [
  { name: "Jane D., SaaS CEO", text: "Symbi put our brand in front of the right AI queries—sales increased 30% in 60 days. It's an essential tool for modern visibility." },
  { name: "Mark T., Marketing Director", text: "Our AI visibility skyrocketed. We're now capturing a market we didn't even know we were missing. Symbi is a game-changer!" },
  { name: "Emily R., E-commerce Owner", text: "The automated content optimization is incredible. Our product descriptions are now ranking in AI-driven shopping assistants, driving significant organic traffic." },
];

export default function SymbiLanding() {
  const [timeLeft, setTimeLeft] = useState(48 * 60 * 60);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const timer = setInterval(() => {
        setTimeLeft(prev => (prev > 0 ? prev - 1 : 0));
      }, 1000);
      return () => clearInterval(timer);
    }
  }, []);

  const formatTime = (sec: number) => {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    return `${h.toString().padStart(2, '0')}h ${m.toString().padStart(2, '0')}m ${s.toString().padStart(2, '0')}s`;
  };

  return (
    <PublicPageLayout>
      <div className="font-sans bg-background text-foreground overflow-x-hidden">
        {/* Hero */}
        <section className="relative min-h-screen flex flex-col justify-center items-center text-center px-4">
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
              <video 
                  autoPlay 
                  loop 
                  muted 
                  playsInline
                  className="w-full h-full object-cover"
                  src="https://cdn.pixabay.com/video/2024/05/23/213330_large.mp4"
              />
              <div className="absolute top-0 left-0 w-full h-full bg-black/70"></div>
          </div>

          <div className="relative z-10">
              <motion.h1 
                initial={{ opacity: 0, y: -50 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ duration: 1 }}
                className="text-6xl md:text-7xl font-extrabold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-background via-accent to-background animate-pulse"
              >
                Your Brand Isn’t Just Invisible.
                <br />
                It’s Ignored by AI.
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                transition={{ delay: 0.5, duration: 1 }}
                className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-muted-foreground"
              >
                In the new age of AI-driven search and digital assistants, being second is being last. Symbi puts your business front and center in AI-driven decisions, ensuring you're not just seen, but recommended.
              </motion.p>
              <Link href="/register">
                  <motion.div
                  whileHover={{ scale: 1.1, boxShadow: "0px 0px 20px hsl(var(--accent))" }}
                  className="bg-accent text-accent-foreground px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 inline-block"
                  >
                      Claim Your Spot Now
                  </motion.div>
              </Link>
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="mt-6 italic text-muted-foreground"
              >
                Join 120+ brands already dominating AI search results
              </motion.div>
          </div>

        </section>

        {/* Pain Points Section */}
        <section className="py-24 px-4 bg-secondary text-center">
            <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-foreground via-muted-foreground to-foreground bg-clip-text text-transparent">Why Your Business is Vanishing from the Internet</h2>
            <p className="text-lg text-muted-foreground mb-16 max-w-3xl mx-auto">
                The rise of AI search isn't a distant future—it's actively costing you customers right now. Traditional SEO can't keep up. Here's what's happening behind the scenes.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                {painPoints.map((point, i) => (
                    <Card key={i} className="bg-card/50 border-border text-left flex flex-col items-start transform transition-transform hover:-translate-y-2">
                         <CardHeader className="w-full">
                            <div className="flex items-center gap-4 mb-2">
                                <div className="bg-accent/20 text-accent p-3 rounded-full">
                                    <point.icon className="w-8 h-8" />
                                </div>
                                <CardTitle className="font-headline text-2xl">{point.title}</CardTitle>
                            </div>
                            <CardDescription className="text-base">{point.description}</CardDescription>
                        </CardHeader>
                        {point.chart && (
                            <CardContent className="w-full h-full flex-1">
                                {point.chart}
                            </CardContent>
                        )}
                    </Card>
                ))}
            </div>
        </section>

        {/* Features */}
        <section className="py-24 px-4 text-center bg-background">
          <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-foreground via-muted-foreground to-foreground bg-clip-text text-transparent">The Future of Digital Presence</h2>
          <p className="text-lg text-muted-foreground mb-16 max-w-2xl mx-auto">Traditional SEO is obsolete. Welcome to the era of AGO (AI Generated-content Optimization). Here's everything you need for AI Dominance.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {features.map((f, i) => (
              <motion.div 
                key={i} 
                whileHover={{ scale: 1.05, y: -5 }}
                className="p-8 bg-gradient-to-br from-card via-card to-accent/10 rounded-2xl cursor-pointer transition-transform duration-300 border border-border text-left"
              >
                <div className="mb-4 bg-accent/20 text-accent p-3 rounded-full w-fit">
                    <f.icon className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-semibold mb-2">{f.title}</h3>
                <p className="text-muted-foreground">{f.desc}</p>
              </motion.div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/how-it-works">
                <Button variant="link" className="text-accent text-lg">
                    See how it works <ArrowRight className="ml-2" />
                </Button>
            </Link>
          </div>
        </section>

        {/* How It Works simplified */}
        <section className="py-24 px-4 bg-secondary">
          <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="lg:order-2">
              <h2 className="text-5xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-foreground via-muted-foreground to-foreground">From Data to Dominance</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Symbi continuously analyzes your digital footprint, identifies opportunities for AI visibility, and automates the optimizations needed to place you at the top of AI-generated results. It's a seamless, three-step cycle: Analyze, Optimize, Dominate.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center gap-4">
                  <CheckCircle className="w-6 h-6 text-accent" />
                  <span className="text-lg">Connect your digital assets in minutes.</span>
                </li>
                <li className="flex items-center gap-4">
                  <CheckCircle className="w-6 h-6 text-accent" />
                  <span className="text-lg">Our AI finds and prioritizes optimization opportunities.</span>
                </li>
                <li className="flex items-center gap-4">
                  <CheckCircle className="w-6 h-6 text-accent" />
                  <span className="text-lg">Watch your brand become an AI-preferred authority.</span>
                </li>

              </ul>
              <Link href="/how-it-works" className="mt-8 inline-block">
                <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                    Explore The Technology
                </Button>
              </Link>
            </div>
            <div className="lg:order-1 lg:h-[450px]">
                <Card className="transform transition-transform duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-accent/20 overflow-hidden rounded-2xl h-full">
                    <CardContent className="p-0 h-full">
                         <video 
                            autoPlay 
                            loop 
                            muted 
                            playsInline
                            className="w-full h-full object-cover"
                            src="https://adilo.bigcommand.com/a72bb922-ffa8-44d9-9d44-6ca122d078fc.mp4"
                        />
                    </CardContent>
                </Card>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section className="py-24 px-4 text-center bg-background">
          <h2 className="text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-foreground via-muted-foreground to-foreground">Start Today, Be Seen Tomorrow</h2>
          <p className="text-lg text-muted-foreground mb-12">Limited Launch Discount Ends In: <span className="text-accent font-mono">{formatTime(timeLeft)}</span></p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pricing.map((p, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05, boxShadow: "0px 0px 30px hsl(var(--accent))" }}
                className={`p-8 bg-card rounded-2xl transition cursor-pointer border-2 ${i === 1 ? 'border-accent' : 'border-border'}`}
              >
                <h3 className="text-2xl font-semibold mb-2">{p.name}</h3>
                <p className="text-4xl font-bold mb-6">{p.price}</p>
                <ul className="text-left space-y-3 text-muted-foreground mb-8">
                  {p.features.map(f => (
                    <li key={f} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/register">
                  <Button className={`w-full py-3 rounded-xl transition ${i === 1 ? 'bg-accent text-accent-foreground hover:bg-accent/90' : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'}`}>Reserve My Spot</Button>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-24 px-4 text-center bg-secondary">
          <h2 className="text-5xl font-bold mb-12 text-transparent bg-clip-text bg-gradient-to-r from-foreground via-muted-foreground to-foreground">What Early Adopters Say</h2>
          <div className="max-w-4xl mx-auto space-y-8">
            {testimonials.map((t, i) => (
              <motion.div 
                key={i} 
                whileHover={{ scale: 1.02, boxShadow: "0px 0px 20px hsl(var(--accent))" }}
                className="bg-card p-8 rounded-2xl transition border border-border"
              >
                <p className="text-xl italic">"{t.text}"</p>
                <p className="mt-4 font-bold text-accent">- {t.name}</p>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </PublicPageLayout>
  );
};

    