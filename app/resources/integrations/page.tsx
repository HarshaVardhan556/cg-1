"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const INDIGO = "#6366F1";
const BG = "#04040F";

const CATEGORIES = ["All", "Data Warehouse", "Engagement", "Analytics", "CRM", "Messaging", "Custom"];

const INTEGRATIONS = [
  { name: "Snowflake", cat: "Data Warehouse", status: "GA", icon: "❄️", desc: "Real-time behavioral event streaming into Snowflake with automatic schema generation.", color: "#06B6D4" },
  { name: "BigQuery", cat: "Data Warehouse", status: "GA", icon: "🔷", desc: "Native connector for Google BigQuery with partition-aware behavioral data loading.", color: "#4285F4" },
  { name: "Redshift", cat: "Data Warehouse", status: "GA", icon: "🔴", desc: "Optimized Redshift COPY commands for high-throughput signal ingestion.", color: "#EF4444" },
  { name: "Databricks", cat: "Data Warehouse", status: "GA", icon: "🔶", desc: "Unity Catalog integration with behavioral feature store support.", color: "#F59E0B" },
  { name: "Braze", cat: "Engagement", status: "Certified", icon: "🟣", desc: "Personalize campaigns using Cognera behavioral cohorts and session momentum scores.", color: "#8B5CF6" },
  { name: "CleverTap", cat: "Engagement", status: "Certified", icon: "🟢", desc: "Real-time retention loops powered by behavioral event streams.", color: "#10B981" },
  { name: "MoEngage", cat: "Engagement", status: "Beta", icon: "🔵", desc: "Cross-channel behavioral insights for mobile and web retention campaigns.", color: "#3B82F6" },
  { name: "Amplitude", cat: "Analytics", status: "Certified", icon: "📊", desc: "Send enriched behavioral signals to Amplitude for deep funnel analysis.", color: "#6366F1" },
  { name: "Mixpanel", cat: "Analytics", status: "GA", icon: "📈", desc: "Behavioral event forwarding to Mixpanel with property enrichment.", color: "#7C3AED" },
  { name: "Salesforce", cat: "CRM", status: "GA", icon: "☁️", desc: "Sync behavioral intent scores to Salesforce CRM for sales team prioritization.", color: "#00A1E0" },
  { name: "HubSpot", cat: "CRM", status: "GA", icon: "🟠", desc: "Behavioral lead scoring and contact enrichment for HubSpot pipelines.", color: "#F97316" },
  { name: "Apache Kafka", cat: "Messaging", status: "GA", icon: "⚙️", desc: "Real-time distributed behavioral signal streaming via Kafka topics.", color: "#10B981" },
  { name: "Webhook", cat: "Custom", status: "GA", icon: "🔗", desc: "Push behavioral events to any endpoint in real time. Retry logic and failure tracking included.", color: "#6B7280" },
  { name: "Custom SDK Adapter", cat: "Custom", status: "Open Source", icon: "🛠️", desc: "Fork the Cognera SDK hook library and pipe signals anywhere in your stack.", color: "#AAFF00" },
];

const STATUS_COLOR: Record<string, string> = { GA: "#10B981", Certified: "#6366F1", Beta: "#F59E0B", "Open Source": "#AAFF00" };

