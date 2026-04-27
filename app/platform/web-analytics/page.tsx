"use client";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Activity, LayoutGrid, MousePointerClick, Zap } from "lucide-react";

export default function WebAnalyticsPage() {
  return (
    <div className="bg-[#030A14] min-h-screen text-slate-100 font-body overflow-x-hidden selection:bg-[#AAFF00]/30">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-40 pb-24 px-6">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(170,255,0,0.08)_0%,transparent_70%)] pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.15] pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)', backgroundSize: '64px 64px' }} />
        
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#AAFF00]/20 bg-[#AAFF00]/5 mb-8">
            <span className="w-2 h-2 rounded-full bg-[#AAFF00] animate-pulse" />
            <span className="text-[11px] font-mono font-bold text-[#AAFF00] tracking-[0.15em] uppercase">Web Intelligence Engine</span>
          </motion.div>
          
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="text-5xl md:text-7xl font-display font-black tracking-tight mb-8 leading-[1.05]">
            Understand every interaction. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#AAFF00] to-[#65A30D]">Without invading privacy.</span>
          </motion.h1>
          
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="text-lg text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed">
            Cognera's web SDK captures micro-interactions at the edge. Track scroll velocity, hover intent, and friction points instantly—with absolute mathematical privacy.
          </motion.p>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="py-24 px-6 relative border-t border-white/5 bg-[#050B14]">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: MousePointerClick, title: "Intent Tracking", desc: "Measure hover times and hesitation before clicks to gauge true user intent." },
              { icon: LayoutGrid, title: "Component Visibility", desc: "Know exactly which parts of your UI are seen and ignored." },
              { icon: Zap, title: "Friction Detection", desc: "Automatically flag rage clicks, dead clicks, and erratic scrolling patterns." },
              { icon: Activity, title: "Zero-PII Core", desc: "All data is hashed and anonymized directly in the browser. Nothing personal leaves the device." }
            ].map((feature, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: i * 0.1 }} viewport={{ once: true }} className="p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-colors">
                <div className="w-12 h-12 rounded-xl bg-[#AAFF00]/10 flex items-center justify-center mb-6">
                  <feature.icon className="w-6 h-6 text-[#AAFF00]" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Data Visualization Mockup */}
      <section className="py-24 px-6 relative">
        <div className="max-w-5xl mx-auto">
          <div className="rounded-3xl border border-white/10 bg-[#08101C] overflow-hidden shadow-2xl relative">
            <div className="absolute inset-0 bg-gradient-to-b from-[#AAFF00]/5 to-transparent pointer-events-none" />
            <div className="px-8 py-6 border-b border-white/5 flex items-center justify-between relative z-10">
              <h4 className="font-mono text-sm tracking-widest text-[#AAFF00] uppercase font-bold">Live DOM Interaction Map</h4>
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/50" />
                <div className="w-3 h-3 rounded-full bg-amber-500/50" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/50" />
              </div>
            </div>
            <div className="p-12 relative z-10 grid grid-cols-3 gap-8">
              {[78, 42, 91].map((val, i) => (
                <div key={i} className="bg-white/5 rounded-xl p-6 border border-white/5">
                  <div className="text-sm text-slate-400 mb-2">Sector {i+1} Attention</div>
                  <div className="flex items-end gap-3">
                    <span className="text-4xl font-display font-black text-white">{val}%</span>
                    <span className="text-xs text-[#AAFF00] mb-2">+12%</span>
                  </div>
                  <div className="w-full h-1.5 bg-white/10 rounded-full mt-4">
                    <motion.div initial={{ width: 0 }} whileInView={{ width: `${val}%` }} transition={{ duration: 1 }} className="h-full bg-[#AAFF00] rounded-full" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
