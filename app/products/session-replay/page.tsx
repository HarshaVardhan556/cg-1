"use client";

import { useEffect, useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// ─── Purple accent palette — same as before ────────────────────────────────────
const G = {
  50:  "#F5F3FF",
  100: "#EDE9FE",
  200: "#C4B5FD",
  300: "#A78BFA",
  400: "#8B5CF6",
  500: "#7C3AED",
  600: "#5B21B6",
  700: "#4C1D95",
  800: "#3B0F7A",
  900: "#2E1065",
};

// ─── CHANGED: Dark theme tokens ───────────────────────────────────────────────
const BG_BASE    = "#0D0A1A";
const BG_CARD    = "#12101E";
const BG_CARD2   = "#181428";
const BG_SURFACE = "#1E1830";
const BORDER     = "rgba(255,255,255,0.07)";
const BORDER_ACC = `rgba(196,181,253,0.25)`;
const TEXT_WHITE = "#F0EEFF";
const TEXT_SOFT  = "#A9A3D6";
const TEXT_MUTED = "#5C5880";

// ─── Live session feed animation ─────────────────────────────────────────────
const SESSIONS = [
  { id: "ENT-e4pt", duration: "08m 32s", utc: "07:17 UTC", type: "ENT" },
  { id: "PRD-d9vn", duration: "45m 15s", utc: "18:50 UTC", type: "PRD" },
  { id: "SOC-k0ft", duration: "26m 37s", utc: "23:56 UTC", type: "SOC" },
  { id: "PRD-b7mz", duration: "16m 30s", utc: "20:51 UTC", type: "PRD" },
  { id: "SOC-f2yw", duration: "10m 44s", utc: "05:37 UTC", type: "SOC" },
  { id: "ENT-x9kp", duration: "33m 02s", utc: "14:22 UTC", type: "ENT" },
  { id: "PRD-q3nt", duration: "07m 55s", utc: "09:44 UTC", type: "PRD" },
];

const typeColor: Record<string, string> = {
  ENT: G[400],
  PRD: "#EA8C0E",
  SOC: "#EC4899",
};

function LiveFeed() {
  const [rows, setRows] = useState(SESSIONS.slice(0, 5));
  const [flash, setFlash] = useState<number | null>(null);

  useEffect(() => {
    let idx = 5;
    const timer = setInterval(() => {
      const next = SESSIONS[idx % SESSIONS.length];
      setRows((prev) => [next, ...prev.slice(0, 4)]);
      setFlash(0);
      setTimeout(() => setFlash(null), 600);
      idx++;
    }, 2200);
    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{
      // CHANGED: deeper dark terminal, matches analytics/warehouse
      background: "#0A0815",
      border: `1px solid rgba(196,181,253,0.12)`,
      borderRadius: 16,
      padding: "20px 24px",
      fontFamily: "'DM Mono', 'Fira Mono', monospace",
      fontSize: 12,
      color: TEXT_MUTED,
      minHeight: 260,
      position: "relative",
      overflow: "hidden",
      boxShadow: `0 0 40px rgba(124,58,237,0.08)`,
    }}>
      {/* scanline overlay */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        background: "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(255,255,255,0.012) 3px, rgba(255,255,255,0.012) 4px)",
        borderRadius: 16,
      }} />

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{
            width: 8, height: 8, borderRadius: "50%",
            background: G[400],
            display: "inline-block",
            boxShadow: `0 0 8px ${G[300]}`,
            animation: "pulse 1.8s ease-in-out infinite",
          }} />
          <span style={{ color: TEXT_SOFT, letterSpacing: "0.08em", fontSize: 11 }}>LIVE SESSION FEED</span>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          {["ENT", "PRD", "SOC"].map(t => (
            <span key={t} style={{ color: typeColor[t], fontSize: 11, letterSpacing: "0.06em" }}>{t}</span>
          ))}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr auto auto", gap: "0 24px", marginBottom: 8 }}>
        {["APP CODE", "DURATION", "UTC"].map(h => (
          <span key={h} style={{ color: TEXT_MUTED, fontSize: 10, letterSpacing: "0.1em" }}>{h}</span>
        ))}
      </div>

      {rows.map((row, i) => (
        <div key={row.id + i} style={{
          display: "grid",
          gridTemplateColumns: "1fr auto auto",
          gap: "0 24px",
          padding: "7px 0",
          borderTop: `0.5px solid rgba(255,255,255,0.05)`,
          transition: "opacity 0.4s",
          opacity: i === 0 && flash === 0 ? 0.5 : 1,
          animation: i === 0 ? "slideIn 0.4s ease" : "none",
        }}>
          <span style={{ color: typeColor[row.type] || G[400], fontWeight: 500 }}>{row.id}</span>
          <span style={{ color: TEXT_SOFT }}>{row.duration}</span>
          <span style={{ color: TEXT_MUTED }}>{row.utc}</span>
        </div>
      ))}

      <style>{`
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.3} }
        @keyframes slideIn { from{transform:translateY(-8px);opacity:0} to{transform:translateY(0);opacity:1} }
      `}</style>
    </div>
  );
}

