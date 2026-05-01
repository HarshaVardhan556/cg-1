"use client";
import { Rocket, Zap, Target, Banknote, BarChart3, TrendingUp, Trophy, Microscope, Beaker, Link2 } from 'lucide-react';

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const LIME = "#AAFF00";
const LIME_DIM = "rgba(170,255,0,0.1)";
const BG = "#060A03";

const STARTUP_STAGES = [
  { stage: "Pre-launch", desc: "Validate your core loop before burning runway. Understand behavioral intent from your first 100 users.", icon: <Rocket size={24} />, color: "#AAFF00" },
  { stage: "0 → 1K users", desc: "Find your stickiest user cohort. Understand which behavioral patterns predict long-term retention.", icon: <TrendingUp size={24} />, color: "#84CC16" },
  { stage: "1K → 10K users", desc: "Identify your power users. Understand what separates retained users from churned ones behaviorally.", icon: <Zap size={24} />, color: "#65A30D" },
  { stage: "10K+ Scale", desc: "Move from intuition to evidence. Behavioral data guides every product and growth decision.", icon: <Trophy size={24} />, color: "#4D7C0F" },
];

const METRICS = [
  { val: "30min", label: "Average SDK setup time" },
  { val: "Free", label: "Up to 10K monthly sessions" },
  { val: "No", label: "Data scientists required" },
  { val: "Day 1", label: "Insights from your first session" },
];

const FEATURES = [
  { icon: <Target size={24} />, title: "North Star Metric Finder", desc: "Behavioral cohort analysis identifies which product actions correlate with retention — before you commit to the wrong KPI." },
  { icon: <Microscope size={24} />, title: "PMF Signal Detection", desc: "Product-market fit is a behavior, not a feeling. Cognera surfaces the retention and depth patterns that signal PMF early." },
  { icon: <Banknote size={24} />, title: "Churn Prediction", desc: "Detect at-risk users 2–3 sessions before they actually churn. Trigger re-engagement while there's still time." },
  { icon: <Beaker size={24} />, title: "Feature Experiment Analysis", desc: "A/B test behavioral outcomes, not just clicks. Understand if your new feature deepens engagement or just adds noise." },
  { icon: <BarChart3 size={24} />, title: "Investor-Ready Metrics", desc: "Pre-built engagement depth and retention reports that tell the behavioral story investors actually want to see." },
  { icon: <Link2 size={24} />, title: "Lightweight SDK", desc: "10KB SDK, 2-minute integration. No data warehouse, no analyst team — just actionable behavioral insights." },
];

function GrowthChart() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setTimeout(() => setMounted(true), 300); }, []);
  const DATA = [12, 18, 27, 31, 28, 45, 62, 78, 91, 88, 104, 119];
  const max = Math.max(...DATA);
  return (
    <div style={{ background: "rgba(170,255,0,0.04)", border: "1px solid rgba(170,255,0,0.15)", borderRadius: 20, padding: "24px" }}>
      <div style={{ fontSize: 11, fontWeight: 700, color: LIME, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>Growth Trajectory</div>
      <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", marginBottom: 20 }}>Monthly active sessions (K)</div>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 100 }}>
        {DATA.map((d, i) => (
          <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
            <div style={{
              width: "100%", borderRadius: "4px 4px 0 0",
              background: `linear-gradient(180deg, ${LIME} 0%, rgba(170,255,0,0.4) 100%)`,
              height: mounted ? `${(d / max) * 100}%` : "0%",
              transition: `height 0.6s cubic-bezier(0.34,1.56,0.64,1) ${i * 50}ms`,
            }} />
            <span style={{ fontSize: 8, color: "rgba(255,255,255,0.3)" }}>{["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"][i]}</span>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 16, display: "flex", gap: 20 }}>
        <div><div style={{ fontSize: 20, fontWeight: 800, color: LIME }}>119K</div><div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)" }}>Dec sessions</div></div>
        <div><div style={{ fontSize: 20, fontWeight: 800, color: LIME }}>+892%</div><div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)" }}>YoY growth</div></div>
      </div>
    </div>
  );
}

