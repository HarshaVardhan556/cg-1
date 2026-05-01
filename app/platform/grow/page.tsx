"use client";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  BarChart2, TrendingUp, Users, Globe, ArrowRight,
  Target, Database, Activity, Repeat
} from "lucide-react";
import Link from "next/link";

const features = [
  {
    icon: TrendingUp,
    title: "Virality Coefficient Observation",
    desc: "Monitor organic sharing behavior and word-of-mouth amplification. Identify which features trigger social sharing and double down on them.",
    badge: "Growth",
  },
  {
    icon: Target,
    title: "Expansion Revenue Signals",
    desc: "Surface behavioral signals that indicate a user is ready for plan upgrade—before they search for the pricing page.",
    badge: "Revenue",
  },
  {
    icon: Globe,
    title: "Geographic Intelligence",
    desc: "Understand how user behavior varies by market. Tailor onboarding, features, and communications to local behavioral norms.",
    badge: "Scale",
  },
  {
    icon: Users,
    title: "Network Effect Measurement",
    desc: "Measure how each new user affects the engagement of existing users. Quantify your network effect and engineer it deliberately.",
    badge: "Core",
  },
  {
    icon: Database,
    title: "Warehouse-Ready Exports",
    desc: "Push growth intelligence directly to Snowflake, BigQuery, or Redshift. Build custom growth models on top of behavioral data.",
    badge: "Data",
  },
  {
    icon: Activity,
    title: "Cohort Retention Curves",
    desc: "Monitor how each monthly cohort retains over time. Identify which product changes improved—or damaged—long-term stickiness.",
    badge: "Core",
  },
];

// Conceptual retention curve stages — no fake percentages
const retentionStages = [
  { week: "Day 1", label: "Initial activation", note: "High drop-off risk" },
  { week: "Week 1", label: "Habit formation window", note: "Critical retention phase" },
  { week: "Week 2", label: "Pattern solidifies", note: "Churn velocity slows" },
  { week: "Month 1", label: "Casual vs. committed split", note: "Segment divergence" },
  { week: "Month 3", label: "Long-term retention baseline", note: "Product-market fit signal" },
];

