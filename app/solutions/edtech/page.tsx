"use client";
import { useEffect, useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const TEAL = "#2DD4BF";
const TEAL_DIM = "rgba(45,212,191,0.12)";
const BG = "#030B0A";

const ATTENTION_DATA = [
  { time: "0–5m", score: 92, label: "Intro Hook" },
  { time: "5–15m", score: 87, label: "Core Concept" },
  { time: "15–25m", score: 61, label: "Practice Zone" },
  { time: "25–35m", score: 38, label: "⚠ Fatigue Drop" },
  { time: "35–45m", score: 72, label: "Quiz Revival" },
  { time: "45–60m", score: 55, label: "Wrap-up" },
];

const INSIGHTS = [
  { icon: "📈", title: "2.8× Completion Rate", desc: "Teams using Cognera see nearly 3× higher course completion by identifying and fixing fatigue drop-off windows." },
  { icon: "⚡", title: "Early Dropout Detection", desc: "Behavioral signals predict at-risk learners 3 sessions before they actually churn — giving instructors time to intervene." },
  { icon: "🔒", title: "Zero PII Required", desc: "99% signal capture with complete privacy. No names, no emails, no device IDs — just anonymous behavioral patterns." },
  { icon: "🧠", title: "Flow State Recognition", desc: "Automatically detect when learners enter deep-focus mode, then engineer more of those conditions across your content." },
];

const STEPS = [
  { n: "01", title: "Instrument your LMS", body: "Integrate Cognera's edge-SDK in under 30 minutes. All signals are anonymized on-device before transmission." },
  { n: "02", title: "Behavioral profiling begins", body: "Cognera automatically classifies session types, maps attention curves, and surfaces temporal patterns across learners." },
  { n: "03", title: "Act on the intelligence", body: "Use the command center for daily health checks. Export cohort insights directly to your CRM or notification platform." },
];

function AttentionChart() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setTimeout(() => setMounted(true), 400); }, []);
  const max = 100;
  return (
    <div style={{ background: "rgba(45,212,191,0.04)", border: "1px solid rgba(45,212,191,0.15)", borderRadius: 20, padding: "28px 24px" }}>
      <div style={{ fontSize: 11, fontWeight: 700, color: TEAL, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 20 }}>
        Attention Curve · 60-min Session
      </div>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 10, height: 120 }}>
        {ATTENTION_DATA.map((d, i) => (
          <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
            <div style={{ fontSize: 10, color: d.score < 50 ? "#F87171" : TEAL, fontWeight: 700 }}>{d.score}%</div>
            <div style={{
              width: "100%", borderRadius: "6px 6px 0 0",
              background: d.score < 50 ? "rgba(248,113,113,0.3)" : `rgba(45,212,191,${0.2 + d.score / 200})`,
              border: `1px solid ${d.score < 50 ? "rgba(248,113,113,0.5)" : "rgba(45,212,191,0.4)"}`,
              height: mounted ? `${(d.score / max) * 100}%` : "0%",
              transition: `height 0.6s cubic-bezier(0.34,1.56,0.64,1) ${i * 80}ms`,
            }} />
            <div style={{ fontSize: 9, color: "rgba(255,255,255,0.4)", textAlign: "center", lineHeight: 1.3 }}>{d.time}</div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 16, fontSize: 11, color: "rgba(248,113,113,0.8)", fontWeight: 600 }}>
        ⚠ Attention drop detected at 25–35m — high churn risk window
      </div>
    </div>
  );
}

