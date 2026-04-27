"use client";
import { BarChart3, Scale, Bot, TrendingUp } from 'lucide-react';

import { useState, useEffect, useRef } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const LIME = "#AAFF00";
const LIME_DIM = "rgba(170,255,0,0.1)";
const BG = "#030A14";

const COMPLIANCE_BADGES = [
  { label: "GDPR", region: "Europe", color: "#3B82F6" },
  { label: "PSD2", region: "Banking", color: "#8B5CF6" },
  { label: "RBI", region: "India", color: "#F59E0B" },
  { label: "CCPA", region: "California", color: "#EF4444" },
  { label: "SOC 2", region: "Type II", color: "#10B981" },
  { label: "ISO 27001", region: "Security", color: "#06B6D4" },
];

const RISK_SIGNALS = [
  { signal: "Unusual login-time session detected", severity: "HIGH", time: "2m ago" },
  { signal: "Sub-30s checkout pattern flagged", severity: "MED", time: "5m ago" },
  { signal: "Multi-device anomaly — same account", severity: "HIGH", time: "12m ago" },
  { signal: "New device fingerprint for recurring user", severity: "LOW", time: "18m ago" },
  { signal: "Peak fraud window (Fri 22:00–24:00) active", severity: "INFO", time: "ongoing" },
];

const SEVCOLOR: Record<string, string> = { HIGH: "#EF4444", MED: "#F59E0B", LOW: "#10B981", INFO: "#6B7280" };

const CAPABILITIES = [
  { icon: <BarChart3 size={24} />, title: "Behavioral Risk Scoring", desc: "Every financial session receives a continuous risk score based on interaction patterns, timing, and device context." },
  { icon: "🔍", title: "Transaction Pattern Analysis", desc: "Identify anomalous transaction sequences before fraud completes. Stop losses, not just report them." },
  { icon: <Scale size={24} />, title: "Compliance-Ready Reporting", desc: "Pre-built reports for GDPR, PSD2, RBI, and CCPA. Audit trails generated automatically." },
  { icon: <Bot size={24} />, title: "Bot Detection", desc: "Real-time bot vs. human classification based on micro-behavioral timing patterns no bot can replicate." },
  { icon: "🔒", title: "Zero PII Architecture", desc: "Detect fraud without storing any personal identifiers. K-anonymity guaranteed at every layer." },
  { icon: <TrendingUp size={24} />, title: "Revenue Friction Analysis", desc: "Distinguish genuine payment hesitation from malicious behavior. Reduce false positives." },
];

function RiskFeed() {
  const [items, setItems] = useState(RISK_SIGNALS);
  const k = useRef(RISK_SIGNALS.length);
  useEffect(() => {
    const id = setInterval(() => {
      k.current++;
      const templates = [
        { signal: "High-frequency micro-transaction burst detected", severity: "HIGH" },
        { signal: "Session resumed after 6hr gap — unusual", severity: "MED" },
        { signal: "API scraping pattern identified", severity: "HIGH" },
        { signal: "New payment method + new device combination", severity: "MED" },
      ];
      const t = templates[Math.floor(Math.random() * templates.length)];
      setItems(prev => [{ ...t, time: "just now" }, ...prev.slice(0, 4)]);
    }, 3000);
    return () => clearInterval(id);
  }, []);
  return (
    <div style={{ background: "rgba(170,255,0,0.04)", border: "1px solid rgba(170,255,0,0.15)", borderRadius: 20, overflow: "hidden" }}>
      <div style={{ padding: "16px 20px", borderBottom: "1px solid rgba(170,255,0,0.1)", display: "flex", alignItems: "center", gap: 8 }}>
        <div style={{ width: 7, height: 7, borderRadius: "50%", background: LIME, boxShadow: "0 0 8px rgba(170,255,0,0.8)" }} />
        <span style={{ fontSize: 11, fontWeight: 700, color: LIME, letterSpacing: "0.1em", textTransform: "uppercase" }}>Live Risk Feed</span>
      </div>
      {items.map((item, i) => (
        <div key={i} style={{ padding: "14px 20px", borderBottom: "1px solid rgba(255,255,255,0.04)", display: "flex", alignItems: "center", gap: 12, opacity: 1 - i * 0.15, transition: "opacity 0.3s", animation: i === 0 ? "fadeInDown 0.4s ease" : "none" }}>
          <span style={{ fontSize: 10, fontWeight: 800, color: SEVCOLOR[item.severity], background: `${SEVCOLOR[item.severity]}20`, padding: "3px 8px", borderRadius: 6, flexShrink: 0 }}>{item.severity}</span>
          <span style={{ fontSize: 12, color: "rgba(255,255,255,0.65)", flex: 1 }}>{item.signal}</span>
          <span style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", flexShrink: 0 }}>{item.time}</span>
        </div>
      ))}
    </div>
  );
}

