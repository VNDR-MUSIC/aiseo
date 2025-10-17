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
    <div className="font-sans bg-gray-900 text-white overflow-x-hidden">
      {/* Hero */}
      <section className="relative min-h-screen flex flex-col justify-center items-center text-center px-4 bg-gradient-to-br from-indigo-900 via-purple-800 to-pink-700">
        <motion.h1 
          initial={{ opacity: 0, y: -50 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 1 }}
          className="text-6xl md:text-7xl font-extrabold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 animate-pulse"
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
            whileHover={{ scale: 1.1, boxShadow: "0px 0px 20px #0ff" }}
            className="bg-cyan-500 text-gray-900 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300"
            >
                Claim Your Spot Now
            </motion.div>
        </Link>
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-6 italic text-gray-300"
        >
          Join 120+ brands already dominating AI search results
        </motion.div>

        {/* Animated floating particles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute w-2 h-2 bg-cyan-400 rounded-full animate-bounce top-10 left-20"></div>
          <div className="absolute w-3 h-3 bg-pink-500 rounded-full animate-bounce top-40 left-80"></div>
          <div className="absolute w-1.5 h-1.5 bg-purple-400 rounded-full animate-bounce top-60 left-10"></div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 text-center bg-gray-900">
        <h2 className="text-5xl font-bold mb-12 bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 bg-clip-text text-transparent">Everything You Need for AI Dominance</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((f, i) => (
            <motion.div 
              key={i} 
              whileHover={{ scale: 1.05, boxShadow: "0px 0px 25px #0ff" }}
              className="p-8 bg-gradient-to-tl from-gray-800 via-gray-700 to-gray-800 rounded-2xl cursor-pointer transition"
            >
              <h3 className="text-2xl font-semibold mb-2">{f.title}</h3>
              <p>{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 px-4 text-center bg-gray-800">
        <h2 className="text-5xl font-bold mb-12 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500">Start Today, Be Seen Tomorrow</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricing.map((p, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05, boxShadow: "0px 0px 30px #f0f" }}
              className="p-8 bg-gray-700 rounded-2xl transition cursor-pointer"
            >
              <h3 className="text-2xl font-semibold mb-2">{p.name}</h3>
              <p className="text-3xl font-bold">{p.price}</p>
              <Link href="/register">
                <Button className="mt-6 bg-pink-500 px-6 py-3 rounded-xl hover:bg-pink-400 transition">Reserve My Spot</Button>
              </Link>
            </motion.div>
          ))}
        </div>
        <p className="mt-6 italic text-gray-300">Limited Launch Discount Ends In: {formatTime(timeLeft)}</p>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 text-center bg-gradient-to-r from-purple-900 via-indigo-900 to-gray-900">
        <h2 className="text-5xl font-bold mb-12 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500">What Early Adopters Say</h2>
        <div className="max-w-4xl mx-auto space-y-8">
          {testimonials.map((t, i) => (
            <motion.div 
              key={i} 
              whileHover={{ scale: 1.02, boxShadow: "0px 0px 20px #0ff" }}
              className="bg-gray-800 p-8 rounded-2xl transition"
            >
              <p className="italic">"{t.text}"</p>
              <p className="mt-2 font-bold">- {t.name}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 bg-gray-900 text-center text-gray-400">
        <p>© 2025 Symbi. All rights reserved.</p>
        <div className="flex justify-center space-x-6 mt-4">
          <Link href="#" className="hover:text-white transition">Terms & Conditions</Link>
          <Link href="#" className="hover:text-white transition">Privacy Policy</Link>
          <Link href="#" className="hover:text-white transition">Contact</Link>
        </div>
      </footer>
    </div>
  );
};
