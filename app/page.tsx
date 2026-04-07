"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import HeroSection from "@/components/HeroSection";
import LogoCarousel from "@/components/LogoCarousel";
import DashboardPreview from "@/components/DashboardPreview";
import ProblemSection from "@/components/ProblemSection";
import IntegrationSection from "@/components/IntegrationSection";
import CapabilitiesSection from "@/components/CapabilitiesSection";
import IndustriesSection from "@/components/IndustriesSection";
import FAQSection from "@/components/FAQSection";
import RadialOrbitalTimeline from "@/components/ui/radial-orbital-timeline";
import { CogneraLogo } from "@/components/ui/CogneraLogo";
import { 
  Database, 
  Shield, 
  Activity, 
  Target, 
  Zap, 
  Globe,
  Users,
  Mail
} from "lucide-react";

const behavioralTimeline = [
  {
    id: 1,
    title: "Signal Ingestion",
    date: "Real-time",
    content: "SDK captures raw behavioral signals across web and mobile platforms with zero impact on PII. Every scroll, hover, and interaction is recorded as a discrete event.",
    category: "Ingestion",
    icon: Database,
    relatedIds: [2],
    status: "completed" as const,
    energy: 98,
  },
  {
    id: 2,
    title: "Edge Anonymization",
    date: "+2ms Latency",
    content: "Signals are scrubbed of any personal identifiers directly in the browser before being transmitted. We use 256-bit rotating salt hashing for anonymized linkage.",
    category: "Security",
    icon: Shield,
    relatedIds: [1, 3],
    status: "completed" as const,
    energy: 100,
  },
  {
    id: 3,
    title: "Session Stitching",
    date: "Distributed",
    content: "Behavioral patterns are connected across sessions to identify intent vs distraction cycles without tracking the individual across the web.",
    category: "Processing",
    icon: Activity,
    relatedIds: [2, 4],
    status: "in-progress" as const,
    energy: 85,
  },
  {
    id: 4,
    title: "Intent Identification",
    date: "Algorithmic",
    content: "Deep learning models surface high-value users based on interaction density and rhythm. We distinguish between 'lost' browsing and 'active' evaluation.",
    category: "Analysis",
    icon: Target,
    relatedIds: [3, 5],
    status: "pending" as const,
    energy: 60,
  },
  {
    id: 5,
    title: "Clarity Delivery",
    date: "Optimized",
    content: "Actionable insights are pushed to your dashboard to drive product-led growth decisions. Integrate directly with Segment, HubSpot, or Mixpanel.",
    category: "Output",
    icon: Zap,
    relatedIds: [4],
    status: "pending" as const,
    energy: 25,
  },
];

