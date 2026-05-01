"use client";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Smartphone, Shield, WifiOff, Fingerprint, ArrowRight,
  Activity, BarChart2, Clock, Users, Repeat, TrendingUp, Zap
} from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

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

// Real-time feed simulation component
function RealtimeFeed() {
  const [items, setItems] = useState([
    { user: "@user_4821", action: "Deep scroll — Product screen", depth: 89, platform: "iOS" },
    { user: "@user_3197", action: "Session start — Onboarding", depth: 45, platform: "Android" },
    { user: "@user_9034", action: "Feature interaction — Dashboard", depth: 72, platform: "iOS" },
    { user: "@user_6612", action: "Screen exit — Settings", depth: 28, platform: "Android" },
    { user: "@user_1188", action: "Re-engagement — Push tap", depth: 95, platform: "iOS" },
  ]);
  const k = useRef(1000);

  useEffect(() => {
    const id = setInterval(() => {
      k.current++;
      const platforms = ["iOS", "Android"];
      const actions = [
        "Deep scroll — Home screen",
        "Feature interaction — Analytics",
        "Session start — Return visit",
        "Quick exit — Checkout",
        "Long-press — Share action",
      ];
      setItems(prev => [
        {
          user: `@user_${k.current}`,
          action: actions[Math.floor(Math.random() * actions.length)],
          depth: Math.floor(Math.random() * 60) + 40,
          platform: platforms[Math.floor(Math.random() * 2)],
        },
        ...prev.slice(0, 4),
      ]);
    }, 2000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="rounded-2xl border border-white/[0.08] bg-[#08101C] overflow-hidden shadow-2xl">
      <div className="h-10 bg-[#060D14] border-b border-white/[0.04] flex items-center justify-between px-4">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
        </div>
        <span className="text-[10px] font-mono text-slate-600">analytics.cognera.io / mobile / realtime</span>
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#AAFF00] animate-pulse" />
          <span className="text-[10px] font-mono text-slate-500">Streaming</span>
        </div>
      </div>

      <div className="px-4 py-3 border-b border-white/[0.04] flex items-center justify-between">
        <span className="text-[11px] font-mono text-[#AAFF00] uppercase tracking-widest flex items-center gap-2">
          <span className="w-1 h-1 rounded-full bg-[#AAFF00] animate-pulse" />
          Real-time Session Stream
        </span>
        <span className="text-[10px] font-mono text-slate-500">183 events / min</span>
      </div>

      {items.map((item, i) => (
        <div key={i} className="px-4 py-3 border-b border-white/[0.03] flex flex-col sm:grid sm:gap-3 transition-all sm:items-center sm:grid-cols-[120px_1fr_60px_60px]" style={{ opacity: 1 - i * 0.16, animation: i === 0 ? 'slideDown 0.3s ease' : 'none' }}>
          <div className="flex items-center justify-between sm:contents">
            <span className="text-[12px] font-mono text-[#AAFF00]">{item.user}</span>
            <span className="text-[10px] font-mono text-slate-600 sm:text-right sm:order-last">{item.platform}</span>
          </div>
          <div className="flex items-center justify-between sm:contents mt-1 sm:mt-0">
            <span className="text-[12px] text-slate-400 truncate flex-1">{item.action}</span>
            <div className="flex items-center gap-1 sm:w-auto w-24">
              <div className="h-1 flex-1 bg-white/[0.06] rounded-full overflow-hidden">
                <div className="h-full rounded-full bg-[#AAFF00]" style={{ width: `${item.depth}%` }} />
              </div>
              <span className="text-[10px] font-mono text-[#AAFF00] w-7 text-right">{item.depth}%</span>
            </div>
          </div>
        </div>
      ))}

      <style>{`@keyframes slideDown { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: translateY(0); } }`}</style>
    </div>
  );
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
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <RealtimeFeed />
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
