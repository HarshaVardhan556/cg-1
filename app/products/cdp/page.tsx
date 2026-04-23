"use client";

import { useEffect, useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// ─── Blue accent palette ───────────────────────────────────────────────────────
const B = {
  50:  "#EFF6FF",
  100: "#DBEAFE",
  200: "#BFDBFE",
  300: "#93C5FD",
  400: "#60A5FA",
  500: "#3B82F6",
  600: "#2563EB",
  700: "#1D4ED8",
  800: "#1E40AF",
  900: "#1E3A8A",
};

// ─── Animated particle canvas background ──────────────────────────────────────
function ParticleBg() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!;
    const ctx = c.getContext("2d")!;
    let raf: number;
    const W = () => c.width  = c.offsetWidth;
    const H = () => c.height = c.offsetHeight;
    W(); H();
    const ro = new ResizeObserver(() => { W(); H(); });
    ro.observe(c);

    const pts = Array.from({ length: 38 }, () => ({
      x: Math.random() * c.width,
      y: Math.random() * c.height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 1.8 + 0.6,
    }));

    function draw() {
      ctx.clearRect(0, 0, c.width, c.height);
      pts.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = c.width;
        if (p.x > c.width) p.x = 0;
        if (p.y < 0) p.y = c.height;
        if (p.y > c.height) p.y = 0;
      });
      // connections
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 130) {
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.strokeStyle = `rgba(96,165,250,${0.12 * (1 - d / 130)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
      pts.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(147,197,253,0.45)";
        ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    }
    draw();
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, []);
  return (
    <canvas ref={ref} style={{
      position: "absolute", inset: 0, width: "100%", height: "100%",
      pointerEvents: "none",
    }} />
  );
}

// ─── Animated DATA FLOW diagram (hero right panel) ────────────────────────────
function DataFlowDiagram() {
  const [pulse, setPulse] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setPulse(p => (p + 1) % 3), 900);
    return () => clearInterval(t);
  }, []);

  const apps = ["App 1", "App 2", "App 3"];
  const rows = [
    { label: "ENT", val: "4h 11m", color: B[400] },
    { label: "COM", val: "2h 38m", color: "#A78BFA" },
    { label: "SOC", val: "1h 40m", color: "#34D399" },
  ];

  return (
    <div style={{
      background: "rgba(15,23,42,0.7)",
      border: "1px solid rgba(96,165,250,0.2)",
      borderRadius: 20,
      padding: "28px 24px",
      backdropFilter: "blur(12px)",
      minWidth: 380,
    }}>
      {/* header */}
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 32 }}>
        <span style={{
          width: 8, height: 8, borderRadius: "50%",
          background: B[400], display: "inline-block",
          boxShadow: `0 0 8px ${B[400]}`,
          animation: "blink 1.4s ease-in-out infinite",
        }} />
        <span style={{ fontSize: 11, letterSpacing: "0.1em", color: B[300], fontFamily: "'DM Mono', monospace" }}>
          DATA FLOW LIVE
        </span>
      </div>

      {/* flow diagram */}
      <div style={{ display: "flex", alignItems: "center", gap: 0, marginBottom: 28 }}>
        {/* left: app nodes */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {apps.map((a, i) => (
            <div key={a} style={{
              background: "rgba(30,64,175,0.25)",
              border: `1px solid ${pulse === i ? B[400] : "rgba(96,165,250,0.2)"}`,
              borderRadius: 10,
              padding: "8px 16px",
              fontSize: 13,
              color: pulse === i ? B[200] : B[300],
              fontFamily: "'DM Mono', monospace",
              transition: "all 0.3s",
              boxShadow: pulse === i ? `0 0 12px ${B[500]}44` : "none",
            }}>{a}</div>
          ))}
        </div>

        {/* dashed lines */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16, padding: "0 12px" }}>
          {apps.map((a, i) => (
            <div key={a} style={{ display: "flex", alignItems: "center", height: 36 }}>
              <svg width="52" height="2" viewBox="0 0 52 2">
                <line x1="0" y1="1" x2="52" y2="1"
                  stroke={pulse === i ? B[400] : "rgba(96,165,250,0.25)"}
                  strokeWidth="1.5" strokeDasharray="4 3"
                  style={{ transition: "stroke 0.3s" }} />
              </svg>
              {/* dot on line */}
              <div style={{
                width: 7, height: 7, borderRadius: "50%",
                background: pulse === i ? B[400] : "rgba(96,165,250,0.3)",
                marginLeft: -4,
                boxShadow: pulse === i ? `0 0 8px ${B[400]}` : "none",
                transition: "all 0.3s",
              }} />
            </div>
          ))}
        </div>

        {/* center: Cognera SDK */}
        <div style={{
          width: 72, height: 72, borderRadius: "50%",
          background: `linear-gradient(135deg, ${B[600]}, ${B[800]})`,
          border: `2px solid ${B[400]}`,
          display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center",
          flexShrink: 0,
          boxShadow: `0 0 24px ${B[500]}55`,
          animation: "sdk-pulse 2.5s ease-in-out infinite",
        }}>
          <span style={{ fontSize: 9, color: B[200], letterSpacing: "0.06em", lineHeight: 1.3, textAlign: "center", fontFamily: "'DM Mono', monospace" }}>
            Cognera<br />SDK
          </span>
        </div>

        {/* right arrow */}
        <div style={{ padding: "0 12px", display: "flex", alignItems: "center" }}>
          <svg width="44" height="2" viewBox="0 0 44 2">
            <line x1="0" y1="1" x2="44" y2="1" stroke={B[400]} strokeWidth="1.5" strokeDasharray="4 3" />
          </svg>
          <svg width="7" height="10" viewBox="0 0 7 10" style={{ marginLeft: -2 }}>
            <path d="M0 0L7 5L0 10" fill="none" stroke={B[400]} strokeWidth="1.5" />
          </svg>
        </div>

        {/* right: sessions panel */}
        <div style={{
          background: "rgba(15,23,42,0.9)",
          border: `1px solid rgba(96,165,250,0.25)`,
          borderRadius: 12,
          padding: "14px 16px",
          minWidth: 110,
        }}>
          <div style={{ fontSize: 9, color: B[300], letterSpacing: "0.1em", marginBottom: 6, fontFamily: "'DM Mono', monospace" }}>SESSIONS</div>
          <div style={{ fontSize: 26, fontWeight: 700, color: B[300], letterSpacing: "-0.02em", marginBottom: 10, fontFamily: "'DM Serif Display', Georgia, serif" }}>
            1,250
          </div>
          <div style={{ fontSize: 9, color: "rgba(148,163,184,0.6)", marginBottom: 10, fontFamily: "'DM Mono', monospace" }}>unified</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
            {rows.map(r => (
              <div key={r.label} style={{ display: "flex", justifyContent: "space-between", gap: 14 }}>
                <span style={{ fontSize: 10, color: r.color, fontFamily: "'DM Mono', monospace" }}>{r.label}</span>
                <span style={{ fontSize: 10, color: "#94A3B8", fontFamily: "'DM Mono', monospace" }}>{r.val}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* bottom stat */}
      <div style={{
        borderTop: "1px solid rgba(96,165,250,0.12)",
        paddingTop: 16,
        display: "flex", gap: 24,
      }}>
        {[["200+", "integrations"], ["< 1s", "sync latency"], ["100%", "unified profiles"]].map(([v, l]) => (
          <div key={l}>
            <div style={{ fontSize: 16, fontWeight: 700, color: B[300], fontFamily: "'DM Serif Display', Georgia, serif" }}>{v}</div>
            <div style={{ fontSize: 10, color: "rgba(148,163,184,0.6)", fontFamily: "'DM Mono', monospace", marginTop: 2 }}>{l}</div>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.2} }
        @keyframes sdk-pulse { 0%,100%{box-shadow:0 0 24px ${B[500]}55} 50%{box-shadow:0 0 40px ${B[400]}88} }
      `}</style>
    </div>
  );
}