export default function IntegrationsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [hovered, setHovered] = useState<number | null>(null);

  const filtered = INTEGRATIONS.filter(i =>
    (activeCategory === "All" || i.cat === activeCategory) &&
    (search === "" || i.name.toLowerCase().includes(search.toLowerCase()) || i.desc.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div style={{ background: BG, minHeight: "100vh", color: "#fff", fontFamily: "'Inter', system-ui, sans-serif" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');`}</style>
      <Navbar />
      <div style={{ paddingTop: 96 }}>

        {/* Hero */}
        <section style={{ position: "relative", textAlign: "center", padding: "80px 32px 60px", borderBottom: "1px solid rgba(99,102,241,0.1)" }}>
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 70% 60% at 50% 0%, rgba(99,102,241,0.1) 0%, transparent 65%)", pointerEvents: "none" }} />
          <div style={{ position: "relative" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(99,102,241,0.1)", border: "1px solid rgba(99,102,241,0.3)", borderRadius: 999, padding: "6px 16px", marginBottom: 28 }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: INDIGO, letterSpacing: "0.1em", textTransform: "uppercase" }}>200+ Integrations</span>
            </div>
            <h1 style={{ fontSize: "clamp(44px,7vw,80px)", fontWeight: 900, lineHeight: 1.0, letterSpacing: "-0.05em", margin: "0 0 20px" }}>
              Connect your<br /><span style={{ color: INDIGO }}>intelligence layers.</span>
            </h1>
            <p style={{ fontSize: 18, color: "rgba(255,255,255,0.5)", maxWidth: 520, margin: "0 auto 36px" }}>
              Move behavioral signals seamlessly across your stack. No silos. No custom plumbing. Just instant data flow.
            </p>
            {/* Search */}
            <div style={{ position: "relative", maxWidth: 480, margin: "0 auto" }}>
              <span style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", fontSize: 16, color: "rgba(255,255,255,0.3)" }}>🔍</span>
              <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search integrations..."
                style={{ width: "100%", padding: "14px 18px 14px 44px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(99,102,241,0.2)", borderRadius: 14, color: "#fff", fontSize: 14, outline: "none", boxSizing: "border-box", transition: "border-color 0.2s" }}
                onFocus={e => { e.target.style.borderColor = "rgba(99,102,241,0.5)"; }}
                onBlur={e => { e.target.style.borderColor = "rgba(99,102,241,0.2)"; }}
              />
            </div>
          </div>
        </section>

        {/* Category filter */}
        <section style={{ maxWidth: 1200, margin: "0 auto", padding: "36px 32px 0" }}>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {CATEGORIES.map((cat, i) => (
              <button key={i} onClick={() => setActiveCategory(cat)}
                style={{ padding: "8px 18px", background: activeCategory === cat ? INDIGO : "rgba(255,255,255,0.04)", border: `1px solid ${activeCategory === cat ? INDIGO : "rgba(255,255,255,0.1)"}`, borderRadius: 999, fontSize: 12, fontWeight: 600, color: activeCategory === cat ? "#fff" : "rgba(255,255,255,0.5)", cursor: "pointer", transition: "all 0.15s" }}>
                {cat}
              </button>
            ))}
            <span style={{ marginLeft: "auto", fontSize: 12, color: "rgba(255,255,255,0.35)", alignSelf: "center" }}>{filtered.length} integrations</span>
          </div>
        </section>

        {/* Integration grid */}
        <section style={{ maxWidth: 1200, margin: "0 auto", padding: "28px 32px 80px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16 }}>
            {filtered.map((intg, i) => (
              <div key={i}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                style={{ background: hovered === i ? `${intg.color}08` : "rgba(255,255,255,0.025)", border: `1px solid ${hovered === i ? `${intg.color}30` : "rgba(255,255,255,0.07)"}`, borderRadius: 18, padding: "24px 20px", cursor: "pointer", transition: "all 0.2s", transform: hovered === i ? "translateY(-4px)" : "" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
                  <span style={{ fontSize: 28 }}>{intg.icon}</span>
                  <span style={{ fontSize: 9, fontWeight: 800, color: STATUS_COLOR[intg.status] || "#6B7280", background: `${STATUS_COLOR[intg.status] || "#6B7280"}20`, padding: "3px 8px", borderRadius: 6 }}>{intg.status}</span>
                </div>
                <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{intg.name}</div>
                <div style={{ fontSize: 9, fontWeight: 700, color: "rgba(255,255,255,0.35)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 10 }}>{intg.cat}</div>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.45)", lineHeight: 1.6 }}>{intg.desc}</div>
                {hovered === i && (
                  <div style={{ marginTop: 16, paddingTop: 14, borderTop: "1px solid rgba(255,255,255,0.07)", fontSize: 12, fontWeight: 600, color: intg.color }}>
                    View docs &rarr;
                  </div>
                )}
              </div>
            ))}
            {/* Custom adapter card */}
            <div style={{ border: "2px dashed rgba(99,102,241,0.2)", borderRadius: 18, padding: "24px 20px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", cursor: "pointer", transition: "all 0.2s" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(99,102,241,0.5)"; (e.currentTarget as HTMLElement).style.background = "rgba(99,102,241,0.05)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(99,102,241,0.2)"; (e.currentTarget as HTMLElement).style.background = ""; }}>
              <div style={{ fontSize: 28, marginBottom: 10 }}>+</div>
              <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 6, color: INDIGO }}>Build Custom</div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", lineHeight: 1.5 }}>Use SDK hooks to pipe signals anywhere in your stack</div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section style={{ borderTop: "1px solid rgba(99,102,241,0.1)", background: "rgba(99,102,241,0.03)" }}>
          <div style={{ maxWidth: 700, margin: "0 auto", padding: "72px 32px", textAlign: "center" }}>
            <h2 style={{ fontSize: 34, fontWeight: 800, letterSpacing: "-0.04em", margin: "0 0 14px" }}>Don't see your platform?</h2>
            <p style={{ fontSize: 15, color: "rgba(255,255,255,0.5)", margin: "0 0 28px" }}>Request an integration or build your own with our SDK adapter framework.</p>
            <div style={{ display: "flex", gap: 16, justifyContent: "center" }}>
              <a href="/company/contact" style={{ padding: "13px 28px", background: INDIGO, color: "#fff", borderRadius: 12, fontWeight: 700, fontSize: 14, textDecoration: "none" }}>Request Integration</a>
              <a href="/resources/api" style={{ padding: "13px 28px", background: "rgba(99,102,241,0.1)", color: INDIGO, border: "1px solid rgba(99,102,241,0.25)", borderRadius: 12, fontWeight: 600, fontSize: 14, textDecoration: "none" }}>View API Docs</a>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
}
