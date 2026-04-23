"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const ROSE = "#F43F5E";
const ROSE_DIM = "rgba(244,63,94,0.1)";
const BG = "#0D060A";

const COMPLIANCE = [
  { name: "HIPAA", desc: "Health data behavioral analytics", country: "🇺🇸 US" },
  { name: "DISHA", desc: "Digital health framework", country: "🇮🇳 India" },
  { name: "GDPR", desc: "EU patient privacy standards", country: "🇪🇺 EU" },
  { name: "HL7 FHIR", desc: "Interoperability standard", country: "🌐 Global" },
];

const JOURNEY_STEPS = [
  { step: "Symptom Search", icon: "🔍", insight: "Understand which symptom combinations lead to appointment bookings vs. self-diagnosis exit", time: "Day 1" },
  { step: "Provider Discovery", icon: "👨‍⚕️", insight: "Map which provider profiles and specialities attract the deepest engagement and trust signals", time: "Day 2–3" },
  { step: "Appointment Booking", icon: "📅", insight: "Identify friction points in booking flows that cause abandonment — time slot, insurance, or UX issues", time: "Day 3–7" },
  { step: "Pre-Visit Preparation", icon: "📋", insight: "See which pre-visit content reduces no-show rates and increases patient readiness", time: "Day 7" },
  { step: "Post-Care Follow-up", icon: "💊", insight: "Detect drop-off in medication adherence and follow-up compliance before it becomes a clinical risk", time: "Day 7+" },
];

const OUTCOMES = [
  { metric: "32%", label: "Reduction in appointment no-shows", icon: "📅" },
  { metric: "2.4×", label: "Patient portal engagement increase", icon: "📱" },
  { metric: "HIPAA", label: "Compliant by design, zero PII stored", icon: "🔒" },
  { metric: "Early", label: "Adherence drop-off detection before churn", icon: "⚠️" },
];

