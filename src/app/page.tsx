'use client'

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const features = [
  { title: "Real-Time AI Dashboard", desc: "Track SEO, GEO, AGO mentions live." },
  { title: "Predictive Insights", desc: "Know what AI will ask next." },
  { title: "Automated Content Optimization", desc: "Your content evolves automatically." },
  { title: "AI Chatbot & Knowledge Base", desc: "Always-on support for clients." },
  { title: "Legal & Compliance Automation", desc: "GDPR & CCPA ready." },
];

const pricing = [
  { name: "Small Business", price: "$99/mo" },
  { name: "Mid-Market", price: "$499/mo" },
  { name: "Enterprise", price: "$1,499/mo" },
];

const testimonials = [
  { name: "Jane D., SaaS CEO", text: "Symbi put our brand in front of the right AI queries—sales increased 30% in 60 days." },
  { name: "Mark T., Marketing Director", text: "Our AI visibility skyrocketed. Symbi is a game-changer!" },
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
    return `${h}h ${m}m ${s}s`;
  };

  return (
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
            <div className="absolute top-0 left-0 w-full h-full bg-black/50"></div>
        </div>

        <div className="relative z-10">
            <motion.h1 
              initial={{ opacity: 0, y: -50 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ duration: 1 }}
              className="text-6xl md:text-7xl font-extrabold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-foreground via-muted-foreground to-foreground animate-pulse"
            >
              Your Brand Isn’t Just Invisible. It’s Ignored by AI.
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              transition={{ delay: 0.5, duration: 1 }}
              className="text-xl md:text-2xl mb-6"
            >
              Symbi puts your business front and center in AI-driven decisions.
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

      {/* Features */}
      <section className="py-20 px-4 text-center bg-background">
        <h2 className="text-5xl font-bold mb-12 bg-gradient-to-r from-foreground via-muted-foreground to-foreground bg-clip-text text-transparent">Everything You Need for AI Dominance</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((f, i) => (
            <motion.div 
              key={i} 
              whileHover={{ scale: 1.05, boxShadow: "0px 0px 25px hsl(var(--accent))" }}
              className="p-8 bg-gradient-to-tl from-card via-secondary to-card rounded-2xl cursor-pointer transition"
            >
              <h3 className="text-2xl font-semibold mb-2">{f.title}</h3>
              <p>{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 px-4 text-center bg-secondary">
        <h2 className="text-5xl font-bold mb-12 text-transparent bg-clip-text bg-gradient-to-r from-foreground via-muted-foreground to-foreground">Start Today, Be Seen Tomorrow</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricing.map((p, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05, boxShadow: "0px 0px 30px hsl(var(--accent))" }}
              className="p-8 bg-card rounded-2xl transition cursor-pointer"
            >
              <h3 className="text-2xl font-semibold mb-2">{p.name}</h3>
              <p className="text-3xl font-bold">{p.price}</p>
              <Link href="/register">
                <Button className="mt-6 bg-accent text-accent-foreground px-6 py-3 rounded-xl hover:bg-accent/80 transition">Reserve My Spot</Button>
              </Link>
            </motion.div>
          ))}
        </div>
        <p className="mt-6 italic text-muted-foreground">Limited Launch Discount Ends In: {formatTime(timeLeft)}</p>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 text-center bg-gradient-to-r from-background via-secondary to-background">
        <h2 className="text-5xl font-bold mb-12 text-transparent bg-clip-text bg-gradient-to-r from-foreground via-muted-foreground to-foreground">What Early Adopters Say</h2>
        <div className="max-w-4xl mx-auto space-y-8">
          {testimonials.map((t, i) => (
            <motion.div 
              key={i} 
              whileHover={{ scale: 1.02, boxShadow: "0px 0px 20px hsl(var(--accent))" }}
              className="bg-card p-8 rounded-2xl transition"
            >
              <p className="italic">"{t.text}"</p>
              <p className="mt-2 font-bold">- {t.name}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 bg-background text-center text-muted-foreground">
        <p>© 2025 Symbi. All rights reserved.</p>
        <div className="flex justify-center space-x-6 mt-4">
          <Link href="/what-it-means" className="hover:text-foreground transition">What It All Means</Link>
          <Link href="#" className="hover:text-foreground transition">Terms & Conditions</Link>
          <Link href="#" className="hover:text-foreground transition">Privacy Policy</Link>
          <Link href="#" className="hover:text-foreground transition">Contact</Link>
        </div>
      </footer>
    </div>
  );
};
