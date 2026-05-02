"use client";
import { MessageCircle, Building2, Search, BookOpen, Mail } from 'lucide-react';

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const LIME = "#AAFF00";
const BG = "#030A14";

const CATEGORIES = [
  { id: "chat", label: "Real-time Support", color: "#10B981" },
  { id: "docs", label: "Knowledge Base", color: "#6366F1" },
  { id: "enterprise", label: "Enterprise SLA", color: "#F59E0B" },
];

const FAQS = [
  { q: "How seamless is the Cognera SDK integration?", a: "Cognera is designed for rapid, drop-in implementation. Our lightweight SDKs integrate directly into your existing app architecture with minimal code, allowing your team to start observing behavioral signals immediately without complex overhead." },
  { q: "Does Cognera require a dedicated data engineering team to maintain?", a: "No. Cognera is a self-contained observability layer. While we provide warehouse-native connectors for advanced data teams, our core dashboard and behavioral insights are designed for direct use by product managers and engineers." },
  { q: "Does Cognera store any user personal data?", a: "Never. All signals are anonymized on-device before transmission. We store zero PII — no names, emails, or device fingerprints. This is by design, not policy." },
  { q: "Do you support React Native and Flutter?", a: "Yes. SDK v2.4+ includes native React Native bridge and improved Flutter support. Check the docs for installation instructions." },
  { q: "What's your uptime SLA?", a: "99.99% for Enterprise clusters. 99.9% for Pro plans. Both include real-time status monitoring at status.cognera.io." },
  { q: "Can I export raw behavioral data to my warehouse?", a: "Yes. The Warehouse Native product supports Snowflake, BigQuery, Redshift, and Databricks with real-time streaming or batch export." },
];

const SUPPORT_CHANNELS = [
  { icon: <MessageCircle size={24} />, title: "Real-time Engineer Chat", desc: "Real humans, not bots. Connect with implementation engineers who've seen every edge case.", meta: "< 4 hr response", link: "/company/contact", color: "#10B981" },
  { icon: <BookOpen size={24} />, title: "Knowledge Base", desc: "Step-by-step guides, architecture docs, API references, and troubleshooting trees.", meta: "Always up to date", link: "/resources/docs", color: "#6366F1" },
  { icon: <Building2 size={24} />, title: "Enterprise Onboarding", desc: "Named support engineer, private Slack channel, 2-hour response SLA, and custom architecture reviews.", meta: "Enterprise only", link: "/company/contact", color: "#F59E0B" },
  { icon: <Mail size={24} />, title: "Email Support", desc: "For non-urgent requests, bug reports, and compliance documentation requests.", meta: "24-48 hr response", link: "mailto:contact@cogneradatalabs.com", color: "#06B6D4" },
];

