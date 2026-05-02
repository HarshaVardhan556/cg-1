"use client";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Smartphone, Shield, WifiOff, Fingerprint, ArrowRight,
  Activity, BarChart2, Clock, Users, Repeat, TrendingUp, Zap
} from "lucide-react";
import Link from "next/link";

const stats = [
  { value: "+34%", label: "Engaged Time" },
  { value: "-21%", label: "Switch Rate" },
  { value: "+47%", label: "Return Cohort" },
  { value: "< 50KB", label: "SDK Footprint" },
];

const features = [
  {
    icon: Fingerprint,
    title: "Gesture Mapping",
    desc: "Track swipes, pinches, and long-presses to understand UX friction on mobile. Surface which gestures precede abandonment.",
    badge: "Core",
  },
  {
    icon: Shield,
    title: "On-Device Hashing",
    desc: "All identities are salted and hashed directly on the device. Your servers only receive mathematical proofs—never raw signals.",
    badge: "Privacy",
  },
  {
    icon: WifiOff,
    title: "Offline Syncing",
    desc: "Intelligently caches behavioral data during poor coverage. Events are queued and synced when connectivity returns—zero data loss.",
    badge: "Core",
  },
  {
    icon: Smartphone,
    title: "Background Safe",
    desc: "Strictly adheres to Apple and Google background execution policies. Zero battery drain. No App Store rejection risk.",
    badge: "Trust",
  },
  {
    icon: Repeat,
    title: "Session Stitching",
    desc: "Connect behavioral patterns across sessions without tracking individuals. Understand intent cycles over days and weeks.",
    badge: "Smart",
  },
  {
    icon: Activity,
    title: "Screen Transition Intelligence",
    desc: "Map the full navigation graph. Discover which screen sequences lead to conversion and which lead to churn.",
    badge: "Core",
  },
];

const userTypes = [
  {
    type: "Stay Users",
    metric: "+18.4%",
    color: "#AAFF00",
    icon: Users,
    desc: "Loyal users who spend sustained, focused time in your app. Deep scroll depth, repeated feature interactions, and consistent session rhythms.",
    signals: ["Sustained Depth", "Repeated Actions", "Session Consistency"],
  },
  {
    type: "Switch Users",
    metric: "-7.1%",
    color: "#F59E0B",
    icon: Repeat,
    desc: "Users drifting to competitors. Cognera detects early signals—shorter sessions, specific screen exits—before churn becomes permanent.",
    signals: ["Quick Exits", "Drift Pattern", "Feature Avoidance"],
  },
  {
    type: "Return Users",
    metric: "+24.9%",
    color: "#10B981",
    icon: TrendingUp,
    desc: "Re-engaged users who return within 48 hours. Understanding what pulled them back is the most valuable retention signal you have.",
    signals: ["Re-engaged", "48h Window", "High Intent"],
  },
];