export default function GrowPage() {
  return (
    <div className="bg-[#030A14] min-h-screen text-slate-100 overflow-x-hidden selection:bg-[#AAFF00]/30" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      <Navbar />

      {/* ── HERO ── */}
      <section className="relative pt-36 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(170,255,0,0.07)_0%,transparent_70%)] pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.1] pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)', backgroundSize: '56px 56px' }} />

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-[#AAFF00]/25 bg-[#AAFF00]/8 mb-8">
            <BarChart2 className="w-3.5 h-3.5 text-[#AAFF00]" />
            <span className="text-[11px] font-mono font-bold text-[#AAFF00] tracking-[0.2em] uppercase">Grow User Base</span>
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.1 }} className="font-bold tracking-tight mb-6 leading-[1.08] text-white" style={{ fontSize: 'clamp(36px, 5.5vw, 68px)', letterSpacing: '-0.03em' }}>
            Scale with<br />
            <span style={{ background: 'linear-gradient(135deg, #AAFF00 0%, #10B981 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Intelligence.
            </span>
          </motion.h1>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.25 }} className="text-[16px] text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Sustainable growth is built on behavioral understanding—not acquisition spend. Cognera gives you the intelligence to grow the right users, retain them longer, and unlock organic expansion through product-led growth.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.35 }} className="flex flex-col sm:flex-row items-center justify-center gap-4 px-4 sm:px-0">
            <Link href="/get-started" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl font-bold text-[13px] uppercase tracking-wider transition-all hover:opacity-90 active:scale-95" style={{ background: '#AAFF00', color: '#030A14' }}>
              Start Free Trial <ArrowRight size={15} />
            </Link>
            <Link href="/company/contact" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl font-semibold text-[13px] border border-white/15 text-white/70 hover:text-white hover:bg-white/5 transition-all">
              Talk to Sales
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── COHORT RETENTION (conceptual) ── */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
            <span className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#AAFF00] mb-4 block">Cohort Analysis</span>
            <h2 className="font-bold text-white mb-4 leading-tight" style={{ fontSize: 'clamp(26px, 3.5vw, 40px)', letterSpacing: '-0.025em' }}>
              Retention curves.<br />
              <span className="text-slate-400 font-normal" style={{ fontSize: 'clamp(18px, 2.5vw, 28px)' }}>The most important chart in your product.</span>
            </h2>
            <p className="text-[15px] text-slate-400 max-w-xl leading-relaxed">Understanding when and why users drop off at each stage is the foundation of product-led growth. Cognera maps it—and tells you what to do about it.</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="rounded-2xl border border-white/[0.08] bg-[#08101C] p-8" style={{ boxShadow: '0 30px 60px -15px rgba(0,0,0,0.6), 0 0 0 1px rgba(170,255,0,0.06)' }}>
            <div className="flex items-center justify-between mb-8">
              <div>
                <p className="text-[14px] font-bold text-white mb-1">Cohort Retention Map</p>
                <p className="text-[11px] font-mono text-slate-500">Key behavioral thresholds</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-0.5 rounded bg-[#AAFF00]" />
                <span className="text-[11px] font-mono text-slate-500">Retention signal</span>
              </div>
            </div>

            <div className="space-y-4">
              {retentionStages.map((stage, i) => {
                // Visual widths that decrease — purely illustrative
                const widths = [95, 68, 52, 40, 32];
                return (
                  <div key={i} className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                    <div className="sm:w-28 shrink-0 text-left sm:text-right">
                      <p className="text-[12px] font-semibold text-white">{stage.week}</p>
                      <p className="text-[10px] text-slate-600">{stage.note}</p>
                    </div>
                    <div className="flex-1 h-7 bg-white/[0.04] rounded-lg overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${widths[i]}%` }}
                        transition={{ duration: 1, delay: i * 0.12 }}
                        viewport={{ once: true }}
                        className="h-full rounded-lg flex items-center px-3"
                        style={{ background: `rgba(170,255,0,${0.12 + (widths[i] / 100) * 0.4})` }}
                      >
                        <span className="text-[11px] text-white/50 truncate whitespace-nowrap">{stage.label}</span>
                      </motion.div>
                    </div>
                  </div>
                );
              })}
            </div>
            <p className="text-[11px] font-mono text-slate-600 mt-6 text-center">Connect your cohort data to see real retention curves for your product</p>
          </motion.div>
        </div>
      </section>

      {/* ── FEATURE GRID ── */}
      <section className="py-20 px-6 bg-[#050B14] border-t border-white/[0.05]">
        <div className="max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-14">
            <span className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#AAFF00] mb-4">Growth Intelligence</span>
            <h2 className="font-bold text-white" style={{ fontSize: 'clamp(26px, 3.5vw, 40px)', letterSpacing: '-0.025em' }}>
              Intelligence for sustainable growth.
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: i * 0.07 }} viewport={{ once: true }} className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:bg-white/[0.04] hover:border-[#AAFF00]/20 transition-all group">
                <div className="flex items-start justify-between mb-5">
                  <div className="w-10 h-10 rounded-xl bg-[#AAFF00]/10 flex items-center justify-center group-hover:bg-[#AAFF00]/15 transition-colors">
                    <f.icon className="w-5 h-5 text-[#AAFF00]" />
                  </div>
                  <span className="text-[9px] font-mono font-bold uppercase tracking-widest px-2 py-1 rounded-full border border-[#AAFF00]/20 text-[#AAFF00]/70">{f.badge}</span>
                </div>
                <h3 className="text-[16px] font-bold text-white mb-2">{f.title}</h3>
                <p className="text-[13px] text-slate-400 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PLG PRINCIPLES ── */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="font-bold text-white mb-4" style={{ fontSize: 'clamp(26px, 3.5vw, 40px)', letterSpacing: '-0.025em' }}>Product-led growth, done right.</h2>
            <p className="text-slate-400 text-[15px] max-w-xl mx-auto leading-relaxed">Growth that comes from product quality, not acquisition spend. Cognera gives you the behavioral intelligence to engineer it.</p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Repeat,
                title: "Organic Growth Loops",
                desc: "Identify and amplify the behavioral sequences that drive organic referrals—before investing in paid growth channels.",
              },
              {
                icon: TrendingUp,
                title: "Behavioral Compounding",
                desc: "Small improvements to engagement depth compound over time. Cognera monitors which product changes are moving the baseline.",
              },
              {
                icon: Target,
                title: "Expansion Intelligence",
                desc: "Detect upgrade intent from behavioral signals—feature exploration, usage intensity spikes, team collaboration patterns.",
              },
            ].map((m, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: i * 0.1 }} viewport={{ once: true }} className="p-7 rounded-2xl border border-white/[0.07] bg-white/[0.025]">
                <div className="w-10 h-10 rounded-xl bg-[#AAFF00]/10 flex items-center justify-center mb-5">
                  <m.icon size={18} className="text-[#AAFF00]" />
                </div>
                <h3 className="text-[16px] font-bold text-white mb-3">{m.title}</h3>
                <p className="text-[13px] text-slate-400 leading-relaxed">{m.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 px-6 bg-[#050B14] border-t border-white/[0.05]">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
            <h2 className="font-bold text-white mb-4 leading-tight" style={{ fontSize: 'clamp(24px, 3.5vw, 40px)', letterSpacing: '-0.025em' }}>Build growth that lasts.</h2>
            <p className="text-slate-400 text-[15px] mb-8 leading-relaxed">14-day free trial. No credit card required.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center px-4 sm:px-0">
              <Link href="/get-started" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-bold text-[13px] uppercase tracking-wider transition-all hover:opacity-90 active:scale-95" style={{ background: '#AAFF00', color: '#030A14' }}>
                Get Started Free <ArrowRight size={15} />
              </Link>
              <Link href="/company/contact" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-[13px] border border-white/15 text-white/70 hover:text-white hover:bg-white/5 transition-all">
                Talk to Sales
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
