"use client";

import { useId, useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Lock, Zap, Shield, Radio } from "lucide-react";

function NavbarBrand({ compact }: { compact?: boolean }) {
  return (
    <div className={`flex items-center shrink-0 ${compact ? "gap-1.5" : "gap-2"}`}>
      <img
        src="/logo.png"
        alt="Cognera logo"
        className={`object-contain ${compact ? "w-6 h-6" : "w-7 h-7"}`}
        width={28}
        height={28}
      />
      <span className={`font-bold tracking-tight text-white ${compact ? "text-[10px]" : "text-xs"}`}>
        Cognera
      </span>
    </div>
  );
}

const SHIELD_PATH =
  "M50 5L10 20v35c0 25 16.7 48.3 40 55 23.3-6.7 40-30 40-55V20L50 5z";

function ShieldWithSpark({ gradId }: { gradId: string }) {
  const glowFilterId = `${gradId}-sparkGlow`;
  const sparkStrokeId = `${gradId}-sparkStroke`;

  return (
    <div
      className="pointer-events-none absolute left-1/2 -translate-x-1/2 -translate-y-1/2 select-none z-0"
      style={{
        top: "80%",
        width: "min(55vw, 320px)",
        opacity: 0.28,
      }}
      aria-hidden
    >
      <svg
        viewBox="0 0 100 120"
        className="w-full h-auto"
        style={{ overflow: "visible" }}
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#10B981" />
            <stop offset="55%" stopColor="#7B6CD9" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>

          <filter id={glowFilterId} x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="2" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" result="combined" />
            <feGaussianBlur in="combined" stdDeviation="0.8" result="softBlur" />
            <feMerge>
              <feMergeNode in="softBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <linearGradient id={sparkStrokeId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(255,255,255,0)" />
            <stop offset="40%" stopColor="rgba(255,255,255,0.9)" />
            <stop offset="52%" stopColor="#34D399" />
            <stop offset="70%" stopColor="#A78BFA" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>
        </defs>

        <motion.path
          d={SHIELD_PATH}
          fill={`url(#${gradId})`}
          animate={{ scale: [1, 1.012, 1], opacity: [0.85, 1, 0.85] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "50px 60px" }}
        />

        <path
          d={SHIELD_PATH}
          fill="none"
          stroke="rgba(255,255,255,0.15)"
          strokeWidth="0.6"
        />

        <motion.path
          d={SHIELD_PATH}
          pathLength={100}
          fill="none"
          stroke={`url(#${sparkStrokeId})`}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="5 95"
          filter={`url(#${glowFilterId})`}
          initial={{ strokeDashoffset: 0 }}
          animate={{ strokeDashoffset: -100 }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "linear" }}
        />

        <motion.path
          d={SHIELD_PATH}
          pathLength={100}
          fill="none"
          stroke="rgba(52,211,153,0.4)"
          strokeWidth="1"
          strokeLinecap="round"
          strokeDasharray="2 98"
          initial={{ strokeDashoffset: 0 }}
          animate={{ strokeDashoffset: -100 }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "linear", delay: 0.12 }}
        />
      </svg>
    </div>
  );
}