export default function HealthcarePage() {
  const [activeStep, setActiveStep] = useState(0);
  return (
    <div style={{ background: BG, minHeight: "100vh", color: "#fff", fontFamily: "'Inter', system-ui, sans-serif" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');`}</style>
      <Navbar />
      <div style={{ paddingTop: 96 }}>

        {/* Hero — 2-col calm medical */}
        <section style={{ position: "relative", borderBottom: "1px solid rgba(244,63,94,0.08)" }}>
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 50% 60% at 100% 40%, rgba(244,63,94,0.07) 0%, transparent 60%)", pointerEvents: "none" }} />
          <div style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 32px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
              <div>
                <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: ROSE_DIM, border: "1px solid rgba(244,63,94,0.25)", borderRadius: 999, padding: "6px 16px", marginBottom: 28 }}>
                  <span style={{ fontSize: 11, fontWeight: 700, color: ROSE, letterSpacing: "0.1em", textTransform: "uppercase" }}>Healthcare Intelligence</span>
                </div>
                <h1 style={{ fontSize: "clamp(38px,5.5vw,62px)", fontWeight: 900, lineHeight: 1.06, letterSpacing: "-0.04em", margin: "0 0 24px" }}>
                  Improve patient engagement.<br /><span style={{ color: ROSE }}>Without touching health data.</span>
                </h1>
                <p style={{ fontSize: 16, color: "rgba(255,255,255,0.5)", lineHeight: 1.75, margin: "0 0 36px" }}>
                  Cognera maps the behavioral journey from symptom search to post-care follow-up — completely HIPAA-compliant. Reduce no-shows, improve adherence, and understand patient intent without ever storing identifiable data.
                </p>
                <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                  <a href="/get-started" style={{ padding: "13px 28px", background: ROSE, color: "#fff", borderRadius: 12, fontWeight: 700, fontSize: 14, textDecoration: "none" }}>Start Free Trial</a>
                  <a href="/company/contact" style={{ padding: "13px 28px", background: ROSE_DIM, color: ROSE, border: "1px solid rgba(244,63,94,0.25)", borderRadius: 12, fontWeight: 600, fontSize: 14, textDecoration: "none" }}>Talk to Healthcare Team</a>
                </div>
              </div>

              {/* Compliance badges */}
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: "rgba(255,255,255,0.4)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 4 }}>Compliance Certifications</div>
                {COMPLIANCE.map((c, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 16, background: "rgba(244,63,94,0.04)", border: "1px solid rgba(244,63,94,0.12)", borderRadius: 14, padding: "18px 20px" }}>
                    <div style={{ width: 44, height: 44, borderRadius: 10, background: ROSE_DIM, border: "1px solid rgba(244,63,94,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 800, color: ROSE, flexShrink: 0 }}>{c.name}</div>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 600 }}>{c.desc}</div>
                      <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", marginTop: 2 }}>{c.country}</div>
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
            <div style={{ fontSize: 11, fontWeight: 700, color: ROSE, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>Patient Journey Intelligence</div>
            <h2 style={{ fontSize: 34, fontWeight: 800, letterSpacing: "-0.03em", margin: 0 }}>Map every behavioral touchpoint</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "280px 1fr", gap: 32 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {JOURNEY_STEPS.map((step, i) => (
                <button key={i} onClick={() => setActiveStep(i)}
                  style={{ background: activeStep === i ? ROSE_DIM : "transparent", border: `1px solid ${activeStep === i ? "rgba(244,63,94,0.3)" : "transparent"}`, borderRadius: 12, padding: "14px 16px", textAlign: "left", cursor: "pointer", color: "#fff", transition: "all 0.2s" }}>
                  <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                    <span style={{ fontSize: 18 }}>{step.icon}</span>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: activeStep === i ? ROSE : "#fff" }}>{step.step}</div>
                      <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)" }}>{step.time}</div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
            <div style={{ background: "rgba(244,63,94,0.04)", border: "1px solid rgba(244,63,94,0.15)", borderRadius: 20, padding: "36px 32px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <div style={{ fontSize: 36, marginBottom: 20 }}>{JOURNEY_STEPS[activeStep].icon}</div>
              <div style={{ fontSize: 22, fontWeight: 700, marginBottom: 16, color: ROSE }}>{JOURNEY_STEPS[activeStep].step}</div>
              <div style={{ fontSize: 16, color: "rgba(255,255,255,0.65)", lineHeight: 1.75 }}>{JOURNEY_STEPS[activeStep].insight}</div>
            </div>
          </div>
        </section>

        {/* Outcomes */}
        <section style={{ background: "rgba(244,63,94,0.03)", borderTop: "1px solid rgba(244,63,94,0.08)", borderBottom: "1px solid rgba(244,63,94,0.08)" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto", padding: "64px 32px" }}>
            <div style={{ textAlign: "center", marginBottom: 40 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: ROSE, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>Proven Outcomes</div>
              <h2 style={{ fontSize: 30, fontWeight: 800, letterSpacing: "-0.03em", margin: 0 }}>Real results for healthcare teams</h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 20 }}>
              {OUTCOMES.map((o, i) => (
                <div key={i} style={{ textAlign: "center", background: "rgba(244,63,94,0.05)", border: "1px solid rgba(244,63,94,0.12)", borderRadius: 18, padding: "28px 20px" }}>
                  <div style={{ fontSize: 28, marginBottom: 10 }}>{o.icon}</div>
                  <div style={{ fontSize: 28, fontWeight: 900, color: ROSE }}>{o.metric}</div>
                  <div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", marginTop: 8, lineHeight: 1.5 }}>{o.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section style={{ maxWidth: 700, margin: "0 auto", padding: "80px 32px", textAlign: "center" }}>
          <h2 style={{ fontSize: 38, fontWeight: 900, letterSpacing: "-0.04em", margin: "0 0 14px" }}>Improve patient outcomes. Protect their privacy.</h2>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.5)", margin: "0 0 36px" }}>HIPAA-compliant behavioral analytics for healthcare platforms of any size.</p>
          <a href="/company/contact" style={{ display: "inline-flex", padding: "15px 36px", background: ROSE, color: "#fff", borderRadius: 12, fontWeight: 700, fontSize: 14, textDecoration: "none" }}>
            Talk to Our Healthcare Team &rarr;
          </a>
        </section>
      </div>
      <Footer />
    </div>
  );
}
