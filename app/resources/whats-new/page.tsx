"use client";
import { useState, useEffect, useRef } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const INDIGO = "#6366F1";
const BG = "#04040F";

const RELEASES = [
  {
    version: "v2.4.0", date: "April 2026", type: "MAJOR", color: "#AAFF00",
    title: "React Native Support + 40% Size Reduction",
    highlights: ["Native React Native bridge", "Flutter SDK improvements", "40% smaller binary", "New Focus Score API"],
  },
  {
    version: "v2.3.0", date: "March 2026", type: "FEATURE", color: "#6366F1",
    title: "Behavioral Feature Flags — Cohort Targeting V2",
    highlights: ["Nested cohort logic", "Time-based rollouts", "Sub-50ms evaluation", "REST API access"],
  },
  {
    version: "v2.2.1", date: "February 2026", type: "COMPLIANCE", color: "#10B981",
    title: "DPDP v3 Certification + Databricks Export",
    highlights: ["DPDP Act v3 certified", "Databricks Unity Catalog", "Amazon Redshift export", "Independent audit complete"],
  },
  {
    version: "v2.2.0", date: "January 2026", type: "PERFORMANCE", color: "#F59E0B",
    title: "Sub-2ms Signal Collection + Infrastructure Overhaul",
    highlights: ["1.8ms avg latency", "No SDK changes required", "Auto-scaling backend", "Global CDN expansion"],
  },
  {
    version: "v2.1.0", date: "December 2025", type: "FEATURE", color: "#6366F1",
    title: "Session Replay v2 — Network Inspector + Console Logs",
    highlights: ["Network call inspection", "Console log capture", "Rage click detection", "Frustration heatmaps"],
  },
];

const TYPECOLORS: Record<string, string> = { MAJOR: "#AAFF00", FEATURE: "#6366F1", COMPLIANCE: "#10B981", PERFORMANCE: "#F59E0B" };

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
        <section style={{ position: "relative", textAlign: "center", padding: "80px 32px 60px", borderBottom: "1px solid rgba(99,102,241,0.12)" }}>
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(99,102,241,0.12) 0%, transparent 65%)", pointerEvents: "none" }} />
          <div style={{ position: "relative" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(99,102,241,0.12)", border: "1px solid rgba(99,102,241,0.3)", borderRadius: 999, padding: "6px 16px", marginBottom: 28 }}>
              <span className="blink" style={{ width: 7, height: 7, borderRadius: "50%", background: "#AAFF00", display: "inline-block" }} />
              <span style={{ fontSize: 11, fontWeight: 700, color: INDIGO, letterSpacing: "0.1em", textTransform: "uppercase" }}>What's New</span>
            </div>
            <h1 style={{ fontSize: "clamp(44px,7vw,80px)", fontWeight: 900, lineHeight: 1.0, letterSpacing: "-0.05em", margin: "0 0 20px" }}>
              Constantly getting<br /><span style={{ color: INDIGO }}>sharper.</span>
            </h1>
            <p style={{ fontSize: 18, color: "rgba(255,255,255,0.5)", maxWidth: 500, margin: "0 auto" }}>
              The Cognera team ships every two weeks. Every release makes behavioral intelligence more precise, performant, and privacy-safe.
            </p>
          </div>
        </section>

        {/* Release explorer */}
        <section style={{ maxWidth: 1100, margin: "0 auto", padding: "64px 32px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "300px 1fr", gap: 40 }}>
            {/* Version list */}
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {RELEASES.map((rel, i) => (
                <button key={i} onClick={() => setActiveIdx(i)}
                  style={{ background: activeIdx === i ? "rgba(99,102,241,0.12)" : "transparent", border: `1px solid ${activeIdx === i ? "rgba(99,102,241,0.3)" : "transparent"}`, borderRadius: 14, padding: "16px 18px", textAlign: "left", cursor: "pointer", color: "#fff", transition: "all 0.2s" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
                    <span style={{ fontSize: 14, fontWeight: 700, fontFamily: "monospace", color: activeIdx === i ? INDIGO : "#fff" }}>{rel.version}</span>
                    <span style={{ fontSize: 9, fontWeight: 800, color: TYPECOLORS[rel.type], background: `${TYPECOLORS[rel.type]}20`, padding: "2px 8px", borderRadius: 6 }}>{rel.type}</span>
                  </div>
                  <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)" }}>{rel.date}</div>
                </button>
              ))}
            </div>

            {/* Release detail */}
            <div key={activeIdx} className="release-content" style={{ background: "rgba(99,102,241,0.05)", border: "1px solid rgba(99,102,241,0.15)", borderRadius: 24, padding: "36px 32px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
                <span style={{ fontSize: 12, fontWeight: 700, fontFamily: "monospace", color: INDIGO, background: "rgba(99,102,241,0.12)", padding: "4px 12px", borderRadius: 8 }}>{RELEASES[activeIdx].version}</span>
                <span style={{ fontSize: 11, fontWeight: 800, color: TYPECOLORS[RELEASES[activeIdx].type], background: `${TYPECOLORS[RELEASES[activeIdx].type]}20`, padding: "4px 12px", borderRadius: 8 }}>{RELEASES[activeIdx].type}</span>
                <span style={{ fontSize: 12, color: "rgba(255,255,255,0.4)" }}>{RELEASES[activeIdx].date}</span>
              </div>
              <h2 style={{ fontSize: 26, fontWeight: 800, letterSpacing: "-0.03em", margin: "0 0 24px" }}>{RELEASES[activeIdx].title}</h2>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 12 }}>
                {RELEASES[activeIdx].highlights.map((h, hi) => (
                  <li key={hi} style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 15, color: "rgba(255,255,255,0.7)" }}>
                    <div style={{ width: 24, height: 24, borderRadius: "50%", background: "rgba(99,102,241,0.15)", border: "1px solid rgba(99,102,241,0.3)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: 11, color: INDIGO, fontWeight: 700 }}>✓</div>
                    {h}
                  </li>
                ))}
              </ul>
              <div style={{ marginTop: 32, padding: "20px 24px", background: "rgba(170,255,0,0.06)", border: "1px solid rgba(170,255,0,0.15)", borderRadius: 14 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: "#AAFF00", marginBottom: 6 }}>Latest SDK available now</div>
                <code style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", fontFamily: "monospace" }}>npm install @cognera/sdk@{RELEASES[activeIdx].version}</code>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section style={{ borderTop: "1px solid rgba(99,102,241,0.1)", textAlign: "center", padding: "64px 32px" }}>
          <h2 style={{ fontSize: 34, fontWeight: 800, letterSpacing: "-0.04em", margin: "0 0 14px" }}>Stay ahead of every release.</h2>
          <p style={{ fontSize: 15, color: "rgba(255,255,255,0.5)", margin: "0 0 28px" }}>Get notified when new versions ship. Subscribe to the Cognera changelog.</p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <a href="/resources/docs" style={{ padding: "13px 28px", background: INDIGO, color: "#fff", borderRadius: 12, fontWeight: 700, fontSize: 14, textDecoration: "none" }}>View Full Changelog</a>
            <a href="/get-started" style={{ padding: "13px 28px", background: "rgba(99,102,241,0.1)", color: INDIGO, border: "1px solid rgba(99,102,241,0.25)", borderRadius: 12, fontWeight: 600, fontSize: 14, textDecoration: "none" }}>Subscribe to Updates</a>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
}
