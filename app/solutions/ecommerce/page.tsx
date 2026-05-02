"use client";
import { Sunrise, Flame, Target, Link as LinkIcon, BarChart3, Zap, Moon, Search, Clock, Box } from 'lucide-react';

import { useEffect, useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const LIME = "#AAFF00";
const LIME_DIM = "rgba(170,255,0,0.1)";
const BG = "#030A14";

const FUNNEL_STAGES = [
  { label: "Product Views", value: 12400, pct: 100, color: "#AAFF00" },
  { label: "Category Browse", value: 8300, pct: 67, color: "#84CC16" },
  { label: "Cart Add", value: 3600, pct: 29, color: "#65A30D" },
  { label: "Checkout Start", value: 1800, pct: 15, color: "#4D7C0F" },
  { label: "Purchase", value: 960, pct: 7.7, color: "#365314" },
];

const BEHAVIORS = [
  { time: "06–09", label: "Morning Browse", pct: 18, icon: <Sunrise size={16} /> },
  { time: "12–14", label: "Lunch Intent", pct: 34, icon: <Zap size={16} /> },
  { time: "19–22", label: "Prime Time", pct: 67, icon: <Flame size={16} /> },
  { time: "22–24", label: "Late Night", pct: 29, icon: <Moon size={16} /> },
];

const FEATURES = [
  { icon: <Target size={24} />, title: "Purchase Intent Scoring", desc: "Every session scored in real time. See which users are in high-intent mode without any personal data." },
  { icon: <Search size={24} />, title: "Abandonment Root Cause", desc: "Was it price, distraction, or confusion? Behavioral patterns during checkout reveal the real reason." },
  { icon: <Clock size={24} />, title: "Peak Hours Campaign Timing", desc: "Temporal pattern analysis identifies exactly when your shoppers are most receptive to convert." },
  { icon: <LinkIcon size={24} />, title: "Cross-Platform Triggers", desc: "Understand what digital activities precede a purchase. Map the context that brings users to buy." },
  { icon: <Box size={24} />, title: "Micro-Abandonment Detection", desc: "Flags the exact moment a user pauses or exits — before they actually leave the funnel." },
  { icon: <BarChart3 size={24} />, title: "Cohort Comparison", desc: "Compare first-time vs. returning buyer behavior patterns to optimize for each segment distinctly." },
];

function FunnelChart() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setTimeout(() => setMounted(true), 300); }, []);
  return (
    <div style={{ background: "rgba(170,255,0,0.04)", border: "1px solid rgba(170,255,0,0.15)", borderRadius: 20, padding: "28px 24px" }}>
      <div style={{ fontSize: 11, fontWeight: 700, color: LIME, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 20 }}>Conversion Funnel</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {FUNNEL_STAGES.map((stage, i) => (
          <div key={i}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
              <span style={{ fontSize: 12, color: "rgba(255,255,255,0.6)", fontWeight: 500 }}>{stage.label}</span>
              <span style={{ fontSize: 12, color: stage.color, fontWeight: 700 }}>{stage.value.toLocaleString()} · {stage.pct}%</span>
            </div>
            <div style={{ height: 10, background: "rgba(255,255,255,0.06)", borderRadius: 5, overflow: "hidden" }}>
              <div style={{
                height: "100%", background: stage.color, borderRadius: 5,
                width: mounted ? `${stage.pct}%` : "0%",
                transition: `width 0.8s cubic-bezier(0.34,1.56,0.64,1) ${i * 100}ms`,
              }} />
            </div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 16, padding: "12px 16px", background: "rgba(170,255,0,0.08)", borderRadius: 10, fontSize: 12, color: LIME, fontWeight: 600 }}>
        <Target size={20} className="inline mr-2" /> 40% cart abandonment reduction reported by Cognera customers
      </div>
    </div>
  );
}

