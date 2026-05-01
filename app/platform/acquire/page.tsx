"use client";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Sparkles, Target, TrendingUp, Users, ArrowRight,
  Filter, BarChart2, Zap
} from "lucide-react";
import Link from "next/link";

const features = [
  {
    icon: Target,
    title: "High-Intent Segment Detection",
    desc: "Automatically surface users who are behaviorally similar to your best converters—before they convert. Act when the intent signal is highest.",
    badge: "Core",
  },
  {
    icon: BarChart2,
    title: "Conversion Funnel Analysis",
    desc: "Map the full journey from acquisition to conversion. Identify the precise drop-off points that are costing you most.",
    badge: "Core",
  },
  {
    icon: Zap,
    title: "Friction Point Elimination",
    desc: "Surface UX friction that prevents conversion. From rage clicks on CTAs to hesitation on pricing—Cognera tells you where to fix first.",
    badge: "Smart",
  },
  {
    icon: Filter,
    title: "Cohort Segmentation",
    desc: "Slice by device, acquisition source, behavioral depth, or session intensity. Build targeted experiments with precision cohorts.",
    badge: "Pro",
  },
  {
    icon: Users,
    title: "Look-alike Modeling",
    desc: "Identify behavioral patterns shared by high-converting users. Use those patterns to score and prioritize your entire prospect pipeline.",
    badge: "Pro",
  },
  {
    icon: TrendingUp,
    title: "A/B Test Intelligence",
    desc: "Augment A/B test results with behavioral signals. Understand not just which variant won, but why users responded differently.",
    badge: "Smart",
  },
];

const funnelSteps = [
  { label: "Traffic Arrives", desc: "All visitors entering the product" },
  { label: "Engages with Content", desc: "Meaningful scroll depth or interaction" },
  { label: "Clicks Core CTA", desc: "Primary conversion action triggered" },
  { label: "Starts Signup Flow", desc: "Registration or onboarding initiated" },
  { label: "Completes Signup", desc: "Full conversion achieved" },
];