// ─── Animated waveform / session timeline ─────────────────────────────────────
function SessionWave() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    let raf: number;
    let t = 0;

    function draw() {
      const W = canvas!.width, H = canvas!.height;
      ctx.clearRect(0, 0, W, H);

      const waves = [
        { amp: 18, freq: 0.025, speed: 0.04, alpha: 0.9, color: G[400] },
        { amp: 10, freq: 0.04,  speed: 0.07, alpha: 0.5, color: G[300] },
        { amp: 6,  freq: 0.06,  speed: 0.1,  alpha: 0.25, color: G[200] },
      ];

      waves.forEach(({ amp, freq, speed, alpha, color }) => {
        ctx.beginPath();
        for (let x = 0; x <= W; x++) {
          const y = H / 2 + Math.sin(x * freq + t * speed) * amp + Math.sin(x * freq * 1.7 + t * speed * 0.6) * (amp * 0.4);
          x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.strokeStyle = color;
        ctx.globalAlpha = alpha;
        ctx.lineWidth = 2;
        ctx.stroke();
      });

      ctx.globalAlpha = 1;
      t++;
      raf = requestAnimationFrame(draw);
    }

    draw();
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={600}
      height={80}
      style={{ width: "100%", height: 60, display: "block" }}
    />
  );
}

// ─── Orbit / fingerprint animation hero graphic ───────────────────────────────
function HeroOrbit() {
  return (
    <div style={{ position: "relative", width: 340, height: 340, flexShrink: 0 }}>
      {/* Glow core */}
      <div style={{
        position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)",
        width: 80, height: 80, borderRadius: "50%",
        background: G[600],
        boxShadow: `0 0 40px ${G[400]}66, 0 0 80px ${G[300]}33`,
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <svg width="32" height="32" viewBox="0 0 28 28" fill="none">
          <rect x="3"    y="5" width="24" height="16" rx="2.5" stroke="white" strokeWidth="1.5" fill="white" fillOpacity="0.15" />
          <circle cx="14" cy="13" r="4" fill="white" fillOpacity="0.25" stroke="white" strokeWidth="1.5" />
          <path d="M12 13L14.5 14.5L12 16V13Z" fill="white" />
          <path d="M8 23L20 23" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M14 21V23" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>

      {/* Orbiting rings */}
      {[100, 140, 180].map((r, i) => (
        <div key={r} style={{
          position: "absolute", top: "50%", left: "50%",
          width: r * 2, height: r * 2,
          marginLeft: -r, marginTop: -r,
          borderRadius: "50%",
          border: `1px solid ${G[i === 0 ? 700 : i === 1 ? 800 : 900]}`,
          animation: `spin${i} ${8 + i * 4}s linear infinite`,
        }}>
          <div style={{
            position: "absolute",
            top: -5, left: "50%", marginLeft: -5,
            width: 10, height: 10,
            borderRadius: "50%",
            background: i === 0 ? G[400] : i === 1 ? G[500] : G[600],
            boxShadow: `0 0 8px ${G[400]}88`,
          }} />
        </div>
      ))}

      {/* Floating tags — CHANGED to dark pill style */}
      {[
        { label: "60% less debugging", x: 200, y: 60 },
        { label: "PII masked", x: 210, y: 270 },
        { label: "0 config", x: -30, y: 180 },
      ].map(({ label, x, y }) => (
        <div key={label} style={{
          position: "absolute", left: x, top: y,
          // CHANGED: dark pill matching analytics style
          background: "rgba(76,29,149,0.3)",
          border: `1px solid ${G[700]}`,
          borderRadius: 20,
          padding: "4px 12px",
          fontSize: 11,
          fontWeight: 600,
          color: G[200],
          letterSpacing: "0.02em",
          whiteSpace: "nowrap",
          boxShadow: `0 2px 8px rgba(124,58,237,0.2)`,
          animation: `float 3s ease-in-out infinite`,
          animationDelay: `${Math.random() * 2}s`,
        }}>
          {label}
        </div>
      ))}

      <style>{`
        @keyframes spin0 { to { transform: rotate(360deg); } }
        @keyframes spin1 { to { transform: rotate(-360deg); } }
        @keyframes spin2 { to { transform: rotate(360deg); } }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)} }
      `}</style>
    </div>
  );
}

// ─── Stat counter ─────────────────────────────────────────────────────────────
function StatBar({ value, label }: { value: string; label: string }) {
  return (
    <div style={{ textAlign: "center" }}>
      {/* CHANGED: lighter purple for dark bg readability */}
      <div style={{ fontSize: 36, fontWeight: 700, color: G[200], lineHeight: 1.1, fontFamily: "'DM Serif Display', Georgia, serif" }}>
        {value}
      </div>
      <div style={{ fontSize: 13, color: TEXT_MUTED, marginTop: 4, letterSpacing: "0.02em" }}>{label}</div>
    </div>
  );
}

// ─── Feature card — CHANGED to dark ──────────────────────────────────────────
function FeatureCard({ icon, title, description }: { icon: string; title: string; description: string }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        // CHANGED: dark card
        background: hovered ? BG_SURFACE : BG_CARD2,
        border: `1.5px solid ${hovered ? G[700] : BORDER}`,
        borderRadius: 16,
        padding: "24px 22px",
        cursor: "default",
        transition: "all 0.2s ease",
        transform: hovered ? "translateY(-2px)" : "none",
        boxShadow: hovered ? `0 8px 24px rgba(124,58,237,0.15)` : "none",
      }}
    >
      <div style={{
        width: 40, height: 40, borderRadius: 10,
        // CHANGED: dark icon box
        background: hovered ? `rgba(124,58,237,0.2)` : `rgba(124,58,237,0.1)`,
        border: `1px solid ${hovered ? G[700] : "rgba(255,255,255,0.06)"}`,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 18, marginBottom: 14,
        transition: "background 0.2s",
      }}>
        {icon}
      </div>
      {/* CHANGED: white/soft text */}
      <div style={{ fontSize: 15, fontWeight: 600, color: hovered ? TEXT_WHITE : TEXT_SOFT, marginBottom: 8, transition: "color 0.2s" }}>{title}</div>
      <div style={{ fontSize: 13, color: TEXT_MUTED, lineHeight: 1.7 }}>{description}</div>
    </div>
  );
}

