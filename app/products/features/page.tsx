"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const A = {
  100: "#FEF3C7", 200: "#FDE68A", 300: "#FCD34D",
  400: "#FBBF24", 500: "#F59E0B", 600: "#D97706",
  700: "#B45309", 800: "#92400E", 900: "#78350F",
};

const BG      = "#08070F";
const SURFACE = "#0F0E1A";
const CARD    = "#141222";
const LIFT    = "#1A1830";
const BORDER  = "rgba(255,255,255,0.06)";
const TW      = "#EEEAF8";
const TS      = "#8C879E";
const TM      = "#4A4660";

function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = canvasRef.current; if (!c) return;
    const ctx = c.getContext("2d")!;
    const W = c.width = c.offsetWidth;
    const H = c.height = c.offsetHeight;
    const pts = Array.from({ length: 60 }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 1.5 + 0.5,
      alpha: Math.random() * 0.4 + 0.1,
    }));
    let raf: number;
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      pts.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = A[400];
        ctx.globalAlpha = p.alpha;
        ctx.fill();
      });
      ctx.globalAlpha = 1;
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 90) {
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.strokeStyle = A[600];
            ctx.globalAlpha = (1 - d / 90) * 0.12;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <canvas ref={canvasRef} style={{
      position: "absolute", inset: 0, width: "100%", height: "100%", display: "block",
    }} />
  );
}