function DeviceMockupBox() {
  return (
    <div className="relative w-full max-w-full sm:max-w-lg mx-auto lg:mx-0 lg:ml-auto">
      <div className="absolute -inset-8 rounded-[2.85rem] bg-gradient-to-br from-emerald-400/22 via-violet-500/16 to-emerald-500/10 blur-3xl pointer-events-none" />

      <div
        className="relative rounded-2xl ring-2 ring-white/20 shadow-[0_0_0_1px_rgba(16,185,129,0.22)]"
        style={{
          background: "linear-gradient(145deg, rgba(71,85,105,0.5) 0%, rgba(15,23,42,0.93) 42%, rgba(2,6,23,0.97) 100%)",
          border: "1px solid rgba(255,255,255,0.26)",
          backdropFilter: "blur(28px)",
          WebkitBackdropFilter: "blur(28px)",
          padding: "28px 24px 24px",
          boxShadow: "0 0 0 1px rgba(16,185,129,0.18), 0 0 48px -10px rgba(16,185,129,0.16), 0 40px 80px -20px rgba(0,0,0,0.78)",
        }}
      >
        <div
          className="absolute inset-0 rounded-2xl pointer-events-none overflow-hidden opacity-90"
          style={{
            backgroundImage: "linear-gradient(rgba(16,185,129,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(123,108,217,0.08) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
            maskImage: "radial-gradient(ellipse 85% 70% at 50% 30%, black 0%, transparent 72%)",
            WebkitMaskImage: "radial-gradient(ellipse 85% 70% at 50% 30%, black 0%, transparent 72%)",
          }}
        />
        <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-emerald-300/45 to-transparent rounded-full" />

        <div className="relative flex items-end justify-center min-h-[228px] sm:min-h-[248px] pt-2 pb-1">
          <motion.div
            className="relative z-[1] shrink-0"
            style={{ marginRight: "-3.35rem" }}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: "easeOut", delay: 0.12 }}
          >
            <div style={{ width: 200, borderRadius: "10px 10px 0 0", border: "1.5px solid rgba(255,255,255,0.18)", background: "#020817", overflow: "hidden", boxShadow: "0 22px 44px -10px rgba(0,0,0,0.85), 0 0 0 1px rgba(123,108,217,0.2)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 4, padding: "6px 8px", background: "rgba(15,23,42,0.98)", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                {["#ff5f57", "#ffbd2e", "#28ca41"].map((c, i) => (
                  <div key={i} style={{ width: 6, height: 6, borderRadius: "50%", background: c }} />
                ))}
                <div style={{ flex: 1, margin: "0 6px", height: 14, borderRadius: 4, background: "rgba(30,41,59,0.9)", border: "1px solid rgba(255,255,255,0.06)", display: "flex", alignItems: "center", paddingLeft: 6 }}>
                  <span style={{ color: "rgba(167,139,250,0.5)", fontSize: 5, fontFamily: "monospace" }}>cognera.app</span>
                </div>
              </div>
              <div style={{ padding: "8px 8px 6px", height: 110, background: "linear-gradient(180deg, #010D26 0%, #020817 100%)" }}>
                <div style={{ height: 28, borderRadius: 6, border: "1px solid rgba(255,255,255,0.08)", background: "linear-gradient(180deg, rgba(39,15,89,0.9) 0%, rgba(15,23,42,0.95) 100%)", display: "flex", alignItems: "center", paddingLeft: 8 }}>
                  <NavbarBrand />
                </div>
                <div style={{ marginTop: 6, height: "calc(100% - 34px)", borderRadius: 4, border: "1px solid rgba(255,255,255,0.05)", background: "rgba(15,23,42,0.4)" }} />
              </div>
            </div>
            <div style={{ height: 6, background: "rgba(15,23,42,0.9)", borderLeft: "1.5px solid rgba(255,255,255,0.1)", borderRight: "1.5px solid rgba(255,255,255,0.1)" }} />
            <div style={{ width: 220, marginLeft: -10, height: 5, background: "rgba(15,23,42,0.9)", borderRadius: "0 0 6px 6px", border: "1.5px solid rgba(255,255,255,0.12)", borderTop: "none" }} />
          </motion.div>

          <motion.div
            className="relative z-[3] shrink-0 -translate-y-1"
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: "easeOut", delay: 0.22 }}
          >
            <div style={{ width: 88, height: 172, borderRadius: 20, border: "1.5px solid rgba(255,255,255,0.2)", background: "#020817", overflow: "hidden", position: "relative", boxShadow: "0 22px 44px -10px rgba(0,0,0,0.85), 0 0 0 1px rgba(16,185,129,0.18)" }}>
              <div style={{ position: "absolute", top: 8, left: "50%", transform: "translateX(-50%)", width: 28, height: 4, background: "rgba(30,41,59,0.9)", borderRadius: 99, zIndex: 10 }} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, #0f172a 0%, #010D26 50%, #020817 100%)", display: "flex", flexDirection: "column", paddingTop: 22, padding: "22px 6px 8px" }}>
                <div style={{ borderRadius: 8, padding: "5px 6px", display: "flex", alignItems: "center", gap: 4, border: "1px solid rgba(255,255,255,0.08)", background: "linear-gradient(180deg, rgba(39,15,89,0.9) 0%, rgba(15,23,42,0.95) 100%)" }}>
                  <NavbarBrand compact />
                </div>
                <div style={{ marginTop: 6, flex: 1, borderRadius: 6, border: "1px solid rgba(255,255,255,0.05)", background: "rgba(15,23,42,0.4)" }} />
              </div>
              <div style={{ position: "absolute", bottom: 6, left: "50%", transform: "translateX(-50%)", width: 32, height: 2, background: "rgba(255,255,255,0.2)", borderRadius: 99 }} />
            </div>
          </motion.div>
        </div>

        <motion.div
          className="relative z-10 flex flex-col items-center gap-1.5 mt-5"
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 20px", borderRadius: 10, border: "1px solid rgba(255,255,255,0.1)", background: "rgba(30,41,59,0.7)", backdropFilter: "blur(12px)" }}>
            <img src="/logo.png" alt="Cognera" style={{ width: 22, height: 22, objectFit: "contain" }} />
            <span style={{ color: "white", fontWeight: 700, fontSize: 13, letterSpacing: "-0.01em" }}>Cognera</span>
          </div>
          <p className="text-[10px] font-mono text-emerald-400/60 uppercase tracking-widest">Privacy-first SDK</p>
        </motion.div>
      </div>

      <motion.div
        className="mt-4 flex items-center gap-3 rounded-xl px-4 py-3"
        style={{ border: "1px solid rgba(16,185,129,0.2)", background: "rgba(30,41,59,0.8)", boxShadow: "0 8px 32px -8px rgba(0,0,0,0.4)" }}
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.45 }}
      >
        <div style={{ width: 36, height: 36, borderRadius: "50%", background: "rgba(16,185,129,0.12)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 0 1px rgba(16,185,129,0.25)", flexShrink: 0 }}>
          <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#10b981" }} />
        </div>
        <div>
          <p className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Privacy first</p>
          <p className="text-sm font-semibold text-slate-100">Built for regulated environments</p>
        </div>
      </motion.div>
    </div>
  );
}

