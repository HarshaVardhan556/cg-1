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
  Mail,
  ExternalLink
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

  // Transition dividers
  const DarkToLight = () => (
    <div className="h-24 pointer-events-none" style={{ background: 'linear-gradient(to bottom, #010D26, #FFFFFF)' }} />
  );
  const LightToDark = () => (
    <div className="h-24 pointer-events-none" style={{ background: 'linear-gradient(to bottom, #FFFFFF, #010D26)' }} />
  );
  const LightDivider = () => (
    <div className="h-px bg-gradient-to-r from-transparent via-brand-violet/10 to-transparent max-w-6xl mx-auto" />
  );

  return (
    <main className="flex flex-col bg-white overflow-x-hidden">
      <HeroSection />

      {/* Light: Logo Carousel */}
      <LogoCarousel />

      <LightDivider />

      {/* Light: Dashboard Preview */}
      <DashboardPreview className="relative" />

      {/* Light→Dark transition */}
      <LightToDark />

      {/* Dark: Behavior Intelligence Pipeline */}
      <section className="py-24 md:py-32 px-6 overflow-hidden relative bg-brand-navy">
         <div className="absolute inset-0 dark-grid pointer-events-none opacity-40" />
         <div className="absolute inset-0 noise-overlay opacity-[0.03] pointer-events-none" />
         <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_100%_50%,rgba(123,108,217,0.1),transparent)] pointer-events-none" />

         <div className="max-w-[1248px] mx-auto relative z-10">
            <div className="grid lg:grid-cols-[0.45fr_0.55fr] gap-12 lg:gap-16 items-center">
               
               {/* ─── LEFT COLUMN: Heading + Detail Card ─── */}
               <div className="flex flex-col gap-8">
                   <div>
                     <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-black uppercase tracking-widest px-4 py-2 rounded-full border mb-6" style={{ background: 'rgba(123,108,217,0.15)', borderColor: 'rgba(123,108,217,0.3)', color: '#D288F2' }}>
                       Real-time Synthesis
                     </span>
                     <h2 className="text-4xl md:text-5xl font-display font-bold text-white tracking-tighter mb-5 leading-tight">
                        Behavior Intelligence <br />
                         <span className="text-gradient-brand">In Motion</span>
                     </h2>
                     <p className="text-white/40 font-body text-base md:text-lg leading-relaxed max-w-md">
                        Trace the transition of a raw behavioral signal to actionable clarity. Hover any node to explore the deep-layer processing pipeline.
                     </p>
                   </div>

                   {/* DYNAMIC DETAIL CARD */}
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
                               <h3 className="text-lg font-display font-bold text-white uppercase tracking-tight">
                                 {activeNode.title}
                               </h3>
                               <span className={`text-[9px] font-mono font-black uppercase tracking-widest px-3 py-1 rounded-full ${
                                 activeNode.status === 'completed' ? 'bg-brand-purple text-white shadow-brand-glow' :
                                 activeNode.status === 'in-progress' ? 'bg-brand-violet text-white' :
                                 'bg-white/5 text-white/30 border border-white/10'
                               }`}>
                                 {activeNode.status.replace('-', ' ')}
                               </span>
                             </div>
                             <p className="text-[10px] font-mono font-bold text-white/30 uppercase tracking-widest">
                               {activeNode.category} • {activeNode.date}
                             </p>
                           </div>
                         </div>

                         <p className="text-white/50 text-[15px] font-body leading-relaxed mb-8">
                           {activeNode.content}
                         </p>

                         <div className="space-y-3">
                           <div className="flex justify-between items-center text-[10px] font-mono font-black text-white/30 uppercase tracking-widest">
                             <span>Processing Intensity</span>
                             <span className="text-white">{activeNode.energy}%</span>
                           </div>
                           <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                             <motion.div
                               initial={{ width: 0 }}
                               animate={{ width: `${activeNode.energy}%` }}
                               transition={{ duration: 0.8, ease: "easeOut" }}
                               className="h-full bg-gradient-to-r from-brand-purple to-brand-pink"
                             />
                           </div>
                         </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="empty"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="glass-dark rounded-3xl border border-dashed border-brand-violet/20 p-10 flex flex-col items-center text-center gap-6"
                      >
                        <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-brand-violet animate-pulse">
                          <Activity size={32} />
                        </div>
                        <div>
                          <h4 className="text-white font-display font-bold text-lg mb-2">Explore the Engine</h4>
                          <p className="text-white/30 text-sm font-body max-w-[280px]">
                            Hover any node in the orbital map to see how we synthesize behavioral signals.
                          </p>
                        </div>
                      </motion.div>
                    )}
                   </AnimatePresence>
               </div>

               {/* ─── RIGHT COLUMN: Orbital Timeline ─── */}
               <div className="flex justify-center lg:justify-end relative h-[500px] md:h-[600px] w-full">
                  <RadialOrbitalTimeline 
                    timelineData={behavioralTimeline} 
                    onActiveNodeChange={setActiveNodeId}
                  />
               </div>
            </div>
         </div>
      </section>

      {/* Dark→Light */}
      <DarkToLight />

      {/* Light: Problem (Invisible Problem) */}
      <ProblemSection />

      {/* Light→Dark */}
      <LightToDark />

      {/* Dark: Use Cases (Industries) */}
      <IndustriesSection />

      {/* Dark→Light */}
      <DarkToLight />

      {/* Light: Integration -> Capabilities -> FAQ */}
      <IntegrationSection />
      
      <CapabilitiesSection />
      
      <FAQSection />
      
      {/* ═══════════════════════════════════════════
          ENTERPRISE BRAND FOOTER
          ═══════════════════════════════════════════ */}
      <footer className="bg-brand-navy relative pt-32 pb-16 px-6 overflow-hidden">
        {/* Animated Background Mesh */}
        <div className="absolute inset-0 dark-grid opacity-20 pointer-events-none" />
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-brand-violet/5 blur-[120px] rounded-full -z-10" />
        
        {/* Top Gradient Border */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-violet/40 to-transparent" />

        <div className="max-w-[1248px] mx-auto relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-12 md:gap-8 mb-20">
            
            {/* Column 1: Brand & Desc */}
            <div className="col-span-2 lg:col-span-2">
               <div className="flex flex-col gap-8">
                  <div className="flex items-center gap-3">
                    <CogneraLogo className="w-12 h-12" />
                    <span className="font-display font-black text-3xl tracking-tighter text-white uppercase">
                      Cognera
                    </span>
                  </div>
                  <p className="text-white/40 font-body text-[15px] leading-relaxed max-w-sm">
                    The behavior-first intelligence platform. Built for engineering teams who demand precision without compromising privacy.
                  </p>
                  <div className="flex gap-4">
                     {[Globe, Users, Shield, Mail].map((Icon, i) => (
                       <a key={i} href="#" className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white/40 hover:bg-brand-violet/20 hover:text-white transition-all border border-white/5">
                         <Icon size={18} />
                       </a>
                     ))}
                  </div>
               </div>
            </div>

            {/* Column 2: Platform */}
            <div className="flex flex-col gap-6">
               <h4 className="text-[11px] font-mono font-black text-brand-pink uppercase tracking-[0.2em]">Platform</h4>
               <ul className="flex flex-col gap-4 text-sm font-bold text-white/50">
                  <li><a href="#" className="hover:text-brand-violet transition-colors">Unified Engine</a></li>
                  <li><a href="#" className="hover:text-brand-violet transition-colors">SDK Architecture</a></li>
                  <li><a href="#" className="hover:text-brand-violet transition-colors">Behavior Clusters</a></li>
                  <li><a href="#" className="hover:text-brand-violet transition-colors">Real-time CDP</a></li>
               </ul>
            </div>

            {/* Column 3: Trust */}
            <div className="flex flex-col gap-6">
               <h4 className="text-[11px] font-mono font-black text-brand-pink uppercase tracking-[0.2em]">Compliance</h4>
               <ul className="flex flex-col gap-4 text-sm font-bold text-white/50">
                  <li><a href="#" className="hover:text-brand-violet transition-colors">Privacy Native</a></li>
                  <li><a href="#" className="hover:text-brand-violet transition-colors">DPDP Compliance</a></li>
                  <li><a href="#" className="hover:text-brand-violet transition-colors">ISO 27001</a></li>
                  <li><a href="#" className="hover:text-brand-violet transition-colors">Data Residency</a></li>
               </ul>
            </div>

            {/* Column 4: Links */}
            <div className="flex flex-col gap-6">
               <h4 className="text-[11px] font-mono font-black text-brand-pink uppercase tracking-[0.2em]">Company</h4>
               <ul className="flex flex-col gap-4 text-sm font-bold text-white/50">
                  <li><a href="#" className="hover:text-brand-violet transition-colors">Engineering Blog</a></li>
                  <li><a href="#" className="hover:text-brand-violet transition-colors">Brand Assets</a></li>
                  <li><a href="#" className="hover:text-brand-violet transition-colors">Careers</a></li>
                  <li><a href="#" className="hover:text-brand-violet transition-colors">Contact</a></li>
               </ul>
            </div>

            {/* Column 5: Status */}
            <div className="flex flex-col gap-6">
               <h4 className="text-[11px] font-mono font-black text-brand-pink uppercase tracking-[0.2em]">System Status</h4>
               <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                     <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                     <span className="text-[13px] font-bold text-white opacity-80">All Systems Functional</span>
                  </div>
                  <span className="text-[10px] font-mono text-white/20 uppercase tracking-widest mt-2">Latency: 1.4ms</span>
               </div>
            </div>

          </div>

          {/* Bottom Bar */}
          <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
             <p className="text-[12px] font-mono text-white/20 uppercase tracking-widest">
               © {new Date().getFullYear()} Cognera Data Labs. All rights reserved.
             </p>
             <div className="flex gap-8 text-[11px] font-mono font-bold text-white/30 uppercase tracking-widest">
                <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-white transition-colors">Cookie Controls</a>
             </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