export default function EdTechPage() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <div style={{ background: BG, minHeight: "100vh", color: "#fff", fontFamily: "'Inter', system-ui, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
        @keyframes slideUp { from { opacity:0; transform:translateY(30px); } to { opacity:1; transform:translateY(0); } }
        @keyframes glow { 0%,100%{box-shadow:0 0 20px rgba(45,212,191,0.3)} 50%{box-shadow:0 0 40px rgba(45,212,191,0.6)} }
        .slide-up { animation: slideUp 0.7s cubic-bezier(0.16,1,0.3,1) both; }
        .su2 { animation-delay: 0.1s; }
        .su3 { animation-delay: 0.2s; }
        .su4 { animation-delay: 0.3s; }
      `}</style>
      <Navbar />
      <div style={{ paddingTop: 96 }}>

        {/* Hero */}
        <section style={{ position: "relative", overflow: "hidden", borderBottom: "1px solid rgba(45,212,191,0.1)" }}>
          <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse 60% 50% at 50% 0%, rgba(45,212,191,0.12) 0%, transparent 70%)`, pointerEvents: "none" }} />
          <div style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 32px 100px", position: "relative" }}>
            <div className="slide-up" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: TEAL_DIM, border: "1px solid rgba(45,212,191,0.3)", borderRadius: 999, padding: "6px 16px", marginBottom: 28 }}>
              <div style={{ width: 7, height: 7, borderRadius: "50%", background: TEAL, animation: "glow 2s ease-in-out infinite" }} />
              <span style={{ fontSize: 11, fontWeight: 700, color: TEAL, letterSpacing: "0.1em", textTransform: "uppercase" }}>EdTech Solution</span>
            </div>
            <h1 className="slide-up su2" style={{ fontSize: "clamp(40px,6vw,72px)", fontWeight: 900, lineHeight: 1.05, letterSpacing: "-0.04em", margin: "0 0 24px" }}>
              Keep learners engaged<br />
              <span style={{ color: TEAL }}>from first lesson to last.</span>
            </h1>
            <p className="slide-up su3" style={{ fontSize: 18, color: "rgba(255,255,255,0.55)", lineHeight: 1.75, maxWidth: 560, margin: "0 0 48px" }}>
              Cognera maps every learning session — where attention holds, where cognitive load spikes, and when students are truly in a deep-focus state. Build courses that adapt to real behavior, not assumed behavior.
            </p>
            <div className="slide-up su4" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 2, maxWidth: 480, border: "1px solid rgba(45,212,191,0.15)", borderRadius: 14, overflow: "hidden" }}>
              {[{ v: "2.8×", l: "Completion Rate" }, { v: "Early", l: "Dropout Detection" }, { v: "99%", l: "Signal Capture" }].map((s, i) => (
                <div key={i} style={{ padding: "20px 16px", textAlign: "center", background: "rgba(45,212,191,0.04)", borderRight: i < 2 ? "1px solid rgba(45,212,191,0.1)" : "none" }}>
                  <div style={{ fontSize: 22, fontWeight: 800, color: TEAL }}>{s.v}</div>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.45)", marginTop: 4, fontWeight: 500 }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Challenge + Chart side by side */}
        <section style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 32px", display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 64, alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: TEAL, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 16 }}>The Problem</div>
            <h2 style={{ fontSize: 36, fontWeight: 800, letterSpacing: "-0.03em", margin: "0 0 20px", lineHeight: 1.2 }}>
              LMS dashboards show completion.<br />Not comprehension.
            </h2>
            <p style={{ fontSize: 15, color: "rgba(255,255,255,0.5)", lineHeight: 1.8 }}>
              Traditional LMS dashboards tell you who completed a module — not whether they were actually learning. Without behavioral data, EdTech teams guess about engagement, redesign content blindly, and lose students to preventable friction points.
            </p>
            <ul style={{ listStyle: "none", padding: 0, margin: "28px 0 0", display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                "See exactly which lesson sections lose attention mid-session",
                "Detect when cognitive load becomes fatigue before students quit",
                "Identify which days and times learning engagement peaks",
                "Profile each student as goal-oriented, passive, or distracted",
              ].map((b, i) => (
                <li key={i} style={{ display: "flex", gap: 12, fontSize: 14, color: "rgba(255,255,255,0.65)", lineHeight: 1.6 }}>
                  <span style={{ color: TEAL, fontWeight: 700, flexShrink: 0 }}>→</span>{b}
                </li>
              ))}
            </ul>
          </div>
          <AttentionChart />
        </section>

        {/* Insight cards */}
        <section style={{ background: "rgba(45,212,191,0.03)", borderTop: "1px solid rgba(45,212,191,0.08)", borderBottom: "1px solid rgba(45,212,191,0.08)" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto", padding: "72px 32px" }}>
            <div style={{ textAlign: "center", marginBottom: 48 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: TEAL, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>Key Outcomes</div>
              <h2 style={{ fontSize: 36, fontWeight: 800, letterSpacing: "-0.03em", margin: 0 }}>What you gain with Cognera</h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 24 }}>
              {INSIGHTS.map((ins, i) => (
                <div key={i} style={{ background: "rgba(45,212,191,0.05)", border: "1px solid rgba(45,212,191,0.12)", borderRadius: 18, padding: "28px 24px", transition: "transform 0.2s, border-color 0.2s" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(45,212,191,0.35)"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = ""; (e.currentTarget as HTMLElement).style.borderColor = "rgba(45,212,191,0.12)"; }}>
                  <div style={{ fontSize: 28, marginBottom: 14 }}>{ins.icon}</div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: "#fff", marginBottom: 8 }}>{ins.title}</div>
                  <div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", lineHeight: 1.65 }}>{ins.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works — vertical timeline */}
        <section style={{ maxWidth: 800, margin: "0 auto", padding: "80px 32px" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: TEAL, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>How It Works</div>
            <h2 style={{ fontSize: 36, fontWeight: 800, letterSpacing: "-0.03em", margin: 0 }}>Up and running in three steps</h2>
          </div>
          <div style={{ position: "relative" }}>
            <div style={{ position: "absolute", left: 28, top: 0, bottom: 0, width: 2, background: "linear-gradient(180deg, rgba(45,212,191,0.6) 0%, rgba(45,212,191,0.1) 100%)" }} />
            {STEPS.map((step, i) => (
              <div key={i} style={{ display: "flex", gap: 32, marginBottom: i < STEPS.length - 1 ? 48 : 0 }}>
                <div style={{ width: 56, height: 56, borderRadius: "50%", background: TEAL_DIM, border: `2px solid ${TEAL}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: 13, fontWeight: 800, color: TEAL, zIndex: 1 }}>
                  {step.n}
                </div>
                <div style={{ paddingTop: 12 }}>
                  <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>{step.title}</div>
                  <div style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", lineHeight: 1.7 }}>{step.body}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section style={{ background: `linear-gradient(135deg, rgba(45,212,191,0.08) 0%, rgba(0,0,0,0) 60%)`, borderTop: "1px solid rgba(45,212,191,0.12)" }}>
          <div style={{ maxWidth: 700, margin: "0 auto", padding: "80px 32px", textAlign: "center" }}>
            <h2 style={{ fontSize: 40, fontWeight: 900, letterSpacing: "-0.04em", margin: "0 0 16px" }}>Ready to understand your learners?</h2>
            <p style={{ fontSize: 16, color: "rgba(255,255,255,0.5)", margin: "0 0 36px" }}>
              Start mapping real learning behavior — not just clicks and completions.
            </p>
            <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
              <a href="/get-started" style={{ padding: "14px 32px", background: TEAL, color: "#030B0A", borderRadius: 12, fontWeight: 700, fontSize: 14, textDecoration: "none" }}>Get Started Free</a>
              <a href="/company/contact" style={{ padding: "14px 32px", background: "rgba(45,212,191,0.1)", color: TEAL, border: "1px solid rgba(45,212,191,0.3)", borderRadius: 12, fontWeight: 600, fontSize: 14, textDecoration: "none" }}>Talk to Sales</a>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
}