export default function SupportPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [searchQ, setSearchQ] = useState("");

  const filteredFaqs = FAQS.filter(f => f.q.toLowerCase().includes(searchQ.toLowerCase()) || f.a.toLowerCase().includes(searchQ.toLowerCase()));

  return (
    <div style={{ background: BG, minHeight: "100vh", color: "#fff", fontFamily: "'Inter', system-ui, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
        @keyframes slideDown{from{height:0;opacity:0}to{height:auto;opacity:1}}
      `}</style>
      <Navbar />
      <div style={{ paddingTop: 96 }}>

        {/* Hero — centered search bar */}
        <section style={{ position: "relative", textAlign: "center", padding: "80px 32px 60px", borderBottom: "1px solid rgba(170,255,0,0.1)" }}>
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(170,255,0,0.1) 0%, transparent 65%)", pointerEvents: "none" }} />
          <div style={{ position: "relative", maxWidth: 700, margin: "0 auto" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(170,255,0,0.1)", border: "1px solid rgba(170,255,0,0.3)", borderRadius: 999, padding: "6px 16px", marginBottom: 28 }}>
              <span style={{ width: 7, height: 7, borderRadius: "50%", background: LIME, display: "inline-block" }} />
              <span style={{ fontSize: 11, fontWeight: 700, color: LIME, letterSpacing: "0.1em", textTransform: "uppercase" }}>Support Center</span>
            </div>
            <h1 style={{ fontSize: "clamp(40px,6vw,68px)", fontWeight: 900, lineHeight: 1.02, letterSpacing: "-0.045em", margin: "0 0 20px" }}>
              How can we<br /><span style={{ color: LIME }}>accelerate you?</span>
            </h1>
            <p style={{ fontSize: 16, color: "rgba(255,255,255,0.5)", margin: "0 0 32px" }}>Search our documentation, or reach out to our team directly.</p>
            <div style={{ position: "relative", maxWidth: 560, margin: "0 auto" }}>
              <span style={{ position: "absolute", left: 18, top: "50%", transform: "translateY(-50%)", fontSize: 18, color: "rgba(255,255,255,0.3)" }}><Search size={18} color="rgba(255,255,255,0.3)" /></span>
              <input type="text" value={searchQ} onChange={e => setSearchQ(e.target.value)} placeholder="Search FAQs, docs, and guides..."
                style={{ width: "100%", padding: "16px 18px 16px 50px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(170,255,0,0.2)", borderRadius: 14, color: "#fff", fontSize: 15, outline: "none", transition: "border-color 0.2s", boxSizing: "border-box" }}
                onFocus={e => { e.target.style.borderColor = "rgba(170,255,0,0.5)"; }}
                onBlur={e => { e.target.style.borderColor = "rgba(170,255,0,0.2)"; }}
              />
            </div>
          </div>
        </section>

        {/* Support channels */}
        <section style={{ maxWidth: 1100, margin: "0 auto", padding: "64px 32px" }}>
          <div style={{ marginBottom: 36 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: LIME, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>Support Channels</div>
            <h2 style={{ fontSize: 30, fontWeight: 800, letterSpacing: "-0.03em", margin: 0 }}>Choose how you want help</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
            {SUPPORT_CHANNELS.map((ch, i) => (
              <a key={i} href={ch.link} style={{ textDecoration: "none" }}>
                <div style={{ background: `${ch.color}06`, border: `1px solid ${ch.color}15`, borderRadius: 20, padding: "28px 28px", cursor: "pointer", transition: "all 0.2s", display: "flex", gap: 20, alignItems: "flex-start" }}
                  onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = `${ch.color}40`; el.style.transform = "translateY(-3px)"; }}
                  onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = `${ch.color}15`; el.style.transform = ""; }}>
                  <div style={{ fontSize: 28, flexShrink: 0 }}>{ch.icon}</div>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                      <span style={{ fontSize: 16, fontWeight: 700, color: "#fff" }}>{ch.title}</span>
                      <span style={{ fontSize: 10, fontWeight: 700, color: ch.color, background: `${ch.color}20`, padding: "2px 8px", borderRadius: 6 }}>{ch.meta}</span>
                    </div>
                    <p style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", lineHeight: 1.65, margin: 0 }}>{ch.desc}</p>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section style={{ background: "rgba(170,255,0,0.03)", borderTop: "1px solid rgba(170,255,0,0.08)" }}>
          <div style={{ maxWidth: 800, margin: "0 auto", padding: "64px 32px" }}>
            <div style={{ textAlign: "center", marginBottom: 44 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: LIME, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>FAQ</div>
              <h2 style={{ fontSize: 32, fontWeight: 800, letterSpacing: "-0.03em", margin: 0 }}>Common questions</h2>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {filteredFaqs.length === 0 && (
                <div style={{ textAlign: "center", color: "rgba(255,255,255,0.4)", padding: "40px 0" }}>No results for "{searchQ}". Try a different search.</div>
              )}
              {filteredFaqs.map((faq, i) => (
                <div key={i} style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${openFaq === i ? "rgba(170,255,0,0.3)" : "rgba(255,255,255,0.07)"}`, borderRadius: 16, overflow: "hidden", transition: "border-color 0.2s", cursor: "pointer" }}
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  <div style={{ padding: "20px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: 14, fontWeight: 600 }}>{faq.q}</span>
                    <span style={{ fontSize: 18, color: LIME, transition: "transform 0.2s", transform: openFaq === i ? "rotate(45deg)" : "rotate(0deg)" }}>+</span>
                  </div>
                  {openFaq === i && (
                    <div style={{ padding: "0 24px 20px", fontSize: 14, color: "rgba(255,255,255,0.55)", lineHeight: 1.7, borderTop: "1px solid rgba(170,255,0,0.1)" }}>
                      <div style={{ paddingTop: 16 }}>{faq.a}</div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section style={{ maxWidth: 700, margin: "0 auto", padding: "72px 32px", textAlign: "center" }}>
          <h2 style={{ fontSize: 34, fontWeight: 800, letterSpacing: "-0.04em", margin: "0 0 12px" }}>Still need help?</h2>
          <p style={{ fontSize: 15, color: "rgba(255,255,255,0.5)", margin: "0 0 28px" }}>Our team responds within 4 hours. Enterprise clients get 2-hour guaranteed response.</p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center" }}>
            <Link href="/company/contact" style={{ padding: "13px 28px", background: LIME, color: "#030810", borderRadius: 12, fontWeight: 700, fontSize: 14, textDecoration: "none" }}>Chat With Support</Link>
            <a href="/company/contact" style={{ padding: "13px 28px", background: "rgba(170,255,0,0.08)", color: LIME, border: "1px solid rgba(170,255,0,0.25)", borderRadius: 12, fontWeight: 600, fontSize: 14, textDecoration: "none" }}>Contact Sales</a>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
}