// ─── Step ─────────────────────────────────────────────────────────────────────
function Step({ n, title, description }: { n: number; title: string; description: string }) {
  return (
    <div style={{ display: "flex", gap: 20 }}>
      <div style={{ flexShrink: 0 }}>
        <div style={{
          width: 36, height: 36, borderRadius: "50%",
          // CHANGED: darker purple step number, readable on dark bg
          background: `rgba(92,33,182,0.3)`,
          border: `1.5px solid ${G[600]}`,
          color: G[200],
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 14, fontWeight: 700,
          boxShadow: `0 0 12px rgba(92,33,182,0.2)`,
        }}>{n}</div>
      </div>
      <div>
        {/* CHANGED: white/soft text */}
        <div style={{ fontSize: 16, fontWeight: 600, color: TEXT_WHITE, marginBottom: 6 }}>{title}</div>
        <div style={{ fontSize: 14, color: TEXT_MUTED, lineHeight: 1.7 }}>{description}</div>
      </div>
    </div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────
const FEATURES = [
  { icon: "🔴", title: "Rage-click & Dead-click Detection", description: "Surface moments where users furiously click on unresponsive elements. Prioritise fixes based on actual frustration, not guesswork." },
  { icon: "🛡️", title: "Automatic PII Masking", description: "Passwords, cards, and custom selectors masked at the SDK level before any data leaves the browser. Full compliance, zero config." },
  { icon: "🎛️", title: "Segment & Filter Replays", description: "Filter by country, device, user segment, conversion status, or custom event. Stop scrubbing through irrelevant recordings." },
  { icon: "🔗", title: "Error-to-Session Linking", description: "Every JS error links directly to the replay where it happened. Navigate from your error tracker to the exact moment a user hit a bug." },
  { icon: "📱", title: "Mobile & Web Coverage", description: "Capture sessions across web, iOS, and Android in one interface. A unified timeline shows cross-platform journeys." },
  { icon: "⏩", title: "Smart Playback Controls", description: "Skip inactivity, jump to key events, watch at 8× speed. Keyboard shortcuts let analysts review dozens of sessions in minutes." },
];

const STEPS = [
  { title: "Add the recorder", description: "One snippet. No iframes, no canvas limits. Pixel-perfect DOM reconstruction starts immediately." },
  { title: "Find sessions that matter", description: "Filter by segment, error, event, or frustration signal. Watchlists surface the most important sessions automatically." },
  { title: "Fix issues faster", description: "Share a timestamped link to any replay moment. Create tickets from the timeline and track resolution without leaving the app." },
];

export default function SessionReplayDetail() {
  return (
    <div className="flex flex-col min-h-screen bg-[#0D0A1A]">
      <Navbar />
      <div className="flex-grow pt-24" style={{ fontFamily: "'DM Sans', 'Sora', sans-serif", color: TEXT_WHITE }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=DM+Serif+Display&family=DM+Mono&display=swap" rel="stylesheet" />

      {/* ── Back link ── */}
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "32px 32px 0" }}>
        <a href="/products" style={{
          display: "inline-flex", alignItems: "center", gap: 6,
          fontSize: 13,
          // CHANGED: dark back link
          color: G[300],
          textDecoration: "none",
          border: `1px solid ${G[700]}`,
          borderRadius: 8,
          padding: "6px 14px",
          background: `rgba(76,29,149,0.15)`,
          transition: "color 0.15s",
        }}>
          ← Back to Products
        </a>
      </div>

      {/* ── HERO ─────────────────────────────────────────── */}
      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "64px 32px 80px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 64, flexWrap: "wrap" }}>
          {/* Left */}
          <div style={{ flex: 1, minWidth: 300 }}>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              // CHANGED: dark eyebrow pill
              background: `rgba(92,33,182,0.2)`,
              border: `1px solid ${G[700]}`,
              borderRadius: 20, padding: "5px 14px", marginBottom: 24,
            }}>
              <span style={{ width: 7, height: 7, borderRadius: "50%", background: G[400], display: "inline-block" }} />
              <span style={{ fontSize: 12, fontWeight: 600, color: G[300], letterSpacing: "0.06em" }}>SESSION REPLAY</span>
            </div>

            <h1 style={{
              fontSize: "clamp(36px, 5vw, 58px)",
              fontWeight: 700,
              lineHeight: 1.12,
              letterSpacing: "-0.02em",
              // CHANGED: white heading
              color: TEXT_WHITE,
              marginBottom: 20,
              fontFamily: "'DM Serif Display', Georgia, serif",
            }}>
              Watch real<br />
              <span style={{ color: G[300] }}>user sessions.</span>
            </h1>

            <p style={{ fontSize: 17, color: TEXT_SOFT, lineHeight: 1.75, maxWidth: 440, marginBottom: 36 }}>
              See exactly what your users experience — replay sessions, identify friction, and fix issues before they become churn. Pixel-perfect fidelity, zero instrumentation.
            </p>

            {/* Wave visualisation */}
            <div style={{ marginBottom: 32, opacity: 0.9 }}>
              <SessionWave />
              {/* CHANGED: soft label color */}
              <div style={{ fontSize: 11, color: G[500], letterSpacing: "0.08em", marginTop: 4 }}>LIVE ACTIVITY STREAM</div>
            </div>

            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <button style={{
                // CHANGED: matches dark page CTA style
                background: `linear-gradient(135deg, ${G[500]}, ${G[700]})`,
                color: "white",
                border: "none", borderRadius: 10,
                padding: "13px 26px", fontSize: 14, fontWeight: 600,
                cursor: "pointer", letterSpacing: "0.01em",
                boxShadow: `0 4px 20px rgba(92,33,182,0.35)`,
                transition: "background 0.15s, transform 0.15s",
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-1px)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "none"; }}
              >
                Get Started &rarr;
              </button>
              <button style={{
                // CHANGED: dark ghost button
                background: "transparent",
                color: G[300],
                border: `1.5px solid ${G[700]}`,
                borderRadius: 10,
                padding: "13px 26px", fontSize: 14, fontWeight: 500,
                cursor: "pointer",
                transition: "border-color 0.15s, color 0.15s",
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = G[500]; e.currentTarget.style.color = G[200]; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = G[700]; e.currentTarget.style.color = G[300]; }}
              >
                View Docs
              </button>
            </div>
          </div>

          {/* Right – orbit graphic */}
          <div style={{ display: "flex", justifyContent: "center", flex: "0 0 340px" }}>
            <HeroOrbit />
          </div>
        </div>
      </section>

      {/* ── STATS STRIP — CHANGED to dark surface ────────── */}
      <section style={{
        background: BG_CARD,
        borderTop: `1px solid ${BORDER}`,
        borderBottom: `1px solid ${BORDER}`,
      }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "40px 32px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 32 }}>
            <StatBar value="60%" label="less debugging time" />
            <StatBar value="< 5 min" label="SDK setup" />
            <StatBar value="100%" label="sessions auto-captured" />
            <StatBar value="0" label="manual instrumentation" />
          </div>
        </div>
      </section>

      {/* ── LIVE FEED ────────────────────────────────────── */}
      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "80px 32px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "center" }}>
          <div>
            {/* CHANGED: soft accent label */}
            <div style={{ fontSize: 13, fontWeight: 600, color: G[400], letterSpacing: "0.06em", marginBottom: 14 }}>AUTOMATIC CAPTURE</div>
            <h2 style={{ fontSize: 32, fontWeight: 700, lineHeight: 1.25, letterSpacing: "-0.02em", color: TEXT_WHITE, marginBottom: 16, fontFamily: "'DM Serif Display', Georgia, serif" }}>
              Every session,<br />captured automatically
            </h2>
            <p style={{ fontSize: 15, color: TEXT_SOFT, lineHeight: 1.8, marginBottom: 28 }}>
              Every period of active app engagement is recorded as a session — with category, duration, start time, and device identifier. No manual instrumentation needed from your team.
            </p>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                "Session duration captured in milliseconds",
                "UTC session start time for time-of-day analysis",
                "Fully anonymised device and app identifiers",
              ].map(txt => (
                <li key={txt} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14, color: TEXT_SOFT }}>
                  <span style={{
                    width: 20, height: 20, borderRadius: "50%",
                    // CHANGED: dark check circle
                    background: `rgba(92,33,182,0.2)`,
                    border: `1px solid ${G[700]}`,
                    display: "inline-flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0,
                  }}>
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path d="M2 5.5L4 7.5L8 3" stroke={G[300]} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  {txt}
                </li>
              ))}
            </ul>
          </div>
          <LiveFeed />
        </div>
      </section>

      {/* ── FEATURES GRID — CHANGED to dark surface ──────── */}
      <section style={{
        background: BG_CARD,
        borderTop: `1px solid ${BORDER}`,
      }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "80px 32px" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: G[400], letterSpacing: "0.06em", marginBottom: 12 }}>CAPABILITIES</div>
            <h2 style={{ fontSize: 34, fontWeight: 700, letterSpacing: "-0.02em", color: TEXT_WHITE, fontFamily: "'DM Serif Display', Georgia, serif" }}>
              Everything you need to<br />understand user behaviour
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
            {FEATURES.map(f => <FeatureCard key={f.title} {...f} />)}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────── */}
      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "80px 32px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 72, alignItems: "start" }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: G[400], letterSpacing: "0.06em", marginBottom: 14 }}>HOW IT WORKS</div>
            <h2 style={{ fontSize: 32, fontWeight: 700, letterSpacing: "-0.02em", color: TEXT_WHITE, marginBottom: 20, fontFamily: "'DM Serif Display', Georgia, serif" }}>
              Up and running<br />in minutes
            </h2>
            <p style={{ fontSize: 15, color: TEXT_SOFT, lineHeight: 1.8 }}>
              Cognera's Session Replay requires no backend changes. Drop in the SDK, and every session starts recording immediately — fully anonymised, fully automatic.
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 36 }}>
            {STEPS.map((s, i) => (
              <div key={s.title}>
                <Step n={i + 1} {...s} />
                {i < STEPS.length - 1 && (
                  <div style={{
                    width: 1, height: 28,
                    // CHANGED: dark divider
                    background: G[800],
                    marginLeft: 17, marginTop: 12,
                  }} />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER — kept purple, works on dark ──────── */}
      <section style={{
        background: `linear-gradient(135deg, ${G[700]} 0%, ${G[500]} 50%, ${G[400]} 100%)`,
        padding: "72px 32px",
        textAlign: "center",
      }}>
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          <h2 style={{
            fontSize: 36, fontWeight: 700, color: "white",
            letterSpacing: "-0.02em", marginBottom: 16,
            fontFamily: "'DM Serif Display', Georgia, serif",
          }}>
            Start replaying sessions today
          </h2>
          <p style={{ fontSize: 16, color: G[100], lineHeight: 1.7, marginBottom: 36 }}>
            Join thousands of teams who ship faster with Cognera. No credit card required.
          </p>
          <button style={{
            background: "white", color: G[700],
            border: "none", borderRadius: 10,
            padding: "14px 32px", fontSize: 15, fontWeight: 700,
            cursor: "pointer", letterSpacing: "0.01em",
            transition: "transform 0.15s",
          }}
            onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.03)")}
            onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
          >
            Get Started Free &rarr;
          </button>
        </div>
      </section>
      </div>
      <Footer />
    </div>
  );
}
