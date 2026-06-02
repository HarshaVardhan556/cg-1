"use client";
import { AlertTriangle, TrendingUp, Lock, Zap, Brain } from 'lucide-react';

import { useEffect, useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const LIME = "#AAFF00";
const LIME_DIM = "rgba(170,255,0,0.12)";
const BG = "#030A14";

const ATTENTION_DATA = [
  { time: "0–5m", score: 92, label: "Intro Hook" },
  { time: "5–15m", score: 87, label: "Core Concept" },
  { time: "15–25m", score: 61, label: "Practice Zone" },
  { time: "25–35m", score: 38, label: <><AlertTriangle size={12} className="inline mr-1" /> Fatigue Drop</> },
  { time: "35–45m", score: 72, label: "Quiz Revival" },
  { time: "45–60m", score: 55, label: "Wrap-up" },
];

const INSIGHTS = [
  { icon: <TrendingUp size={24} />, title: "2.8× Completion Rate", desc: "Teams using Cognera see nearly 3× higher course completion by identifying and fixing fatigue drop-off windows." },
  { icon: <Zap size={24} />, title: "Early Dropout Detection", desc: "Behavioral signals predict at-risk users 3 sessions before they actually churn — giving instructors time to intervene." },
  { icon: <Lock size={24} />, title: "Zero PII Required", desc: "99% signal capture with complete privacy. No names, no emails, no device IDs — just anonymous behavioral patterns." },
  { icon: <Brain size={24} />, title: "Flow State Recognition", desc: "Automatically detect when users enter deep-focus mode, then engineer more of those conditions across your content." },
];

const STEPS = [
  { n: "01", title: "Instrument your LMS", body: "Integrate Cognera's edge-SDK in under 30 minutes. All signals are anonymized on-device before transmission." },
  { n: "02", title: "Behavioral profiling begins", body: "Cognera automatically classifies session types, maps attention curves, and surfaces temporal patterns across users." },
  { n: "03", title: "Act on the intelligence", body: "Use the command center for daily health checks. Export cohort insights directly to your CRM or notification platform." },
];

function AttentionChart() {
  return (
    <div style={{ background: "rgba(170,255,0,0.04)", border: "1px solid rgba(170,255,0,0.15)", borderRadius: 20, padding: "32px" }}>
      <div style={{ fontSize: 11, fontWeight: 700, color: LIME, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 24 }}>
        Attention Curve · Static Overview
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {[
          { label: "Intro Hook", score: "92%" },
          { label: "Core Concept", score: "87%" },
          { label: "Practice Zone", score: "61%" },
          { label: "Fatigue Drop", score: "38%", warn: true },
          { label: "Quiz Revival", score: "72%" },
          { label: "Wrap-up", score: "55%" },
        ].map((d, i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px", background: "rgba(255,255,255,0.03)", borderRadius: 8, border: d.warn ? "1px solid rgba(248,113,113,0.3)" : "1px solid rgba(255,255,255,0.05)" }}>
            <span style={{ fontSize: 13, color: "rgba(255,255,255,0.7)" }}>{d.label}</span>
            <span style={{ fontSize: 14, fontWeight: 700, color: d.warn ? "#F87171" : LIME }}>{d.score}</span>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 24, fontSize: 12, color: "rgba(248,113,113,0.9)", fontWeight: 600, padding: "12px", background: "rgba(248,113,113,0.1)", borderRadius: 8 }}>
        <AlertTriangle size={16} className="inline mr-2 text-amber-400" /> Attention drop detected at 25–35m — high churn risk window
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
        <section style={{ position: "relative", overflow: "hidden", borderBottom: "1px solid rgba(170,255,0,0.1)" }}>
          <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse 60% 50% at 50% 0%, rgba(170,255,0,0.08) 0%, transparent 70%)`, pointerEvents: "none" }} />
          <div style={{ maxWidth: 1200, margin: "0 auto", padding: "60px 24px 80px", position: "relative" }}>
            <div className="slide-up" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: LIME_DIM, border: "1px solid rgba(170,255,0,0.3)", borderRadius: 999, padding: "6px 16px", marginBottom: 28 }}>
              <div style={{ width: 7, height: 7, borderRadius: "50%", background: LIME, animation: "glow 2s ease-in-out infinite" }} />
              <span style={{ fontSize: 11, fontWeight: 700, color: LIME, letterSpacing: "0.1em", textTransform: "uppercase" }}>EdTech Solution</span>
            </div>
            <h1 className="slide-up su2" style={{ fontSize: "clamp(32px, 8vw, 72px)", fontWeight: 900, lineHeight: 1.05, letterSpacing: "-0.04em", margin: "0 0 24px" }}>
              Keep users engaged<br />
              <span style={{ color: LIME }}>from first lesson to last.</span>
            </h1>
            <p className="slide-up su3" style={{ fontSize: 18, color: "rgba(255,255,255,0.55)", lineHeight: 1.75, maxWidth: 560, margin: "0 0 48px" }}>
              Cognera maps every learning session — where attention holds, where cognitive load spikes, and when users are truly in a deep-focus state. Build courses that adapt to real behavior, not assumed behavior.
            </p>
            <div className="slide-up su4" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 2, maxWidth: 480, border: "1px solid rgba(170,255,0,0.15)", borderRadius: 14, overflow: "hidden" }}>
              {[{ v: "2.8×", l: "Completion Rate" }, { v: "Early", l: "Dropout Detection" }, { v: "99%", l: "Signal Capture" }].map((s, i) => (
                <div key={i} style={{ padding: "20px 16px", textAlign: "center", background: "rgba(170,255,0,0.04)", borderRight: "1px solid rgba(170,255,0,0.1)" }}>
                  <div style={{ fontSize: 22, fontWeight: 800, color: LIME }}>{s.v}</div>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.45)", marginTop: 4, fontWeight: 500 }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Challenge + Chart side by side */}
        <section style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 24px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 64, alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: LIME, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 16 }}>The Problem</div>
            <h2 style={{ fontSize: "clamp(26px, 5vw, 36px)", fontWeight: 800, letterSpacing: "-0.03em", margin: "0 0 20px", lineHeight: 1.2 }}>
              LMS dashboards show completion.<br />Not comprehension.
            </h2>
            <p style={{ fontSize: 15, color: "rgba(255,255,255,0.5)", lineHeight: 1.8 }}>
              Traditional LMS dashboards tell you who completed a module — not whether they were actually engaged. Without behavioral data, teams guess about engagement, redesign content blindly, and lose users to preventable friction points.
            </p>
            <ul style={{ listStyle: "none", padding: 0, margin: "28px 0 0", display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                "See exactly which lesson sections lose attention mid-session",
                "Detect when cognitive load becomes fatigue before users quit",
                "Identify which days and times engagement peaks",
                "Profile each user as goal-oriented, passive, or distracted",
              ].map((b, i) => (
                <li key={i} style={{ display: "flex", gap: 12, fontSize: 14, color: "rgba(255,255,255,0.65)", lineHeight: 1.6 }}>
                  <span style={{ color: LIME, fontWeight: 700, flexShrink: 0 }}>→</span>{b}
                </li>
              ))}
            </ul>
          </div>
          <AttentionChart />
        </section>

        {/* Insight cards */}
        <section style={{ background: "rgba(170,255,0,0.03)", borderTop: "1px solid rgba(170,255,0,0.08)", borderBottom: "1px solid rgba(170,255,0,0.08)" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto", padding: "72px 24px" }}>
            <div style={{ textAlign: "center", marginBottom: 48 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: LIME, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>Key Outcomes</div>
              <h2 style={{ fontSize: "clamp(26px, 6vw, 36px)", fontWeight: 800, letterSpacing: "-0.03em", margin: 0 }}>What you gain with Cognera</h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 24 }}>
              {INSIGHTS.map((ins, i) => (
                <div key={i} style={{ background: "rgba(170,255,0,0.05)", border: "1px solid rgba(170,255,0,0.12)", borderRadius: 18, padding: "28px 24px", transition: "transform 0.2s, border-color 0.2s" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(170,255,0,0.35)"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = ""; (e.currentTarget as HTMLElement).style.borderColor = "rgba(170,255,0,0.12)"; }}>
                  <div style={{ fontSize: 28, marginBottom: 14 }}>{ins.icon}</div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: "#fff", marginBottom: 8 }}>{ins.title}</div>
                  <div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", lineHeight: 1.65 }}>{ins.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works — vertical timeline */}
        <section style={{ maxWidth: 800, margin: "0 auto", padding: "80px 24px" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: LIME, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>Integration</div>
            <h2 style={{ fontSize: "clamp(26px, 6vw, 36px)", fontWeight: 800, letterSpacing: "-0.03em", margin: 0 }}>Up and running in days, not months</h2>
          </div>
          <div style={{ position: "relative", marginLeft: "28px" }}>
            <div style={{ position: "absolute", left: "-1px", top: 0, bottom: 0, width: 2, background: "linear-gradient(180deg, rgba(170,255,0,0.6) 0%, rgba(170,255,0,0.1) 100%)" }} />
            {STEPS.map((step, i) => (
              <div key={i} style={{ display: "flex", gap: 32, marginBottom: i < STEPS.length - 1 ? 48 : 0, position: "relative" }}>
                <div style={{ position: "absolute", left: "-29px", top: 0, width: 56, height: 56, borderRadius: "50%", background: BG, border: `2px solid ${LIME}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 800, color: LIME, zIndex: 1 }}>
                  {step.n}
                </div>
                <div style={{ paddingLeft: 48, paddingTop: 12 }}>
                  <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>{step.title}</div>
                  <div style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", lineHeight: 1.7 }}>{step.body}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section style={{ background: `linear-gradient(135deg, rgba(170,255,0,0.08) 0%, rgba(0,0,0,0) 60%)`, borderTop: "1px solid rgba(170,255,0,0.12)" }}>
          <div style={{ maxWidth: 700, margin: "0 auto", padding: "80px 24px", textAlign: "center" }}>
            <h2 style={{ fontSize: "clamp(30px, 7vw, 40px)", fontWeight: 900, letterSpacing: "-0.04em", margin: "0 0 16px" }}>Ready to understand your users?</h2>
            <p style={{ fontSize: 16, color: "rgba(255,255,255,0.5)", margin: "0 0 36px" }}>
              Start mapping real behavior — not just clicks and completions.
            </p>
            <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
              <a href="/get-started" style={{ padding: "14px 32px", background: LIME, color: "#030A14", borderRadius: 12, fontWeight: 700, fontSize: 14, textDecoration: "none", flex: "1 1 auto", minWidth: 160 }}>Get Started Free</a>
              <a href="/company/contact" style={{ padding: "14px 32px", background: "rgba(170,255,0,0.1)", color: LIME, border: "1px solid rgba(170,255,0,0.3)", borderRadius: 12, fontWeight: 600, fontSize: 14, textDecoration: "none", flex: "1 1 auto", minWidth: 160 }}>Talk to Sales</a>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
}
