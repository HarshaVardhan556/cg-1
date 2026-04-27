"use client";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { HeartPulse, Repeat, Lightbulb, UsersRound } from "lucide-react";

export default function EngagePage() {
  return (
    <div className="bg-[#030A14] min-h-screen text-slate-100 font-body overflow-x-hidden selection:bg-[#AAFF00]/30">
      <Navbar />
      
      <section className="relative pt-40 pb-24 px-6">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(170,255,0,0.06)_0%,transparent_70%)] pointer-events-none" />
        
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#AAFF00]/20 bg-[#AAFF00]/5 mb-8">
            <HeartPulse className="w-3.5 h-3.5 text-[#AAFF00]" />
            <span className="text-[11px] font-mono font-bold text-[#AAFF00] tracking-[0.15em] uppercase">User Engagement</span>
          </motion.div>
          
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="text-5xl md:text-7xl font-display font-black tracking-tight mb-8 leading-[1.05]">
            Turn occasional users into <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#AAFF00] to-[#65A30D]">daily active advocates.</span>
          </motion.h1>
          
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="text-lg text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed">
            Measure the quality of engagement, not just the quantity of clicks. Uncover the features that drive "aha!" moments and build habit-forming product loops.
          </motion.p>
        </div>
      </section>

      <section className="py-24 px-6 bg-[#050B14] border-t border-white/5 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Lightbulb, title: "Aha! Moment Discovery", desc: "Correlate specific behaviors with long-term retention to find your product's magic moments." },
              { icon: Repeat, title: "Habit Loops", desc: "Track the frequency and depth of core feature usage over time to ensure product stickiness." },
              { icon: UsersRound, title: "Cohort Health", desc: "Compare how different groups of users engage with your platform week over week." },
              { icon: HeartPulse, title: "Engagement Scoring", desc: "Create composite scores based on time spent, interaction depth, and feature adoption." }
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

      <Footer />
    </div>
  );
}
