"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { 
  ArrowRight, 
  ShoppingBag, 
  GraduationCap, 
  Building2, 
  Wallet, 
  Gamepad2, 
  Stethoscope, 
  Users2, 
  Rocket 
} from "lucide-react";

const SOLUTIONS_DATA = [
  {
    id: "ecommerce",
    title: "E-Commerce",
    tagline: "High-Fidelity Shopper Intent",
    description: "Map the complete buyer journey across 15 categories. Predict conversion with daily rhythm heatmaps and micro-abandonment triggers.",
    icon: ShoppingBag,
    color: "#10B981",
    href: "/solutions/ecommerce",
  },
  {
    id: "edtech",
    title: "EdTech",
    tagline: "Cognitive Load Analytics",
    description: "Measure attention curves and learning fatigue in real-time. Optimize curriculum delivery based on deep behavioral focus scores.",
    icon: GraduationCap,
    color: "#AAFF00",
    href: "/solutions/edtech",
  },
  {
    id: "fintech",
    title: "FinTech",
    tagline: "Real-Time Risk Signals",
    description: "Detect financial distress or fraudulent intent through subtle interaction patterns. Verify trust without intrusive PII collection.",
    icon: Wallet,
    color: "#3B82F6",
    href: "/solutions/fintech",
  },
  {
    id: "gaming",
    title: "Gaming",
    tagline: "Player State Distribution",
    description: "Identify whale behavior and churn risk through play-session intensity and temporal engagement rhythms.",
    icon: Gamepad2,
    color: "#8B5CF6",
    href: "/solutions/gaming",
  },
  {
    id: "healthcare",
    title: "Healthcare",
    tagline: "Patient Journey Integrity",
    description: "Track digital therapeutic adherence through behavioral consistency. HIPAA-compliant signal capture by design.",
    icon: Stethoscope,
    color: "#F43F5E",
    href: "/solutions/healthcare",
  },
  {
    id: "enterprise",
    title: "Enterprise",
    tagline: "Institutional-Grade Scale",
    description: "Deploy private behavioral nodes across global clusters. Zero-latency signal orchestration for massive data volumes.",
    icon: Building2,
    color: "#94A3B8",
    href: "/solutions/enterprise",
  },
  {
    id: "social",
    title: "Social Platforms",
    tagline: "Feed Engagement Optimization",
    description: "Build algorithms that users actually love. Track scroll depth and re-share behaviors to deepen community health.",
    icon: Users2,
    color: "#06B6D4",
    href: "/solutions/social",
  },
  {
    id: "startups",
    title: "Startups",
    tagline: "PMF Signal Detection",
    description: "Find your stickiest user cohort on Day 1. Lightweight SDK for high-speed iteration and growth trajectory monitoring.",
    icon: Rocket,
    color: "#F59E0B",
    href: "/solutions/startups",
  },
];

