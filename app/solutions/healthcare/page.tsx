"use client";
import { Search, Handshake, ClipboardList, RefreshCw, Calendar, Lock, AlertTriangle } from 'lucide-react';

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const LIME = "#AAFF00";
const LIME_DIM = "rgba(170,255,0,0.1)";
const BG = "#030A14";

const INTRO_FEATURES = [
  { name: "Zero PII", desc: "No health data collected" },
  { name: "Compliant", desc: "Built for regulated environments" },
  { name: "Behavioral", desc: "Pure intent signals" },
];

const JOURNEY_STEPS = [
  { step: "Initial Intent", icon: <Search size={24} />, insight: "Understand which engagement combinations lead to successful outcomes vs. early drop-off", time: "Phase 1" },
  { step: "Discovery & Trust", icon: <Handshake size={24} />, insight: "Map which profiles and interactions attract the deepest engagement and trust signals", time: "Phase 2" },
  { step: "Commitment Action", icon: <Calendar size={24} />, insight: "Identify friction points in booking or conversion flows that cause abandonment", time: "Phase 3" },
  { step: "Preparation", icon: <ClipboardList size={24} />, insight: "See which content reduces drop-off rates and increases user readiness", time: "Phase 4" },
  { step: "Post-Action Follow-up", icon: <RefreshCw size={24} />, insight: "Detect drop-off in engagement and follow-up compliance before it becomes a risk", time: "Phase 5" },
];

const OUTCOMES = [
  { metric: "Minimize", label: "Reduce user drop-offs via behavioral intent", icon: <Calendar size={24} /> },
  { metric: "Optimize", label: "Improve portal UX and feature adoption", icon: "📱" },
  { metric: "Secure", label: "Compliant by design, zero PII stored", icon: <Lock size={24} /> },
  { metric: "Prevent", label: "Detect engagement drop-offs before they occur", icon: <AlertTriangle size={24} /> },
];

