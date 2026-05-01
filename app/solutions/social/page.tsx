"use client";
import { Waves, Repeat, Siren, Flame, Clock, Users } from 'lucide-react';

import { useState, useEffect, useRef } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const CYAN = "#06B6D4";
const CYAN_DIM = "rgba(6,182,212,0.1)";
const BG = "#030A0C";

const FEED_ITEMS = [
  { user: "@ananya_k", type: "Short Video", duration: "2m 14s", depth: 91, platform: "Reels" },
  { user: "@rajeev_s", type: "Real-time Stream", duration: "18m 02s", depth: 76, platform: "Real-time" },
  { user: "@priya.m", type: "Community Post", duration: "0m 48s", depth: 34, platform: "Feed" },
  { user: "@vishal99", type: "Story Sequence", duration: "1m 05s", depth: 82, platform: "Stories" },
  { user: "@deepthi_r", type: "Group Chat", duration: "6m 33s", depth: 58, platform: "Messages" },
];

const CONTENT_TYPES = [
  { type: "Short Video", avgDepth: 88, retentionBump: "+34%", trend: "↑", color: "#06B6D4" },
  { type: "Real-time Events", avgDepth: 79, retentionBump: "+28%", trend: "↑", color: "#3B82F6" },
  { type: "Stories", avgDepth: 64, retentionBump: "+15%", trend: "↑", color: "#8B5CF6" },
  { type: "Feed Posts", avgDepth: 41, retentionBump: "+5%", trend: "→", color: "#6B7280" },
  { type: "Group Chat", avgDepth: 55, retentionBump: "+11%", trend: "↑", color: "#10B981" },
];

const FEATURES = [
  { icon: <Waves size={24} />, title: "Scroll Depth Mapping", desc: "Track exactly how far users scroll and where they stop — across every content type and format." },
  { icon: <Flame size={24} />, title: "Viral Content Intelligence", desc: "Identify behavioral patterns that predict viral spread before content blows up or flops." },
  { icon: <Clock size={24} />, title: "Peak Engagement Windows", desc: "Know exactly when your audience is most receptive and schedule content drops accordingly." },
  { icon: <Repeat size={24} />, title: "Re-share Behavior Triggers", desc: "Understand the behavioral sequence that precedes a share, save, or repost action." },
  { icon: <Users size={24} />, title: "Community Health Scoring", desc: "Track community engagement depth across groups and forums. Identify at-risk communities early." },
  { icon: <Siren size={24} />, title: "Rage Scroll Detection", desc: "Identify when users scroll rapidly without engaging — a signal that your feed algorithm needs tuning." },
];