export default function StartupsPage() {
  const [activeStage, setActiveStage] = useState(0);
  return (
    <div style={{ background: BG, minHeight: "100vh", color: "#fff", fontFamily: "'Inter', system-ui, sans-serif" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');`}</style>
      <Navbar />
      <div style={{ paddingTop: 96 }}>

        {/* Hero */}
        <section style={{ position: "relative", borderBottom: "1px solid rgba(170,255,0,0.08)" }}>
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 70% 60% at 50% 0%, rgba(170,255,0,0.07) 0%, transparent 65%)", pointerEvents: "none" }} />
          <div style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 32px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}>
            <div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: LIME_DIM, border: "1px solid rgba(170,255,0,0.3)", borderRadius: 999, padding: "6px 16px", marginBottom: 28 }}>
                <span style={{ fontSize: 11, fontWeight: 700, color: LIME, letterSpacing: "0.1em", textTransform: "uppercase" }}>Startup Intelligence</span>
              </div>
              <h1 style={{ fontSize: "clamp(38px,5.5vw,62px)", fontWeight: 900, lineHeight: 1.06, letterSpacing: "-0.04em", margin: "0 0 20px" }}>
                Launch with confidence.<br /><span style={{ color: LIME }}>Scale with certainty.</span>
              </h1>
              <p style={{ fontSize: 16, color: "rgba(255,255,255,0.5)", lineHeight: 1.75, margin: "0 0 36px" }}>
                Stop guessing whether your product has traction. Cognera gives you the behavioral evidence you need to find PMF, identify your power users, and make every decision data-driven — from Day 1.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 14 }}>
                {METRICS.map((m, i) => (
                  <div key={i} style={{ background: LIME_DIM, border: "1px solid rgba(170,255,0,0.15)", borderRadius: 12, padding: "16px 18px" }}>
                    <div style={{ fontSize: 22, fontWeight: 800, color: LIME }}>{m.val}</div>
                    <div style={{ fontSize: 12, color: "rgba(255,255,255,0.45)", marginTop: 4 }}>{m.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <GrowthChart />
          </div>
        </section>

        {/* Startup stage selector */}
        <section style={{ maxWidth: 1100, margin: "0 auto", padding: "72px 32px" }}>
          <div style={{ marginBottom: 36 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: LIME, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>Your Stage</div>
            <h2 style={{ fontSize: 32, fontWeight: 800, letterSpacing: "-0.03em", margin: 0 }}>Behavioral intelligence for every phase</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16 }}>
            {STARTUP_STAGES.map((s, i) => (
              <div key={i} onClick={() => setActiveStage(i)}
                style={{ background: activeStage === i ? `${s.color}14` : "rgba(255,255,255,0.03)", border: `1px solid ${activeStage === i ? s.color + "40" : "rgba(255,255,255,0.07)"}`, borderRadius: 18, padding: "24px 20px", cursor: "pointer", transition: "all 0.2s", transform: activeStage === i ? "translateY(-4px)" : "" }}>
                <div style={{ fontSize: 28, marginBottom: 12 }}>{s.icon}</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: activeStage === i ? s.color : "#fff", marginBottom: 10 }}>{s.stage}</div>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.45)", lineHeight: 1.6 }}>{s.desc}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Features */}
        <section style={{ background: "rgba(170,255,0,0.03)", borderTop: "1px solid rgba(170,255,0,0.07)" }}>
          <div style={{ maxWidth: 1100, margin: "0 auto", padding: "64px 32px" }}>
            <div style={{ textAlign: "center", marginBottom: 44 }}>
              <h2 style={{ fontSize: 32, fontWeight: 800, letterSpacing: "-0.03em", margin: 0 }}>Everything startups need. Nothing they don't.</h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}>
              {FEATURES.map((f, i) => (
                <div key={i} style={{ background: "rgba(170,255,0,0.04)", border: "1px solid rgba(170,255,0,0.1)", borderRadius: 18, padding: "24px 20px", transition: "all 0.2s" }}
                  onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "rgba(170,255,0,0.3)"; el.style.transform = "translateY(-4px)"; }}
                  onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "rgba(170,255,0,0.1)"; el.style.transform = ""; }}>
                  <div style={{ fontSize: 26, marginBottom: 12 }}>{f.icon}</div>
                  <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 8 }}>{f.title}</div>
                  <div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", lineHeight: 1.65 }}>{f.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section style={{ maxWidth: 700, margin: "0 auto", padding: "80px 32px", textAlign: "center" }}>
          <h2 style={{ fontSize: 38, fontWeight: 900, letterSpacing: "-0.04em", margin: "0 0 14px" }}>Find PMF faster. Waste less runway.</h2>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.5)", margin: "0 0 36px" }}>Start free today. No credit card. No data scientists. Just behavioral truth.</p>
          <a href="/get-started" style={{ display: "inline-flex", padding: "15px 36px", background: LIME, color: "#060A03", borderRadius: 12, fontWeight: 800, fontSize: 15, textDecoration: "none" }}>
            Start Free &rarr;
          </a>
        </section>
      </div>
      <Footer />
    </div>
  );
}
