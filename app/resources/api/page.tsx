"use client";
import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const TEAL = "#14B8A6";
const BG = "#020D0C";

const ENDPOINTS = [
  {
    method: "GET", path: "/v2/sessions/sync", tag: "Sessions",
    desc: "Retrieve synchronized behavioral signals for a specific node within a time range.",
    params: [{ name: "api_key", type: "string", required: true }, { name: "node_id", type: "string", required: true }, { name: "timestamp", type: "unix_ts", required: false }],
    response: `{ "success": true, "data": { "signals": [...], "node": "global_01", "synced_at": 1714000000 } }`,
    color: "#10B981",
  },
  {
    method: "POST", path: "/v2/signals/ingest", tag: "Ingestion",
    desc: "Push raw hashed behavioral events to the Cognera intelligence layer for processing.",
    params: [{ name: "events[]", type: "array", required: true }, { name: "device_id", type: "hash", required: true }, { name: "context", type: "object", required: false }],
    response: `{ "success": true, "ingested": 42, "processing_ms": 1.4 }`,
    color: "#6366F1",
  },
  {
    method: "GET", path: "/v2/analytics/categories", tag: "Analytics",
    desc: "Fetch real-time category-level engagement metrics across all 15 behavioral categories.",
    params: [{ name: "period", type: "string", required: true }, { name: "threshold", type: "float", required: false }],
    response: `{ "success": true, "categories": [{ "id": "social", "avg_depth": 0.81 }, ...] }`,
    color: "#10B981",
  },
  {
    method: "POST", path: "/v2/cohorts/create", tag: "Cohorts",
    desc: "Create a behavioral cohort based on session depth, category usage, or temporal patterns.",
    params: [{ name: "name", type: "string", required: true }, { name: "conditions[]", type: "array", required: true }, { name: "time_window", type: "string", required: false }],
    response: `{ "success": true, "cohort_id": "coh_a9b3", "estimated_size": 1240 }`,
    color: "#6366F1",
  },
  {
    method: "POST", path: "/v2/auth/rotate", tag: "Security",
    desc: "Rotate endpoint-specific encryption keys. Recommended every 30 days for production environments.",
    params: [{ name: "master_key", type: "string", required: true }],
    response: `{ "success": true, "new_key": "cg_prod_...", "expires_at": "2026-06-01T00:00:00Z" }`,
    color: "#EF4444",
  },
];

const METHOD_COLOR: Record<string, string> = { GET: "#10B981", POST: "#6366F1" };

const SDK_SNIPPETS: Record<string, string> = {
  "Node.js": `import { Cognera } from '@cognera/sdk';

const client = new Cognera({ apiKey: process.env.COGNERA_KEY });

// Ingest a behavioral event
await client.signals.ingest({
  events: [{ type: 'focus_start', depth: 0.87 }],
  deviceId: hashDeviceId(request.headers),
});`,
  Python: `from cognera import CogneraClient

client = CogneraClient(api_key=os.environ["COGNERA_KEY"])

# Fetch category analytics
data = client.analytics.categories(
    period="7d",
    threshold=0.5
)
print(data["categories"])`,
  cURL: `curl --request POST \\
  --url "https://api.cognera.io/v2/signals/ingest" \\
  --header "Authorization: Bearer cg_prod_..." \\
  --header "Content-Type: application/json" \\
  --data '{"events":[{"type":"focus_start","depth":0.87}]}'`,
};