export default function EcommercePage() {
  return (
    <div style={{ background: BG, minHeight: "100vh", color: "#fff", fontFamily: "'Inter', system-ui, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
        @keyframes fadeInRight { from{opacity:0;transform:translateX(-20px)} to{opacity:1;transform:translateX(0)} }
        .fade-right { animation: fadeInRight 0.6s cubic-bezier(0.16,1,0.3,1) both; }
        .fr2{animation-delay:0.1s} .fr3{animation-delay:0.2s} .fr4{animation-delay:0.3s}
      `}</style>
      <Navbar />
      <div style={{ paddingTop: 96 }}>

        {/* Hero — split with diagonal */}
        <section style={{ position: "relative", overflow: "hidden", minHeight: "auto" }}>
          <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse 70% 60% at 30% 50%, rgba(170,255,0,0.1) 0%, transparent 65%)`, pointerEvents: "none" }} />
          <div style={{ maxWidth: 1200, margin: "0 auto", padding: "60px 24px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 60, alignItems: "center" }}>
            <div>
              <div className="fade-right" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: LIME_DIM, border: "1px solid rgba(170,255,0,0.3)", borderRadius: 999, padding: "6px 16px", marginBottom: 28 }}>
                <span style={{ fontSize: 11, fontWeight: 700, color: LIME, letterSpacing: "0.1em", textTransform: "uppercase" }}>E-Commerce Intelligence</span>
              </div>
              <h1 className="fade-right fr2" style={{ fontSize: "clamp(32px, 8vw, 60px)", fontWeight: 900, lineHeight: 1.08, letterSpacing: "-0.04em", margin: "0 0 20px" }}>
                Understand every step<br /><span style={{ color: LIME }}>of the buyer journey.</span>
              </h1>
              <p className="fade-right fr3" style={{ fontSize: 16, color: "rgba(255,255,255,0.5)", lineHeight: 1.75, margin: "0 0 36px", maxWidth: 500 }}>
                Cognera automatically classifies sessions into browsing, consideration, and high-intent purchasing modes — without ever needing personal data.
              </p>
              <div className="fade-right fr4" style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                <a href="/get-started" style={{ padding: "13px 28px", background: LIME, color: "#030A14", borderRadius: 12, fontWeight: 700, fontSize: 14, textDecoration: "none", textAlign: "center", flex: "1 1 auto", minWidth: 160 }}>Start Free Trial</a>
                <a href="/company/contact" style={{ padding: "13px 28px", background: "rgba(170,255,0,0.1)", color: LIME, border: "1px solid rgba(170,255,0,0.25)", borderRadius: 12, fontWeight: 600, fontSize: 14, textDecoration: "none", textAlign: "center", flex: "1 1 auto", minWidth: 160 }}>Request Demo</a>
              </div>
            </div>
            <FunnelChart />
          </div>
        </section>

        {/* Shopping hours heatmap */}
        <section style={{ background: "rgba(170,255,0,0.03)", borderTop: "1px solid rgba(170,255,0,0.08)", borderBottom: "1px solid rgba(170,255,0,0.08)" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto", padding: "64px 24px" }}>
            <div style={{ marginBottom: 36 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: LIME, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 10 }}>Temporal Intelligence</div>
              <h2 style={{ fontSize: "clamp(24px, 5vw, 30px)", fontWeight: 800, letterSpacing: "-0.03em", margin: 0 }}>Peak commercial hours, mapped by behavior</h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
              {BEHAVIORS.map((b, i) => (
                <div key={i} style={{ background: `rgba(170,255,0,${0.03 + i * 0.03})`, border: "1px solid rgba(170,255,0,0.15)", borderRadius: 16, padding: "24px 20px", position: "relative", overflow: "hidden" }}>
                  <div style={{ fontSize: 24, marginBottom: 12 }}>{b.icon}</div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "rgba(255,255,255,0.5)", marginBottom: 4 }}>{b.time}</div>
                  <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 16 }}>{b.label}</div>
                  <div style={{ height: 4, background: "rgba(255,255,255,0.08)", borderRadius: 2 }}>
                    <div style={{ height: "100%", background: LIME, borderRadius: 2, width: `${b.pct}%` }} />
                  </div>
                  <div style={{ marginTop: 6, fontSize: 11, color: LIME, fontWeight: 700 }}>{b.pct}% peak intent</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Feature grid */}
        <section style={{ maxWidth: 1200, margin: "0 auto", padding: "72px 24px" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: LIME, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>Capabilities</div>
            <h2 style={{ fontSize: "clamp(28px, 6vw, 36px)", fontWeight: 800, letterSpacing: "-0.03em", margin: 0 }}>Everything you need to convert more</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
            {FEATURES.map((f, i) => (
              <div key={i} style={{ background: "rgba(170,255,0,0.04)", border: "1px solid rgba(170,255,0,0.1)", borderRadius: 18, padding: "28px 24px", cursor: "default", transition: "all 0.2s" }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "rgba(170,255,0,0.08)"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(170,255,0,0.3)"; (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "rgba(170,255,0,0.04)"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(170,255,0,0.1)"; (e.currentTarget as HTMLElement).style.transform = ""; }}>
                <div style={{ fontSize: 26, marginBottom: 14 }}>{f.icon}</div>
                <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 8 }}>{f.title}</div>
                <div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", lineHeight: 1.65 }}>{f.desc}</div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section style={{ background: `linear-gradient(135deg, rgba(170,255,0,0.06) 0%, transparent 60%)`, borderTop: "1px solid rgba(170,255,0,0.1)" }}>
          <div style={{ maxWidth: 700, margin: "0 auto", padding: "80px 24px", textAlign: "center" }}>
            <h2 style={{ fontSize: "clamp(30px, 7vw, 40px)", fontWeight: 900, letterSpacing: "-0.04em", margin: "0 0 14px" }}>Stop guessing why carts abandon.</h2>
            <p style={{ fontSize: 16, color: "rgba(255,255,255,0.5)", margin: "0 0 36px" }}>See exactly where, when, and why buyers drop off — and fix the right problem.</p>
            <a href="/get-started" style={{ display: "inline-flex", padding: "15px 36px", background: LIME, color: "#030A14", borderRadius: 14, fontWeight: 800, fontSize: 15, textDecoration: "none" }}>
              Start for Free &rarr;
            </a>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
}