// ─── Pill feature chip ─────────────────────────────────────────────────────────
function FeaturePill({ icon, label }: { icon: string; label: string }) {
  const [h, setH] = useState(false);
  return (
    <div
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
      style={{
        display: "flex", alignItems: "center", gap: 10,
        background: h ? "rgba(37,99,235,0.18)" : "rgba(30,58,138,0.25)",
        border: `1px solid ${h ? B[400] : "rgba(96,165,250,0.2)"}`,
        borderRadius: 12, padding: "14px 18px",
        cursor: "default", transition: "all 0.2s",
        backdropFilter: "blur(4px)",
      }}
    >
      <span style={{ fontSize: 20 }}>{icon}</span>
      <span style={{ fontSize: 14, color: h ? B[100] : B[200], fontWeight: 500, lineHeight: 1.4 }}>{label}</span>
    </div>
  );
}

// ─── Horizontal step ──────────────────────────────────────────────────────────
function HStep({ n, title, desc }: { n: number; title: string; desc: string }) {
  return (
    <div style={{ flex: 1 }}>
      <div style={{
        width: 40, height: 40, borderRadius: "50%",
        background: `rgba(37,99,235,0.3)`,
        border: `1.5px solid ${B[500]}`,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 15, fontWeight: 700, color: B[200],
        marginBottom: 14,
        boxShadow: `0 0 16px ${B[600]}55`,
      }}>{n}</div>
      <div style={{ fontSize: 15, fontWeight: 600, color: "#F1F5F9", marginBottom: 8 }}>{title}</div>
      <div style={{ fontSize: 13, color: "#94A3B8", lineHeight: 1.75 }}>{desc}</div>
    </div>
  );
}

