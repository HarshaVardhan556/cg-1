"use client";
import { ShieldAlert, Globe, Users } from 'lucide-react';

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const LIME = "#AAFF00";
const LIME_DIM = "rgba(170,255,0,0.1)";
const BG = "#030A14";

const SCALE_TIERS = [
  { tier: "Seed", users: "10K", dataPoints: "2M/mo", features: ["Core behavioral SDK", "Basic session analytics", "Email support"], color: "#84CC16" },
  { tier: "Growth", users: "500K", dataPoints: "100M/mo", features: ["Multi-app SDK", "Advanced cohorts", "Warehouse sync", "Priority support"], color: "#AAFF00", highlight: true },
  { tier: "Enterprise", users: "Unlimited", dataPoints: "Unlimited", features: ["Dedicated infrastructure", "Custom SLAs", "On-premise option", "Dedicated CSM", "99.99% uptime SLA"], color: "#65A30D" },
];

const ENTERPRISE_STATS = [
  { value: "99.99%", label: "Uptime SLA" },
  { value: "<2ms", label: "P99 Latency" },
  { value: "SOC 2", label: "Type II Certified" },
  { value: "GDPR", label: "Compliant" },
];

const SECURITY_FEATURES = [
  { icon: <ShieldAlert size={24} />, title: "Zero-Trust Architecture", desc: "Every request authenticated at the edge. No implicit trust between components." },
  { icon: "🔐", title: "At-Rest Encryption", desc: "AES-256 encryption for all stored behavioral signals. Keys rotated automatically." },
  { icon: <Globe size={24} />, title: "Multi-Region Deployment", desc: "Data residency in EU, US, APAC. Choose where your data lives." },
  { icon: "📋", title: "Audit Logs", desc: "Immutable, tamper-proof audit trails for every data access event." },
  { icon: <Users size={24} />, title: "RBAC Controls", desc: "Granular role-based access control with SSO and MFA enforcement." },
  { icon: "🔄", title: "Private Infra Option", desc: "Deploy Cognera within your own VPC. Complete data isolation guaranteed." },
];

