"use client";
import { useState, useEffect, useRef } from "react";
import { Check } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const LIME = "#AAFF00";
const BG = "#030A14";

const UPDATES = [
  {
    date: "Latest", type: "PLATFORM", color: "#AAFF00",
    title: "Enterprise Compliance & Scale",
    highlights: ["Global edge network expansion", "Advanced DPDP and GDPR compliance rulesets", "Sub-millisecond processing latency", "Enhanced zero-PII anonymization"],
  },
  {
    date: "Recent", type: "ANALYTICS", color: "#AAFF00",
    title: "Behavioral Intent Engine",
    highlights: ["Predictive drop-off alerts", "Focus score metric introduced", "Real-time behavioral anomalies", "Custom event mapping without code"],
  },
  {
    date: "Previous", type: "INTEGRATION", color: "#AAFF00",
    title: "Universal SDK & Warehouse Connectors",
    highlights: ["Zero-configuration data export", "Native Snowflake & Databricks integration", "Lightweight tracking footprint", "Automated schema management"],
  },
];

const TYPECOLORS: Record<string, string> = { PLATFORM: "#AAFF00", ANALYTICS: "#AAFF00", INTEGRATION: "#AAFF00" };

export default function WhatsNewPage() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  return (
    <div style={{ background: BG, minHeight: "100vh", color: "#fff", fontFamily: "'Inter', system-ui, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
        @keyframes slideIn{from{opacity:0;transform:translateX(10px)}to{opacity:1;transform:translateX(0)}}
        .release-content{animation:slideIn 0.3s ease}
        @keyframes blink{0%,100%{opacity:1}50%{opacity:0.4}}
        .blink{animation:blink 1.2s ease infinite}
      `}</style>
      <Navbar />
      <div style={{ paddingTop: 96 }}>

        {/* Hero */}
        <section style={{ position: "relative", textAlign: "center", padding: "80px 32px 60px", borderBottom: "1px solid rgba(170,255,0,0.12)" }}>
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(170,255,0,0.12) 0%, transparent 65%)", pointerEvents: "none" }} />
          <div style={{ position: "relative" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(170,255,0,0.12)", border: "1px solid rgba(170,255,0,0.3)", borderRadius: 999, padding: "6px 16px", marginBottom: 28 }}>
              <span className="blink" style={{ width: 7, height: 7, borderRadius: "50%", background: "#AAFF00", display: "inline-block" }} />
              <span style={{ fontSize: 11, fontWeight: 700, color: LIME, letterSpacing: "0.1em", textTransform: "uppercase" }}>What's New</span>
            </div>
            <h1 style={{ fontSize: "clamp(44px,7vw,80px)", fontWeight: 900, lineHeight: 1.0, letterSpacing: "-0.05em", margin: "0 0 20px" }}>
              Continuous platform<br /><span style={{ color: LIME }}>evolution.</span>
            </h1>
            <p style={{ fontSize: 18, color: "rgba(255,255,255,0.5)", maxWidth: 500, margin: "0 auto" }}>
              The Cognera platform evolves constantly. Every update makes behavioral intelligence more precise, actionable, and privacy-safe.
            </p>
          </div>
        </section>

        {/* Release explorer */}
        <section style={{ maxWidth: 1100, margin: "0 auto", padding: "64px 32px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "300px 1fr", gap: 40 }}>
            {/* Version list */}
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {UPDATES.map((rel, i) => (
                <button key={i} onClick={() => setActiveIdx(i)}
                  style={{ background: activeIdx === i ? "rgba(170,255,0,0.12)" : "transparent", border: `1px solid ${activeIdx === i ? "rgba(170,255,0,0.3)" : "transparent"}`, borderRadius: 14, padding: "16px 18px", textAlign: "left", cursor: "pointer", color: "#fff", transition: "all 0.2s" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
                    <span style={{ fontSize: 14, fontWeight: 700, color: activeIdx === i ? LIME : "#fff" }}>{rel.date}</span>
                    <span style={{ fontSize: 9, fontWeight: 800, color: TYPECOLORS[rel.type], background: `${TYPECOLORS[rel.type]}20`, padding: "2px 8px", borderRadius: 6 }}>{rel.type}</span>
                  </div>
                  <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)" }}>{rel.title}</div>
                </button>
              ))}
            </div>

            {/* Release detail */}
            <div key={activeIdx} className="release-content" style={{ background: "rgba(170,255,0,0.05)", border: "1px solid rgba(170,255,0,0.15)", borderRadius: 24, padding: "36px 32px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: LIME, background: "rgba(170,255,0,0.12)", padding: "4px 12px", borderRadius: 8 }}>{UPDATES[activeIdx].date}</span>
                <span style={{ fontSize: 11, fontWeight: 800, color: TYPECOLORS[UPDATES[activeIdx].type], background: `${TYPECOLORS[UPDATES[activeIdx].type]}20`, padding: "4px 12px", borderRadius: 8 }}>{UPDATES[activeIdx].type}</span>
              </div>
              <h2 style={{ fontSize: 26, fontWeight: 800, letterSpacing: "-0.03em", margin: "0 0 24px" }}>{UPDATES[activeIdx].title}</h2>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 12 }}>
                {UPDATES[activeIdx].highlights.map((h, hi) => (
                  <li key={hi} style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 15, color: "rgba(255,255,255,0.7)" }}>
                    <div style={{ width: 24, height: 24, borderRadius: "50%", background: "rgba(170,255,0,0.15)", border: "1px solid rgba(170,255,0,0.3)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: 11, color: LIME, fontWeight: 700 }}><Check size={12} /></div>
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section style={{ borderTop: "1px solid rgba(170,255,0,0.1)", textAlign: "center", padding: "64px 32px" }}>
          <h2 style={{ fontSize: 34, fontWeight: 800, letterSpacing: "-0.04em", margin: "0 0 14px" }}>Stay ahead of every release.</h2>
          <p style={{ fontSize: 15, color: "rgba(255,255,255,0.5)", margin: "0 0 28px" }}>Get notified when new versions ship. Subscribe to the Cognera changelog.</p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <a href="/company/contact" style={{ padding: "13px 28px", background: LIME, color: "#030A14", borderRadius: 12, fontWeight: 700, fontSize: 14, textDecoration: "none" }}>Contact Our Team</a>
            <a href="/get-started" style={{ padding: "13px 28px", background: "rgba(170,255,0,0.1)", color: LIME, border: "1px solid rgba(170,255,0,0.25)", borderRadius: 12, fontWeight: 600, fontSize: 14, textDecoration: "none" }}>Subscribe to Updates</a>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
}