export default function AcquirePage() {
  return (
    <div className="bg-[#030A14] min-h-screen text-slate-100 overflow-x-hidden selection:bg-[#AAFF00]/30" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      <Navbar />

      {/* ── HERO ── */}
      <section className="relative pt-36 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(170,255,0,0.07)_0%,transparent_70%)] pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.1] pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)', backgroundSize: '56px 56px' }} />

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-[#AAFF00]/25 bg-[#AAFF00]/8 mb-8">
            <Sparkles className="w-3.5 h-3.5 text-[#AAFF00]" />
            <span className="text-[11px] font-mono font-bold text-[#AAFF00] tracking-[0.2em] uppercase">Acquire New Users</span>
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.1 }} className="font-bold tracking-tight mb-6 leading-[1.08] text-white" style={{ fontSize: 'clamp(36px, 5.5vw, 68px)', letterSpacing: '-0.03em' }}>
            Optimize the funnel with<br />
            <span style={{ background: 'linear-gradient(135deg, #AAFF00 0%, #10B981 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              behavioral intelligence.
            </span>
          </motion.h1>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.25 }} className="text-[16px] text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Know which users are most likely to convert—before they signal intent through traditional means. Cognera surfaces behavioral patterns shared by your best customers and helps you acquire more of them.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.35 }} className="flex flex-col sm:flex-row items-center justify-center gap-4 px-4 sm:px-0">
            <Link href="/get-started" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl font-bold text-[13px] uppercase tracking-wider transition-all hover:opacity-90 active:scale-95" style={{ background: '#AAFF00', color: '#030A14' }}>
              Start Free Trial <ArrowRight size={15} />
            </Link>
            <Link href="/company/contact" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl font-semibold text-[13px] border border-white/15 text-white/70 hover:text-white hover:bg-white/5 transition-all">
              Book a Demo
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── FUNNEL VISUALIZATION (conceptual, no fake numbers) ── */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <span className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#AAFF00] mb-4">Funnel Intelligence</span>
            <h2 className="font-bold text-white mb-4" style={{ fontSize: 'clamp(26px, 3.5vw, 40px)', letterSpacing: '-0.025em' }}>See where users drop off. Fix it.</h2>
            <p className="text-[15px] text-slate-400 max-w-xl mx-auto leading-relaxed">Cognera maps each stage of your acquisition funnel with behavioral context—not just event counts. Understand the why behind every drop-off.</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="rounded-2xl border border-white/[0.08] bg-[#08101C] p-8" style={{ boxShadow: '0 30px 60px -15px rgba(0,0,0,0.6), 0 0 0 1px rgba(170,255,0,0.06)' }}>
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-[16px] font-bold text-white mb-1">Acquisition Funnel</h3>
                <p className="text-[12px] font-mono text-slate-500">Behavioral drop-off analysis</p>
              </div>
              <span className="text-[11px] font-mono font-bold px-3 py-1.5 rounded-full border border-[#AAFF00]/20 text-[#AAFF00] bg-[#AAFF00]/8">Your data · Connected</span>
            </div>

            <div className="space-y-3">
              {funnelSteps.map((step, i) => {
                // Visual-only widths decreasing progressively, no fake percentages
                const widths = [100, 72, 48, 28, 16];
                return (
                  <div key={i} className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                    <div className="sm:w-36 sm:text-right shrink-0">
                      <p className="text-[12px] font-semibold text-white">{step.label}</p>
                      <p className="text-[11px] font-mono text-slate-500">{step.desc}</p>
                    </div>
                    <div className="flex-1 h-8 bg-white/[0.04] rounded-lg overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${widths[i]}%` }}
                        transition={{ duration: 1, delay: i * 0.15 }}
                        viewport={{ once: true }}
                        className="h-full rounded-lg"
                        style={{ background: `linear-gradient(90deg, rgba(170,255,0,${0.15 + (widths[i] / 100) * 0.45}), rgba(170,255,0,${0.25 + (widths[i] / 100) * 0.4}))` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
            <p className="text-[11px] font-mono text-slate-600 mt-6 text-center">Connect your data to see real funnel metrics for your product</p>
          </motion.div>
        </div>
      </section>

      {/* ── FEATURE GRID ── */}
      <section className="py-20 px-6 bg-[#050B14] border-t border-white/[0.05]">
        <div className="max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-14">
            <span className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#AAFF00] mb-4">Capabilities</span>
            <h2 className="font-bold text-white" style={{ fontSize: 'clamp(26px, 3.5vw, 40px)', letterSpacing: '-0.025em' }}>
              Everything you need to convert more users.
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

      {/* ── HOW COGNERA HELPS ── */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="font-bold text-white mb-4" style={{ fontSize: 'clamp(26px, 3.5vw, 40px)', letterSpacing: '-0.025em' }}>How Cognera improves acquisition.</h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Target,
                title: "Better Targeting",
                desc: "Behavioral look-alike modeling surfaces high-intent prospects that demographic targeting misses entirely.",
              },
              {
                icon: Zap,
                title: "Faster Diagnosis",
                desc: "Instead of guessing why users bounce, see the exact friction point—with behavioral context—at every funnel stage.",
              },
              {
                icon: TrendingUp,
                title: "Smarter Testing",
                desc: "Layer behavioral signals onto A/B test results to understand the why behind what works—not just which variant won.",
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
            <h2 className="font-bold text-white mb-4 leading-tight" style={{ fontSize: 'clamp(24px, 3.5vw, 40px)', letterSpacing: '-0.025em' }}>Ready to convert smarter?</h2>
            <p className="text-slate-400 text-[15px] mb-8 leading-relaxed">Start your 14-day free trial. No credit card required.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center px-4 sm:px-0">
              <Link href="/get-started" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-bold text-[13px] uppercase tracking-wider transition-all hover:opacity-90 active:scale-95" style={{ background: '#AAFF00', color: '#030A14' }}>
                Get Started Free <ArrowRight size={15} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