const Visualizer = ({ activeId }: { activeId: string }) => {
  return (
    <div className="relative w-full h-full min-h-[400px] bg-[#050A10] rounded-3xl border border-white/10 overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.05),transparent_70%)]" />
      
      <AnimatePresence mode="wait">
        <motion.div
          key={activeId}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative z-10 w-full p-10"
        >
          {activeId === "ecommerce" && (
            <div className="space-y-4">
              <div className="text-4xl font-bold text-[#10B981]">94%</div>
              <div className="text-xs font-mono tracking-widest text-white/40 uppercase">Conversion Intent Predicted</div>
              <div className="flex gap-2 items-end mt-4">
                {[40, 70, 90, 60, 85, 55, 95].map((h, i) => (
                  <motion.div key={i} initial={{ height: 0 }} animate={{ height: h }}
                    transition={{ delay: i * 0.08 }}
                    className="flex-1 bg-[#10B981]/40 rounded-t-sm" />
                ))}
              </div>
              <div className="text-xs font-mono text-white/25 uppercase tracking-widest">Daily Buyer Intent</div>
            </div>
          )}
          {activeId === "edtech" && (
            <div className="space-y-5">
              <div className="text-xs font-mono tracking-widest text-[#AAFF00] uppercase">Cognitive Load: Balanced</div>
              <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                <motion.div initial={{ width: 0 }} animate={{ width: "72%" }} className="h-full bg-[#AAFF00] rounded-full" />
              </div>
              <div className="grid grid-cols-3 gap-3 mt-4">
                {[{ l: "AFI", v: "0.42" }, { l: "RLI", v: "0.67" }, { l: "Focus", v: "High" }].map(({ l, v }) => (
                  <div key={l} className="p-3 rounded-xl border border-[#AAFF00]/20 bg-[#AAFF00]/5 text-center">
                    <div className="text-[#AAFF00] font-bold text-sm">{v}</div>
                    <div className="text-white/30 text-[9px] font-mono uppercase tracking-widest mt-1">{l}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {activeId === "fintech" && (
            <div className="space-y-4">
              <div className="flex items-center gap-3 bg-[#3B82F6]/10 border border-[#3B82F6]/20 p-3 rounded-xl">
                <div className="w-2 h-2 rounded-full bg-[#3B82F6] animate-ping" />
                <span className="text-sm font-mono text-[#3B82F6]">Live Risk Signal Captured</span>
              </div>
              <div className="text-3xl font-bold text-white">Trust Score: 0.98</div>
              <div className="h-1.5 w-full bg-white/10 rounded-full">
                <div className="h-full w-[98%] bg-[#3B82F6] rounded-full" />
              </div>
              <div className="flex justify-between text-xs font-mono text-white/25">
                <span>Fraud Risk: None</span><span>Verified</span>
              </div>
            </div>
          )}
          {activeId === "gaming" && (
            <div className="space-y-4">
              <div className="text-xs font-mono text-[#8B5CF6] uppercase tracking-widest mb-2">Player State Distribution</div>
              {[{ l: "Whale", pct: 12, c: "#8B5CF6" }, { l: "Power", pct: 28, c: "#AAFF00" }, { l: "Casual", pct: 45, c: "#10B981" }, { l: "Churn Risk", pct: 15, c: "#F87171" }].map(({ l, pct, c }) => (
                <div key={l} className="flex items-center gap-3">
                  <span className="text-[10px] font-mono text-white/40 w-20">{l}</span>
                  <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ delay: 0.2 }}
                      className="h-full rounded-full" style={{ background: c }} />
                  </div>
                  <span className="text-[10px] font-mono" style={{ color: c }}>{pct}%</span>
                </div>
              ))}
            </div>
          )}
          {activeId === "healthcare" && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-[#F43F5E] animate-pulse" />
                <span className="text-xs font-mono text-white/40 uppercase tracking-widest">HIPAA-Compliant Signals</span>
              </div>
              {[{ l: "Adherence Score", v: "91%", c: "#10B981" }, { l: "Session Consistency", v: "High", c: "#AAFF00" }, { l: "Drop-off Risk", v: "Low", c: "#F43F5E" }].map(({ l, v, c }) => (
                <div key={l} className="flex justify-between items-center p-3 rounded-xl bg-white/[0.03] border border-white/5">
                  <span className="text-xs text-white/50">{l}</span>
                  <span className="text-sm font-bold" style={{ color: c }}>{v}</span>
                </div>
              ))}
            </div>
          )}
          {activeId === "enterprise" && (
            <div className="space-y-4">
              <div className="text-xs font-mono text-[#94A3B8] uppercase tracking-widest mb-2">Global Cluster Status</div>
              {[{ region: "asia-east-01", ms: "1.2ms", status: "online" }, { region: "eu-west-02", ms: "1.8ms", status: "online" }, { region: "us-central-01", ms: "2.1ms", status: "online" }].map(({ region, ms, status }) => (
                <div key={region} className="flex items-center justify-between p-3 rounded-xl bg-white/[0.03] border border-white/5">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                    <span className="text-[11px] font-mono text-white/50">{region}</span>
                  </div>
                  <span className="text-[11px] font-mono text-[#10B981]">{ms}</span>
                </div>
              ))}
              <div className="text-[10px] font-mono text-white/20 uppercase tracking-widest text-center">Zero-latency orchestration</div>
            </div>
          )}
          {activeId === "social" && (
            <div className="space-y-4">
              <div className="text-xs font-mono text-[#06B6D4] uppercase tracking-widest">Feed Engagement Signals</div>
              {[{ l: "Scroll Depth", v: 78 }, { l: "Re-share Rate", v: 42 }, { l: "Community Health", v: 91 }].map(({ l, v }) => (
                <div key={l}>
                  <div className="flex justify-between mb-1">
                    <span className="text-[11px] text-white/40">{l}</span>
                    <span className="text-[11px] font-bold text-[#06B6D4]">{v}%</span>
                  </div>
                  <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${v}%` }} transition={{ delay: 0.2 }}
                      className="h-full rounded-full bg-[#06B6D4]" />
                  </div>
                </div>
              ))}
            </div>
          )}
          {activeId === "startups" && (
            <div className="space-y-4">
              <div className="text-3xl font-bold text-[#F59E0B]">PMF ↑</div>
              <div className="text-xs font-mono text-white/40 uppercase tracking-widest">Product-Market Fit Signal</div>
              <div className="grid grid-cols-2 gap-3 mt-2">
                {[{ l: "Sticky Cohort", v: "D7: 68%" }, { l: "Power Users", v: "22%" }, { l: "Growth", v: "+31%/wk" }, { l: "SDK Overhead", v: "<4kb" }].map(({ l, v }) => (
                  <div key={l} className="p-3 rounded-xl bg-[#F59E0B]/5 border border-[#F59E0B]/15">
                    <div className="text-[#F59E0B] font-bold text-sm">{v}</div>
                    <div className="text-white/30 text-[9px] font-mono uppercase mt-1">{l}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

export default function SolutionsHub() {
  const [activeId, setActiveId] = useState(SOLUTIONS_DATA[0].id);

  return (
    <main className="min-h-screen bg-[#02060A] text-white selection:bg-[#AAFF00]/30 selection:text-black">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 lg:pt-48 lg:pb-32 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(16,185,129,0.1),transparent)]" />
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-8"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
            <span className="text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-white/60">Industry Solutions</span>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16 items-end">
            <div>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-5xl lg:text-8xl font-bold tracking-tighter leading-[0.9] mb-8"
              >
                Intelligence for <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#10B981] to-[#AAFF00]">Every Domain.</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-xl text-white/40 max-w-xl leading-relaxed"
              >
                Cognera transforms raw behavioral signals into industry-specific insights. From pedagogical curves to player-state distribution.
              </motion.p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Interactive Section */}
      <section className="py-24 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-[1fr,450px] gap-12">
            <div className="space-y-4">
              {SOLUTIONS_DATA.map((solution) => (
                <motion.div
                  key={solution.id}
                  onMouseEnter={() => setActiveId(solution.id)}
                  className={`group relative p-8 rounded-[2rem] border transition-all duration-500 cursor-pointer ${
                    activeId === solution.id 
                      ? "bg-white/5 border-white/20 shadow-2xl" 
                      : "border-transparent hover:bg-white/[0.02]"
                  }`}
                >
                  <Link href={solution.href} className="flex items-center justify-between">
                    <div className="flex gap-6 items-center">
                      <div 
                        className="w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-500"
                        style={{ 
                          background: activeId === solution.id ? `${solution.color}20` : "rgba(255,255,255,0.05)",
                          border: `1px solid ${activeId === solution.id ? `${solution.color}40` : "rgba(255,255,255,0.1)"}`
                        }}
                      >
                        <solution.icon 
                          size={24} 
                          style={{ color: activeId === solution.id ? solution.color : "rgba(255,255,255,0.3)" }} 
                        />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold tracking-tight mb-1">{solution.title}</h3>
                        <p className="text-sm font-mono tracking-widest text-white/30 uppercase group-hover:text-white/50 transition-colors">
                          {solution.tagline}
                        </p>
                      </div>
                    </div>
                    
                    <div className={`transition-all duration-500 ${activeId === solution.id ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"}`}>
                      <ArrowRight size={24} style={{ color: solution.color }} />
                    </div>
                  </Link>
                  
                  <AnimatePresence>
                    {activeId === solution.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="mt-6 text-white/50 leading-relaxed max-w-xl">
                          {solution.description}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>

            <div className="sticky top-32 h-fit">
              <Visualizer activeId={activeId} />
              
              <div className="mt-8 p-8 rounded-3xl bg-gradient-to-br from-white/5 to-transparent border border-white/10 backdrop-blur-xl">
                <h4 className="text-lg font-bold mb-4">Vertical-Specific SDKs</h4>
                <p className="text-sm text-white/40 leading-relaxed mb-6">
                  Each industry module comes with specialized hooks and pre-computed behavioral models out-of-the-box.
                </p>
                <Link 
                  href="/resources/docs" 
                  className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-[#10B981] hover:text-[#AAFF00] transition-colors"
                >
                  View Deployment Guide <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