function RealtimeFeed() {
  const [items, setItems] = useState(FEED_ITEMS);
  const k = useRef(100);
  useEffect(() => {
    const id = setInterval(() => {
      k.current++;
      const templates = [
        { user: "@user_" + k.current, type: "Short Video", duration: `${Math.floor(Math.random() * 3) + 1}m ${Math.floor(Math.random() * 59)}s`, depth: Math.floor(Math.random() * 40) + 60, platform: "Reels" },
        { user: "@creator_" + k.current, type: "Real-time Stream", duration: `${Math.floor(Math.random() * 20) + 5}m 00s`, depth: Math.floor(Math.random() * 30) + 65, platform: "Real-time" },
      ];
      const newItem = templates[Math.floor(Math.random() * templates.length)];
      setItems(prev => [newItem, ...prev.slice(0, 4)]);
    }, 2200);
    return () => clearInterval(id);
  }, []);

  return (
    <div style={{ background: "rgba(6,182,212,0.04)", border: "1px solid rgba(6,182,212,0.15)", borderRadius: 20, overflow: "hidden" }}>
      <div style={{ padding: "14px 20px", borderBottom: "1px solid rgba(6,182,212,0.1)", display: "flex", alignItems: "center", gap: 8 }}>
        <div style={{ width: 7, height: 7, borderRadius: "50%", background: CYAN, animation: "pulse 1.5s ease infinite" }} />
        <span style={{ fontSize: 11, fontWeight: 700, color: CYAN, letterSpacing: "0.1em", textTransform: "uppercase" }}>Real-time Session Stream</span>
      </div>
      <div style={{ padding: "6px 0" }}>
        {items.map((item, i) => (
          <div key={i} style={{ padding: "12px 20px", borderBottom: "1px solid rgba(255,255,255,0.04)", display: "grid", gridTemplateColumns: "120px 80px 80px 1fr", gap: 12, alignItems: "center", opacity: 1 - i * 0.18, animation: i === 0 ? "slideDown 0.35s ease" : "none" }}>
            <span style={{ fontSize: 12, fontWeight: 600, color: CYAN, fontFamily: "monospace" }}>{item.user}</span>
            <span style={{ fontSize: 11, color: "rgba(255,255,255,0.5)" }}>{item.type}</span>
            <span style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", fontFamily: "monospace" }}>{item.duration}</span>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ flex: 1, height: 4, background: "rgba(255,255,255,0.06)", borderRadius: 2 }}>
                <div style={{ height: "100%", background: item.depth > 70 ? CYAN : "rgba(255,255,255,0.3)", borderRadius: 2, width: `${item.depth}%`, transition: "width 0.5s ease" }} />
              </div>
              <span style={{ fontSize: 11, color: CYAN, fontWeight: 700, width: 32 }}>{item.depth}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function SocialPage() {
  return (
    <div style={{ background: BG, minHeight: "100vh", color: "#fff", fontFamily: "'Inter', system-ui, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
        @keyframes pulse{0%,100%{opacity:1;box-shadow:0 0 8px rgba(6,182,212,0.6)}50%{opacity:0.5;box-shadow:0 0 16px rgba(6,182,212,0.3)}}
        @keyframes slideDown{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}
      `}</style>
      <Navbar />
      <div style={{ paddingTop: 96 }}>

        {/* Hero with live feed */}
        <section style={{ borderBottom: "1px solid rgba(6,182,212,0.08)", position: "relative" }}>
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(6,182,212,0.08) 0%, transparent 65%)", pointerEvents: "none" }} />
          <div style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 32px", display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 64, alignItems: "center" }}>
            <div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: CYAN_DIM, border: "1px solid rgba(6,182,212,0.3)", borderRadius: 999, padding: "6px 16px", marginBottom: 28 }}>
                <span style={{ fontSize: 11, fontWeight: 700, color: CYAN, letterSpacing: "0.1em", textTransform: "uppercase" }}>Social Platform Intelligence</span>
              </div>
              <h1 style={{ fontSize: "clamp(38px,5.5vw,62px)", fontWeight: 900, lineHeight: 1.06, letterSpacing: "-0.04em", margin: "0 0 20px" }}>
                Optimise feed engagement.<br /><span style={{ color: CYAN }}>Without invading privacy.</span>
              </h1>
              <p style={{ fontSize: 16, color: "rgba(255,255,255,0.5)", lineHeight: 1.75, margin: "0 0 36px" }}>
                Cognera tracks scroll depth, content interaction patterns, and engagement quality across every content type — short video, real-time, stories, feed — to help you build algorithms that actually serve users.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
                {[{ v: "3.1×", l: "Engagement Lift" }, { v: "62%", l: "Rage Scroll Reduction" }, { v: "Zero", l: "PII Required" }].map((s, i) => (
                  <div key={i} style={{ background: CYAN_DIM, border: "1px solid rgba(6,182,212,0.2)", borderRadius: 12, padding: "16px 12px", textAlign: "center" }}>
                    <div style={{ fontSize: 22, fontWeight: 800, color: CYAN }}>{s.v}</div>
                    <div style={{ fontSize: 11, color: "rgba(255,255,255,0.45)", marginTop: 4 }}>{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
            <RealtimeFeed />
          </div>
        </section>

        {/* Content type performance */}
        <section style={{ maxWidth: 1200, margin: "0 auto", padding: "72px 32px" }}>
          <div style={{ marginBottom: 36 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: CYAN, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>Content Intelligence</div>
            <h2 style={{ fontSize: 30, fontWeight: 800, letterSpacing: "-0.03em", margin: 0 }}>Which formats actually drive retention?</h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {CONTENT_TYPES.map((c, i) => (
              <div key={i} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: "20px 24px", display: "grid", gridTemplateColumns: "160px 1fr 100px 100px", alignItems: "center", gap: 24 }}>
                <span style={{ fontSize: 14, fontWeight: 600 }}>{c.type}</span>
                <div style={{ height: 8, background: "rgba(255,255,255,0.06)", borderRadius: 4 }}>
                  <div style={{ height: "100%", background: c.color, borderRadius: 4, width: `${c.avgDepth}%` }} />
                </div>
                <span style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", textAlign: "center" }}>Depth: {c.avgDepth}%</span>
                <span style={{ fontSize: 14, fontWeight: 700, color: c.color, textAlign: "right" }}>{c.retentionBump} {c.trend}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Features */}
        <section style={{ background: "rgba(6,182,212,0.03)", borderTop: "1px solid rgba(6,182,212,0.08)" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto", padding: "64px 32px" }}>
            <div style={{ textAlign: "center", marginBottom: 44 }}>
              <h2 style={{ fontSize: 32, fontWeight: 800, letterSpacing: "-0.03em", margin: 0 }}>Built for social platforms</h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}>
              {FEATURES.map((f, i) => (
                <div key={i} style={{ background: "rgba(6,182,212,0.05)", border: "1px solid rgba(6,182,212,0.1)", borderRadius: 18, padding: "24px 22px", transition: "all 0.2s" }}
                  onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "rgba(6,182,212,0.35)"; el.style.transform = "translateY(-3px)"; }}
                  onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "rgba(6,182,212,0.1)"; el.style.transform = ""; }}>
                  <div style={{ fontSize: 26, marginBottom: 12 }}>{f.icon}</div>
                  <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 8 }}>{f.title}</div>
                  <div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", lineHeight: 1.65 }}>{f.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section style={{ maxWidth: 700, margin: "0 auto", padding: "80px 32px", textAlign: "center" }}>
          <h2 style={{ fontSize: 38, fontWeight: 900, letterSpacing: "-0.04em", margin: "0 0 14px" }}>Build a feed users actually love.</h2>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.5)", margin: "0 0 36px" }}>Behavioral intelligence that improves engagement without compromising trust.</p>
          <a href="/get-started" style={{ display: "inline-flex", padding: "15px 36px", background: CYAN, color: "#030A0C", borderRadius: 12, fontWeight: 700, fontSize: 14, textDecoration: "none" }}>
            Get Started Free &rarr;
          </a>
        </section>
      </div>
      <Footer />
    </div>
  );
}
