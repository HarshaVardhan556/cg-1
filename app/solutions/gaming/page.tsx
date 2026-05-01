"use client";
import { Gamepad2, Trophy, Bell, TrendingDown, Zap, BarChart3 } from 'lucide-react';

import { useState, useEffect, useRef } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const LIME = "#AAFF00";
const LIME_DIM = "rgba(170,255,0,0.1)";
const BG = "#030A14";

const METRICS = [
  { label: "D7 Retention", current: "61%", change: "↑ 37pp", isPositive: true },
  { label: "Session Length", current: "11.8m", change: "↑ 181%", isPositive: true },
  { label: "Rage Quits", current: "6%", change: "↓ 67%", isPositive: true },
  { label: "Return Rate", current: "74%", change: "↑ 139%", isPositive: true },
];

const PLAYER_STATES = [
  { state: "Flow Zone", pct: 23, desc: "Deep engagement, peak retention window", color: "#AAFF00" },
  { state: "Curious Explore", pct: 41, desc: "Active but unfocused — opportunity to guide", color: "#84CC16" },
  { state: "Frustrated", pct: 19, desc: "Stuck or confused — churn risk if unaddressed", color: "#EF4444" },
  { state: "Passive Observer", pct: 17, desc: "Low intent — not engaged, possible idle", color: "#6B7280" },
];

const FEATURES = [
  { icon: <Gamepad2 size={24} />, title: "Session State Classification", desc: "Every game session automatically classified: Flow, Explore, Frustrated, or Passive. Real-time, no manual tagging." },
  { icon: <TrendingDown size={24} />, title: "Rage Quit Detection", desc: "Identify the exact game state, level, or UI moment that triggers rage quits across your player base." },
  { icon: <Trophy size={24} />, title: "Leaderboard Engagement Mapping", desc: "See how competitive elements affect session depth and return frequency across skill segments." },
  { icon: <Zap size={24} />, title: "Onboarding Friction Scoring", desc: "Map where new players lose momentum in their first 3 sessions and fix it before they churn forever." },
  { icon: <Bell size={24} />, title: "Re-engagement Trigger Timing", desc: "Identify the behavioral threshold that predicts a player won't return — and trigger retention before they don't." },
  { icon: <BarChart3 size={24} />, title: "Cross-Game Behavior Profiles", desc: "Understand how players behave across your entire game portfolio and personalize recommendations accordingly." },
];

function PlayerStateWheel() {
  const [hovered, setHovered] = useState<number | null>(null);
  return (
    <div style={{ background: "rgba(170,255,0,0.04)", border: "1px solid rgba(170,255,0,0.15)", borderRadius: 20, padding: "28px 24px" }}>
      <div style={{ fontSize: 11, fontWeight: 700, color: LIME, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 20 }}>Player State Distribution</div>
      {PLAYER_STATES.map((state, i) => (
        <div key={i} style={{ marginBottom: 16, cursor: "pointer" }}
          onMouseEnter={() => setHovered(i)}
          onMouseLeave={() => setHovered(null)}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: hovered === i ? state.color : "#fff", transition: "color 0.2s" }}>{state.state}</span>
            <span style={{ fontSize: 13, fontWeight: 700, color: state.color }}>{state.pct}%</span>
          </div>
          <div style={{ height: 8, background: "rgba(255,255,255,0.06)", borderRadius: 4, overflow: "hidden" }}>
            <div style={{ height: "100%", background: state.color, borderRadius: 4, width: `${state.pct}%`, opacity: hovered === i ? 1 : 0.6, transition: "all 0.2s" }} />
          </div>
          {hovered === i && <div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", marginTop: 6, animation: "fadeIn 0.2s ease" }}>{state.desc}</div>}
        </div>
      ))}
    </div>
  );
}