export default function FinTechPage() {
  return (
    <div style={{ background: BG, minHeight: "100vh", color: "#fff", fontFamily: "'Inter', system-ui, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
        @keyframes fadeInDown{from{opacity:0;transform:translateY(-10px)}to{opacity:1;transform:translateY(0)}}
        @keyframes pulse{0%,100%{opacity:1}50%{opacity:0.5}}
      `}</style>
      <Navbar />
      <div style={{ paddingTop: 96 }}>

        {/* Hero */}
        <section style={{ position: "relative", borderBottom: "1px solid rgba(170,255,0,0.1)" }}>
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 80% 60% at 0% 50%, rgba(170,255,0,0.08) 0%, transparent 60%)", pointerEvents: "none" }} />
          <div style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 32px 80px", display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 80, alignItems: "center" }}>
            <div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: LIME_DIM, border: "1px solid rgba(170,255,0,0.3)", borderRadius: 999, padding: "6px 16px", marginBottom: 28 }}>
                <span style={{ fontSize: 11, fontWeight: 700, color: LIME, letterSpacing: "0.1em", textTransform: "uppercase" }}>FinTech Intelligence</span>
              </div>
              <h1 style={{ fontSize: "clamp(38px,5.5vw,64px)", fontWeight: 900, lineHeight: 1.06, letterSpacing: "-0.04em", margin: "0 0 24px" }}>
                Behavioral fraud detection.<br /><span style={{ color: LIME }}>Without touching PII.</span>
              </h1>
              <p style={{ fontSize: 16, color: "rgba(255,255,255,0.5)", lineHeight: 1.75, margin: "0 0 36px" }}>
                Detect fraud rings, bot attacks, and anomalous financial behavior using pure behavioral signals — no personal data required. Stay compliant with GDPR, PSD2, RBI guidelines, and more.
              </p>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {COMPLIANCE_BADGES.map((b, i) => (
                  <div key={i} style={{ padding: "6px 14px", background: `${b.color}15`, border: `1px solid ${b.color}40`, borderRadius: 8, fontSize: 12, fontWeight: 700, color: b.color }}>
                    {b.label} <span style={{ fontSize: 10, fontWeight: 500, color: "rgba(255,255,255,0.4)" }}>· {b.region}</span>
                  </div>
                ))}
              </div>
            </div>
            <RiskFeed />
          </div>
        </section>

        {/* Capabilities */}
        <section style={{ maxWidth: 1200, margin: "0 auto", padding: "72px 32px" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: LIME, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>Capabilities</div>
            <h2 style={{ fontSize: 34, fontWeight: 800, letterSpacing: "-0.03em", margin: 0 }}>Behavioral intelligence for financial safety</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}>
            {CAPABILITIES.map((c, i) => (
              <div key={i} style={{ background: "rgba(170,255,0,0.04)", border: "1px solid rgba(170,255,0,0.1)", borderRadius: 18, padding: "28px 24px", transition: "all 0.2s" }}
                onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "rgba(170,255,0,0.35)"; el.style.transform = "translateY(-4px)"; el.style.background = "rgba(170,255,0,0.08)"; }}
                onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "rgba(170,255,0,0.1)"; el.style.transform = ""; el.style.background = "rgba(170,255,0,0.04)"; }}>
                <div style={{ fontSize: 28, marginBottom: 14 }}>{c.icon}</div>
                <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 8 }}>{c.title}</div>
                <div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", lineHeight: 1.65 }}>{c.desc}</div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section style={{ background: "rgba(170,255,0,0.03)", borderTop: "1px solid rgba(170,255,0,0.1)" }}>
          <div style={{ maxWidth: 700, margin: "0 auto", padding: "80px 32px", textAlign: "center" }}>
            <h2 style={{ fontSize: 40, fontWeight: 900, letterSpacing: "-0.04em", margin: "0 0 14px" }}>Detect fraud. Stay compliant. Zero PII.</h2>
            <p style={{ fontSize: 16, color: "rgba(255,255,255,0.5)", margin: "0 0 36px" }}>Built for financial teams that need both security and regulatory compliance.</p>
            <div style={{ display: "flex", gap: 16, justifyContent: "center" }}>
              <a href="/company/contact" style={{ padding: "14px 32px", background: LIME, color: "#030A14", borderRadius: 12, fontWeight: 700, fontSize: 14, textDecoration: "none" }}>Talk to Sales</a>
              <a href="/get-started" style={{ padding: "14px 32px", background: LIME_DIM, color: LIME, border: "1px solid rgba(170,255,0,0.3)", borderRadius: 12, fontWeight: 600, fontSize: 14, textDecoration: "none" }}>Start Free Trial</a>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
}