function PhoneMockup() {
  return (
    <div className="relative flex items-center justify-center" style={{ height: 520 }}>
      
      {/* Purple radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 75% 65% at 55% 55%, rgba(123,108,217,0.5) 0%, rgba(39,15,89,0.35) 45%, transparent 75%)',
          filter: 'blur(24px)',
        }}
      />

      {/* ── Back phone (Checkout screen) ── */}
      <div
        className="absolute"
        style={{
          width: 200,
          height: 400,
          left: '50%',
          top: '50%',
          transform: 'translate(-130%, -47%) rotate(-8deg)',
          zIndex: 1,
        }}
      >
        <div
          className="w-full h-full rounded-[36px] overflow-hidden relative"
          style={{
            background: '#1A1A1A',
            border: '2px solid rgba(255,255,255,0.12)',
            boxShadow: '0 32px 80px rgba(0,0,0,0.6), inset 0 0 0 1px rgba(255,255,255,0.06)',
          }}
        >
          {/* Notch */}
          <div
            className="absolute top-3 left-1/2 -translate-x-1/2 z-10"
            style={{ width: 80, height: 22, background: '#111', borderRadius: 12 }}
          />
          
          {/* Screen content */}
          <div className="absolute inset-0" style={{ background: '#111', paddingTop: 52 }}>
            <div className="px-5 mb-6 mt-4">
              <p style={{ fontSize: 20, fontWeight: 700, color: '#fff', marginBottom: 16 }}>Checkout</p>
              {['Subtotal', 'Shipping', 'Total'].map((label, i) => (
                <div key={label} className="flex justify-between items-center mb-3">
                  <span style={{ fontSize: 12, color: i === 2 ? '#fff' : 'rgba(255,255,255,0.45)', fontWeight: i === 2 ? 700 : 400 }}>
                    {label}
                  </span>
                  <div style={{ width: i === 2 ? 48 : 40, height: 8, borderRadius: 4, background: 'rgba(255,255,255,0.12)' }} />
                </div>
              ))}
            </div>

            <div style={{ height: 1, background: 'rgba(255,255,255,0.06)', margin: '0 20px 16px' }} />

            <div className="px-5 mb-3">
              <p style={{ fontSize: 9, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 10 }}>CARD</p>
              <div className="flex items-center gap-2">
                <div style={{ width: 32, height: 20, borderRadius: 4, background: 'rgba(255,255,255,0.1)' }} />
                <div style={{ flex: 1, height: 8, borderRadius: 4, background: 'rgba(255,255,255,0.08)' }} />
              </div>
              <div className="flex gap-2 mt-2">
                <div style={{ width: 40, height: 8, borderRadius: 4, background: 'rgba(255,255,255,0.06)' }} />
                <div style={{ width: 32, height: 8, borderRadius: 4, background: 'rgba(255,255,255,0.06)' }} />
              </div>
            </div>

            <div className="px-5 absolute bottom-8 left-0 right-0">
              <div style={{ height: 44, borderRadius: 22, background: 'linear-gradient(135deg, rgba(255,255,255,0.9), rgba(255,255,255,0.7))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: '#111' }}>Pay</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Front phone (Lock screen + Cognera notification) ── */}
      <div
        className="absolute"
        style={{
          width: 220,
          height: 440,
          left: '50%',
          top: '50%',
          transform: 'translate(-42%, -50%) rotate(5deg)',
          zIndex: 2,
        }}
      >
        <div
          className="w-full h-full rounded-[40px] overflow-hidden relative"
          style={{
            background: '#0D0D0D',
            border: '2px solid rgba(255,255,255,0.14)',
            boxShadow: '0 40px 100px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.06), inset 0 1px 0 rgba(255,255,255,0.08)',
          }}
        >
          {/* Dynamic island */}
          <div
            className="absolute top-3 left-1/2 -translate-x-1/2 z-10"
            style={{ width: 90, height: 26, background: '#000', borderRadius: 20, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 10px' }}
          >
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#1a1a1a' }} />
            <div style={{ width: 14, height: 14, borderRadius: '50%', background: '#1a1a1a' }} />
          </div>

          {/* Screen */}
          <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, #0A0A12 0%, #0D0D1A 100%)', paddingTop: 50 }}>
            
            {/* Status bar */}
            <div className="flex justify-between items-center px-6 mb-3">
              <span style={{ fontSize: 11, fontWeight: 600, color: '#fff' }}>9:41</span>
              <div style={{ width: 14, height: 8, border: '1.5px solid rgba(255,255,255,0.6)', borderRadius: 2, position: 'relative' }}>
                <div style={{ position: 'absolute', inset: 1.5, background: 'rgba(255,255,255,0.8)', borderRadius: 1 }} />
              </div>
            </div>

            <div className="flex justify-end px-6 mb-4">
              <span style={{ fontSize: 14, color: 'rgba(255,255,255,0.4)', letterSpacing: 2 }}>···</span>
            </div>

            {/* Cognera Notification */}
            <div className="px-4 mb-6">
              <div style={{ background: 'rgba(30,20,50,0.92)', border: '1px solid rgba(123,108,217,0.35)', borderRadius: 20, padding: '12px 14px', backdropFilter: 'blur(20px)', boxShadow: '0 8px 32px rgba(123,108,217,0.2)' }}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div style={{ width: 26, height: 26, borderRadius: 8, background: 'linear-gradient(135deg, #270F59, #7B6CD9)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <span style={{ fontSize: 11, fontWeight: 700, color: '#fff' }}>Cognera</span>
                  </div>
                  <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)' }}>now</span>
                </div>
                <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.8)', lineHeight: 1.4 }}>
                  Your saved item just dropped 20%. Tap to revisit.
                </p>
              </div>
            </div>

            {/* Time */}
            <div className="text-center mb-1">
              <p style={{ fontSize: 64, fontWeight: 300, color: '#fff', lineHeight: 1, letterSpacing: -2 }}>9:41</p>
            </div>
            <div className="text-center">
              <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.5)', fontWeight: 400 }}>Friday, March 14</p>
            </div>

            {/* Home indicator */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2" style={{ width: 100, height: 4, background: 'rgba(255,255,255,0.25)', borderRadius: 2 }} />
          </div>
        </div>

        {/* Side buttons */}
        <div style={{ position: 'absolute', right: -3, top: 100, width: 3, height: 60, background: 'rgba(255,255,255,0.12)', borderRadius: '0 2px 2px 0' }} />
        <div style={{ position: 'absolute', left: -3, top: 90, width: 3, height: 36, background: 'rgba(255,255,255,0.1)', borderRadius: '2px 0 0 2px' }} />
        <div style={{ position: 'absolute', left: -3, top: 136, width: 3, height: 36, background: 'rgba(255,255,255,0.1)', borderRadius: '2px 0 0 2px' }} />
      </div>

      {/* ── Third phone peek (right edge) ── */}
      <div
        className="absolute"
        style={{ width: 180, height: 360, left: '50%', top: '50%', transform: 'translate(42%, -45%) rotate(10deg)', zIndex: 0, opacity: 0.45 }}
      >
        <div className="w-full h-full rounded-[32px]" style={{ background: '#161616', border: '2px solid rgba(255,255,255,0.08)' }}>
          <div style={{ height: '100%', background: 'linear-gradient(180deg, #111 0%, #0D0D18 100%)', borderRadius: 30, padding: '48px 16px 16px' }}>
            <div style={{ width: '60%', height: 10, background: 'rgba(255,255,255,0.06)', borderRadius: 5, marginBottom: 12 }} />
            <div style={{ width: '80%', height: 8, background: 'rgba(255,255,255,0.04)', borderRadius: 4, marginBottom: 8 }} />
            <div style={{ width: '45%', height: 8, background: 'rgba(255,255,255,0.04)', borderRadius: 4 }} />
          </div>
        </div>
      </div>

    </div>
  )
}

export default function MobileAnalyticsPage() {
  return (
    <div className="bg-[#030A14] min-h-screen text-slate-100 overflow-x-hidden selection:bg-[#AAFF00]/30" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      <Navbar />

      {/* ── HERO ── */}
      <section className="relative pt-36 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(170,255,0,0.07)_0%,transparent_70%)] pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.1] pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)', backgroundSize: '56px 56px' }} />

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-[#AAFF00]/25 bg-[#AAFF00]/8 mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-[#AAFF00] animate-pulse" />
            <span className="text-[11px] font-mono font-bold text-[#AAFF00] tracking-[0.2em] uppercase">Mobile Analytics · Generally Available</span>
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.1 }} className="font-bold tracking-tight mb-6 leading-[1.08] text-white" style={{ fontSize: 'clamp(36px, 5.5vw, 68px)', letterSpacing: '-0.03em' }}>
            Understand how users engage,<br />
            <span style={{ background: 'linear-gradient(135deg, #AAFF00 0%, #10B981 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              switch, and return.
            </span>
          </motion.h1>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.25 }} className="text-[16px] text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Turn user behavior into clear decisions that improve retention. Cognera reads patterns across sessions, surfaces, and silence—and tells you what matters next. No PII. No cookies. Just signal.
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

      {/* ── STATS ── */}
      <section className="border-t border-b border-white/[0.06] bg-white/[0.015] px-6 py-10">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: i * 0.08 }} viewport={{ once: true }} className="text-center">
              <div className="text-3xl font-black text-white mb-1">{s.value}</div>
              <div className="text-[12px] font-mono text-slate-500 uppercase tracking-wider">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── THREE KINDS OF USERS ── */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-12">
            <span className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#AAFF00] mb-4 block">Behavioral Classification</span>
            <h2 className="font-bold text-white mb-3 leading-tight" style={{ fontSize: 'clamp(28px, 4vw, 46px)', letterSpacing: '-0.025em' }}>
              Three kinds of users.<br />
              <span className="text-slate-400" style={{ fontWeight: 400, fontSize: 'clamp(18px, 2.5vw, 28px)' }}>Cognera identifies all of them automatically.</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-5">
            {userTypes.map((u, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: i * 0.1 }} viewport={{ once: true }} className="p-6 rounded-2xl border border-white/[0.07] bg-white/[0.025] hover:bg-white/[0.04] transition-all">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${u.color}15`, border: `1px solid ${u.color}25` }}>
                    <u.icon size={18} style={{ color: u.color }} />
                  </div>
                  <span className="text-2xl font-black" style={{ color: u.color }}>{u.metric}</span>
                </div>
                <h3 className="text-[16px] font-bold text-white mb-3">{u.type}</h3>
                <p className="text-[13px] text-slate-400 leading-relaxed mb-5">{u.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {u.signals.map(s => (
                    <span key={s} className="text-[10px] font-mono px-2.5 py-1 rounded-full border" style={{ color: u.color, borderColor: `${u.color}30`, background: `${u.color}10` }}>{s}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── REAL-TIME FEED ── */}
      <section className="py-20 px-6 bg-[#050B14] border-t border-white/[0.05]">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#AAFF00] mb-5 block">Movement & Intent</span>
            <h2 className="font-bold text-white mb-5 leading-tight" style={{ fontSize: 'clamp(26px, 3.5vw, 40px)', letterSpacing: '-0.025em' }}>
              Trace the cadence<br />between screens.
            </h2>
            <p className="text-[15px] text-slate-400 leading-relaxed mb-6">
              Cognera doesn't just log screens—it reads the rhythm between them. The pause before a swipe. The hesitation before a button tap. The exit that happens too fast. These are the signals that reveal intent.
            </p>
            <div className="space-y-4">
              {[
                { label: "Repeated Actions", desc: "Signals deep engagement or confusing UX—Cognera tells you which." },
                { label: "Quick Exits", desc: "Detected within 3 seconds. Linked to specific screen elements." },
                { label: "Deep Engagement", desc: "3.2× more time on engaged surfaces vs. passive scrolling." },
              ].map((item, i) => (
                <div key={i} className="flex gap-3 p-4 rounded-xl border border-white/[0.06] bg-white/[0.02]">
                  <div className="w-5 h-5 rounded-full bg-[#AAFF00]/20 flex items-center justify-center mt-0.5 shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#AAFF00]" />
                  </div>
                  <div>
                    <p className="text-[13px] font-semibold text-white mb-1">{item.label}</p>
                    <p className="text-[12px] text-slate-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20, scale: 0.97 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center justify-center"
          >
            <PhoneMockup />
          </motion.div>
        </div>
      </section>

      {/* ── ENGAGEMENT SIGNALS ── */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
            <span className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#AAFF00] mb-4">Engagement Intelligence</span>
            <h2 className="font-bold text-white mb-4" style={{ fontSize: 'clamp(26px, 3.5vw, 40px)', letterSpacing: '-0.025em' }}>Measure intensity, not just frequency.</h2>
            <p className="text-slate-400 text-[15px] max-w-xl mx-auto leading-relaxed">Cognera measures how deeply users engage—not just whether they opened the app. Two key metrics change everything.</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 mb-14">
            {[
              {
                metric: "3.2×",
                label: "More time on engaged surfaces",
                desc: "Users in deep focus mode spend 3.2× longer on product features vs. passive browsing. Cognera surfaces which features drive this.",
                color: "#AAFF00",
              },
              {
                metric: "62%",
                label: "Of returns happen within 48h",
                desc: "Re-engagement follows predictable behavioral patterns. Identify the trigger that pulls users back and engineer it systematically.",
                color: "#10B981",
              },
            ].map((m, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: i * 0.1 }} viewport={{ once: true }} className="p-8 rounded-2xl border border-white/[0.07] bg-white/[0.025]">
                <div className="text-5xl font-black mb-3" style={{ color: m.color }}>{m.metric}</div>
                <p className="text-[16px] font-bold text-white mb-3">{m.label}</p>
                <p className="text-[14px] text-slate-400 leading-relaxed">{m.desc}</p>
              </motion.div>
            ))}
          </div>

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
              Start understanding your<br />users at the behavioral layer.
            </h2>
            <p className="text-slate-400 text-[15px] mb-8 leading-relaxed">14-day free trial. No credit card required. SDK integrated in under 10 minutes.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center px-4 sm:px-0">
              <Link href="/get-started" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-bold text-[13px] uppercase tracking-wider transition-all hover:opacity-90 active:scale-95" style={{ background: '#AAFF00', color: '#030A14' }}>
                Start Free Trial <ArrowRight size={15} />
              </Link>
              <Link href="/company/contact" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-[13px] border border-white/15 text-white/70 hover:text-white hover:bg-white/5 transition-all">
                View Documentation
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