// ─── Main ─────────────────────────────────────────────────────────────────────
const FEATURES = [
  { icon: "🔗", label: "200+ Native Integrations" },
  { icon: "👤", label: "Real-time Identity Resolution" },
  { icon: "🎯", label: "Audience Builder" },
  { icon: "🔄", label: "Two-way CRM & Warehouse Sync" },
  { icon: "📊", label: "Unified Customer Timeline" },
  { icon: "🛡️", label: "Data Governance & Consent" },
];

const STEPS = [
  {
    title: "Connect your sources",
    desc: "Point existing data sources at Cognera CDP using native integrations or our Segment-compatible API. Events start flowing in minutes.",
  },
  {
    title: "Resolve & enrich profiles",
    desc: "Automatically stitch anonymous events, known users, and CRM records into unified profiles enriched from your warehouse.",
  },
  {
    title: "Activate your audiences",
    desc: "Build a segment, click sync, and your audience is live in every downstream tool within seconds.",
  },
];

export default function CDPDetail() {
  return (
    <div className="flex flex-col min-h-screen bg-[#020617]">
      <Navbar />
      <div className="flex-grow pt-24" style={{
        fontFamily: "'DM Sans', sans-serif",
        color: "#F1F5F9",
        position: "relative",
        overflow: "hidden",
      }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=DM+Serif+Display&family=DM+Mono&display=swap" rel="stylesheet" />

      {/* particle canvas */}
      <div style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none" }}>
        <ParticleBg />
      </div>

      {/* page content */}
      <div style={{ position: "relative", zIndex: 1 }}>

        {/* ── BACK ──────────────────────────────────────── */}
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "28px 32px 0" }}>
          <a href="/products" style={{
            display: "inline-flex", alignItems: "center", gap: 6,
            fontSize: 13, color: B[300], textDecoration: "none",
            border: "1px solid rgba(96,165,250,0.2)", borderRadius: 8,
            padding: "6px 14px",
            background: "rgba(30,64,175,0.15)",
            backdropFilter: "blur(6px)",
            transition: "color 0.15s",
          }}>
            ← Back to Products
          </a>
        </div>

        {/* ── HERO ──────────────────────────────────────── */}
        <section style={{ maxWidth: 1280, margin: "0 auto", padding: "56px 32px 72px" }}>
          <div style={{ display: "flex", gap: 72, alignItems: "center", flexWrap: "wrap" }}>

            {/* left */}
            <div style={{ flex: 1, minWidth: 300 }}>
              {/* tag */}
              <div style={{
                display: "inline-flex", alignItems: "center", gap: 7,
                background: "rgba(37,99,235,0.2)",
                border: `1px solid ${B[700]}`,
                borderRadius: 20, padding: "5px 14px", marginBottom: 28,
              }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: B[400], display: "inline-block" }} />
                <span style={{ fontSize: 11, fontWeight: 600, color: B[300], letterSpacing: "0.08em", fontFamily: "'DM Mono', monospace" }}>
                  CUSTOMER DATA PLATFORM
                </span>
              </div>

              <h1 style={{
                fontSize: "clamp(34px, 4.5vw, 54px)",
                fontWeight: 700,
                lineHeight: 1.1,
                letterSpacing: "-0.025em",
                color: "#F8FAFC",
                marginBottom: 22,
                fontFamily: "'DM Serif Display', Georgia, serif",
              }}>
                Unify customer<br />
                <span style={{
                  background: `linear-gradient(90deg, ${B[300]}, ${B[500]})`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}>data, everywhere.</span>
              </h1>

              <p style={{ fontSize: 16, color: "#94A3B8", lineHeight: 1.8, maxWidth: 420, marginBottom: 36 }}>
                Break down data silos and build a single customer view. Sync behavioral, product, and CRM data into one place so every team works from the same source of truth.
              </p>

              {/* checklist */}
              <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 36 }}>
                {[
                  "Single API key works across all integrated applications",
                  "Real-time session data synced to your dashboard automatically",
                  "Audience behaviour unified by anonymised device identifier",
                ].map(t => (
                  <div key={t} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                    <span style={{
                      width: 18, height: 18, borderRadius: "50%", flexShrink: 0, marginTop: 2,
                      background: `rgba(37,99,235,0.3)`,
                      border: `1px solid ${B[500]}`,
                      display: "inline-flex", alignItems: "center", justifyContent: "center",
                    }}>
                      <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                        <path d="M1.5 4L3.5 6L7 2" stroke={B[300]} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <span style={{ fontSize: 13, color: "#CBD5E1", lineHeight: 1.6 }}>{t}</span>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <div style={{ display: "flex", gap: 12 }}>
                <button style={{
                  background: `linear-gradient(135deg, ${B[600]}, ${B[800]})`,
                  color: "white", border: "none", borderRadius: 10,
                  padding: "13px 26px", fontSize: 14, fontWeight: 600,
                  cursor: "pointer", boxShadow: `0 4px 20px ${B[700]}88`,
                  transition: "transform 0.15s, box-shadow 0.15s",
                }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-1px)"; e.currentTarget.style.boxShadow = `0 8px 28px ${B[600]}88`; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = `0 4px 20px ${B[700]}88`; }}
                >
                  Get Started →
                </button>
                <button style={{
                  background: "transparent", color: B[300],
                  border: `1px solid rgba(96,165,250,0.3)`, borderRadius: 10,
                  padding: "13px 26px", fontSize: 14, fontWeight: 500,
                  cursor: "pointer", transition: "border-color 0.15s, color 0.15s",
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = B[400]; e.currentTarget.style.color = B[200]; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(96,165,250,0.3)"; e.currentTarget.style.color = B[300]; }}
                >
                  View Docs
                </button>
              </div>
            </div>

            {/* right: animated data flow */}
            <div style={{ flexShrink: 0 }}>
              <DataFlowDiagram />
            </div>
          </div>
        </section>

        {/* ── CAPABILITIES PILLS ─────────────────────────── */}
        <section style={{
          borderTop: "1px solid rgba(96,165,250,0.1)",
          borderBottom: "1px solid rgba(96,165,250,0.1)",
          background: "rgba(15,23,42,0.5)",
          backdropFilter: "blur(8px)",
        }}>
          <div style={{ maxWidth: 1120, margin: "0 auto", padding: "48px 32px" }}>
            <p style={{ fontSize: 11, letterSpacing: "0.1em", color: B[400], marginBottom: 24, fontFamily: "'DM Mono', monospace" }}>
              CAPABILITIES
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 12 }}>
              {FEATURES.map(f => <FeaturePill key={f.label} {...f} />)}
            </div>
          </div>
        </section>

        {/* ── HOW IT WORKS ───────────────────────────────── */}
        <section style={{ maxWidth: 1120, margin: "0 auto", padding: "72px 32px 88px" }}>
          <p style={{ fontSize: 11, letterSpacing: "0.1em", color: B[400], marginBottom: 16, fontFamily: "'DM Mono', monospace" }}>HOW IT WORKS</p>
          <h2 style={{
            fontSize: 32, fontWeight: 700, color: "#F1F5F9",
            letterSpacing: "-0.02em", marginBottom: 48,
            fontFamily: "'DM Serif Display', Georgia, serif",
          }}>
            Up in minutes, unified forever
          </h2>

          {/* horizontal steps with connector */}
          <div style={{ display: "flex", gap: 0, alignItems: "flex-start" }}>
            {STEPS.map((s, i) => (
              <div key={s.title} style={{ display: "flex", flex: 1, alignItems: "flex-start" }}>
                <HStep n={i + 1} title={s.title} desc={s.desc} />
                {i < STEPS.length - 1 && (
                  <div style={{
                    width: 48, height: 1, background: `linear-gradient(90deg, ${B[700]}, transparent)`,
                    marginTop: 20, flexShrink: 0, opacity: 0.5,
                  }} />
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ── BOTTOM CTA ─────────────────────────────────── */}
        <section style={{
          borderTop: "1px solid rgba(96,165,250,0.12)",
          background: "rgba(15,23,42,0.6)",
          backdropFilter: "blur(8px)",
          padding: "64px 32px",
          textAlign: "center",
        }}>
          <div style={{ maxWidth: 520, margin: "0 auto" }}>
            <div style={{
              display: "inline-flex", gap: 6, alignItems: "center",
              background: "rgba(37,99,235,0.15)",
              border: `1px solid ${B[800]}`,
              borderRadius: 20, padding: "4px 14px", marginBottom: 20,
            }}>
              <span style={{ fontSize: 11, color: B[400], letterSpacing: "0.08em", fontFamily: "'DM Mono', monospace" }}>200+ native integrations</span>
            </div>
            <h2 style={{
              fontSize: 34, fontWeight: 700, color: "#F8FAFC",
              letterSpacing: "-0.02em", marginBottom: 14,
              fontFamily: "'DM Serif Display', Georgia, serif",
            }}>
              One source of truth,<br />for every team
            </h2>
            <p style={{ fontSize: 15, color: "#94A3B8", lineHeight: 1.75, marginBottom: 32 }}>
              No credit card required. Connect your first source in under five minutes.
            </p>
            <button style={{
              background: `linear-gradient(135deg, ${B[500]}, ${B[700]})`,
              color: "white", border: "none", borderRadius: 10,
              padding: "14px 36px", fontSize: 15, fontWeight: 700,
              cursor: "pointer", boxShadow: `0 6px 28px ${B[700]}99`,
              transition: "transform 0.15s",
            }}
              onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.03)")}
              onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
            >
              Start for free &rarr;
            </button>
          </div>
        </section>
      </div>
      </div>
      <Footer />
    </div>
  );
}
