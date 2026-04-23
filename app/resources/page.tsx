"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { 
  ArrowRight, 
  BookOpen, 
  Code2, 
  Puzzle, 
  Sparkles, 
  MessageSquare, 
  Calendar, 
  Headphones, 
  Layout, 
  ChevronRight 
} from "lucide-react";

const RESOURCES_DATA = [
  {
    id: "docs",
    title: "Documentation",
    tagline: "The Engineering Manifesto",
    description: "Deep-dives into SDK integration, signal processing, and behavioral logic orchestration.",
    icon: BookOpen,
    color: "#AAFF00",
    href: "/resources/docs",
  },
  {
    id: "api",
    title: "API Reference",
    tagline: "Signal Control Protocol",
    description: "Programmatic access to the Cognera engine. REST endpoints for ingestion and cohort sync.",
    icon: Code2,
    color: "#06B6D4",
    href: "/resources/api",
  },
  {
    id: "integrations",
    title: "Integrations",
    tagline: "Ecosystem Adapters",
    description: "Connect to Snowflake, Braze, Segment, and 200+ other enterprise platforms seamlessly.",
    icon: Puzzle,
    color: "#6366F1",
    href: "/resources/integrations",
  },
  {
    id: "whats-new",
    title: "What's New",
    tagline: "The Changelog",
    description: "Follow our bi-weekly release cycles. Stay ahead of every SDK update and new feature.",
    icon: Sparkles,
    color: "#F59E0B",
    href: "/resources/whats-new",
  },
  {
    id: "blog",
    title: "Intelligence Blog",
    tagline: "Behavioral Deep Dives",
    description: "Insights and research on privacy-first analytics and modern product design.",
    icon: Layout,
    color: "#10B981",
    href: "/resources/blog",
  },
  {
    id: "community",
    title: "Community",
    tagline: "Builder Network",
    description: "Join 8,000+ builders defining the future of behavioral intelligence.",
    icon: MessageSquare,
    color: "#8B5CF6",
    href: "/resources/community",
  },
  {
    id: "events",
    title: "Events",
    tagline: "Live Learning",
    description: "Webinars, workshops, and in-person meetups with our implementation engineers.",
    icon: Calendar,
    color: "#EF4444",
    href: "/resources/events",
  },
  {
    id: "support",
    title: "Support Hub",
    tagline: "Accelerator Services",
    description: "Direct access to solutions architects and enterprise SLA support portals.",
    icon: Headphones,
    color: "#3B82F6",
    href: "/resources/support",
  },
];

