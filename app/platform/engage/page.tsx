"use client";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Users, Heart, Repeat, Clock, ArrowRight,
  TrendingUp, AlertTriangle, BarChart2, Activity
} from "lucide-react";
import Link from "next/link";

const features = [
  {
    icon: Clock,
    title: "Session Depth Scoring",
    desc: "Measure how deeply users engage in each session—not just whether they opened the app. Identify sessions with genuine focus vs. passive scrolling.",
    badge: "Core",
  },
  {
    icon: Heart,
    title: "Habit Formation Observability",
    desc: "Detect whether users are forming product habits. Monitor return frequency, session consistency, and engagement ritual patterns over time.",
    badge: "Unique",
  },
  {
    icon: AlertTriangle,
    title: "Churn Risk Alerts",
    desc: "Receive automated alerts when a user's engagement pattern starts resembling pre-churn behavior. Act before they leave.",
    badge: "Smart",
  },
  {
    icon: Repeat,
    title: "Re-engagement Triggers",
    desc: "Understand what behavioral events consistently precede re-engagement. Engineer those events deliberately into your product experience.",
    badge: "Core",
  },
  {
    icon: BarChart2,
    title: "Feature Adoption Analytics",
    desc: "Track which features get adopted, which get ignored, and which correlate most strongly with long-term retention.",
    badge: "Pro",
  },
  {
    icon: Activity,
    title: "Engagement Scorecard",
    desc: "A composite score across depth, frequency, diversity, and habit strength. A single number that captures how engaged a user really is.",
    badge: "Core",
  },
];

const engagementLevels = [
  { label: "Power Users", desc: "Daily engagement, deep sessions, feature diversity", color: "#AAFF00" },
  { label: "Active Users", desc: "Regular usage, moderate depth, stable patterns", color: "#10B981" },
  { label: "Casual Users", desc: "Infrequent sessions, shallow depth, limited features", color: "#F59E0B" },
  { label: "At-Risk Users", desc: "Declining frequency, short sessions, early exit signals", color: "#EF4444" },
];

export default function EngagePage() {
  return (
    <div className="bg-[#030A14] min-h-screen text-slate-100 overflow-x-hidden selection:bg-[#AAFF00]/30" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      <Navbar />

      {/* ── HERO ── */}
      <section className="relative pt-36 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(170,255,0,0.07)_0%,transparent_70%)] pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.1] pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)', backgroundSize: '56px 56px' }} />

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-[#AAFF00]/25 bg-[#AAFF00]/8 mb-8">
            <Users className="w-3.5 h-3.5 text-[#AAFF00]" />
            <span className="text-[11px] font-mono font-bold text-[#AAFF00] tracking-[0.2em] uppercase">Engage Your Users</span>
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.1 }} className="font-bold tracking-tight mb-6 leading-[1.08] text-white" style={{ fontSize: 'clamp(36px, 5.5vw, 68px)', letterSpacing: '-0.03em' }}>
            Advanced Behavioral<br />
            <span style={{ background: 'linear-gradient(135deg, #AAFF00 0%, #10B981 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Retention.
            </span>
          </motion.h1>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.25 }} className="text-[16px] text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Engagement is not a metric—it's a pattern. Cognera reads the behavioral rhythm of every user and tells you which patterns predict long-term retention, and which signal an approaching churn event.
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

      {/* ── ENGAGEMENT CLASSIFICATION ── */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#AAFF00] mb-5 block">User Segmentation</span>
            <h2 className="font-bold text-white mb-5 leading-tight" style={{ fontSize: 'clamp(26px, 3.5vw, 40px)', letterSpacing: '-0.025em' }}>
              Know which users are<br />drifting before they leave.
            </h2>
            <p className="text-[15px] text-slate-400 leading-relaxed mb-8">
              Cognera automatically segments your user base by engagement pattern—not by demographic. Power users, active users, casual users, and at-risk users each get a distinct behavioral profile and a recommended treatment strategy.
            </p>
            <Link href="/get-started" className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#AAFF00] hover:opacity-80 transition-opacity">
              Explore segmentation <ArrowRight size={14} />
            </Link>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <div className="rounded-2xl border border-white/[0.08] bg-[#08101C] p-6" style={{ boxShadow: '0 30px 60px -15px rgba(0,0,0,0.6)' }}>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-[13px] font-bold text-white mb-1">Behavioral User Types</p>
                  <p className="text-[11px] font-mono text-slate-500">Automatically classified · Your product</p>
                </div>
              </div>
              <div className="space-y-5">
                {engagementLevels.map((level, i) => (
                  <div key={i} className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 rounded-xl border border-white/[0.05] bg-white/[0.02]">
                    <div className="flex gap-4">
                      <div className="w-2.5 h-2.5 rounded-full mt-1.5 shrink-0" style={{ background: level.color }} />
                      <div>
                        <p className="text-[13px] font-semibold text-white mb-1">{level.label}</p>
                        <p className="text-[12px] text-slate-500 leading-relaxed">{level.desc}</p>
                      </div>
                    </div>
                    <div className="sm:ml-auto w-full sm:w-16 h-1.5 bg-white/[0.06] rounded-full self-center overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: '100%' }}
                        transition={{ duration: 0.8, delay: i * 0.1 }}
                        viewport={{ once: true }}
                        className="h-full rounded-full"
                        style={{ background: level.color, opacity: 0.7 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-[11px] font-mono text-slate-600 mt-5 text-center">Connect your product to see real segment distribution</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── FEATURE GRID ── */}
      <section className="py-20 px-6 bg-[#050B14] border-t border-white/[0.05]">
        <div className="max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-14">
            <span className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#AAFF00] mb-4">Platform Capabilities</span>
            <h2 className="font-bold text-white" style={{ fontSize: 'clamp(26px, 3.5vw, 40px)', letterSpacing: '-0.025em' }}>
              Metrics to enhance engagement.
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

      {/* ── WHY IT MATTERS ── */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="font-bold text-white mb-4" style={{ fontSize: 'clamp(26px, 3.5vw, 40px)', letterSpacing: '-0.025em' }}>Why behavioral engagement matters.</h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Heart,
                title: "Detect Drift Early",
                desc: "Behavioral drift—shorter sessions, fewer features used, faster exits—appears weeks before a user churns. Cognera surfaces it automatically.",
              },
              {
                icon: TrendingUp,
                title: "Engineer Habit Loops",
                desc: "The behavioral events that precede daily active use are consistent and learnable. Cognera maps them so you can engineer them deliberately.",
              },
              {
                icon: AlertTriangle,
                title: "Act Before It's Too Late",
                desc: "Churn risk scores update continuously. Your team gets notified when a user's pattern crosses a risk threshold—not after they've already left.",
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
            <h2 className="font-bold text-white mb-4 leading-tight" style={{ fontSize: 'clamp(24px, 3.5vw, 40px)', letterSpacing: '-0.025em' }}>Keep the users you've worked hard to acquire.</h2>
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
