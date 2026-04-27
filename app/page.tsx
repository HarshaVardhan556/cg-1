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
import TrustSecuritySection from "@/components/TrustSecuritySection";
import RadialOrbitalTimeline from "@/components/ui/radial-orbital-timeline";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Database,
  Shield,
  Activity,
  Target,
  Zap,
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
    <main className="flex flex-col overflow-x-clip bg-midnight-navy text-midnight-navy">
      <Navbar dark={true} />

      {/* ─── HERO & LOGOS ─── */}
      <HeroSection />

      <LogoCarousel />

      {/* ─── DASHBOARD PREVIEW ─── */}
      <DashboardPreview dark={true} />

      {/* ─── BEHAVIOR INTELLIGENCE PIPELINE / ORBIT ─── */}
      <section
        className="py-20 md:py-32 px-6 overflow-hidden relative"
        style={{ background: '#030A14' }}
      >
        {/* Radial gradient background */}
        <div
          className="absolute inset-0 -z-10 pointer-events-none"
          style={{
            background: `
              radial-gradient(ellipse 60% 60% at 65% 50%, rgba(170,255,0,0.06) 0%, transparent 70%),
              radial-gradient(ellipse 40% 40% at 30% 30%, rgba(170,255,0,0.03) 0%, transparent 60%)
            `,
          }}
        />
        <div className="absolute inset-0 dark-grid pointer-events-none opacity-20" />
        <div className="absolute inset-0 noise-overlay opacity-[0.02] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-[0.45fr_0.55fr] gap-12 lg:gap-16 items-center">
            {/* Left Column */}
            <div className="flex flex-col gap-8">
              <div>
                <span className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-[0.15em] px-4 py-2 rounded-full border mb-6 bg-[#AAFF00]/10 border-[#AAFF00]/20 text-[#AAFF00]">
                  Signal Evolution
                </span>
                <h2 className="text-3xl md:text-4xl font-display font-bold text-white tracking-tight mb-5 leading-tight">
                  Intelligence <br />
                  <span style={{ background: 'linear-gradient(135deg, #AAFF00 0%, #AAFF00 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>In Fluid Motion</span>
                </h2>
                <p className="text-white/40 font-body text-sm md:text-base leading-relaxed max-w-md">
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
                    className="glass-dark rounded-2xl p-6 relative overflow-hidden border border-[#AAFF00]/20"
                  >
                    <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#030A14] via-[#AAFF00] to-[#030A14]" />
                    <div className="flex items-start gap-4 mb-5">
                      <div className="w-10 h-10 rounded-xl bg-[#AAFF00]/10 text-[#AAFF00] flex items-center justify-center border border-[#AAFF00]/30">
                        <activeNode.icon size={18} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="text-base font-display font-semibold text-white uppercase tracking-tight">{activeNode.title}</h3>
                          <span className="text-[9px] font-mono font-semibold uppercase tracking-widest px-2 py-1 rounded-full bg-[#AAFF00] text-[#030A14]">{activeNode.status}</span>
                        </div>
                        <p className="text-[10px] font-mono text-white/30 uppercase tracking-widest">{activeNode.category} • {activeNode.date}</p>
                      </div>
                    </div>
                    <p className="text-white/50 text-sm font-body leading-relaxed">{activeNode.content}</p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="default"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="glass-dark rounded-2xl border border-dashed border-[#AAFF00]/20 p-8 flex flex-col items-center text-center gap-5"
                  >
                    <div className="w-12 h-12 rounded-full bg-[#AAFF00]/10 flex items-center justify-center text-[#AAFF00] animate-pulse">
                      <Activity size={24} />
                    </div>
                    <div>
                      <h4 className="text-white font-display font-semibold text-base mb-2">Explore the Engine</h4>
                      <p className="text-white/30 text-sm font-body max-w-[240px]">Hover any node in the orbital map to start synthesis.</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Right Column */}
            <div
              className="flex justify-center lg:justify-end relative h-[460px] md:h-[540px] w-full rounded-3xl"
              style={{
                background: 'rgba(170,255,0,0.03)',
                border: '1px solid rgba(170,255,0,0.1)',
                backdropFilter: 'blur(20px)',
                padding: 24,
              }}
            >
              <RadialOrbitalTimeline timelineData={behavioralTimeline} onActiveNodeChange={setActiveNodeId} />
            </div>
          </div>
        </div>
      </section>

      {/* ─── PROBLEM SECTION (Signal Gap) ─── */}
      <ProblemSection />

      {/* ─── INDUSTRIES SECTION ─── */}
      <IndustriesSection />

      {/* ─── PIPELINE ARCHITECTURE ─── */}
      <IntegrationSection />

      {/* ─── CAPABILITIES SECTION ─── */}
      <CapabilitiesSection />

      {/* ─── TRUST & SECURITY SECTION ─── */}
      <TrustSecuritySection />

      {/* ─── FAQ SECTION ─── */}
      <FAQSection />

      {/* ─── FOOTER ─── */}
      <Footer />
    </main>
  );
}
