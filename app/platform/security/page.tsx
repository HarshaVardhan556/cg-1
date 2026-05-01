"use client";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  ShieldCheck, FileKey, Fingerprint, LockKeyhole, ArrowRight,
  CheckCircle, AlertTriangle, Clock, Globe, Eye, Layers, Database
} from "lucide-react";
import Link from "next/link";

const principles = [
  {
    icon: FileKey,
    title: "Zero PII Collection",
    desc: "No names. No emails. No IP addresses. No device IDs. We enforce this at the SDK level—it is architecturally impossible for PII to enter our pipeline.",
    badge: "Foundational",
    color: "#AAFF00",
  },
  {
    icon: Globe,
    title: "Localized Processing",
    desc: "Behavioral signals are processed as close to the user as possible. Edge-layer anonymization means data is scrubbed before it ever crosses a network boundary.",
    badge: "Architecture",
    color: "#10B981",
  },
  {
    icon: Database,
    title: "Immutable Audit Logs",
    desc: "Every data access, pipeline mutation, and export event is recorded in an immutable, cryptographically signed audit trail. Your compliance team will love this.",
    badge: "Governance",
    color: "#AAFF00",
  },
];

const complianceItems = [
  { label: "DPDP Act 2023", desc: "India's Digital Personal Data Protection Act", status: "compliant" },
  { label: "GDPR", desc: "European General Data Protection Regulation", status: "compliant" },
];

const statusConfig: Record<string, { color: string; label: string }> = {
  compliant: { color: "#AAFF00", label: "Compliant" },
  "in-progress": { color: "#F59E0B", label: "In Progress" },
  planned: { color: "rgba(255,255,255,0.35)", label: "Planned" },
};

const securityFeatures = [
  {
    icon: ShieldCheck,
    title: "SOC 2 Type II",
    desc: "Our infrastructure undergoes continuous, rigorous auditing against security, availability, and confidentiality trust service criteria.",
  },
  {
    icon: Fingerprint,
    title: "Anonymous Session Stitching",
    desc: "Sessions are linked mathematically using K-anonymity and rotating salt hashing—without requiring invasive cross-site correlation cookies.",
  },
  {
    icon: LockKeyhole,
    title: "End-to-End Encryption",
    desc: "All data in transit and at rest is encrypted using AES-256. VPC peering support for enterprise-grade network isolation.",
  },
  {
    icon: Eye,
    title: "Access Control",
    desc: "Role-based access with granular permissions. Every data access is logged, audited, and attributable to a specific user action.",
  },
  {
    icon: AlertTriangle,
    title: "Vulnerability SLA < 24h",
    desc: "Critical vulnerabilities are patched within 24 hours. Our security team operates a continuous bug bounty and quarterly pen-test cadence.",
  },
  {
    icon: Layers,
    title: "Data Residency",
    desc: "Choose where your behavioral data lives. Cognera supports EU, US, and APAC data residency to meet regional compliance requirements.",
  },
];

const auditMetrics = [
  { label: "Last Security Audit", value: "12 days ago", color: "#AAFF00" },
  { label: "Pen-test Cadence", value: "Quarterly", color: "#10B981" },
  { label: "Vulnerability SLA", value: "< 24h", color: "#AAFF00" },
  { label: "Data Residency", value: "EU · US · APAC", color: "#10B981" },
];