export default function ApiPage() {
  const [activeEndpoint, setActiveEndpoint] = useState(0);
  const [activeTab, setActiveTab] = useState("Node.js");
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText(SDK_SNIPPETS[activeTab]);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div style={{ background: BG, minHeight: "100vh", color: "#fff", fontFamily: "'Inter', system-ui, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;600&display=swap');
        code, pre, .mono { font-family: 'JetBrains Mono', monospace; }
        @keyframes fadeIn{from{opacity:0;transform:translateX(8px)}to{opacity:1;transform:translateX(0)}}
        .ep-content{animation:fadeIn 0.25s ease}
      `}</style>
      <Navbar />
      <div style={{ paddingTop: 96 }}>

        {/* Hero */}
        <section style={{ position: "relative", borderBottom: "1px solid rgba(20,184,166,0.1)" }}>
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 50% 60% at 0% 50%, rgba(20,184,166,0.08) 0%, transparent 55%)", pointerEvents: "none" }} />
          <div style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 32px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
            <div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(20,184,166,0.1)", border: "1px solid rgba(20,184,166,0.3)", borderRadius: 999, padding: "6px 16px", marginBottom: 28 }}>
                <div style={{ width: 7, height: 7, borderRadius: "50%", background: TEAL }} />
                <span style={{ fontSize: 11, fontWeight: 700, color: TEAL, letterSpacing: "0.1em", textTransform: "uppercase" }}>API Reference v2.4</span>
              </div>
              <h1 style={{ fontSize: "clamp(40px,6vw,68px)", fontWeight: 900, lineHeight: 1.04, letterSpacing: "-0.045em", margin: "0 0 20px" }}>
                Control the<br /><span style={{ color: TEAL }}>signal flow.</span>
              </h1>
              <p style={{ fontSize: 16, color: "rgba(255,255,255,0.5)", lineHeight: 1.75, margin: "0 0 32px" }}>
                Complete programmatic access to the Cognera behavioral intelligence engine. Build custom dashboards, automated pipelines, and private behavioral nodes.
              </p>
              <div style={{ display: "flex", gap: 24 }}>
                {[{ v: "1.4ms", l: "P99 Latency" }, { v: "99.99%", l: "Uptime" }, { v: "14", l: "Node regions" }].map((s, i) => (
                  <div key={i}>
                    <div style={{ fontSize: 22, fontWeight: 800, color: TEAL }}>{s.v}</div>
                    <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", marginTop: 3 }}>{s.l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Code snippet widget */}
            <div style={{ background: "#0A1A18", border: "1px solid rgba(20,184,166,0.2)", borderRadius: 20, overflow: "hidden" }}>
              <div style={{ padding: "12px 16px", borderBottom: "1px solid rgba(20,184,166,0.1)", display: "flex", alignItems: "center", gap: 8 }}>
                {Object.keys(SDK_SNIPPETS).map((lang) => (
                  <button key={lang} onClick={() => setActiveTab(lang)}
                    style={{ padding: "5px 12px", background: activeTab === lang ? "rgba(20,184,166,0.15)" : "transparent", border: `1px solid ${activeTab === lang ? "rgba(20,184,166,0.3)" : "transparent"}`, borderRadius: 8, fontSize: 11, fontWeight: 600, color: activeTab === lang ? TEAL : "rgba(255,255,255,0.4)", cursor: "pointer", transition: "all 0.15s" }}>
                    {lang}
                  </button>
                ))}
                <button onClick={copy} style={{ marginLeft: "auto", fontSize: 11, color: copied ? "#10B981" : "rgba(255,255,255,0.3)", background: "none", border: "none", cursor: "pointer", fontWeight: 600 }}>
                  {copied ? "Copied ✓" : "Copy"}
                </button>
              </div>
              <pre style={{ margin: 0, padding: "20px 20px", fontSize: 12, lineHeight: 1.7, color: "rgba(255,255,255,0.7)", overflow: "auto", background: "transparent", whiteSpace: "pre-wrap" }}>{SDK_SNIPPETS[activeTab]}</pre>
            </div>
          </div>
        </section>

        {/* Endpoint explorer */}
        <section style={{ maxWidth: 1200, margin: "0 auto", padding: "64px 32px" }}>
          <div style={{ marginBottom: 36 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: TEAL, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>API Endpoints</div>
            <h2 style={{ fontSize: 30, fontWeight: 800, letterSpacing: "-0.03em", margin: 0 }}>Explore the API surface</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "280px 1fr", gap: 32 }}>
            {/* Endpoint list */}
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {ENDPOINTS.map((ep, i) => (
                <button key={i} onClick={() => setActiveEndpoint(i)}
                  style={{ background: activeEndpoint === i ? "rgba(20,184,166,0.08)" : "rgba(255,255,255,0.02)", border: `1px solid ${activeEndpoint === i ? "rgba(20,184,166,0.3)" : "rgba(255,255,255,0.06)"}`, borderRadius: 12, padding: "14px 16px", textAlign: "left", cursor: "pointer", color: "#fff", transition: "all 0.15s" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontSize: 9, fontWeight: 800, color: METHOD_COLOR[ep.method], background: `${METHOD_COLOR[ep.method]}20`, padding: "2px 6px", borderRadius: 5, flexShrink: 0 }}>{ep.method}</span>
                    <span className="mono" style={{ fontSize: 12, color: activeEndpoint === i ? TEAL : "rgba(255,255,255,0.6)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{ep.path}</span>
                  </div>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", marginTop: 5 }}>{ep.tag}</div>
                </button>
              ))}
            </div>

            {/* Endpoint detail */}
            <div key={activeEndpoint} className="ep-content" style={{ background: "rgba(20,184,166,0.04)", border: "1px solid rgba(20,184,166,0.15)", borderRadius: 20, overflow: "hidden" }}>
              {/* Header */}
              <div style={{ padding: "24px 28px", borderBottom: "1px solid rgba(20,184,166,0.1)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
                  <span style={{ fontSize: 11, fontWeight: 800, color: METHOD_COLOR[ENDPOINTS[activeEndpoint].method], background: `${METHOD_COLOR[ENDPOINTS[activeEndpoint].method]}20`, padding: "4px 12px", borderRadius: 8 }}>{ENDPOINTS[activeEndpoint].method}</span>
                  <code style={{ fontSize: 15, color: TEAL, fontFamily: "monospace" }}>{ENDPOINTS[activeEndpoint].path}</code>
                  <span style={{ marginLeft: "auto", fontSize: 9, fontWeight: 700, color: "#10B981", background: "rgba(16,185,129,0.15)", padding: "3px 10px", borderRadius: 6 }}>{ENDPOINTS[activeEndpoint].tag}</span>
                </div>
                <p style={{ fontSize: 14, color: "rgba(255,255,255,0.55)", margin: 0, lineHeight: 1.65 }}>{ENDPOINTS[activeEndpoint].desc}</p>
              </div>

              {/* Params */}
              <div style={{ padding: "20px 28px", borderBottom: "1px solid rgba(20,184,166,0.08)" }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: "rgba(255,255,255,0.4)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 12 }}>Parameters</div>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr>
                      {["Parameter", "Type", "Required"].map(h => (
                        <th key={h} style={{ fontSize: 10, fontWeight: 700, color: "rgba(255,255,255,0.35)", textAlign: "left", padding: "6px 8px", textTransform: "uppercase", letterSpacing: "0.06em" }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {ENDPOINTS[activeEndpoint].params.map((p, pi) => (
                      <tr key={pi} style={{ borderTop: "1px solid rgba(255,255,255,0.04)" }}>
                        <td style={{ padding: "10px 8px" }}><code style={{ fontSize: 12, color: TEAL, fontFamily: "monospace" }}>{p.name}</code></td>
                        <td style={{ padding: "10px 8px" }}><span style={{ fontSize: 11, color: "#F59E0B", background: "rgba(245,158,11,0.1)", padding: "2px 8px", borderRadius: 5, fontFamily: "monospace" }}>{p.type}</span></td>
                        <td style={{ padding: "10px 8px" }}><span style={{ fontSize: 11, color: p.required ? "#10B981" : "rgba(255,255,255,0.3)" }}>{p.required ? "required" : "optional"}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Response */}
              <div style={{ padding: "20px 28px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: "rgba(255,255,255,0.4)", letterSpacing: "0.08em", textTransform: "uppercase" }}>Response · 200 OK</div>
                </div>
                <div style={{ background: "#0A1A18", borderRadius: 12, padding: "16px 18px" }}>
                  <code style={{ fontSize: 12, color: "rgba(20,184,166,0.8)", fontFamily: "monospace", lineHeight: 1.6, display: "block" }}>{ENDPOINTS[activeEndpoint].response}</code>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Auth info */}
        <section style={{ background: "rgba(20,184,166,0.03)", borderTop: "1px solid rgba(20,184,166,0.08)" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto", padding: "56px 32px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "center" }}>
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, color: TEAL, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 14 }}>Authentication</div>
                <h2 style={{ fontSize: 28, fontWeight: 800, margin: "0 0 12px" }}>Bearer Token Auth</h2>
                <p style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", lineHeight: 1.7 }}>All requests must carry a scoped bearer token. For production, use rotating secrets synced via our Security Webhooks API.</p>
              </div>
              <div style={{ background: "#0A1A18", borderRadius: 16, padding: "20px 24px" }}>
                <div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", marginBottom: 10 }}>Request header</div>
                <code style={{ fontSize: 13, color: TEAL, fontFamily: "monospace" }}>Authorization: Bearer cg_prod_...</code>
                <div style={{ marginTop: 16, padding: "12px 16px", background: "rgba(20,184,166,0.06)", borderRadius: 10, display: "flex", gap: 10, alignItems: "center" }}>
                  <span style={{ fontSize: 16 }}>🔑</span>
                  <Link href="/login" style={{ fontSize: 12, color: TEAL, textDecoration: "none", fontWeight: 600 }}>Manage API Keys in Dashboard &rarr;</Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section style={{ maxWidth: 700, margin: "0 auto", padding: "72px 32px", textAlign: "center" }}>
          <h2 style={{ fontSize: 34, fontWeight: 800, letterSpacing: "-0.04em", margin: "0 0 12px" }}>Ready to start building?</h2>
          <p style={{ fontSize: 15, color: "rgba(255,255,255,0.5)", margin: "0 0 28px" }}>Get your API key and start ingesting behavioral signals in minutes.</p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center" }}>
            <a href="/get-started" style={{ padding: "13px 28px", background: TEAL, color: "#020D0C", borderRadius: 12, fontWeight: 700, fontSize: 14, textDecoration: "none" }}>Get API Key</a>
            <a href="/resources/docs" style={{ padding: "13px 28px", background: "rgba(20,184,166,0.08)", color: TEAL, border: "1px solid rgba(20,184,166,0.25)", borderRadius: 12, fontWeight: 600, fontSize: 14, textDecoration: "none" }}>Full Documentation</a>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
}