function CertCard({ title, number, issued, issuer, description, delay }: {
  title: string; number: string; issued: string; issuer: string; description: string; delay: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay }}
      className="relative rounded-2xl overflow-hidden border border-emerald-500/25 backdrop-blur-md p-6 sm:p-7 group hover:border-emerald-400/35 transition-colors duration-300 ring-1 ring-white/[0.07]"
      style={{ background: "rgba(15,23,42,0.85)" }}
    >
      {/* Grid pattern — fades from top down */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "linear-gradient(rgba(16,185,129,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(123,108,217,0.1) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
          maskImage: "linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.4) 35%, transparent 70%)",
          WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.4) 35%, transparent 70%)",
        }}
      />
      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 110% 75% at 50% 0%, rgba(16,185,129,0.07), transparent 58%), radial-gradient(ellipse 80% 55% at 100% 100%, rgba(123,108,217,0.05), transparent 55%)",
        }}
      />
      {/* Hover glow */}
      <div className="absolute top-0 left-0 w-44 h-44 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none group-hover:bg-amber-500/5 transition-colors duration-500" />

      <div className="relative z-10">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <h3 className="text-slate-50 text-lg font-semibold tracking-tight" style={{ fontFamily: "var(--font-jakarta)" }}>{title}</h3>
            <p className="font-mono text-violet-300/90 text-xs mt-1">{number}</p>
          </div>
          <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
            <svg viewBox="0 0 20 20" className="w-4 h-4 fill-emerald-400">
              <path d="M10 1L12.4 6.2L18 7.1L14 11L15 16.6L10 14L5 16.6L6 11L2 7.1L7.6 6.2Z" />
            </svg>
          </div>
        </div>
        <div className="space-y-2 mb-4 text-sm">
          <div className="flex gap-2">
            <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500 w-14 shrink-0">Issued</span>
            <span className="text-slate-200/90">{issued}</span>
          </div>
          <div className="flex gap-2">
            <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500 w-14 shrink-0">By</span>
            <span className="text-slate-300/90 text-xs leading-relaxed">{issuer}</span>
          </div>
        </div>
        <p className="text-slate-400 text-sm leading-relaxed border-t border-white/10 pt-4">{description}</p>
      </div>
    </motion.div>
  );
}

