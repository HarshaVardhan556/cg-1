"use client";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Video, Shield, Search, MousePointerClick, ArrowRight,
  Play, Clock, Filter, Eye, Layers
} from "lucide-react";
import Link from "next/link";

const features = [
  {
    icon: Play,
    title: "Anonymized Playback",
    desc: "Watch reconstructed sessions without ever capturing screenshots or recording video. Every replay is synthesized from behavioral events—PII-free by construction.",
    badge: "Privacy-Safe",
  },
  {
    icon: Search,
    title: "Rage Click Detection",
    desc: "Automatically surface sessions containing frustration signals: rapid repeated clicks, erratic mouse movement, or abrupt exits after key interactions.",
    badge: "Smart",
  },
  {
    icon: MousePointerClick,
    title: "Interaction Highlights",
    desc: "Jump directly to the moments that matter. Cognera tags sessions with key events—clicks, form interactions, page exits—so you don't waste time scrubbing.",
    badge: "Core",
  },
  {
    icon: Filter,
    title: "Segment Filtering",
    desc: "Filter session library by behavior type, device, session depth, or custom segment. Find exactly the cohort you need to understand.",
    badge: "Pro",
  },
  {
    icon: Clock,
    title: "Session Timeline",
    desc: "A visual timeline of every behavioral event in the session. See the full narrative from entry to exit in a single scrollable interface.",
    badge: "Core",
  },
  {
    icon: Layers,
    title: "Funnel Integration",
    desc: "Link session replays directly to funnel drop-off points. Click any step in your funnel, watch the sessions where users didn't convert.",
    badge: "Pro",
  },
];

const howItWorks = [
  {
    icon: Shield,
    title: "No screenshots ever captured",
    desc: "Sessions are reconstructed from event logs—not video or image data. PII cannot enter the pipeline by design.",
  },
  {
    icon: Eye,
    title: "No keystrokes recorded",
    desc: "Form fields and input events are masked by default at the SDK level. What users type never leaves their device.",
  },
  {
    icon: MousePointerClick,
    title: "Event-level precision",
    desc: "Every click, scroll, and hover is logged as a discrete, anonymous behavioral event. Replay is reconstructed from this signal stream.",
  },
];