export default function SecurityPage() {
  return (
    <div className="bg-[#030A14] min-h-screen text-slate-100 overflow-x-hidden selection:bg-[#AAFF00]/30" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      <Navbar />

      {/* ── HERO ── */}
      <section className="relative pt-36 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(170,255,0,0.06)_0%,transparent_70%)] pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.1] pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)', backgroundSize: '56px 56px' }} />

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-[#AAFF00]/25 bg-[#AAFF00]/8 mb-8">
            <ShieldCheck className="w-3.5 h-3.5 text-[#AAFF00]" />
            <span className="text-[11px] font-mono font-bold text-[#AAFF00] tracking-[0.2em] uppercase">Security & Privacy · Foundational</span>
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.1 }} className="font-bold tracking-tight mb-6 leading-[1.08] text-white" style={{ fontSize: 'clamp(36px, 5.5vw, 68px)', letterSpacing: '-0.03em' }}>
            Privacy by design,<br />
            <span style={{ background: 'linear-gradient(135deg, #AAFF00 0%, #10B981 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              SOC 2 Type II Compliant.
            </span>
          </motion.h1>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.25 }} className="text-[16px] text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            We built Cognera to understand behavior without ever needing to know the person behind it. Privacy is not a feature—it is the foundation on which everything else is built.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.35 }} className="flex flex-col sm:flex-row items-center justify-center gap-4 px-4 sm:px-0">
            <Link href="/get-started" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl font-bold text-[13px] uppercase tracking-wider transition-all hover:opacity-90 active:scale-95" style={{ background: '#AAFF00', color: '#030A14' }}>
              Start Free Trial <ArrowRight size={15} />
            </Link>
            <Link href="/company/contact" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl font-semibold text-[13px] border border-white/15 text-white/70 hover:text-white hover:bg-white/5 transition-all">
              Security Documentation
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── SYSTEM STATUS CARD ── */}
      <section className="px-6 pb-16">
        <div className="max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }} className="rounded-2xl border border-[#AAFF00]/20 bg-[#AAFF00]/[0.04] p-8">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-8">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 rounded-full bg-[#AAFF00] animate-pulse" />
                  <span className="text-[11px] font-mono font-bold text-[#AAFF00] uppercase tracking-widest">System Status</span>
                </div>
                <h3 className="text-xl font-bold text-white">All systems clean.</h3>
                <p className="text-[13px] text-slate-500 mt-1">No active incidents · Last audit 12 days ago</p>
              </div>
              <div className="flex items-center gap-3 px-5 py-3 rounded-xl border border-[#AAFF00]/20 bg-[#AAFF00]/8">
                <CheckCircle size={16} className="text-[#AAFF00]" />
                <span className="text-[13px] font-semibold text-[#AAFF00]">Fully Operational</span>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
              {auditMetrics.map((m, i) => (
                <div key={i} className="text-center">
                  <div className="text-[18px] font-black mb-1" style={{ color: m.color }}>{m.value}</div>
                  <div className="text-[11px] font-mono text-slate-500 uppercase tracking-wider">{m.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── CORE PRINCIPLES ── */}
      <section className="py-20 px-6 bg-[#050B14] border-t border-white/[0.05]">
        <div className="max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-14">
            <span className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#AAFF00] mb-4">Core Principles</span>
            <h2 className="font-bold text-white" style={{ fontSize: 'clamp(26px, 3.5vw, 42px)', letterSpacing: '-0.025em' }}>
              Three non-negotiables.
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {principles.map((p, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: i * 0.1 }} viewport={{ once: true }} className="p-7 rounded-2xl border border-white/[0.07] bg-white/[0.025]">
                <div className="inline-flex items-center gap-2 text-[9px] font-mono font-bold uppercase tracking-widest px-2.5 py-1.5 rounded-full border mb-6" style={{ color: p.color, borderColor: `${p.color}30`, background: `${p.color}10` }}>
                  {p.badge}
                </div>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-5" style={{ background: `${p.color}15`, border: `1px solid ${p.color}25` }}>
                  <p.icon size={18} style={{ color: p.color }} />
                </div>
                <h3 className="text-[17px] font-bold text-white mb-3">{p.title}</h3>
                <p className="text-[13px] text-slate-400 leading-relaxed">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── COMPLIANCE GRID ── */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="mb-12">
            <span className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#AAFF00] mb-4 block">Compliance Posture</span>
            <h2 className="font-bold text-white mb-4 leading-tight" style={{ fontSize: 'clamp(26px, 3.5vw, 42px)', letterSpacing: '-0.025em' }}>
              Compliance isn't an afterthought.<br />
              <span style={{ color: '#AAFF00' }}>It's the architecture.</span>
            </h2>
            <p className="text-[15px] text-slate-400 max-w-xl leading-relaxed">Cognera is built from the ground up to satisfy the most demanding privacy frameworks—so your legal and compliance teams can approve it on day one.</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-4">
            {complianceItems.map((item, i) => {
              const cfg = statusConfig[item.status];
              return (
                <motion.div key={i} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, delay: i * 0.07 }} viewport={{ once: true }} className="flex items-center justify-between p-5 rounded-2xl border border-white/[0.07] bg-white/[0.02] hover:bg-white/[0.035] transition-colors">
                  <div className="flex items-center gap-4">
                    <CheckCircle size={16} style={{ color: cfg.color }} />
                    <div>
                      <p className="text-[14px] font-semibold text-white">{item.label}</p>
                      <p className="text-[12px] text-slate-500">{item.desc}</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest px-3 py-1.5 rounded-full border shrink-0" style={{ color: cfg.color, borderColor: `${cfg.color}30`, background: `${cfg.color}10` }}>
                    {cfg.label}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── SECURITY FEATURES ── */}
      <section className="py-20 px-6 bg-[#050B14] border-t border-white/[0.05]">
        <div className="max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-14">
            <span className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#AAFF00] mb-4">Security Infrastructure</span>
            <h2 className="font-bold text-white" style={{ fontSize: 'clamp(26px, 3.5vw, 42px)', letterSpacing: '-0.025em' }}>
              Enterprise-grade from day one.
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {securityFeatures.map((f, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: i * 0.07 }} viewport={{ once: true }} className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:bg-white/[0.04] hover:border-[#AAFF00]/20 transition-all group">
                <div className="w-10 h-10 rounded-xl bg-[#AAFF00]/10 flex items-center justify-center mb-5 group-hover:bg-[#AAFF00]/15 transition-colors">
                  <f.icon className="w-5 h-5 text-[#AAFF00]" />
                </div>
                <h3 className="text-[16px] font-bold text-white mb-2">{f.title}</h3>
                <p className="text-[13px] text-slate-400 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TRUST STATEMENT ── */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-10 md:p-14 text-center">
            <div className="w-14 h-14 rounded-2xl bg-[#AAFF00]/10 flex items-center justify-center mx-auto mb-6" style={{ border: '1px solid rgba(170,255,0,0.2)' }}>
              <ShieldCheck size={24} className="text-[#AAFF00]" />
            </div>
            <h2 className="font-bold text-white mb-5 leading-tight" style={{ fontSize: 'clamp(24px, 3.5vw, 38px)', letterSpacing: '-0.025em' }}>
              Your users' behavior belongs to you.<br />
              <span style={{ color: '#AAFF00' }}>We are simply the instrument that reads it.</span>
            </h2>
            <p className="text-[15px] text-slate-400 max-w-xl mx-auto leading-relaxed mb-8">
              Cognera never sells, shares, or monetizes behavioral data. We are a tool—not a data broker. Our business model is built on trust, not on reselling intelligence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center px-4 sm:px-0">
              <Link href="/get-started" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-bold text-[13px] uppercase tracking-wider transition-all hover:opacity-90 active:scale-95" style={{ background: '#AAFF00', color: '#030A14' }}>
                Start Building <ArrowRight size={15} />
              </Link>
              <Link href="/company/contact" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-[13px] border border-white/15 text-white/70 hover:text-white hover:bg-white/5 transition-all">
                Security Whitepaper
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