const LEADERS = [
  {
    initials: "SR",
    name: "Dr. S. Ravi Kumar",
    role: "Founder & Managing Director",
    company: "Cognera Data Labs Pvt Ltd",
    preview: "Dr. S. Ravi Kumar is the Founder and Managing Director of Cognera Data Labs Pvt Ltd, a DeepTech company building privacy-first behavioral analytics infrastructure for regulated digital environments.",
    full: "With a Ph.D. in Finance and over 15 years of academic and applied research experience, Dr. Ravi Kumar specializes in quantitative modeling, time series analysis, and uncertainty measurement. His work in dynamic systems and behavioral modeling forms the analytical backbone of Cognera\u2019s core architecture.\n\nHe founded Cognera to solve a structural gap in modern analytics: enabling organizations to understand user engagement and behavioral flow without relying on invasive tracking or personally identifiable data. Under his leadership, the company is developing SDK-based behavioral intelligence systems that measure attention patterns, usage transitions, and engagement dynamics in a compliance-aligned framework.\n\nDr. Ravi Kumar leads product strategy, modeling architecture, and long-term infrastructure design. His focus is on building scalable, privacy-by-design analytics systems that meet the operational requirements of enterprise, healthcare, and compliance-sensitive digital platforms.\n\nHis vision is to establish a trusted behavioral intelligence layer that enables responsible measurement while maintaining strict regulatory and ethical boundaries.",
    delay: 0,
  },
  {
    initials: "RB",
    name: "Dr. Radhakrishna Bhimavarapu",
    role: "Executive Director",
    company: "Cognera Data Labs Private Limited",
    preview: "Dr. Radhakrishna Bhimavarapu is a research-driven professional with a strong orientation toward analytics, data governance, and strategic decision-making. With a background that blends academic rigor and applied business insight, he brings a structured, evidence-based approach to problem solving.",
    full: "As Executive Director of Cognera Data Labs Private Limited, he focuses on building scalable analytical frameworks that translate raw data into actionable intelligence. His vision for the company is the design of robust dashboards that not only support real-time performance monitoring but also align with evolving regulatory expectations and ethical standards in data management. By integrating research methodologies with practical analytics, he promotes transparency, accuracy, and responsible data usage across organizational processes.\n\nRadhakrishna\u2019s strengths lie in analytical modeling, research synthesis, and strategic oversight, enabling him to bridge the gap between technical teams and leadership stakeholders. His commitment to governance, compliance, and ethical data practices positions Cognera Data Labs to develop trustworthy, insight-driven solutions while maintaining long-term credibility in a rapidly evolving digital ecosystem.",
    delay: 0.12,
  },
];