export default function SessionReplayPage() {
  return (
    <div className="bg-[#030A14] min-h-screen text-slate-100 overflow-x-hidden selection:bg-[#AAFF00]/30" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      <Navbar />

      {/* ── HERO ── */}
      <section className="relative pt-36 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(170,255,0,0.07)_0%,transparent_70%)] pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.1] pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)', backgroundSize: '56px 56px' }} />

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-[#AAFF00]/25 bg-[#AAFF00]/8 mb-8">
            <Video className="w-3.5 h-3.5 text-[#AAFF00]" />
            <span className="text-[11px] font-mono font-bold text-[#AAFF00] tracking-[0.2em] uppercase">Session Replay · Privacy-Safe</span>
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.1 }} className="font-bold tracking-tight mb-6 leading-[1.08] text-white" style={{ fontSize: 'clamp(36px, 5.5vw, 68px)', letterSpacing: '-0.03em' }}>
            See exactly what users did.<br />
            <span style={{ background: 'linear-gradient(135deg, #AAFF00 0%, #10B981 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Without violating their privacy.
            </span>
          </motion.h1>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.25 }} className="text-[16px] text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Privacy-safe session reconstructions that let you understand user behavior without capturing screenshots or recording PII. Built from behavioral events, not video footage.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.35 }} className="flex flex-col sm:flex-row items-center justify-center gap-4 px-4 sm:px-0">
            <Link href="/get-started" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl font-bold text-[13px] uppercase tracking-wider transition-all hover:opacity-90 active:scale-95" style={{ background: '#AAFF00', color: '#030A14' }}>
              Start Free Trial <ArrowRight size={15} />
            </Link>
            <Link href="/company/contact" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl font-semibold text-[13px] border border-white/15 text-white/70 hover:text-white hover:bg-white/5 transition-all">
              View Documentation
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-20 px-6 bg-[#050B14] border-t border-white/[0.05]">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#AAFF00] mb-5 block">How It Works</span>
            <h2 className="font-bold text-white mb-5 leading-tight" style={{ fontSize: 'clamp(26px, 3.5vw, 40px)', letterSpacing: '-0.025em' }}>
              Replay sessions.<br />Not screen recordings.
            </h2>
            <p className="text-[15px] text-slate-400 leading-relaxed mb-8">
              Traditional session replay tools capture screenshots, keystrokes, and sometimes PII. Cognera works differently. We reconstruct sessions from discrete behavioral events—giving you the same investigative power without any of the privacy risk.
            </p>
            <div className="space-y-4">
              {howItWorks.map((item, i) => (
                <div key={i} className="flex gap-4 p-4 rounded-xl border border-white/[0.06] bg-white/[0.02]">
                  <div className="w-9 h-9 rounded-xl bg-[#AAFF00]/10 flex items-center justify-center shrink-0">
                    <item.icon size={16} className="text-[#AAFF00]" />
                  </div>
                  <div>
                    <p className="text-[13px] font-semibold text-white mb-1">{item.title}</p>
                    <p className="text-[12px] text-slate-500 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Session replay mockup — visual only, no fake metrics */}
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <div className="rounded-2xl border border-white/[0.08] bg-[#08101C] overflow-hidden" style={{ boxShadow: '0 30px 60px -15px rgba(0,0,0,0.7), 0 0 0 1px rgba(170,255,0,0.06)' }}>
              <div className="h-10 bg-[#060D14] border-b border-white/[0.04] flex items-center justify-between px-4">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
                </div>
                <span className="text-[10px] font-mono text-slate-600">Session · Reconstructed from Events</span>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#AAFF00]" />
                  <span className="text-[10px] font-mono text-slate-500">Playback</span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-6 p-3 rounded-xl bg-white/[0.03] border border-white/[0.05]">
                  <div className="w-8 h-8 rounded-lg bg-[#AAFF00]/10 flex items-center justify-center">
                    <Play size={14} className="text-[#AAFF00]" />
                  </div>
                  <div className="flex-1">
                    <div className="h-1 bg-white/[0.08] rounded-full">
                      <motion.div initial={{ width: 0 }} whileInView={{ width: '42%' }} transition={{ duration: 1.5 }} viewport={{ once: true }} className="h-full rounded-full bg-[#AAFF00]" />
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-slate-500">In Progress</span>
                </div>

                <div className="space-y-2 text-[12px]">
                  {[
                    { event: "Page load · Hero section entered viewport", type: "scroll" },
                    { event: "CTA hover · Extended dwell time detected", type: "hover" },
                    { event: "Feature grid scrolled · Partial visibility", type: "scroll" },
                    { event: "Rage click detected · Pricing button", type: "rage", highlight: true },
                    { event: "Session exit · Navigation back", type: "exit" },
                  ].map((ev, i) => (
                    <div key={i} className={`flex items-center gap-3 p-3 rounded-lg ${ev.highlight ? 'border border-red-500/30 bg-red-500/5' : 'border border-white/[0.04] bg-white/[0.02] overflow-hidden'}`}>
                      <div className={`w-1.5 h-1.5 rounded-full shrink-0 ${ev.highlight ? 'bg-red-400' : 'bg-slate-600'}`} />
                      <span className={`text-[12px] truncate ${ev.highlight ? 'text-red-400' : 'text-slate-400'}`}>{ev.event}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── FEATURE GRID ── */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-14">
            <span className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#AAFF00] mb-4">Platform Capabilities</span>
            <h2 className="font-bold text-white" style={{ fontSize: 'clamp(26px, 3.5vw, 40px)', letterSpacing: '-0.025em' }}>
              Investigate sessions. Diagnose friction.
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

      {/* ── CTA ── */}
      <section className="py-20 px-6 bg-[#050B14] border-t border-white/[0.05]">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
            <h2 className="font-bold text-white mb-4 leading-tight" style={{ fontSize: 'clamp(24px, 3.5vw, 40px)', letterSpacing: '-0.025em' }}>
              Stop guessing why users leave.<br />Watch it happen.
            </h2>
            <p className="text-slate-400 text-[15px] mb-8 leading-relaxed">14-day free trial. No credit card. Instant SDK integration.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center px-4 sm:px-0">
              <Link href="/get-started" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-bold text-[13px] uppercase tracking-wider transition-all hover:opacity-90 active:scale-95" style={{ background: '#AAFF00', color: '#030A14' }}>
                Start Free Trial <ArrowRight size={15} />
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
