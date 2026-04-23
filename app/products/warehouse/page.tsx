"use client";

import { useEffect, useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// ─── Green accent palette ──────────────────────────────────────────────────────
const G = {
  50:  "#F0FDF4",
  100: "#DCFCE7",
  200: "#86EFAC",
  300: "#4ADE80",
  400: "#22C55E",
  500: "#16A34A",
  600: "#15803D",
  700: "#166534",
  800: "#14532D",
  900: "#052e16",
};

// ─── Animated SQL terminal ─────────────────────────────────────────────────────
const QUERIES = [
  {
    sql: [
      { t: "keyword", v: "SELECT " },
      { t: "field",   v: "user_id, category, SUM(duration_ms)" },
      { t: "keyword", v: " FROM " },
      { t: "table",   v: "cognera.sessions" },
      { t: "keyword", v: "\nWHERE " },
      { t: "field",   v: "date >= '2026-04-01'" },
      { t: "keyword", v: "\nGROUP BY " },
      { t: "field",   v: "user_id, category" },
      { t: "keyword", v: "\nLIMIT " },
      { t: "num",     v: "100" },
    ],
    rows: [
      ["usr_4e2k", "ENT", "4,872,000"],
      ["usr_9b1z", "COM", "2,310,500"],
      ["usr_3m7p", "SOC", "1,640,200"],
      ["usr_7x4r", "ENT", "3,199,000"],
    ],
    cols: ["user_id", "category", "SUM(duration_ms)"],
    time: "8ms",
  },
  {
    sql: [
      { t: "keyword", v: "GET " },
      { t: "string",  v: "/sessions" },
      { t: "keyword", v: "\ncategory " },
      { t: "field",   v: "ENT" },
      { t: "keyword", v: "\ndate " },
      { t: "num",     v: "2026-04-19" },
    ],
    rows: [
      ["ENT-e4pt", "08m 32s", "07:17 UTC"],
      ["ENT-x9kp", "33m 02s", "14:22 UTC"],
      ["ENT-q2wr", "12m 45s", "21:08 UTC"],
    ],
    cols: ["session_id", "duration", "utc_start"],
    time: "6ms",
  },
];

function SqlTerminal() {
  const [qIdx, setQIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [phase, setPhase] = useState<"typing"|"results"|"pause">("typing");
  const [showCursor, setShowCursor] = useState(true);
  const q = QUERIES[qIdx];
  const fullText = q.sql.map(s => s.v).join("");

  // cursor blink
  useEffect(() => {
    const t = setInterval(() => setShowCursor(c => !c), 530);
    return () => clearInterval(t);
  }, []);

  // typing
  useEffect(() => {
    if (phase !== "typing") return;
    if (charIdx < fullText.length) {
      const t = setTimeout(() => setCharIdx(c => c + 1), 28 + Math.random() * 18);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => setPhase("results"), 400);
      return () => clearTimeout(t);
    }
  }, [phase, charIdx, fullText.length]);

  // pause then next query
  useEffect(() => {
    if (phase !== "results") return;
    const t = setTimeout(() => {
      setPhase("typing");
      setCharIdx(0);
      setQIdx(i => (i + 1) % QUERIES.length);
    }, 3200);
    return () => clearTimeout(t);
  }, [phase]);

  // colorize visible text
  let rendered: { t: string; v: string }[] = [];
  let remaining = charIdx;
  for (const tok of q.sql) {
    if (remaining <= 0) break;
    const slice = tok.v.slice(0, remaining);
    rendered.push({ t: tok.t, v: slice });
    remaining -= tok.v.length;
  }

  const tokenColor: Record<string, string> = {
    keyword: G[300],
    field:   "#93C5FD",
    table:   G[200],
    string:  G[200],
    num:     "#FCD34D",
  };

  return (
    <div style={{
      background: "#080F1A",
      border: `1px solid ${G[700]}55`,
      borderRadius: 16,
      overflow: "hidden",
      fontFamily: "'DM Mono', 'Fira Code', monospace",
      fontSize: 13,
      width: "100%",
      maxWidth: 560,
      boxShadow: `0 0 60px ${G[900]}cc, 0 0 0 1px ${G[700]}33`,
    }}>
      {/* title bar */}
      <div style={{
        background: "#0D1825",
        borderBottom: `1px solid ${G[800]}44`,
        padding: "10px 16px",
        display: "flex", alignItems: "center", gap: 10,
      }}>
        <div style={{ display: "flex", gap: 6 }}>
          {["#FF5F57","#FEBC2E","#28C840"].map(c => (
            <span key={c} style={{ width: 11, height: 11, borderRadius: "50%", background: c, display: "inline-block" }} />
          ))}
        </div>
        <span style={{ fontSize: 11, color: G[600], letterSpacing: "0.08em", marginLeft: 8 }}>API CONSOLE</span>
        <span style={{ marginLeft: "auto", fontSize: 10, color: G[700] }}>warehouse-native · snowflake</span>
      </div>

      {/* two-pane body */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: 280 }}>
        {/* left: request */}
        <div style={{ padding: "18px 16px", borderRight: `1px solid ${G[800]}44` }}>
          <div style={{ fontSize: 9, color: G[600], letterSpacing: "0.12em", marginBottom: 14 }}>REQUEST</div>
          <pre style={{ margin: 0, whiteSpace: "pre-wrap", lineHeight: 1.9, fontSize: 12 }}>
            {rendered.map((tok, i) => (
              <span key={i} style={{ color: tokenColor[tok.t] || "#E2E8F0" }}>
                {tok.v}
              </span>
            ))}
            {phase === "typing" && showCursor && (
              <span style={{ color: G[300], animation: "none" }}>▌</span>
            )}
          </pre>
        </div>

        {/* right: response */}
        <div style={{ padding: "18px 16px" }}>
          <div style={{ fontSize: 9, color: G[600], letterSpacing: "0.12em", marginBottom: 14 }}>RESPONSE</div>
          {phase === "results" ? (
            <div style={{ animation: "fadeUp 0.3s ease" }}>
              {/* table header */}
              <div style={{
                display: "grid",
                gridTemplateColumns: `repeat(${q.cols.length}, 1fr)`,
                gap: 4, marginBottom: 6,
              }}>
                {q.cols.map(c => (
                  <span key={c} style={{ fontSize: 9, color: G[500], letterSpacing: "0.08em" }}>{c}</span>
                ))}
              </div>
              {q.rows.map((row, ri) => (
                <div key={ri} style={{
                  display: "grid",
                  gridTemplateColumns: `repeat(${q.cols.length}, 1fr)`,
                  gap: 4,
                  padding: "5px 0",
                  borderTop: `1px solid ${G[900]}`,
                  animation: `fadeUp 0.25s ease ${ri * 0.07}s both`,
                }}>
                  {row.map((cell, ci) => (
                    <span key={ci} style={{
                      fontSize: 11,
                      color: ci === 0 ? "#93C5FD" : ci === 1 ? G[200] : "#FCD34D",
                      overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                    }}>{cell}</span>
                  ))}
                </div>
              ))}
            </div>
          ) : (
            <div style={{ color: G[800], fontSize: 11, paddingTop: 8 }}>
              {phase === "typing" && charIdx > 3 ? (
                <span style={{ color: G[600], animation: "pulse 1.4s infinite" }}>executing…</span>
              ) : (
                <span style={{ color: G[800] }}>{"{ }"}</span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* footer */}
      <div style={{
        borderTop: `1px solid ${G[800]}44`,
        padding: "10px 16px",
        display: "flex", alignItems: "center", gap: 10,
        background: "#0A131F",
      }}>
        <span style={{
          width: 7, height: 7, borderRadius: "50%",
          background: phase === "results" ? G[400] : "#FCD34D",
          display: "inline-block",
          boxShadow: phase === "results" ? `0 0 8px ${G[400]}` : "0 0 8px #FCD34D",
          transition: "all 0.3s",
        }} />
        <span style={{ fontSize: 11, color: phase === "results" ? G[400] : "#FCD34D", transition: "color 0.3s" }}>
          {phase === "results" ? `SEND  ·  ${q.time}` : "SEND"}
        </span>
        <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
          {["JSON", "Paginated", "Webhook ready"].map(p => (
            <span key={p} style={{
              fontSize: 10, color: G[500],
              border: `1px solid ${G[800]}`,
              borderRadius: 6, padding: "2px 8px",
            }}>{p}</span>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes fadeUp { from{opacity:0;transform:translateY(6px)} to{opacity:1;transform:none} }
        @keyframes pulse  { 0%,100%{opacity:1} 50%{opacity:0.4} }
      `}</style>
    </div>
  );
}

// ─── Animated grid / DB schema visual ─────────────────────────────────────────
function SchemaOrb() {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setTick(n => n + 1), 1600);
    return () => clearInterval(t);
  }, []);

  const tables = [
    { name: "sessions",   x: 50,  y: 20,  fields: ["user_id","category","duration_ms","date"] },
    { name: "users",      x: 210, y: 10,  fields: ["user_id","traits","created_at"] },
    { name: "events",     x: 50,  y: 150, fields: ["event_id","user_id","type","ts"] },
    { name: "warehouse",  x: 210, y: 140, fields: ["schema","table","last_sync"] },
  ];

  const links = [
    [0,1],[0,2],[1,3],[2,3],
  ];

  return (
    <div style={{ position: "relative", width: 340, height: 240, flexShrink: 0 }}>
      <svg width="340" height="240" style={{ position: "absolute", inset: 0 }}>
        {links.map(([a, b], i) => (
          <line key={i}
            x1={tables[a].x + 60} y1={tables[a].y + 30}
            x2={tables[b].x + 60} y2={tables[b].y + 30}
            stroke={tick % 4 === i ? G[400] : G[800]}
            strokeWidth={tick % 4 === i ? 1.5 : 0.8}
            strokeDasharray="4 3"
            style={{ transition: "stroke 0.4s, stroke-width 0.4s" }}
          />
        ))}
      </svg>
      {tables.map((tbl, i) => (
        <div key={tbl.name} style={{
          position: "absolute", left: tbl.x, top: tbl.y,
          background: tick % 4 === i ? "rgba(21,128,61,0.18)" : "rgba(5,46,22,0.6)",
          border: `1px solid ${tick % 4 === i ? G[500] : G[800]}`,
          borderRadius: 8,
          padding: "6px 10px",
          minWidth: 120,
          transition: "all 0.4s",
          boxShadow: tick % 4 === i ? `0 0 16px ${G[600]}55` : "none",
        }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: tick % 4 === i ? G[300] : G[600], marginBottom: 4, fontFamily: "'DM Mono', monospace", letterSpacing: "0.06em" }}>
            {tbl.name}
          </div>
          {tbl.fields.map(f => (
            <div key={f} style={{ fontSize: 9, color: tick % 4 === i ? "#93C5FD" : G[800], fontFamily: "'DM Mono', monospace", lineHeight: 1.7 }}>
              {f}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

// ─── Stat chip ─────────────────────────────────────────────────────────────────
function Chip({ val, label }: { val: string; label: string }) {
  return (
    <div style={{
      background: "rgba(5,46,22,0.5)",
      border: `1px solid ${G[800]}`,
      borderRadius: 12, padding: "16px 22px",
      borderLeft: `3px solid ${G[500]}`,
    }}>
      <div style={{ fontSize: 26, fontWeight: 700, color: G[300], letterSpacing: "-0.02em", fontFamily: "'DM Serif Display', Georgia, serif" }}>{val}</div>
      <div style={{ fontSize: 11, color: G[600], marginTop: 4, fontFamily: "'DM Mono', monospace" }}>{label}</div>
    </div>
  );
}

// ─── Feature row ──────────────────────────────────────────────────────────────
function FRow({ icon, title, desc }: { icon: string; title: string; desc: string }) {
  const [h, setH] = useState(false);
  return (
    <div
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
      style={{
        display: "grid", gridTemplateColumns: "44px 1fr",
        gap: 16, padding: "20px 0",
        borderBottom: `1px solid ${h ? G[800] : "rgba(21,128,61,0.15)"}`,
        transition: "all 0.2s", cursor: "default",
      }}
    >
      <div style={{
        width: 40, height: 40, borderRadius: 10, flexShrink: 0,
        background: h ? "rgba(21,128,61,0.2)" : "rgba(5,46,22,0.5)",
        border: `1px solid ${h ? G[600] : G[800]}`,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 18, transition: "all 0.2s",
      }}>{icon}</div>
      <div>
        <div style={{ fontSize: 14, fontWeight: 600, color: h ? G[200] : "#E2E8F0", marginBottom: 4, transition: "color 0.2s" }}>{title}</div>
        <div style={{ fontSize: 13, color: "#64748B", lineHeight: 1.7 }}>{desc}</div>
      </div>
    </div>
  );
}

// ─── Main ─────────────────────────────────────────────────────────────────────
const FEATURES = [
  { icon: "❄️", title: "Direct Query on Your Warehouse",   desc: "Run analytics directly on Snowflake, BigQuery, or Redshift. Your data never moves — we compute where it already lives." },
  { icon: "🚫", title: "Zero Data Duplication",            desc: "No ETL pipelines. No copies. One dataset, one truth — always in sync with your warehouse." },
  { icon: "🔐", title: "Role-based Access Control",        desc: "Inherits your warehouse's IAM roles and row-level security. Analysts see exactly what they're permitted to see." },
  { icon: "⏰", title: "Scheduled Syncs & Live Query",     desc: "Refresh dashboards on a schedule or switch to live query mode for real-time analysis on streaming tables." },
  { icon: "📊", title: "Reverse ETL to Any Destination",   desc: "Push aggregated warehouse results back to Salesforce, HubSpot, or any CRM. Model once in SQL, activate everywhere." },
  { icon: "🧩", title: "dbt & Semantic Layer Support",     desc: "Connect to your existing dbt models. Analytics surfaces the same numbers your data team already trusts." },
];

export default function WarehouseDetail() {
  return (
    <div className="flex flex-col min-h-screen bg-[#080F1A]">
      <Navbar />
      <div className="flex-grow pt-24" style={{
        fontFamily: "'DM Sans', sans-serif",
        color: "#E2E8F0",
        position: "relative",
      }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=DM+Serif+Display&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet" />

      {/* subtle grid overlay */}
      <div style={{
        position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none",
        backgroundImage: `linear-gradient(${G[900]}18 1px, transparent 1px), linear-gradient(90deg, ${G[900]}18 1px, transparent 1px)`,
        backgroundSize: "48px 48px",
      }} />

      <div style={{ position: "relative", zIndex: 1 }}>

        {/* ── BACK ───────────────────────────────────────── */}
        <div style={{ maxWidth: 1120, margin: "0 auto", padding: "28px 32px 0" }}>
          <a href="/products" style={{
            display: "inline-flex", alignItems: "center", gap: 6,
            fontSize: 13, color: G[500], textDecoration: "none",
            border: `1px solid ${G[800]}`, borderRadius: 8,
            padding: "6px 14px", background: "rgba(5,46,22,0.3)",
            transition: "color 0.15s",
          }}>
            ← Back to Products
          </a>
        </div>

        {/* ── HERO — full-width terminal center stage ─────── */}
        <section style={{ maxWidth: 1120, margin: "0 auto", padding: "52px 32px 0" }}>

          {/* eyebrow */}
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: G[400], display: "inline-block", boxShadow: `0 0 8px ${G[400]}` }} />
            <span style={{ fontSize: 11, fontWeight: 600, color: G[500], letterSpacing: "0.1em", fontFamily: "'DM Mono', monospace" }}>
              WAREHOUSE NATIVE
            </span>
          </div>

          {/* headline */}
          <h1 style={{
            fontSize: "clamp(38px, 5vw, 62px)",
            fontWeight: 700,
            lineHeight: 1.08,
            letterSpacing: "-0.025em",
            color: "#F8FAFC",
            marginBottom: 18,
            fontFamily: "'DM Serif Display', Georgia, serif",
            maxWidth: 680,
          }}>
            Query your data,<br />
            <span style={{ color: G[300] }}>your way.</span>
          </h1>

          <p style={{ fontSize: 16, color: "#64748B", lineHeight: 1.8, maxWidth: 520, marginBottom: 44 }}>
            Access all session data programmatically through the Cognera REST API. Filter by category, date range, and device. No extra pipelines — query runs where your data already lives.
          </p>

          {/* terminal + schema side-by-side */}
          <div style={{ display: "flex", gap: 40, alignItems: "flex-start", flexWrap: "wrap", marginBottom: 64 }}>
            <SqlTerminal />
            <div style={{ display: "flex", flexDirection: "column", gap: 28, paddingTop: 8 }}>
              <SchemaOrb />
              {/* checklist */}
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {[
                  "Standard JSON responses with pagination for large datasets",
                  "Filter by category, date range, or device identifier",
                  "Webhook support for real-time delivery to your own systems",
                  "<10ms query latency on warm warehouse connections",
                ].map(t => (
                  <div key={t} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                    <span style={{
                      width: 18, height: 18, borderRadius: "50%", flexShrink: 0, marginTop: 1,
                      background: "rgba(21,128,61,0.2)", border: `1px solid ${G[700]}`,
                      display: "inline-flex", alignItems: "center", justifyContent: "center",
                    }}>
                      <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                        <path d="M1.5 4L3.5 6L7 2" stroke={G[300]} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <span style={{ fontSize: 13, color: "#94A3B8", lineHeight: 1.6 }}>{t}</span>
                  </div>
                ))}
              </div>
              {/* CTA */}
              <div style={{ display: "flex", gap: 12 }}>
                <button style={{
                  background: G[600], color: "white",
                  border: "none", borderRadius: 10,
                  padding: "12px 24px", fontSize: 14, fontWeight: 600,
                  cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
                  boxShadow: `0 4px 20px ${G[800]}`,
                  transition: "background 0.15s, transform 0.15s",
                }}
                  onMouseEnter={e => { e.currentTarget.style.background = G[500]; e.currentTarget.style.transform = "translateY(-1px)"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = G[600]; e.currentTarget.style.transform = "none"; }}
                >
                  Get Started →
                </button>
                <button style={{
                  background: "transparent", color: G[400],
                  border: `1px solid ${G[800]}`, borderRadius: 10,
                  padding: "12px 24px", fontSize: 14, fontWeight: 500,
                  cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
                  transition: "border-color 0.15s, color 0.15s",
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = G[600]; e.currentTarget.style.color = G[300]; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = G[800]; e.currentTarget.style.color = G[400]; }}
                >
                  View API Docs
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ── STAT CHIPS ─────────────────────────────────── */}
        <section style={{
          borderTop: `1px solid ${G[900]}`,
          background: "rgba(5,46,22,0.12)",
          backdropFilter: "blur(6px)",
        }}>
          <div style={{ maxWidth: 1120, margin: "0 auto", padding: "36px 32px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 16 }}>
              <Chip val="<10ms"  label="query latency" />
              <Chip val="0"      label="data copies" />
              <Chip val="3"      label="warehouses supported" />
              <Chip val="100%"   label="schema-detected" />
            </div>
          </div>
        </section>

        {/* ── FEATURES — two-column list ──────────────────── */}
        <section style={{ maxWidth: 1120, margin: "0 auto", padding: "64px 32px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "240px 1fr", gap: 72, alignItems: "start" }}>
            {/* sticky label */}
            <div style={{ position: "sticky", top: 32 }}>
              <p style={{ fontSize: 11, color: G[500], letterSpacing: "0.1em", marginBottom: 12, fontFamily: "'DM Mono', monospace" }}>CAPABILITIES</p>
              <h2 style={{
                fontSize: 28, fontWeight: 700, color: "#F1F5F9",
                lineHeight: 1.25, letterSpacing: "-0.02em",
                fontFamily: "'DM Serif Display', Georgia, serif",
              }}>
                Everything you need<br />to go warehouse-native
              </h2>
            </div>
            {/* feature rows */}
            <div>
              {FEATURES.map(f => <FRow key={f.title} icon={f.icon} title={f.title} desc={f.desc} />)}
            </div>
          </div>
        </section>

        {/* ── HOW IT WORKS — numbered horizontal ─────────── */}
        <section style={{
          borderTop: `1px solid ${G[900]}`,
          background: "rgba(5,46,22,0.1)",
        }}>
          <div style={{ maxWidth: 1120, margin: "0 auto", padding: "64px 32px" }}>
            <p style={{ fontSize: 11, color: G[500], letterSpacing: "0.1em", marginBottom: 12, fontFamily: "'DM Mono', monospace" }}>HOW IT WORKS</p>
            <h2 style={{
              fontSize: 30, fontWeight: 700, color: "#F1F5F9",
              letterSpacing: "-0.02em", marginBottom: 44,
              fontFamily: "'DM Serif Display', Georgia, serif",
            }}>
              Connect. Map. Query.
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 2 }}>
              {[
                { n: "01", title: "Connect your warehouse", desc: "Provide read credentials for Snowflake, BigQuery, or Redshift. Cognera connects via VPC peering or private link — no public IP." },
                { n: "02", title: "Map your tables", desc: "Point Cognera at your events table. The schema detector suggests mappings. Advanced users can write custom SQL." },
                { n: "03", title: "Analyse without copying", desc: "Build dashboards and retention reports that execute as queries on your warehouse. Schedule reports to any inbox." },
              ].map((s, i) => (
                <div key={s.n} style={{
                  padding: "28px 28px 28px 0",
                  borderLeft: i === 0 ? "none" : `1px solid ${G[900]}`,
                  paddingLeft: i === 0 ? 0 : 28,
                }}>
                  <div style={{
                    fontSize: 32, fontWeight: 700, color: G[800],
                    letterSpacing: "-0.03em", marginBottom: 16,
                    fontFamily: "'DM Serif Display', Georgia, serif",
                  }}>{s.n}</div>
                  <div style={{ fontSize: 15, fontWeight: 600, color: "#F1F5F9", marginBottom: 8 }}>{s.title}</div>
                  <div style={{ fontSize: 13, color: "#64748B", lineHeight: 1.75 }}>{s.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ────────────────────────────────────────── */}
        <section style={{ maxWidth: 1120, margin: "0 auto", padding: "64px 32px 80px" }}>
          <div style={{
            background: "rgba(5,46,22,0.25)",
            border: `1px solid ${G[800]}`,
            borderRadius: 20,
            padding: "56px 48px",
            display: "flex", alignItems: "center", justifyContent: "space-between",
            flexWrap: "wrap", gap: 32,
            boxShadow: `inset 0 1px 0 ${G[800]}55`,
          }}>
            <div>
              <div style={{ fontSize: 11, color: G[500], letterSpacing: "0.1em", marginBottom: 12, fontFamily: "'DM Mono', monospace" }}>GET STARTED</div>
              <h2 style={{
                fontSize: 30, fontWeight: 700, color: "#F8FAFC",
                letterSpacing: "-0.02em", marginBottom: 10,
                fontFamily: "'DM Serif Display', Georgia, serif",
              }}>
                Query your warehouse<br />in under 5 minutes
              </h2>
              <p style={{ fontSize: 14, color: "#64748B", lineHeight: 1.7 }}>
                No credit card required. Connect your first source today.
              </p>
            </div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <button style={{
                background: G[600], color: "white",
                border: "none", borderRadius: 10,
                padding: "14px 32px", fontSize: 15, fontWeight: 700,
                cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
                boxShadow: `0 4px 24px ${G[800]}`,
                transition: "transform 0.15s, background 0.15s",
              }}
                onMouseEnter={e => { e.currentTarget.style.background = G[500]; e.currentTarget.style.transform = "translateY(-1px)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = G[600]; e.currentTarget.style.transform = "none"; }}
              >
                Start for free &rarr;
              </button>
              <button style={{
                background: "transparent", color: G[400],
                border: `1px solid ${G[800]}`, borderRadius: 10,
                padding: "14px 28px", fontSize: 14, fontWeight: 500,
                cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
                transition: "border-color 0.15s",
              }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = G[600])}
                onMouseLeave={e => (e.currentTarget.style.borderColor = G[800])}
              >
                Read the docs
              </button>
            </div>
          </div>
        </section>
      </div>
      </div>
      <Footer />
    </div>
  );
}
