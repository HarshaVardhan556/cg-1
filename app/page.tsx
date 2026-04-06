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
import { Database, Shield, Activity, Target, Zap, ArrowRight } from "lucide-react";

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
          transparent, rgba(226, 232, 240, 0.4), transparent)`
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
      
      {/* ═══════════════════════════════════════════
          BEHAVIOR INTELLIGENCE SECTION
          LEFT: Heading + Dynamic Detail Card
          RIGHT: Orbital Visualization (clean - no center overlay)
      ═══════════════════════════════════════════ */}
      <section className="py-20 md:py-28 px-6 overflow-hidden relative border-y border-[#E2E8F0]/50">

         <div className="max-w-[1248px] mx-auto">
            <div className="grid lg:grid-cols-[0.45fr_0.55fr] gap-12 lg:gap-16 items-center">
               
               {/* ─── LEFT COLUMN: Heading + Detail Card ─── */}
               <div className="flex flex-col gap-8">
                  {/* Tag + Headline */}
                  <div>
                    <span className="inline-flex items-center gap-1.5 bg-[#EEF2FF] text-[#4F6EF7] text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-full border border-[#4F6EF720] mb-6">
                      Real-time Synthesis
                    </span>
                    <h2 className="text-4xl md:text-5xl font-display font-bold text-[#0F172A] tracking-tighter mb-5 leading-tight">
                       Behavior Intelligence <br />
                       <span style={{
                         background: 'linear-gradient(135deg, #4F6EF7, #06B6D4)',
                         WebkitBackgroundClip: 'text',
                         WebkitTextFillColor: 'transparent',
                         backgroundClip: 'text',
                         display: 'inline'
                       }}>
                         In Motion
                       </span>
                    </h2>
                    <p className="text-[#475569] font-body text-base md:text-lg leading-relaxed opacity-80 max-w-md">
                       Trace the transition of a raw behavioral signal to actionable clarity. Hover any node to explore the pipeline.
                    </p>
                  </div>

                  {/* ─── DYNAMIC DETAIL CARD ─── */}
                  <AnimatePresence mode="wait">
                    {activeNode ? (
                      /* ACTIVE STATE: Full detail card */
                      <motion.div
                        key={activeNode.id}
                        initial={{ opacity: 0, y: 16, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8, scale: 0.97 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className="bg-white rounded-2xl border border-[#E2E8F0] p-6 shadow-premium relative overflow-hidden"
                      >
                        {/* Accent top border */}
                        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#4F6EF7] to-[#06B6D4]" />
                        
                        {/* Header row */}
                        <div className="flex items-start gap-4 mb-5">
                          <div className="p-3 bg-[#EEF2FF] rounded-xl text-[#4F6EF7] shrink-0">
                            <activeNode.icon size={22} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1 flex-wrap">
                              <h3 className="text-lg font-display font-bold text-[#0F172A] tracking-tight">
                                {activeNode.title}
                              </h3>
                              <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full ${
                                activeNode.status === 'completed' ? 'bg-[#4F6EF7] text-white' :
                                activeNode.status === 'in-progress' ? 'bg-[#06B6D4] text-white' :
                                'bg-slate-100 text-slate-500'
                              }`}>
                                {activeNode.status.replace('-', ' ')}
                              </span>
                            </div>
                            <span className="text-[10px] font-mono text-[#94A3B8] font-semibold uppercase tracking-wider">
                              {activeNode.category} · {activeNode.date}
                            </span>
                          </div>
                        </div>

                        {/* Description */}
                        <p className="text-[#475569] text-sm font-body leading-relaxed mb-5">
                          {activeNode.content}
                        </p>

                        {/* Energy bar */}
                        <div className="space-y-2">
                          <div className="flex justify-between items-center text-[10px] font-bold text-[#94A3B8] uppercase tracking-widest">
                            <span className="flex items-center gap-1">
                              <Zap size={10} className="text-[#4F6EF7]" />
                              Signal Intensity
                            </span>
                            <span className="text-[#0F172A]">{activeNode.energy}%</span>
                          </div>
                          <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${activeNode.energy}%` }}
                              transition={{ duration: 0.6, ease: "easeOut" }}
                              className="h-full rounded-full bg-gradient-to-r from-[#4F6EF7] to-[#06B6D4]"
                            />
                          </div>
                        </div>
                      </motion.div>
                    ) : (
                      /* EMPTY STATE: Prompt card */
                      <motion.div
                        key="empty"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="bg-white/60 rounded-2xl border border-dashed border-[#CBD5E1] p-8 flex flex-col items-start gap-4"
                      >
                        <div className="flex gap-2">
                          {behavioralTimeline.map((node) => (
                            <div
                              key={node.id}
                              className={`w-7 h-7 rounded-lg flex items-center justify-center border ${
                                node.status === 'completed' ? 'bg-[#EEF2FF] border-[#4F6EF720] text-[#4F6EF7]' :
                                node.status === 'in-progress' ? 'bg-cyan-50 border-cyan-100 text-cyan-500' :
                                'bg-slate-50 border-slate-100 text-slate-300'
                              }`}
                            >
                              <node.icon size={13} />
                            </div>
                          ))}
                        </div>
                        <div>
                          <p className="text-[11px] font-display font-black text-[#94A3B8] uppercase tracking-widest mb-1">
                            Hover a node to explore
                          </p>
                          <p className="text-sm text-[#CBD5E1] font-body">
                            Select any stage of the behavioral pipeline to see how Cognera processes signals.
                          </p>
                        </div>
                        {/* Node index pills */}
                        <div className="flex gap-2 flex-wrap mt-1">
                          {behavioralTimeline.map((node, i) => (
                            <span key={node.id} className="text-[9px] font-bold text-[#CBD5E1] uppercase tracking-widest bg-slate-50 px-2 py-1 rounded-full border border-slate-100">
                              {String(i + 1).padStart(2, '0')} {node.title}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
               </div>

               {/* ─── RIGHT COLUMN: Orbital Visualization ONLY (no center overlay) ─── */}
               <div className="flex justify-center lg:justify-end relative h-[500px] md:h-[560px] w-full">
                  <RadialOrbitalTimeline 
                    timelineData={behavioralTimeline} 
                    onActiveNodeChange={setActiveNodeId}
                  />
                  {/* NO center overlay - tooltip is handled internally by RadialOrbitalTimeline */}
               </div>

            </div>
         </div>
      </section>

      <Divider />
      <IntegrationSection />
      <Divider />
      <CapabilitiesSection />
      
      {/* Premium Dark Footer */}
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
             <p className="font-body text-[#94A3B8] text-sm leading-relaxed max-w-xs opacity-80">
               Privacy-first behavioral intelligence platform built for modern data teams and DPDP compliance.
             </p>
          </div>

          <div className="flex flex-col gap-6">
            <h3 className="font-display font-bold text-white text-sm uppercase tracking-widest">Platform</h3>
            <div className="flex flex-col gap-4 text-sm text-[#94A3B8] font-medium">
              <a href="#" className="hover:text-white transition-colors">Behavior Analytics</a>
              <a href="#" className="hover:text-white transition-colors">User Segments</a>
              <a href="#" className="hover:text-white transition-colors">Security Controls</a>
              <a href="#" className="hover:text-white transition-colors">Pricing</a>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <h3 className="font-display font-bold text-white text-sm uppercase tracking-widest">Compliance</h3>
            <div className="flex flex-col gap-4 text-sm text-[#94A3B8] font-medium">
              <a href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">DPDP Act 2023</a>
              <a href="#" className="hover:text-white transition-colors">GDPR Controls</a>
              <a href="#" className="hover:text-white transition-colors">Master Terms</a>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <h3 className="font-display font-bold text-white text-sm uppercase tracking-widest">Company</h3>
            <div className="flex flex-col gap-4 text-sm text-[#94A3B8] font-medium">
              <a href="#" className="hover:text-white transition-colors">About Cognera</a>
              <a href="#" className="hover:text-white transition-colors">Contact Support</a>
              <a href="mailto:hello@cognera.ai" className="hover:text-white transition-colors">hello@cognera.ai</a>
            </div>
          </div>
        </div>
        
        <div className="max-w-[1200px] mx-auto mt-20 pt-10 border-t border-slate-800/50 flex flex-col md:flex-row justify-between items-center gap-6 relative z-10">
          <div className="text-[13px] text-[#94A3B8] opacity-60 font-medium">
            © {new Date().getFullYear()} Cognera Data Labs. All rights reserved.
          </div>
          <div className="flex gap-8 text-[13px] font-semibold text-[#94A3B8] tracking-tight">
            <span className="opacity-60 text-white">Built in India</span>
            <span className="text-[#4F6EF7]">Privacy-First. Always.</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