export default function GamingPage() {
  return (
    <div style={{ background: BG, minHeight: "100vh", color: "#fff", fontFamily: "'Inter', system-ui, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
        @keyframes fadeIn{from{opacity:0}to{opacity:1}}
        @keyframes glow{0%,100%{text-shadow:0 0 20px rgba(170,255,0,0.5)}50%{text-shadow:0 0 40px rgba(170,255,0,0.9)}}
        .glow-text{animation:glow 3s ease-in-out infinite}
      `}</style>
      <Navbar />
      <div style={{ paddingTop: 96 }}>

        {/* Hero — dark dramatic with metric before/after */}
        <section style={{ position: "relative", borderBottom: "1px solid rgba(170,255,0,0.1)", overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 80% 60% at 50% 100%, rgba(170,255,0,0.12) 0%, transparent 60%)", pointerEvents: "none" }} />
          {/* Animated particles */}
          <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
            {[...Array(12)].map((_, i) => (
              <div key={i} style={{
                position: "absolute", width: 2, height: 2, borderRadius: "50%", background: LIME,
                left: `${8 + i * 8}%`, top: `${20 + (i % 3) * 25}%`,
                opacity: 0.3 + (i % 4) * 0.1,
                animation: `glow ${2 + i * 0.3}s ease-in-out infinite`,
              }} />
            ))}
          </div>
          <div style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 32px 80px", position: "relative" }}>
            <div style={{ textAlign: "center", marginBottom: 64 }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: LIME_DIM, border: "1px solid rgba(170,255,0,0.3)", borderRadius: 999, padding: "6px 16px", marginBottom: 28 }}>
                <span style={{ fontSize: 11, fontWeight: 700, color: LIME, letterSpacing: "0.1em", textTransform: "uppercase" }}>Gaming Intelligence</span>
              </div>
              <h1 className="glow-text" style={{ fontSize: "clamp(44px,7vw,80px)", fontWeight: 900, lineHeight: 1.0, letterSpacing: "-0.05em", margin: "0 0 24px", color: LIME }}>
                Retain players longer.
              </h1>
              <h2 style={{ fontSize: "clamp(24px,3.5vw,44px)", fontWeight: 800, letterSpacing: "-0.04em", margin: "0 0 20px", color: "#fff" }}>
                Understand exactly why they leave.
              </h2>
              <p style={{ fontSize: 18, color: "rgba(255,255,255,0.5)", lineHeight: 1.7, maxWidth: 560, margin: "0 auto" }}>
                Cognera classifies every gaming session by player state — flow, exploration, frustration, or passive — in real time. No PII, no guesswork.
              </p>
            </div>

            {/* Clean metrics without strikeout */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16 }}>
              {METRICS.map((m, i) => (
                <div key={i} style={{ background: "rgba(170,255,0,0.06)", border: "1px solid rgba(170,255,0,0.15)", borderRadius: 16, padding: "22px 18px", textAlign: "center" }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: "rgba(255,255,255,0.4)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 12 }}>{m.label}</div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12 }}>
                    <span style={{ fontSize: 32, fontWeight: 900, color: "#fff" }}>{m.current}</span>
                  </div>
                  <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", padding: "4px 10px", borderRadius: "100px", background: "rgba(170,255,0,0.1)", fontSize: 12, fontWeight: 700, color: LIME, marginTop: 12 }}>
                    {m.change}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Player states + capabilities */}
        <section style={{ maxWidth: 1200, margin: "0 auto", padding: "72px 32px", display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 60, alignItems: "start" }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: LIME, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 16 }}>Capabilities</div>
            <h2 style={{ fontSize: 34, fontWeight: 800, letterSpacing: "-0.03em", margin: "0 0 32px" }}>Deep player intelligence, built in</h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {FEATURES.map((f, i) => (
                <div key={i} style={{ background: "rgba(170,255,0,0.04)", border: "1px solid rgba(170,255,0,0.1)", borderRadius: 14, padding: "20px 18px", transition: "all 0.2s" }}
                  onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "rgba(170,255,0,0.35)"; el.style.background = "rgba(170,255,0,0.08)"; }}
                  onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "rgba(170,255,0,0.1)"; el.style.background = "rgba(170,255,0,0.04)"; }}>
                  <div style={{ fontSize: 22, marginBottom: 10 }}>{f.icon}</div>
                  <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 6 }}>{f.title}</div>
                  <div style={{ fontSize: 12, color: "rgba(255,255,255,0.45)", lineHeight: 1.6 }}>{f.desc}</div>
                </div>
              ))}
            </div>
          </div>
          <PlayerStateWheel />
        </section>

        {/* CTA */}
        <section style={{ background: "rgba(170,255,0,0.04)", borderTop: "1px solid rgba(170,255,0,0.1)" }}>
          <div style={{ maxWidth: 700, margin: "0 auto", padding: "80px 32px", textAlign: "center" }}>
            <h2 style={{ fontSize: 40, fontWeight: 900, letterSpacing: "-0.04em", margin: "0 0 14px" }}>Stop losing players to preventable rage quits.</h2>
            <p style={{ fontSize: 16, color: "rgba(255,255,255,0.5)", margin: "0 0 36px" }}>Understand player psychology at scale. Retain more. Ship better.</p>
            <a href="/get-started" style={{ display: "inline-flex", padding: "15px 36px", background: LIME, color: "#030A14", borderRadius: 12, fontWeight: 700, fontSize: 14, textDecoration: "none" }}>
              Start for Free &rarr;
            </a>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
}
