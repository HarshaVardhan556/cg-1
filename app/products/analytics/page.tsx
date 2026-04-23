"use client";

import { useEffect, useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion, AnimatePresence } from "framer-motion";

// ─── Palette (Dark) ──────────────────────────────────────────────────────────
const BG_BASE = "#0A0A12";
const BG_CARD = "#12121E";
const BG_CARD2 = "#16162A";
const ACCENT = "#7C6FFF";
const ACCENT_BRIGHT = "#A99FFF";
const TEAL = "#2DDCAA";
const BORDER = "rgba(255,255,255,0.07)";
const TEXT_WHITE = "#F0EEFF";
const TEXT_SOFT = "#A9A3D6";
const TEXT_MUTED = "#5C5880";

// ─── Category data ───────────────────────────────────────────────────────────
const CATEGORIES = [
  { label: "Entertainment", abbr: "ENT", pct: 62, color: "#FF6B9D" },
  { label: "Health", abbr: "HLT", pct: 48, color: "#2DDCAA" },
  { label: "Sports", abbr: "SPT", pct: 35, color: "#FFB74D" },
  { label: "News", abbr: "NWS", pct: 29, color: "#7C6FFF" },
  { label: "Education", abbr: "EDU", pct: 41, color: "#60B8FF" },
  { label: "Shopping", abbr: "SHP", pct: 55, color: "#F472B6" },
  { label: "Productivity", abbr: "PRD", pct: 33, color: "#C084FC" },
  { label: "Social", abbr: "SOC", pct: 71, color: "#FB923C" },
];

function LiveDashboard() {
  const [liveCount, setLiveCount] = useState(217);
  useEffect(() => {
    const iv = setInterval(() => setLiveCount(c => c + Math.floor(Math.random() * 7) - 3), 1600);
    return () => clearInterval(iv);
  }, []);

  return (
    <div className="relative p-8 rounded-[2rem] bg-gradient-to-br from-[#12121E] to-[#0A0A12] border border-white/10 shadow-2xl overflow-hidden group">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(124,111,255,0.1),transparent)]" />
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-[#2DDCAA] animate-ping" />
            <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-white/40">Real-time Pulse</span>
          </div>
          <span className="text-xl font-bold text-white">Δ {liveCount}</span>
        </div>
        
        <div className="space-y-4">
          {CATEGORIES.map((cat, i) => (
            <div key={i} className="space-y-2">
              <div className="flex justify-between text-[10px] font-bold text-white/30 uppercase">
                <span>{cat.label}</span>
                <span style={{ color: cat.color }}>{cat.pct}%</span>
              </div>
              <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }} 
                  whileInView={{ width: `${cat.pct}%` }} 
                  transition={{ duration: 1, delay: i * 0.1 }}
                  style={{ background: cat.color }} 
                  className="h-full rounded-full" 
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const FEATURES = [
  { icon: "🏠", title: "Executive Home Screen", description: "Command center for platform health. Growth, Engagement, and Cognitive Load metrics in one view." },
  { icon: "📈", title: "Growth & Engagement Trends", description: "Pivot across four performance lenses. Today, Last 7 Days, or custom ranges." },
  { icon: "⚡", title: "Real-time Overview", description: "Live feed of active users and current page engagement across your entire ecosystem." },
  { icon: "📊", title: "App & Category Analysis", description: "See where user attention goes. Screen time share and feature adoption tracking." },
  { icon: "🕒", title: "Temporal & Rhythm Patterns", description: "Understand when your users are most active. Perfect timing for notifications." },
  { icon: "🎯", title: "Engagement Scorecard", description: "Leadership health checks. DAU/WAU/MAU ratios and performance benchmarking." },
];

export default function AnalyticsPage() {
  return (
    <div className="min-h-screen bg-[#0A0A12] text-white">
      <Navbar />
      
      <main className="pt-32">
        {/* Hero Section */}
        <section className="relative px-8 md:px-16 max-w-7xl mx-auto py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-8">
                <div className="w-1.5 h-1.5 rounded-full bg-[#2DDCAA]" />
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-white/40">Product / Analytics</span>
              </div>
              <h1 className="text-5xl lg:text-7xl font-bold tracking-tighter leading-[0.9] mb-8">
                Every session is a <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7C6FFF] to-[#2DDCAA]">Signal.</span>
              </h1>
              <p className="text-xl text-white/40 leading-relaxed max-w-xl mb-12">
                Turn raw interactions into behavioral insights. Track attention flow, cognitive load, and engagement rhythms with sub-millisecond precision.
              </p>
              <div className="flex gap-4">
                <button className="px-8 py-4 bg-[#7C6FFF] text-white font-bold rounded-xl hover:scale-[1.02] transition-all">Get Started</button>
                <button className="px-8 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-xl hover:bg-white/10 transition-all">View Demo</button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <LiveDashboard />
            </motion.div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="border-t border-white/5 py-24 px-8 md:px-16 max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {FEATURES.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-[2rem] bg-white/[0.02] border border-white/5 hover:border-[#7C6FFF]/30 transition-all group"
              >
                <div className="text-3xl mb-6 group-hover:scale-110 transition-transform">{f.icon}</div>
                <h3 className="text-xl font-bold mb-3">{f.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{f.description}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* How it Works - Steps */}
        <section className="bg-white/[0.01] border-y border-white/5 py-24">
          <div className="px-8 md:px-16 max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold mb-16 text-center">Three steps to total visibility.</h2>
            <div className="grid md:grid-cols-3 gap-12">
              {[
                { t: "Initialize", d: "Drop our 4KB SDK into your app. Native hooks for iOS, Android, and Web." },
                { t: "Calibrate", d: "Define your behavior clusters. Track what matters to your specific domain." },
                { t: "Visualize", d: "Access deep-dive reports instantly. No manual event mapping required." }
              ].map((step, i) => (
                <div key={i} className="text-center">
                  <div className="w-12 h-12 rounded-full bg-[#7C6FFF] flex items-center justify-center font-bold text-lg mb-6 mx-auto shadow-[0_0_20px_rgba(124,111,255,0.4)]">
                    {i + 1}
                  </div>
                  <h4 className="text-xl font-bold mb-4">{step.t}</h4>
                  <p className="text-white/40 text-sm leading-relaxed">{step.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-32 px-8 md:px-16 max-w-7xl mx-auto text-center">
          <h2 className="text-4xl lg:text-6xl font-bold mb-8">Scale your <span className="text-[#2DDCAA]">understanding.</span></h2>
          <p className="text-xl text-white/30 mb-12 max-w-2xl mx-auto">Join the teams building products based on behavior, not guesswork. Deploy Cognera Analytics today.</p>
          <button className="px-12 py-5 bg-[#7C6FFF] text-white font-black rounded-2xl text-lg shadow-[0_20px_50px_rgba(124,111,255,0.3)] hover:scale-105 transition-all">
            Get Your API Key
          </button>
        </section>
      </main>

      <Footer />
    </div>
  );
}