function ScaleVisual() {
  const [active, setActive] = useState(1);
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
      {SCALE_TIERS.map((tier, i) => (
        <div key={i} onClick={() => setActive(i)}
          style={{
            background: active === i ? `${tier.color}14` : "rgba(255,255,255,0.03)",
            border: `1px solid ${active === i ? tier.color + "50" : "rgba(255,255,255,0.08)"}`,
            borderRadius: 18, padding: "28px 22px", cursor: "pointer",
            transition: "all 0.2s", transform: active === i ? "translateY(-4px)" : "",
            boxShadow: active === i ? `0 16px 40px ${tier.color}20` : "none",
          }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: tier.color, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 10 }}>{tier.tier}</div>
          <div style={{ fontSize: 28, fontWeight: 800, color: "#fff", marginBottom: 4 }}>{tier.users}</div>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", marginBottom: 20 }}>active users · {tier.dataPoints}</div>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 8 }}>
            {tier.features.map((f, fi) => (
              <li key={fi} style={{ display: "flex", gap: 8, fontSize: 13, color: "rgba(255,255,255,0.6)" }}>
                <span style={{ color: tier.color, fontWeight: 700 }}>✓</span>{f}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default function EnterprisePage() {
  return (
    <div style={{ background: BG, minHeight: "100vh", color: "#fff", fontFamily: "'Inter', system-ui, sans-serif" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');`}</style>
      <Navbar />
      <div style={{ paddingTop: 96 }}>

        {/* Hero — centered with large metric */}
        <section style={{ position: "relative", textAlign: "center", padding: "100px 32px 80px", borderBottom: "1px solid rgba(170,255,0,0.1)" }}>
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 60% 70% at 50% 0%, rgba(170,255,0,0.1) 0%, transparent 65%)", pointerEvents: "none" }} />
          <div style={{ position: "relative", maxWidth: 800, margin: "0 auto" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: LIME_DIM, border: "1px solid rgba(170,255,0,0.3)", borderRadius: 999, padding: "6px 16px", marginBottom: 32 }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: LIME, letterSpacing: "0.1em", textTransform: "uppercase" }}>Enterprise Scale</span>
            </div>
            <h1 style={{ fontSize: "clamp(44px,7vw,80px)", fontWeight: 900, lineHeight: 1.0, letterSpacing: "-0.05em", margin: "0 0 24px" }}>
              Scale globally.<br /><span style={{ color: LIME }}>Zero compromise.</span>
            </h1>
            <p style={{ fontSize: 18, color: "rgba(255,255,255,0.5)", lineHeight: 1.75, maxWidth: 560, margin: "0 auto 48px" }}>
              Cognera's enterprise infrastructure handles billions of behavioral signals per day with sub-2ms latency, multi-region deployment, and ironclad security compliance.
            </p>
            <div style={{ display: "flex", gap: 32, justifyContent: "center" }}>
              {ENTERPRISE_STATS.map((s, i) => (
                <div key={i} style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 28, fontWeight: 800, color: LIME }}>{s.value}</div>
                  <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", fontWeight: 500, marginTop: 4 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Scale tiers */}
        <section style={{ maxWidth: 1100, margin: "0 auto", padding: "72px 32px" }}>
          <div style={{ marginBottom: 40 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: LIME, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>Scale Tiers</div>
            <h2 style={{ fontSize: 34, fontWeight: 800, letterSpacing: "-0.03em", margin: 0 }}>Built to scale with you</h2>
          </div>
          <ScaleVisual />
        </section>

        {/* Security grid */}
        <section style={{ background: "rgba(170,255,0,0.03)", borderTop: "1px solid rgba(170,255,0,0.08)", borderBottom: "1px solid rgba(170,255,0,0.08)" }}>
          <div style={{ maxWidth: 1100, margin: "0 auto", padding: "72px 32px" }}>
            <div style={{ textAlign: "center", marginBottom: 48 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: LIME, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>Security & Compliance</div>
              <h2 style={{ fontSize: 34, fontWeight: 800, letterSpacing: "-0.03em", margin: 0 }}>Enterprise-grade by default</h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}>
              {SECURITY_FEATURES.map((f, i) => (
                <div key={i} style={{ background: "rgba(170,255,0,0.05)", border: "1px solid rgba(170,255,0,0.12)", borderRadius: 18, padding: "28px 24px", transition: "all 0.2s" }}
                  onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "rgba(170,255,0,0.35)"; el.style.transform = "translateY(-4px)"; }}
                  onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "rgba(170,255,0,0.12)"; el.style.transform = ""; }}>
                  <div style={{ fontSize: 28, marginBottom: 14 }}>{f.icon}</div>
                  <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 8 }}>{f.title}</div>
                  <div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", lineHeight: 1.65 }}>{f.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section style={{ maxWidth: 800, margin: "0 auto", padding: "80px 32px", textAlign: "center" }}>
          <h2 style={{ fontSize: 40, fontWeight: 900, letterSpacing: "-0.04em", margin: "0 0 14px" }}>Let's build your behavioral infrastructure.</h2>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.5)", margin: "0 0 36px" }}>Custom SLAs, dedicated architecture, on-premise options — let's talk.</p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <a href="/company/contact" style={{ padding: "14px 32px", background: LIME, color: "#030A14", borderRadius: 12, fontWeight: 700, fontSize: 14, textDecoration: "none" }}>Talk to Enterprise Sales</a>
            <a href="/get-started" style={{ padding: "14px 32px", background: "rgba(170,255,0,0.1)", color: LIME, border: "1px solid rgba(170,255,0,0.3)", borderRadius: 12, fontWeight: 600, fontSize: 14, textDecoration: "none" }}>Start Free Trial</a>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
}
