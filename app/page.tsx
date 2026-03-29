"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import HeroSection from "@/components/HeroSection";
import LogoCarousel from "@/components/LogoCarousel";
import DashboardPreview from "@/components/DashboardPreview";
import ProblemSection from "@/components/ProblemSection";
import IntegrationSection from "@/components/IntegrationSection";
import CapabilitiesSection from "@/components/CapabilitiesSection";
import RadialOrbitalTimeline from "@/components/ui/radial-orbital-timeline";
import { CogneraLogo } from "@/components/ui/CogneraLogo";
import { Database, Shield, Activity, Target, Zap, ArrowRight, MousePointer2 } from "lucide-react";

const behavioralTimeline = [
  {
    id: 1,
    title: "Signal Ingestion",
    date: "Real-time",
    content: "SDK captures raw behavioral signals across web and mobile platforms with zero impact on PII. Every scroll, hover, and interaction is recorded as a discrete event.",
    longDesc: "At the moment a user interacts with your application, Cognera's edge SDK captures the signal. We focus on the 'rhythm' of interaction—speed, acceleration, and precision—which are unique to human behavior but independent of identity.",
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
    longDesc: "Privacy isn't a post-process; it's the first step. Our edge-layer stripping ensures that IP addresses, device names, and PII never leave the user's browser. What reaches our servers is pure behavioral math.",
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
    longDesc: "Using behavioral fingerprints, Cognera connects disparate sessions into a single narrative. We identify if a user returning at 3 PM is the same 'intent profile' that left at 10 AM, without ever knowing their name or email.",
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
    longDesc: "Our models analyze behavioral transitions. A rapid sequence of hover-to-scroll actions followed by a long pause on pricing indicates 'Active Evaluation'. We surface these intent signals directly to your marketing cloud.",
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
    longDesc: "The final synthesis is pushed to your existing stack. High-intent segments are automatically synced, allowing you to trigger personalized experiences the moment behavioral clarity is achieved.",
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

  const Divider = () => (
    <div className="h-px max-w-6xl mx-auto"
      style={{
        background: `linear-gradient(90deg,
          transparent, #E2E8F0, transparent)`
      }}
    />
  );

  return (
    <main className="flex flex-col">
      <HeroSection />
      <Divider />
      <LogoCarousel />
      <Divider />
      <DashboardPreview />
      
      <Divider />
      <ProblemSection />
      
      <Divider />
      {/* 2-Column Responsive Product Visualization Section */}
      <section className="bg-[#FAFBFF] py-24 md:py-32 px-6 overflow-hidden relative border-y border-slate-100">
         {/* Background Orbs */}
         <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-50 rounded-full blur-[120px] -z-10 translate-x-1/3" />
         <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-cyan-50 rounded-full blur-[100px] -z-10 -translate-x-1/4" />

         <div className="max-w-[1248px] mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
               
               {/* Left Column: Context & Dynamic Detail */}
               <div className="flex flex-col gap-8">
                  <div>
                    <span className="text-[#4F6EF7] font-bold text-xs uppercase tracking-widest mb-4 inline-block">Real-time Synthesis</span>
                    <h2 className="text-4xl md:text-5xl font-display font-black text-slate-900 tracking-tighter mb-6 leading-[1.1]">
                       Behavior Intelligence <br />
                       <span className="bg-gradient-to-r from-[#4F6EF7] to-[#06B6D4] bg-clip-text text-transparent italic">In Motion</span>
                    </h2>
                    <p className="text-slate-500 font-body text-lg leading-relaxed max-w-xl">
                       Trace the transition of a raw behavioral signal to actionable clarity. Cognera synthesizes intent without ever looking at the identity.
                    </p>
                  </div>

                  {/* Dynamic Content Block */}
                  <div className="relative min-h-[220px] bg-white border border-slate-200 rounded-3xl p-8 shadow-[0_10px_40px_rgba(79,110,247,0.06)] overflow-hidden">
                    <AnimatePresence mode="wait">
                      {activeNode ? (
                        <motion.div
                          key={activeNode.id}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          transition={{ duration: 0.3 }}
                          className="flex flex-col gap-4"
                        >
                          <div className="flex items-center gap-4">
                            <div className="p-3 bg-indigo-50 rounded-2xl text-[#4F6EF7]">
                              <activeNode.icon size={24} />
                            </div>
                            <div>
                               <p className="text-[10px] font-mono font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Phase 0{activeNode.id}</p>
                               <h3 className="text-xl font-display font-black text-slate-900 tracking-tight">{activeNode.title}</h3>
                            </div>
                          </div>
                          <p className="text-sm text-slate-500 font-medium leading-relaxed">
                             {activeNode.longDesc}
                          </p>
                          <div className="flex items-center gap-6 mt-2 pt-6 border-t border-slate-100">
                             <div>
                                <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">Latency</p>
                                <p className="text-sm font-mono font-bold text-slate-900">{activeNode.date}</p>
                             </div>
                             <div>
                                <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">Integrity</p>
                                <p className="text-sm font-mono font-bold text-emerald-600">{activeNode.energy}%</p>
                             </div>
                          </div>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="empty"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="flex flex-col items-center justify-center text-center h-full py-10"
                        >
                           <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-6 border border-slate-100 animate-pulse">
                              <MousePointer2 className="text-slate-300" size={24} />
                           </div>
                           <p className="text-sm font-display font-black text-slate-400 uppercase tracking-widest">
                              Hover a node <span className="lowercase font-medium">to explore the signal path</span>
                           </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="flex items-center gap-4">
                     <div className="h-px flex-1 bg-slate-100" />
                     <button className="flex items-center gap-2 text-[#4F6EF7] font-bold text-[10px] uppercase tracking-widest group">
                       View API Documentation <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                     </button>
                  </div>
               </div>

               {/* Right Column: Visualization */}
               <div className="flex justify-center lg:justify-end">
                  <RadialOrbitalTimeline 
                    timelineData={behavioralTimeline} 
                    onActiveNodeChange={setActiveNodeId}
                  />
               </div>

            </div>
         </div>
      </section>

      <Divider />
      <IntegrationSection />
      <Divider />
      <CapabilitiesSection />
      
      {/* Premium Dark Footer (Fix 10) */}
      <footer className="bg-[#0F172A] relative pt-24 pb-12 px-6 overflow-hidden">
        {/* Top Gradient Line */}
        <div className="absolute top-0 left-0 right-0 h-px w-full" style={{
          background: `linear-gradient(90deg,
            transparent, rgba(79,110,247,0.4),
            rgba(6,182,212,0.3), transparent)`
        }} />

        <div className="max-w-[1200px] mx-auto grid md:grid-cols-4 gap-12 md:gap-8 relative z-10">
          <div className="col-span-1 md:col-span-1 flex flex-col gap-6">
             <div className="flex items-center gap-3">
               <CogneraLogo className="w-10 h-10" />
               <span className="font-display font-black text-2xl tracking-tighter" style={{
                 background: 'linear-gradient(135deg, #4F6EF7 0%, #06B6D4 100%)',
                 WebkitBackgroundClip: 'text',
                 WebkitTextFillColor: 'transparent',
                 backgroundClip: 'text'
               }}>
                 Cognera
               </span>
             </div>
             <p className="font-body text-[#475569] text-sm leading-relaxed max-w-xs">
               Privacy-first behavioral intelligence platform built for modern data teams and DPDP compliance.
             </p>
          </div>

          <div className="flex flex-col gap-6">
            <h3 className="font-display font-bold text-white text-sm uppercase tracking-widest">Platform</h3>
            <div className="flex flex-col gap-4 text-sm text-[#94A3B8] font-display font-semibold">
              <a href="#" className="hover:text-white transition-colors">Behavior Analytics</a>
              <a href="#" className="hover:text-white transition-colors">User Segments</a>
              <a href="#" className="hover:text-white transition-colors">Security Controls</a>
              <a href="#" className="hover:text-white transition-colors">Pricing</a>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <h3 className="font-display font-bold text-white text-sm uppercase tracking-widest">Compliance</h3>
            <div className="flex flex-col gap-4 text-sm text-[#94A3B8] font-bold">
              <a href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">DPDP Act 2023</a>
              <a href="#" className="hover:text-white transition-colors">GDPR Controls</a>
              <a href="#" className="hover:text-white transition-colors">Master Terms</a>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <h3 className="font-display font-bold text-white text-sm uppercase tracking-widest">Company</h3>
            <div className="flex flex-col gap-4 text-sm text-[#94A3B8] font-bold">
              <a href="#" className="hover:text-white transition-colors">About Cognera</a>
              <a href="#" className="hover:text-white transition-colors">Contact Support</a>
              <a href="mailto:hello@cognera.ai" className="hover:text-white transition-colors">hello@cognera.ai</a>
            </div>
          </div>
        </div>
        
        <div className="max-w-[1200px] mx-auto mt-20 pt-10 border-t border-[#1E293B] flex flex-col md:flex-row justify-between items-center gap-6 relative z-10">
          <div className="text-[13px] text-[#475569] font-bold">
            © {new Date().getFullYear()} Cognera Data Labs. All rights reserved.
          </div>
          <div className="flex gap-8 text-[13px] font-bold text-[#475569] tracking-tight">
            <span>Built in India</span>
            <span className="text-[#4F6EF7]">Privacy-First. Always.</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