export default function HealthcarePage() {
  const [activeStep, setActiveStep] = useState(0);
  return (
    <div style={{ background: BG, minHeight: "100vh", color: "#fff", fontFamily: "'Inter', system-ui, sans-serif" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');`}</style>
      <Navbar />
      <div style={{ paddingTop: 96 }}>

        {/* Hero — 2-col calm medical */}
        <section style={{ position: "relative", borderBottom: "1px solid rgba(170,255,0,0.08)" }}>
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 50% 60% at 100% 40%, rgba(170,255,0,0.07) 0%, transparent 60%)", pointerEvents: "none" }} />
          <div style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 32px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
              <div>
                <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: LIME_DIM, border: "1px solid rgba(170,255,0,0.25)", borderRadius: 999, padding: "6px 16px", marginBottom: 28 }}>
                  <span style={{ fontSize: 11, fontWeight: 700, color: LIME, letterSpacing: "0.1em", textTransform: "uppercase" }}>Healthcare Intelligence</span>
                </div>
                <h1 style={{ fontSize: "clamp(38px,5.5vw,62px)", fontWeight: 900, lineHeight: 1.06, letterSpacing: "-0.04em", margin: "0 0 24px" }}>
                  Improve patient engagement.<br /><span style={{ color: LIME }}>Without touching health data.</span>
                </h1>
                <p style={{ fontSize: 16, color: "rgba(255,255,255,0.5)", lineHeight: 1.75, margin: "0 0 36px" }}>
                  Cognera maps the behavioral journey from symptom search to post-care follow-up — completely HIPAA-compliant. Reduce no-shows, improve adherence, and understand patient intent without ever storing identifiable data.
                </p>
                <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                  <a href="/get-started" style={{ padding: "13px 28px", background: LIME, color: "#030A14", borderRadius: 12, fontWeight: 700, fontSize: 14, textDecoration: "none" }}>Start Free Trial</a>
                  <a href="/company/contact" style={{ padding: "13px 28px", background: LIME_DIM, color: LIME, border: "1px solid rgba(170,255,0,0.25)", borderRadius: 12, fontWeight: 600, fontSize: 14, textDecoration: "none" }}>Talk to Healthcare Team</a>
                </div>
              </div>

              {/* Static Intro Box */}
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: "rgba(255,255,255,0.4)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 4 }}>Why Cognera?</div>
                {INTRO_FEATURES.map((c, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 16, background: "rgba(170,255,0,0.04)", border: "1px solid rgba(170,255,0,0.12)", borderRadius: 14, padding: "24px 20px" }}>
                    <div style={{ width: 44, height: 44, borderRadius: 10, background: LIME_DIM, border: "1px solid rgba(170,255,0,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, color: LIME, flexShrink: 0 }}>✓</div>
                    <div>
                      <div style={{ fontSize: 15, fontWeight: 700 }}>{c.name}</div>
                      <div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", marginTop: 2 }}>{c.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Interactive patient journey */}
        <section style={{ maxWidth: 1200, margin: "0 auto", padding: "72px 32px" }}>
          <div style={{ marginBottom: 40 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: LIME, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>Patient Journey Intelligence</div>
            <h2 style={{ fontSize: 34, fontWeight: 800, letterSpacing: "-0.03em", margin: 0 }}>Map every behavioral touchpoint</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "280px 1fr", gap: 32 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {JOURNEY_STEPS.map((step, i) => (
                <button key={i} onClick={() => setActiveStep(i)}
                  style={{ background: activeStep === i ? LIME_DIM : "transparent", border: `1px solid ${activeStep === i ? "rgba(170,255,0,0.3)" : "transparent"}`, borderRadius: 12, padding: "14px 16px", textAlign: "left", cursor: "pointer", color: "#fff", transition: "all 0.2s" }}>
                  <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                    <span style={{ fontSize: 18 }}>{step.icon}</span>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: activeStep === i ? LIME : "#fff" }}>{step.step}</div>
                      <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)" }}>{step.time}</div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
            <div style={{ background: "rgba(170,255,0,0.04)", border: "1px solid rgba(170,255,0,0.15)", borderRadius: 20, padding: "36px 32px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <div style={{ fontSize: 36, marginBottom: 20 }}>{JOURNEY_STEPS[activeStep].icon}</div>
              <div style={{ fontSize: 22, fontWeight: 700, marginBottom: 16, color: LIME }}>{JOURNEY_STEPS[activeStep].step}</div>
              <div style={{ fontSize: 16, color: "rgba(255,255,255,0.65)", lineHeight: 1.75 }}>{JOURNEY_STEPS[activeStep].insight}</div>
            </div>
          </div>
        </section>

        {/* Outcomes */}
        <section style={{ background: "rgba(170,255,0,0.03)", borderTop: "1px solid rgba(170,255,0,0.08)", borderBottom: "1px solid rgba(170,255,0,0.08)" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto", padding: "64px 32px" }}>
            <div style={{ textAlign: "center", marginBottom: 40 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: LIME, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>Proven Outcomes</div>
              <h2 style={{ fontSize: 30, fontWeight: 800, letterSpacing: "-0.03em", margin: 0 }}>Real results for healthcare teams</h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 20 }}>
              {OUTCOMES.map((o, i) => (
                <div key={i} style={{ textAlign: "center", background: "rgba(170,255,0,0.05)", border: "1px solid rgba(170,255,0,0.12)", borderRadius: 18, padding: "28px 20px" }}>
                  <div style={{ fontSize: 28, marginBottom: 10 }}>{o.icon}</div>
                  <div style={{ fontSize: 24, fontWeight: 900, color: LIME }}>{o.metric}</div>
                  <div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", marginTop: 8, lineHeight: 1.5 }}>{o.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section style={{ maxWidth: 700, margin: "0 auto", padding: "80px 32px", textAlign: "center" }}>
          <h2 style={{ fontSize: 38, fontWeight: 900, letterSpacing: "-0.04em", margin: "0 0 14px" }}>Improve outcomes. Protect privacy.</h2>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.5)", margin: "0 0 36px" }}>Compliant behavioral analytics for regulated platforms of any size.</p>
          <a href="/company/contact" style={{ display: "inline-flex", padding: "15px 36px", background: LIME, color: "#030A14", borderRadius: 12, fontWeight: 700, fontSize: 14, textDecoration: "none" }}>
            Talk to Our Team &rarr;
          </a>
        </section>
      </div>
      <Footer />
    </div>
  );
}