const Visualizer = ({ activeId }: { activeId: string }) => {
  return (
    <div className="relative w-full h-full min-h-[400px] bg-[#050A10] rounded-[2.5rem] border border-white/10 overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(170,255,0,0.05),transparent_70%)]" />
      
      <AnimatePresence mode="wait">
        <motion.div
          key={activeId}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.4 }}
          className="relative z-10 w-full p-12"
        >
          {activeId === "api" ? (
            <div className="space-y-4 font-mono text-xs">
              <div className="flex items-center gap-2 text-[#06B6D4]">
                <span className="px-2 py-1 bg-[#06B6D4]/10 rounded border border-[#06B6D4]/20">POST</span>
                <span>/v2/signals/ingest</span>
              </div>
              <div className="p-4 bg-white/5 rounded-xl border border-white/10 text-white/40">
                {`{
  "events": ["focus_start"],
  "depth": 0.87,
  "node": "cluster_asia_01"
}`}
              </div>
              <div className="text-[#10B981]">200 OK — 1.4ms</div>
            </div>
          ) : activeId === "docs" ? (
            <div className="space-y-4">
              <div className="h-4 w-3/4 bg-white/10 rounded-full animate-pulse" />
              <div className="h-4 w-1/2 bg-white/5 rounded-full" />
              <div className="grid grid-cols-2 gap-4 mt-8">
                <div className="h-20 bg-[#AAFF00]/10 border border-[#AAFF00]/20 rounded-2xl" />
                <div className="h-20 bg-white/5 border border-white/10 rounded-2xl" />
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center">
              <div className="w-24 h-24 rounded-full border border-dashed border-white/10 flex items-center justify-center animate-[spin_20s_linear_infinite]">
                <div className="w-12 h-12 bg-white/5 rounded-full border border-white/10 backdrop-blur-3xl" />
              </div>
              <div className="mt-8 text-xs font-mono tracking-[0.4em] text-white/20 uppercase text-center">
                Accessing Resource Layer...
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default function ResourcesHub() {
  const [activeId, setActiveId] = useState(RESOURCES_DATA[0].id);

  return (
    <main className="min-h-screen bg-[#020807] text-white selection:bg-[#AAFF00]/30 selection:text-black">
      <Navbar />

      <section className="relative pt-32 pb-24 lg:pt-48 lg:pb-32 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(170,255,0,0.1),transparent)]" />
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-8"
          >
            <Zap size={14} className="text-[#AAFF00]" />
            <span className="text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-white/60">Knowledge & Support</span>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16 items-end">
            <div>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-5xl lg:text-8xl font-bold tracking-tighter leading-[0.9] mb-8"
              >
                Master the <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#AAFF00] to-[#10B981]">Behavioral Edge.</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-xl text-white/40 max-w-xl leading-relaxed"
              >
                Everything you need to integrate, scale, and optimize your intelligence layer. From raw API specs to privacy framework deep-dives.
              </motion.p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-[1fr,450px] gap-12">
            <div className="grid md:grid-cols-2 gap-4">
              {RESOURCES_DATA.map((resource) => (
                <motion.div
                  key={resource.id}
                  onMouseEnter={() => setActiveId(resource.id)}
                  className={`group relative p-8 rounded-[2rem] border transition-all duration-500 cursor-pointer ${
                    activeId === resource.id 
                      ? "bg-white/5 border-white/20 shadow-2xl" 
                      : "border-transparent hover:bg-white/[0.02]"
                  }`}
                >
                  <Link href={resource.href}>
                    <div className="flex flex-col h-full">
                      <div className="flex justify-between items-start mb-10">
                        <div 
                          className="w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-500"
                          style={{ 
                            background: activeId === resource.id ? `${resource.color}20` : "rgba(255,255,255,0.05)",
                            border: `1px solid ${activeId === resource.id ? `${resource.color}40` : "rgba(255,255,255,0.1)"}`
                          }}
                        >
                          <resource.icon 
                            size={24} 
                            style={{ color: activeId === resource.id ? resource.color : "rgba(255,255,255,0.3)" }} 
                          />
                        </div>
                        <ChevronRight className={`transition-all duration-500 ${activeId === resource.id ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"}`} style={{ color: resource.color }} />
                      </div>
                      
                      <h3 className="text-xl font-bold tracking-tight mb-2">{resource.title}</h3>
                      <p className="text-xs font-mono tracking-widest text-white/30 uppercase mb-4 group-hover:text-white/50 transition-colors">
                        {resource.tagline}
                      </p>
                      <p className="text-sm text-white/50 leading-relaxed">
                        {resource.description}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="sticky top-32 h-fit space-y-8">
              <Visualizer activeId={activeId} />
              
              <div className="p-8 rounded-[2.5rem] bg-gradient-to-br from-white/5 to-transparent border border-white/10 backdrop-blur-xl">
                <div className="flex items-center gap-4 mb-6 text-[#10B981]">
                  <Headphones size={24} />
                  <h4 className="text-lg font-bold">Accelerator Support</h4>
                </div>
                <p className="text-sm text-white/40 leading-relaxed mb-8">
                  Get direct 1-on-1 guidance from our implementation engineers for complex enterprise deployments.
                </p>
                <Link 
                  href="/resources/support" 
                  className="w-full py-4 flex items-center justify-center gap-2 bg-[#AAFF00] text-black font-bold text-xs uppercase tracking-widest rounded-xl hover:scale-[1.02] transition-all"
                >
                  Contact Support Hub <ArrowRight size={14} />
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

const Zap = ({ size, className }: { size: number, className: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
);