function FlagGate() {
  const [step, setStep] = useState(0);
  const [pct, setPct] = useState(5);
  const STEPS = [
    { label: "Code deployed to PROD",     sub: "feature hidden behind flag",    icon: "📦" },
    { label: "Canary: 5% of users",       sub: "monitoring errors & metrics",   icon: "🐤" },
    { label: "Gradual rollout to 50%",    sub: "stable — expanding cohort",     icon: "📈" },
    { label: "Full release: 100%",        sub: "flag retired, code ships clean", icon: "✅" },
  ];

  useEffect(() => {
    const t = setInterval(() => {
      setStep(s => {
        const next = (s + 1) % STEPS.length;
        setPct([5, 5, 50, 100][next]);
        return next;
      });
    }, 2200);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={{
      background: CARD, border: `1px solid ${BORDER}`,
      borderRadius: 20, padding: 28, position: "relative", overflow: "hidden",
    }}>
      <div style={{
        position: "absolute", top: -40, right: -40, width: 200, height: 200,
        borderRadius: "50%",
        background: `radial-gradient(circle, ${A[700]}22 0%, transparent 70%)`,
        pointerEvents: "none",
      }} />

      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
        <div style={{
          width: 44, height: 44, borderRadius: 12,
          background: `rgba(217,119,6,0.15)`,
          border: `1px solid ${A[700]}`,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <svg width="22" height="22" viewBox="0 0 28 28" fill="none">
            <path d="M6 4V24" stroke={A[400]} strokeWidth="1.8" strokeLinecap="round" />
            <path d="M6 5L22 5L17.5 11L22 17L6 17Z" fill={A[500]} fillOpacity="0.18" stroke={A[400]} strokeWidth="1.5" strokeLinejoin="round" />
          </svg>
        </div>
        <div>
          <div style={{ fontSize: 13, fontWeight: 600, color: TW }}>new-checkout-flow</div>
          <div style={{ fontSize: 11, color: TS }}>Production · Last changed 2m ago</div>
        </div>
        <div style={{
          marginLeft: "auto", fontSize: 10, fontWeight: 600,
          padding: "4px 10px", borderRadius: 20,
          background: step === 3 ? "rgba(34,197,94,0.15)" : `rgba(217,119,6,0.15)`,
          color: step === 3 ? "#22C55E" : A[400],
          border: `1px solid ${step === 3 ? "#22C55E44" : A[700]}`,
          transition: "all 0.4s", letterSpacing: "0.06em",
        }}>{step === 3 ? "RELEASED" : "CANARY"}</div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
        {STEPS.map((s, i) => (
          <div key={i}>
            <div style={{
              display: "flex", alignItems: "center", gap: 14,
              padding: "12px 14px", borderRadius: 12,
              background: i === step ? `rgba(217,119,6,0.08)` : "transparent",
              border: `1px solid ${i === step ? A[700] + "66" : "transparent"}`,
              transition: "all 0.4s",
            }}>
              <div style={{
                width: 32, height: 32, borderRadius: "50%", flexShrink: 0,
                display: "flex", alignItems: "center", justifyContent: "center",
                background: i < step ? "#22C55E22" : i === step ? `rgba(217,119,6,0.2)` : "rgba(255,255,255,0.04)",
                border: `1.5px solid ${i < step ? "#22C55E" : i === step ? A[500] : BORDER}`,
                fontSize: 14, transition: "all 0.4s",
              }}>
                {i < step ? (
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M2 6.5L4.5 9L10 3" stroke="#22C55E" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : <span style={{ fontSize: 13 }}>{s.icon}</span>}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: i === step ? TW : i < step ? TS : TM, transition: "color 0.4s" }}>
                  {s.label}
                </div>
                <div style={{ fontSize: 11, color: TM, marginTop: 2 }}>{s.sub}</div>
              </div>
              {i === step && (
                <div style={{
                  width: 6, height: 6, borderRadius: "50%",
                  background: A[400], boxShadow: `0 0 8px ${A[300]}`,
                  animation: "live-dot 1.6s ease-in-out infinite", flexShrink: 0,
                }} />
              )}
            </div>
            {i < STEPS.length - 1 && (
              <div style={{
                width: 1, height: 10, marginLeft: 29,
                background: i < step ? "#22C55E44" : BORDER,
                transition: "background 0.4s",
              }} />
            )}
          </div>
        ))}
      </div>

      <div style={{ marginTop: 20, padding: "16px 14px", background: SURFACE, borderRadius: 12 }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
          <span style={{ fontSize: 11, color: TS, letterSpacing: "0.06em" }}>ROLLOUT COVERAGE</span>
          <span style={{ fontSize: 13, fontWeight: 700, color: A[300], fontFamily: "monospace" }}>{pct}%</span>
        </div>
        <div style={{ height: 6, borderRadius: 3, background: "rgba(255,255,255,0.06)" }}>
          <div style={{
            height: "100%", borderRadius: 3, width: `${pct}%`,
            background: pct === 100 ? "#22C55E" : `linear-gradient(90deg, ${A[700]}, ${A[400]})`,
            transition: "width 1.2s cubic-bezier(0.4,0,0.2,1), background 0.6s",
            boxShadow: `0 0 10px ${pct === 100 ? "#22C55E88" : A[500] + "66"}`,
          }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
          <span style={{ fontSize: 10, color: TM }}>0%</span>
          <span style={{ fontSize: 10, color: TM }}>100%</span>
        </div>
      </div>

      <style>{`@keyframes live-dot { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.3;transform:scale(0.6)} }`}</style>
    </div>
  );
}

function ABSplitVisual() {
  const [convA, setConvA] = useState(3.2);
  const [convB, setConvB] = useState(4.8);
  const [split, setSplit] = useState(50);

  useEffect(() => {
    const t = setInterval(() => {
      setSplit(s => Math.max(20, Math.min(80, Math.round(s + (Math.random() - 0.5) * 8))));
      setConvA(v => Math.max(1, Math.min(8, parseFloat((v + (Math.random() - 0.5) * 0.3).toFixed(1)))));
      setConvB(v => Math.max(1, Math.min(8, parseFloat((v + (Math.random() - 0.5) * 0.3).toFixed(1)))));
    }, 2000);
    return () => clearInterval(t);
  }, []);

  const winner = convB > convA ? "B" : "A";

  return (
    <div style={{
      background: CARD, border: `1px solid ${BORDER}`, borderRadius: 20, padding: 24,
    }}>
      <div style={{ fontSize: 11, color: TS, letterSpacing: "0.1em", marginBottom: 16 }}>A/B EXPERIMENT · LIVE</div>
      <div style={{ display: "flex", height: 40, borderRadius: 10, overflow: "hidden", marginBottom: 20, gap: 2 }}>
        <div style={{
          flex: split, background: `rgba(139,92,246,0.3)`,
          border: `1px solid rgba(139,92,246,0.4)`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 14, fontWeight: 700, color: "#A78BFA",
          transition: "flex 1s ease", borderRadius: "10px 0 0 10px",
        }}>A</div>
        <div style={{
          flex: 100 - split, background: `rgba(245,158,11,0.2)`,
          border: `1px solid ${A[700]}66`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 14, fontWeight: 700, color: A[300],
          transition: "flex 1s ease", borderRadius: "0 10px 10px 0",
        }}>B</div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        {[
          { label: "Variant A", conv: convA, color: "#A78BFA", bg: "rgba(139,92,246,0.1)", bdr: "rgba(139,92,246,0.25)" },
          { label: "Variant B", conv: convB, color: A[300],    bg: `rgba(245,158,11,0.08)`, bdr: A[700] + "44" },
        ].map(({ label, conv, color, bg, bdr }) => (
          <div key={label} style={{ background: bg, border: `1px solid ${bdr}`, borderRadius: 12, padding: "14px 16px" }}>
            <div style={{ fontSize: 11, color: TS, marginBottom: 6 }}>{label}</div>
            <div style={{ fontSize: 26, fontWeight: 700, color, fontFamily: "monospace", lineHeight: 1 }}>{conv.toFixed(1)}%</div>
            <div style={{ fontSize: 10, color: TM, marginTop: 4 }}>conversion rate</div>
          </div>
        ))}
      </div>
      <div style={{
        marginTop: 14, padding: "10px 14px", borderRadius: 10,
        background: winner === "B" ? `rgba(245,158,11,0.08)` : "rgba(139,92,246,0.08)",
        border: `1px solid ${winner === "B" ? A[700] + "44" : "rgba(139,92,246,0.25)"}`,
        fontSize: 12, color: winner === "B" ? A[300] : "#A78BFA",
        display: "flex", alignItems: "center", gap: 8,
      }}>
        <span>🏆</span>
        <span>Variant {winner} leading by <strong>{Math.abs(convB - convA).toFixed(1)}pp</strong></span>
      </div>
    </div>
  );
}

function TargetingBuilder() {
  const [active, setActive] = useState(0);
  const rules = [
    { icon: "👤", label: "User segment", value: "power_users",      color: "#60A5FA" },
    { icon: "🌍", label: "Country",      value: "US, GB, CA",       color: "#34D399" },
    { icon: "📱", label: "Platform",     value: "iOS · Android",    color: A[400]    },
    { icon: "💳", label: "Plan tier",    value: "Pro · Enterprise",  color: "#F472B6" },
  ];
  useEffect(() => {
    const t = setInterval(() => setActive(a => (a + 1) % rules.length), 1800);
    return () => clearInterval(t);
  }, []);
  return (
    <div style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: 20, padding: 24 }}>
      <div style={{ fontSize: 11, color: TS, letterSpacing: "0.1em", marginBottom: 16 }}>TARGETING RULES</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {rules.map((r, i) => (
          <div key={i} style={{
            display: "flex", alignItems: "center", gap: 12,
            padding: "10px 14px", borderRadius: 10,
            background: i === active ? `${r.color}11` : "rgba(255,255,255,0.02)",
            border: `1px solid ${i === active ? r.color + "33" : BORDER}`,
            transition: "all 0.4s",
          }}>
            <span style={{ fontSize: 16 }}>{r.icon}</span>
            <span style={{ fontSize: 12, color: TS, flex: 1 }}>{r.label}</span>
            <span style={{ fontSize: 11, fontWeight: 600, color: i === active ? r.color : TM, fontFamily: "monospace", transition: "color 0.4s" }}>{r.value}</span>
            <div style={{
              width: 7, height: 7, borderRadius: "50%",
              background: i === active ? r.color : TM,
              transition: "background 0.4s",
              boxShadow: i === active ? `0 0 6px ${r.color}` : "none",
            }} />
          </div>
        ))}
      </div>
      <div style={{
        marginTop: 16, padding: "10px 14px",
        background: "rgba(34,197,94,0.07)", border: "1px solid rgba(34,197,94,0.2)",
        borderRadius: 10, fontSize: 12, color: "#34D399",
        display: "flex", justifyContent: "space-between",
      }}>
        <span>Matched users</span>
        <span style={{ fontFamily: "monospace", fontWeight: 700 }}>12,847</span>
      </div>
    </div>
  );
}

function KillSwitch() {
  const [armed, setArmed] = useState(false);
  const [killed, setKilled] = useState(false);
  const [timer, setTimer] = useState(0);

  useEffect(() => {
    if (!killed) return;
    const t = setInterval(() => setTimer(x => x + 1), 1000);
    return () => clearInterval(t);
  }, [killed]);

  useEffect(() => {
    if (timer >= 5) setTimeout(() => { setKilled(false); setArmed(false); setTimer(0); }, 600);
  }, [timer]);

  return (
    <div style={{
      background: CARD, border: `1px solid ${killed ? "rgba(239,68,68,0.3)" : BORDER}`,
      borderRadius: 20, padding: 24, transition: "border-color 0.4s",
    }}>
      <div style={{ fontSize: 11, color: TS, letterSpacing: "0.1em", marginBottom: 20 }}>KILL SWITCH</div>
      <div style={{ textAlign: "center" }}>
        {!killed ? (
          <>
            <div style={{ fontSize: 13, color: TS, marginBottom: 20, lineHeight: 1.6 }}>
              Something wrong in prod?<br />Disable instantly — no deploy.
            </div>
            <button
              onMouseEnter={() => setArmed(true)}
              onMouseLeave={() => setArmed(false)}
              onClick={() => setKilled(true)}
              style={{
                width: 88, height: 88, borderRadius: "50%",
                background: armed ? "rgba(239,68,68,0.25)" : "rgba(239,68,68,0.1)",
                border: `2px solid ${armed ? "#EF4444" : "rgba(239,68,68,0.3)"}`,
                color: armed ? "#EF4444" : "rgba(239,68,68,0.5)",
                cursor: "pointer", transition: "all 0.2s",
                boxShadow: armed ? "0 0 24px rgba(239,68,68,0.3)" : "none",
                display: "flex", flexDirection: "column",
                alignItems: "center", justifyContent: "center", gap: 4, margin: "0 auto",
              }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M12 2v6M8.5 4.5C5.5 6.2 3.5 9.4 3.5 13c0 4.7 3.8 8.5 8.5 8.5s8.5-3.8 8.5-8.5c0-3.6-2-6.8-5-8.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
              <span style={{ fontSize: 9, letterSpacing: "0.1em", fontWeight: 700 }}>KILL</span>
            </button>
            <div style={{ marginTop: 12, fontSize: 11, color: TM }}>{armed ? "Click to kill feature" : "Hover to arm"}</div>
          </>
        ) : (
          <div>
            <div style={{
              width: 72, height: 72, borderRadius: "50%",
              background: "rgba(239,68,68,0.15)", border: "2px solid #EF4444",
              margin: "0 auto 16px",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                <path d="M6 6L18 18M6 18L18 6" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#EF4444", marginBottom: 6 }}>Feature Disabled</div>
            <div style={{ fontSize: 12, color: TS }}>Killed in &lt;1s across all regions</div>
            <div style={{ marginTop: 14, fontSize: 11, color: TM, fontFamily: "monospace" }}>resetting in {5 - timer}s...</div>
          </div>
        )}
      </div>
    </div>
  );
}

function FCard({ icon, title, desc }: { icon: string; title: string; desc: string }) {
  const [h, setH] = useState(false);
  return (
    <div onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)} style={{
      background: h ? LIFT : CARD, border: `1px solid ${h ? A[800] : BORDER}`,
      borderRadius: 16, padding: "22px 20px", cursor: "default",
      transition: "all 0.2s",
      transform: h ? "translateY(-3px)" : "none",
      boxShadow: h ? `0 12px 32px rgba(0,0,0,0.4), 0 0 0 1px ${A[800]}` : "none",
    }}>
      <div style={{ fontSize: 24, marginBottom: 14, filter: h ? "none" : "grayscale(30%) brightness(0.85)", transition: "filter 0.2s" }}>{icon}</div>
      <div style={{ fontSize: 14, fontWeight: 600, color: h ? TW : TS, marginBottom: 8, transition: "color 0.2s" }}>{title}</div>
      <div style={{ fontSize: 12, color: TM, lineHeight: 1.75 }}>{desc}</div>
    </div>
  );
}

const FEATURES = [
  { icon: "🎯", title: "Precise User Targeting",        desc: "Target by user ID, cohort, company, plan tier, country, or device. Stack conditions to reach exactly who you want — no one else." },
  { icon: "🧪", title: "Multi-variate A/B Testing",     desc: "Run simultaneous experiments with Bayesian significance built in. Know when a winner is clear before you commit." },
  { icon: "💻", title: "SDK for Every Platform",         desc: "JS, React, React Native, iOS, Android, Python, Go. One flag, consistent evaluation across web, mobile, and server." },
  { icon: "⚡", title: "Sub-millisecond Edge Eval",      desc: "Flags evaluated at the edge — no round-trips, no latency spike. Your users never notice." },
  { icon: "🔒", title: "Instant Kill-switches",          desc: "Disable any feature in production in one click. No deploy. Under 30 seconds from incident to resolved." },
  { icon: "📊", title: "Built-in Experiment Analytics",  desc: "Every flag tracks its own metrics. No extra pipeline, no separate analytics tool. Just results." },
];

export default function FeatureFlags() {
  return (
    <div className="flex flex-col min-h-screen bg-[#08070F]">
      <Navbar />
      <div className="flex-grow pt-24" style={{ fontFamily: "'DM Sans','Sora',sans-serif", color: TW }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&family=DM+Serif+Display:ital@0;1&family=DM+Mono&display=swap" rel="stylesheet" />

      {/* ── HERO ── */}
      <section style={{ position: "relative", overflow: "hidden", minHeight: 620 }}>
        <div style={{ position: "absolute", inset: 0 }}><ParticleField /></div>
        <div style={{
          position: "absolute", top: "20%", left: "55%",
          width: 480, height: 480, borderRadius: "50%",
          background: `radial-gradient(circle, ${A[800]}33 0%, transparent 65%)`,
          pointerEvents: "none",
        }} />
        {/* ── BACK ───────────────────────────────────────── */}
        <div style={{ maxWidth: 1160, margin: "0 auto", padding: "28px 32px 0" }}>
          <a href="/products" style={{
            display: "inline-flex", alignItems: "center", gap: 6,
            fontSize: 13, color: A[400], textDecoration: "none",
            border: `1px solid ${BORDER}`, borderRadius: 8,
            padding: "6px 14px", background: "rgba(217,119,6,0.12)",
            transition: "color 0.15s",
          }}>
            ← Back to Products
          </a>
        </div>

        <div style={{ position: "relative", zIndex: 1, maxWidth: 1160, margin: "0 auto", padding: "60px 32px 80px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
            <div>
              <div style={{
                display: "inline-flex", alignItems: "center", gap: 6, marginBottom: 28,
                background: "rgba(217,119,6,0.12)", border: `1px solid ${A[800]}`,
                borderRadius: 6, padding: "5px 12px",
              }}>
                <div style={{ width: 6, height: 6, borderRadius: "50%", background: A[400], animation: "live-dot 1.8s infinite" }} />
                <span style={{ fontSize: 11, fontWeight: 700, color: A[400], letterSpacing: "0.1em" }}>FEATURE FLAGS</span>
              </div>

              <h1 style={{
                fontSize: "clamp(40px, 4.5vw, 62px)", fontWeight: 700,
                lineHeight: 1.06, letterSpacing: "-0.03em", color: TW, marginBottom: 8,
                fontFamily: "'DM Serif Display', Georgia, serif",
              }}>
                Ship code.<br />
                <em style={{ fontStyle: "italic", color: A[300] }}>Release later.</em>
              </h1>

              <p style={{ fontSize: 16, color: TS, lineHeight: 1.8, maxWidth: 420, marginTop: 20, marginBottom: 40 }}>
                Decouple deployments from releases. Wrap any feature in a flag and control who sees it — from 0.01% to 100% — without touching your codebase again.
              </p>

              <div style={{ display: "flex", gap: 14, marginBottom: 48 }}>
                <button style={{
                  background: A[500], color: "#0D0A00", border: "none", borderRadius: 10,
                  padding: "13px 28px", fontSize: 14, fontWeight: 700, cursor: "pointer",
                  boxShadow: `0 0 24px ${A[500]}44`, transition: "all 0.2s",
                }}
                  onMouseEnter={e => { e.currentTarget.style.background = A[400]; e.currentTarget.style.transform = "translateY(-1px)"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = A[500]; e.currentTarget.style.transform = "none"; }}
                >Start for free &rarr;</button>
                <button style={{
                  background: "transparent", color: TS, border: `1px solid ${BORDER}`,
                  borderRadius: 10, padding: "13px 24px", fontSize: 14, cursor: "pointer",
                  transition: "color 0.2s, border-color 0.2s",
                }}
                  onMouseEnter={e => { e.currentTarget.style.color = TW; e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)"; }}
                  onMouseLeave={e => { e.currentTarget.style.color = TS; e.currentTarget.style.borderColor = BORDER; }}
                >View docs</button>
              </div>

              <div style={{ display: "flex", gap: 32 }}>
                {[["< 1ms", "flag evaluation"], ["30s", "to kill a feature"], ["0", "deploys to rollback"]].map(([v, l]) => (
                  <div key={l}>
                    <div style={{ fontSize: 22, fontWeight: 700, color: A[200], fontFamily: "'DM Serif Display', serif" }}>{v}</div>
                    <div style={{ fontSize: 11, color: TM, marginTop: 2 }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>
            <FlagGate />
          </div>
        </div>
      </section>

      {/* ── BENTO GRID ── */}
      <section style={{ maxWidth: 1160, margin: "0 auto", padding: "80px 32px" }}>
        <div style={{ textAlign: "center", marginBottom: 52 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: A[600], letterSpacing: "0.14em", marginBottom: 12 }}>BUILT FOR SPEED & SAFETY</div>
          <h2 style={{ fontSize: "clamp(28px, 3vw, 42px)", fontWeight: 700, letterSpacing: "-0.025em", color: TW, fontFamily: "'DM Serif Display', serif" }}>
            Every tool you need<br />to ship with confidence
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
          <div style={{ gridColumn: "span 2" }}><ABSplitVisual /></div>
          <KillSwitch />
          <TargetingBuilder />
          <div style={{ gridColumn: "span 2", background: CARD, border: `1px solid ${BORDER}`, borderRadius: 20, padding: 28 }}>
            <div style={{ fontSize: 11, color: TS, letterSpacing: "0.1em", marginBottom: 16 }}>ZERO-CONFIG SDK</div>
            <div style={{
              background: SURFACE, borderRadius: 12, padding: "20px 24px",
              fontFamily: "'DM Mono', monospace", fontSize: 12, lineHeight: 1.9,
              border: `1px solid ${BORDER}`,
            }}>
              <div><span style={{ color: TM }}>// 1. install</span></div>
              <div><span style={{ color: "#60A5FA" }}>npm</span><span style={{ color: TS }}> install @cognera/flags</span></div>
              <div style={{ marginTop: 12 }}><span style={{ color: TM }}>// 2. wrap once</span></div>
              <div><span style={{ color: "#F472B6" }}>{"<FlagsProvider"}</span><span style={{ color: A[300] }}> apiKey</span><span style={{ color: TS }}>="your-key"</span><span style={{ color: "#F472B6" }}>{">"}</span></div>
              <div style={{ paddingLeft: 20 }}><span style={{ color: "#F472B6" }}>{"<App />"}</span></div>
              <div><span style={{ color: "#F472B6" }}>{"</FlagsProvider>"}</span></div>
              <div style={{ marginTop: 12 }}><span style={{ color: TM }}>// 3. use anywhere</span></div>
              <div><span style={{ color: "#60A5FA" }}>const</span><span style={{ color: TS }}> enabled = </span><span style={{ color: "#34D399" }}>useFlag</span><span style={{ color: TS }}>(</span><span style={{ color: A[300] }}>'new-checkout'</span><span style={{ color: TS }}>);</span></div>
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 20, flexWrap: "wrap" }}>
              {[["JS / TS", "#F7DF1E"], ["React", "#61DAFB"], ["Python", "#3776AB"], ["Go", "#00ADD8"]].map(([lang, col]) => (
                <div key={lang} style={{
                  fontSize: 12, color: TS, padding: "4px 12px", borderRadius: 6,
                  background: `${col}11`, border: `1px solid ${col}33`,
                }}>{lang}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section style={{ background: SURFACE, borderTop: `1px solid ${BORDER}`, borderBottom: `1px solid ${BORDER}` }}>
        <div style={{ maxWidth: 1160, margin: "0 auto", padding: "72px 32px" }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: A[600], letterSpacing: "0.14em", marginBottom: 12, textAlign: "center" }}>HOW IT WORKS</div>
          <h2 style={{ fontSize: 32, fontWeight: 700, letterSpacing: "-0.025em", color: TW, textAlign: "center", marginBottom: 52, fontFamily: "'DM Serif Display', serif" }}>
            From deploy to release in three steps
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr auto 1fr", alignItems: "start", gap: 0 }}>
            {[
              { n: "01", title: "Define the flag",    body: "Name it, set targeting rules, and choose variants in the dashboard. Version-controlled, auditable, team-visible.", icon: "⚑" },
              { n: "02", title: "Deploy behind it",   body: "Ship your code. The flag is off by default — QA it in prod, test with internal users, run a 1% canary.", icon: "🚀" },
              { n: "03", title: "Measure & release",  body: "Watch experiment metrics in real time. Graduate the winner or kill the loser. Zero new deployment required.", icon: "📊" },
            ].map((s, i) => (
              <React.Fragment key={s.n}>
                <div style={{ textAlign: "center", padding: "0 20px" }}>
                  <div style={{
                    width: 52, height: 52, borderRadius: "50%", margin: "0 auto 20px",
                    background: `rgba(217,119,6,0.12)`, border: `1.5px solid ${A[700]}`,
                    display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20,
                  }}>{s.icon}</div>
                  <div style={{ fontSize: 11, color: A[600], fontWeight: 700, letterSpacing: "0.1em", marginBottom: 8 }}>{s.n}</div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: TW, marginBottom: 10 }}>{s.title}</div>
                  <div style={{ fontSize: 13, color: TS, lineHeight: 1.7 }}>{s.body}</div>
                </div>
                {i < 2 && (
                  <div style={{ display: "flex", alignItems: "center", paddingTop: 26 }}>
                    <svg width="32" height="16" viewBox="0 0 32 16" fill="none">
                      <path d="M0 8h28M22 2l8 6-8 6" stroke={A[700]} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURE CARDS ── */}
      <section style={{ maxWidth: 1160, margin: "0 auto", padding: "80px 32px" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: A[600], letterSpacing: "0.14em", marginBottom: 12 }}>CAPABILITIES</div>
          <h2 style={{ fontSize: 32, fontWeight: 700, letterSpacing: "-0.025em", color: TW, fontFamily: "'DM Serif Display', serif" }}>
            Everything to ship without fear
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
          {FEATURES.map(f => <FCard key={f.title} icon={f.icon} title={f.title} desc={f.desc} />)}
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ position: "relative", overflow: "hidden", background: SURFACE, borderTop: `1px solid ${BORDER}` }}>
        <div style={{
          position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)",
          width: 600, height: 300, borderRadius: "50%",
          background: `radial-gradient(ellipse, ${A[900]}66 0%, transparent 70%)`,
          pointerEvents: "none",
        }} />
        <div style={{ position: "relative", zIndex: 1, maxWidth: 640, margin: "0 auto", padding: "88px 32px", textAlign: "center" }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>⚑</div>
          <h2 style={{ fontSize: 36, fontWeight: 700, letterSpacing: "-0.025em", color: TW, marginBottom: 14, fontFamily: "'DM Serif Display', serif" }}>
            Your next feature flag<br />is one line of code away.
          </h2>
          <p style={{ fontSize: 15, color: TS, lineHeight: 1.8, marginBottom: 36 }}>
            Start free. No credit card. No infra changes. Just safer, faster releases.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
            <button style={{
              background: A[500], color: "#0D0A00", border: "none", borderRadius: 10,
              padding: "14px 32px", fontSize: 15, fontWeight: 700, cursor: "pointer",
              boxShadow: `0 0 32px ${A[500]}44`, transition: "all 0.2s",
            }}
              onMouseEnter={e => { e.currentTarget.style.background = A[400]; e.currentTarget.style.transform = "translateY(-1px)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = A[500]; e.currentTarget.style.transform = "none"; }}
            >Get Started Free &rarr;</button>
            <button style={{
              background: "transparent", color: TS, border: `1px solid ${BORDER}`,
              borderRadius: 10, padding: "14px 24px", fontSize: 15, cursor: "pointer",
              transition: "color 0.2s, border-color 0.2s",
            }}
              onMouseEnter={e => { e.currentTarget.style.color = TW; e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)"; }}
              onMouseLeave={e => { e.currentTarget.style.color = TS; e.currentTarget.style.borderColor = BORDER; }}
            >Read the docs</button>
          </div>
        </div>
      </section>
      </div>
      <Footer />
    </div>
  );
}