function LeaderCard({ initials, name, role, company, preview, full, delay }: {
  initials: string; name: string; role: string; company: string; preview: string; full: string; delay: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay }}
      className="relative rounded-2xl border border-white/10 bg-slate-900/50 backdrop-blur-sm p-8 group hover:border-emerald-500/20 transition-colors duration-300 overflow-hidden"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-500/35 to-transparent" />
      <div className="absolute -top-10 -right-10 w-44 h-44 bg-violet-500/5 rounded-full blur-3xl group-hover:bg-emerald-500/5 transition-colors duration-500 pointer-events-none" />

      <div className="relative z-10">
        <div className="mb-6">
          <h3 className="text-slate-50 text-xl font-semibold" style={{ fontFamily: "var(--font-jakarta)" }}>{name}</h3>
        </div>

        <div className="space-y-2 mb-6">
          <div className="flex gap-3">
            <span className="font-mono text-[10px] uppercase tracking-widest text-slate-500 w-16 pt-0.5 shrink-0">Role</span>
            <span className="text-emerald-400/90 font-semibold text-sm">{role}</span>
          </div>
          <div className="flex gap-3">
            <span className="font-mono text-[10px] uppercase tracking-widest text-slate-500 w-16 pt-0.5 shrink-0">Company</span>
            <span className="text-slate-300 text-sm">{company}</span>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6">
          <p className="text-slate-400 text-sm leading-relaxed">{preview}</p>
          <AnimatePresence initial={false}>
            {expanded && (
              <motion.div
                key="expanded"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="pt-4 space-y-3">
                  {full.split("\n\n").map((para, i) => (
                    <p key={i} className="text-slate-400 text-sm leading-relaxed">{para}</p>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <button
            onClick={() => setExpanded(!expanded)}
            className="mt-4 inline-flex items-center gap-1.5 text-emerald-400 text-xs font-mono uppercase tracking-wider hover:text-emerald-300 transition-colors"
          >
            {expanded ? "Show less" : "Read more"}
            <motion.span animate={{ rotate: expanded ? 180 : 0 }} transition={{ duration: 0.3 }} className="inline-block">↓</motion.span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}

function Pill({ icon, label }: { icon?: React.ReactNode; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono border border-emerald-500/25 text-emerald-300/95 bg-emerald-500/5">
      {icon && <span aria-hidden className="flex items-center">{icon}</span>}
      {label}
    </span>
  );
}

export default function AboutSection() {
  const heroRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true });
  const shieldGradId = "heroShieldGrad" + useId().replace(/:/g, "");

  return (
    <div className="flex flex-col min-h-screen bg-[#0b1424]">
      <Navbar />
      <main className="flex-grow text-slate-100 bg-gradient-to-b from-[#0b1424] via-[#0F172A] to-[#0F172A]">

      {/* ── HERO ── */}
      <section
        ref={heroRef}
        className="relative pt-36 pb-20 md:pb-28 px-6 overflow-hidden border-b border-white/[0.06]"
      >
        <div className="absolute inset-0 pointer-events-none opacity-90" style={{ background: "linear-gradient(180deg, rgba(16,185,129,0.04) 0%, transparent 35%), radial-gradient(ellipse 70% 45% at 50% -10%, rgba(123,108,217,0.08), transparent 60%)" }} />
        <div className="absolute inset-0 dark-grid opacity-[0.32] pointer-events-none" />
        <div className="absolute inset-0 hero-gradient-overlay pointer-events-none opacity-90" />
        <div className="absolute inset-0 noise-overlay pointer-events-none" />
        <motion.div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[480px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(ellipse, rgba(16,185,129,0.12) 0%, rgba(123,108,217,0.08) 35%, transparent 68%)" }}
          animate={{ opacity: [0.75, 1, 0.75] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="relative z-10 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="flex justify-center mb-8"
          >
            <div className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/5">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-mono text-emerald-300/95 text-xs uppercase tracking-widest">About Cognera Data Labs</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="relative text-center mb-8"
            style={{ isolation: "isolate" }}
          >
            <ShieldWithSpark gradId={shieldGradId} />
            <h1
              className="relative z-10 font-bold text-slate-50 py-4"
              style={{
                fontFamily: "var(--font-jakarta)", fontSize: "clamp(28px, 5.8vw, 64px)",
                letterSpacing: "-0.03em",
                lineHeight: 1.12,
              }}
            >
              Building the future of{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #00E87A 0%, #AAFF00 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                privacy-first
              </span>
              <br />
              <span className="text-slate-100">behavioural intelligence</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="text-center font-mono text-slate-400/80 text-base max-w-2xl mx-auto mb-10 leading-relaxed"
            style={{ letterSpacing: "0.01em" }}
          >
            Enabling organisations to understand engagement without compromising user privacy. Analytics built on trust — powered by our SDK-based, zero-PII architecture.
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={heroInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.55, delay: 0.32 }}
            className="flex flex-wrap justify-center gap-2"
          >
            <Pill icon={<Lock size={12} />} label="Privacy by design" />
            <Pill icon={<Zap size={12} />} label="SDK-based architecture" />
            <Pill icon={<Shield size={12} />} label="Zero PII collection" />
            <Pill icon={<Radio size={12} />} label="Real-time analytics" />
          </motion.div>
        </div>
      </section>

      {/* ── INITIATIVE SECTION ── */}
      <section
        className="relative py-24 md:py-28 px-6 overflow-hidden border-y border-emerald-500/[0.09]"
        style={{ background: "linear-gradient(168deg, #061a2e 0%, #0b2440 38%, #071a2f 100%)" }}
      >
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 65% 48% at 12% 18%, rgba(16,185,129,0.1), transparent), radial-gradient(ellipse 55% 42% at 92% 78%, rgba(123,108,217,0.11), transparent)" }} />
        <div className="absolute inset-0 dot-matrix opacity-[0.14] pointer-events-none" />
        <div className="absolute inset-0 dark-grid opacity-[0.12] pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-14 lg:gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.65 }} className="order-1">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/25 bg-emerald-500/10 mb-4">
                <span className="font-mono text-emerald-300/95 text-xs uppercase tracking-widest">The Cognera initiative</span>
              </div>
              <h2
                className="font-bold text-slate-50 mb-6 tracking-tight"
                style={{ fontFamily: "var(--font-jakarta)", fontSize: "clamp(22px, 3.5vw, 36px)", letterSpacing: "-0.025em", lineHeight: 1.15 }}
              >
                Solving the structural gap in modern analytics
              </h2>
              <div className="space-y-4 text-slate-400 text-base leading-relaxed">
                <p>Cognera Data Labs is a DeepTech initiative dedicated to solving a structural gap in modern analytics: enabling organisations to understand user engagement and behavioural flow without relying on invasive tracking or personally identifiable data.</p>
                <p>Our <span className="text-violet-400 font-semibold">SDK-based architecture</span> integrates directly into your existing stack — web, mobile, or server-side — collecting behavioural signals at the edge without ever touching PII. Every data point is anonymised at source, making compliance effortless and trust a first-class feature.</p>
                <p>Our mission is to build a trusted behavioural intelligence layer that enables responsible measurement while maintaining strict regulatory and ethical boundaries. We believe that deep insights and user privacy should not be mutually exclusive.</p>
              </div>
              <div className="grid grid-cols-3 gap-3 sm:gap-4 mt-9">
                {[{ value: "SDK", label: "Based architecture" }, { value: "Zero", label: "PII collection" }, { value: "Real-time", label: "Analytics" }].map((s, i) => (
                  <div key={i} className="text-center p-3 sm:p-4 rounded-xl bg-slate-800/60 border border-white/10 shadow-sm">
                    <p className="text-emerald-400 font-bold text-base sm:text-lg">{s.value}</p>
                    <p className="text-slate-400 text-[11px] sm:text-xs mt-1 leading-snug">{s.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.65, delay: 0.06 }} className="order-2">
              <DeviceMockupBox />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── CERTIFICATIONS ── */}
      <section className="py-24 px-6 relative overflow-hidden border-t border-violet-400/[0.1]" style={{ background: "linear-gradient(198deg, #020617 0%, #030b1f 48%, #01040c 100%)" }}>
        <div className="absolute inset-0 dark-grid opacity-[0.22] pointer-events-none" />
        <div className="absolute inset-0 noise-overlay pointer-events-none opacity-[0.04]" />
        <div className="absolute inset-0 pointer-events-none opacity-[0.35]" style={{ backgroundImage: "linear-gradient(rgba(123,108,217,0.04) 1px, transparent 1px)", backgroundSize: "100% 56px", maskImage: "linear-gradient(180deg, black 0%, transparent 85%)", WebkitMaskImage: "linear-gradient(180deg, black 0%, transparent 85%)" }} />
        <motion.div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(120vw,900px)] h-[480px] rounded-full pointer-events-none" style={{ background: "radial-gradient(ellipse, rgba(123,108,217,0.12) 0%, transparent 66%)" }} />

        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14 md:mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/25 bg-emerald-500/5 mb-4">
              <svg viewBox="0 0 16 16" className="w-3 h-3 fill-emerald-400" aria-hidden><path d="M8 0L10 5.5H16L11 9L13 14.5L8 11L3 14.5L5 9L0 5.5H6Z" /></svg>
              <span className="font-mono text-emerald-300/95 text-xs uppercase tracking-widest">Recognised certifications</span>
            </div>
            <h2
              className="font-bold text-slate-50 mb-4 tracking-tight"
              style={{ fontFamily: "var(--font-jakarta)", fontSize: "clamp(24px, 4vw, 48px)", letterSpacing: "-0.03em", lineHeight: 1.1 }}
            >
              Accreditation &amp; recognition
            </h2>
            <p className="font-mono text-slate-400/80 text-sm max-w-xl mx-auto leading-relaxed" style={{ letterSpacing: "0.01em" }}>
              Recognised by leading government bodies for compliance, innovation, and enterprise readiness.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 md:gap-7">
            <CertCard title="Startup India Recognition" number="DIPP242921" issued="February 6, 2026" issuer="Department for Promotion of Industry and Internal Trade (DPIIT), Ministry of Commerce & Industry, Government of India" description="Officially recognised as a startup by DPIIT. Valid for ten years from the date of incorporation — until November 6, 2035." delay={0} />
            <CertCard title="Udyam Registration" number="UDYAM-TS-02-0296622" issued="December 12, 2025" issuer="Ministry of Micro, Small & Medium Enterprises, Government of India" description="Registered as a Micro Enterprise. Major activities include computer programming, consultancy, software publishing, software support and maintenance, and retail sale of computers." delay={0.12} />
          </div>
        </div>
      </section>

      {/* ── LEADERSHIP ── */}
      <section className="py-24 px-6 relative overflow-hidden border-t border-white/[0.05] bg-[#030A14]">
        <div className="absolute inset-0 dark-grid opacity-[0.18] pointer-events-none" />
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 55% 40% at 80% 0%, rgba(245,158,11,0.05), transparent 60%), radial-gradient(ellipse 50% 45% at 10% 100%, rgba(16,185,129,0.06), transparent 55%)" }} />
        <motion.div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[640px] h-[320px] rounded-full pointer-events-none" style={{ background: "radial-gradient(ellipse, rgba(16,185,129,0.1) 0%, transparent 72%)" }} />

        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14 md:mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-violet-500/25 bg-violet-500/5 mb-4">
              <span className="font-mono text-violet-300 text-xs uppercase tracking-widest">Leadership</span>
            </div>
            <h2
              className="font-bold text-slate-50 mb-4 tracking-tight"
              style={{ fontFamily: "var(--font-jakarta)", fontSize: "clamp(24px, 4vw, 48px)", letterSpacing: "-0.03em", lineHeight: 1.1 }}
            >
              Founders &amp; leadership
            </h2>
            <p className="font-mono text-slate-400/80 text-sm max-w-xl mx-auto leading-relaxed" style={{ letterSpacing: "0.01em" }}>
              The visionaries building Cognera Data Labs from the ground up.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 md:gap-7">
            {LEADERS.map((leader) => (
              <LeaderCard key={leader.initials} {...leader} />
            ))}
          </div>
        </div>
      </section>

      </main>
      <Footer />
    </div>
  );
}