export default function Home() {
  const [activeNodeId, setActiveNodeId] = useState<number | null>(null);

  const activeNode = activeNodeId
    ? behavioralTimeline.find(n => n.id === activeNodeId)
    : null;

  return (
    <main className="flex flex-col overflow-x-clip bg-iridescent-pearl text-midnight-navy">
      
      {/* ─── HERO & LOGOS ─── */}
      <HeroSection />
      
      <LogoCarousel />

      {/* ─── DASHBOARD PREVIEW ─── */}
      <DashboardPreview dark={true} />

      {/* ─── BEHAVIOR INTELLIGENCE PIPELINE ─── */}
      <section className="py-20 md:py-32 px-6 overflow-hidden relative bg-midnight-navy">
          <div className="absolute inset-0 dark-grid pointer-events-none opacity-20" />
          <div className="absolute inset-0 noise-overlay opacity-[0.02] pointer-events-none" />
          
          {/* Neural Core Focal Background */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] pointer-events-none opacity-30">
            <motion.img 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 0.4, scale: 1 }}
              transition={{ duration: 2 }}
              src="/images/neural-brain.jpg" 
              alt="" 
              className="w-full h-full object-contain blur-[40px] mix-blend-screen opacity-40"
            />
          </div>

          <div className="absolute inset-[10%] bg-luminous-emerald/5 blur-[150px] rounded-full pointer-events-none" />

          <div className="max-w-[1320px] mx-auto relative z-10">
            <div className="grid lg:grid-cols-[0.45fr_0.55fr] gap-16 lg:gap-24 items-center">
                {/* Left Column */}
                <div className="flex flex-col gap-10">
                    <div>
                      <span className="inline-flex items-center gap-2 text-[11px] font-mono font-black uppercase tracking-[0.3em] px-5 py-2.5 rounded-full border mb-8 bg-luminous-emerald/10 border-luminous-emerald/20 text-luminous-emerald">
                        Signal Evolution
                      </span>
                      <h2 className="text-4xl md:text-6xl font-display font-black text-white tracking-tighter mb-8 leading-[1.1]">
                        Intelligence <br />
                        <span className="text-gradient-brand">In Fluid Motion</span>
                      </h2>
                      <p className="text-soft-slate font-body text-lg md:text-xl leading-relaxed max-w-md opacity-80">
                        Experience the transition of a raw behavioral signal to actionable clarity. Interact with the orbital core to explore.
                      </p>
                    </div>

                    <AnimatePresence mode="wait">
                      {activeNode ? (
                        <motion.div
                          key={activeNode.id}
                          initial={{ opacity: 0, scale: 0.98, y: 10 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.98, y: -10 }}
                          transition={{ duration: 0.4, ease: "easeOut" }}
                          className="glass-dark rounded-3xl p-8 relative overflow-hidden border border-brand-violet/20"
                        >
                          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-purple via-brand-violet to-brand-pink" />
                          <div className="flex items-start gap-5 mb-8">
                            <div className="w-12 h-12 rounded-2xl bg-brand-violet/20 text-brand-pink flex items-center justify-center border border-brand-violet/30">
                              <activeNode.icon size={24} />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-1">
                                <h3 className="text-lg font-display font-bold text-white uppercase tracking-tight">{activeNode.title}</h3>
                                <span className="text-[9px] font-mono font-black uppercase tracking-widest px-3 py-1 rounded-full bg-brand-violet text-white">{activeNode.status}</span>
                              </div>
                              <p className="text-[10px] font-mono font-black text-white/30 uppercase tracking-widest">{activeNode.category} • {activeNode.date}</p>
                            </div>
                          </div>
                          <p className="text-white/50 text-[15px] font-body leading-relaxed">{activeNode.content}</p>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="default"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="glass-dark rounded-3xl border border-dashed border-brand-violet/20 p-10 flex flex-col items-center text-center gap-6"
                        >
                          <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-brand-violet animate-pulse">
                            <Activity size={32} />
                          </div>
                          <div>
                            <h4 className="text-white font-display font-bold text-lg mb-2">Explore the Engine</h4>
                            <p className="text-white/30 text-sm font-body max-w-[280px]">Hover any node in the orbital map to start synthesis.</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                </div>

                {/* Right Column */}
                <div className="flex justify-center lg:justify-end relative h-[500px] md:h-[600px] w-full">
                  <RadialOrbitalTimeline timelineData={behavioralTimeline} onActiveNodeChange={setActiveNodeId} />
                </div>
            </div>
          </div>
      </section>

      {/* ─── MAIN CONTENT SECTIONS ─── */}
      <ProblemSection />
      
      <section className="bg-brand-slate py-12 md:py-20 lg:py-24">
        <IndustriesSection />
      </section>
      
      <section className="bg-brand-creme py-12 md:py-20 lg:py-24">
        <IntegrationSection />
      </section>
      
      <section className="bg-brand-slate py-12 md:py-20 lg:py-24">
        <CapabilitiesSection />
      </section>
      
      <section className="bg-brand-creme py-12 md:py-20 lg:py-24">
        <FAQSection />
      </section>
      
      {/* ─── FOOTER ─── */}
      <footer className="bg-midnight-navy relative pt-32 pb-16 px-6 overflow-hidden">
        <div className="absolute inset-0 dark-grid opacity-10 pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-luminous-emerald/20 to-transparent" />
        
        <div className="max-w-[1320px] mx-auto relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-16 md:gap-12 mb-24">
            <div className="col-span-2 lg:col-span-2">
               <div className="flex flex-col gap-10">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 flex items-center justify-center shrink-0">
                      <img src="/images/cognera-logo-v2.png" alt="" className="w-full h-full object-contain" />
                    </div>
                    <span className="font-display font-black text-3xl tracking-tighter text-white uppercase">Cognera</span>
                  </div>
                  <p className="text-soft-slate font-body text-base md:text-lg leading-relaxed max-w-xs opacity-60">
                    The ultra-premium standard for behavioral intelligence. Precision WITHOUT compromise.
                  </p>
               </div>
            </div>
            <div className="flex flex-col gap-8">
               <h4 className="text-[11px] font-mono font-black text-luminous-emerald uppercase tracking-[0.3em]">Platform</h4>
               <ul className="flex flex-col gap-5 text-sm font-bold text-white/40">
                  <li><a href="#" className="hover:text-white transition-colors">Intelligence Engine</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Anonymized SDK</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Enterprise API</a></li>
               </ul>
            </div>
            <div className="flex flex-col gap-8">
               <h4 className="text-[11px] font-mono font-black text-warm-gold uppercase tracking-[0.3em]">Trust</h4>
               <ul className="flex flex-col gap-5 text-sm font-bold text-white/40">
                  <li><a href="#" className="hover:text-white transition-colors">Privacy Charter</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Compliance Hub</a></li>
               </ul>
            </div>
            <div className="flex flex-col gap-8">
               <h4 className="text-[11px] font-mono font-black text-white/30 uppercase tracking-[0.3em]">Company</h4>
               <ul className="flex flex-col gap-5 text-sm font-bold text-white/40">
                  <li><a href="#" className="hover:text-white transition-colors">Our Vision</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
               </ul>
            </div>
            <div className="flex flex-col gap-8">
               <h4 className="text-[11px] font-mono font-black text-white/30 uppercase tracking-[0.3em]">Status</h4>
               <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-2 rounded-xl w-fit">
                  <div className="w-2 h-2 rounded-full bg-luminous-emerald animate-pulse shadow-[0_0_8px_rgba(16,185,129,1)]" />
                  <span className="text-[12px] font-mono font-black text-white uppercase tracking-widest">Global Live</span>
               </div>
            </div>
          </div>
          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
             <p className="text-[11px] font-mono text-white/20 uppercase tracking-[0.2em]">© {new Date().getFullYear()} Cognera Luxury Intelligence. All Rights Reserved.</p>
             <div className="flex gap-8 text-[11px] font-mono font-black text-white/20 uppercase tracking-widest">
               <a href="#" className="hover:text-white">Twitter</a>
               <a href="#" className="hover:text-white">LinkedIn</a>
             </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
