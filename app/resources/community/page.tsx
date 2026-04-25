"use client";
import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const VIOLET = "#8B5CF6";
const BG = "#060410";

const CHAPTERS = [
  { city: "Bangalore", members: 1840, nextEvent: "May 3 — SDK Workshop", status: "active" },
  { city: "Mumbai", members: 1120, nextEvent: "May 10 — Behavioral Analytics Meetup", status: "active" },
  { city: "Delhi NCR", members: 890, nextEvent: "May 17 — Data Privacy Roundtable", status: "active" },
  { city: "Hyderabad", members: 760, nextEvent: "May 24 — EdTech Product Night", status: "active" },
  { city: "Chennai", members: 580, nextEvent: "June 1 — FinTech Behavioral Intelligence", status: "active" },
  { city: "Pune", members: 320, nextEvent: "Starting Q3 2026", status: "coming" },
];

const DISCUSSIONS = [
  { title: "Best practices for session classification in multi-app environments", replies: 28, likes: 84, tag: "SDK", user: "priya_m" },
  { title: "How we reduced EdTech churn 40% using behavioral cohorts", replies: 41, likes: 127, tag: "Case Study", user: "rajeev_s" },
  { title: "k-Anonymity implementation — our experience migrating from PostHog", replies: 16, likes: 55, tag: "Privacy", user: "ananya_k" },
  { title: "Feature flag behavioral targeting — real world patterns that work", replies: 33, likes: 96, tag: "Feature Flags", user: "vikram_c" },
  { title: "SDK v2.4 React Native bridge — questions and answers thread", replies: 67, likes: 142, tag: "New Release", user: "dev_team" },
];

const STATS = [
  { val: "8,200+", label: "Community members" },
  { val: "5", label: "City chapters" },
  { val: "340+", label: "Discussion threads" },
  { val: "Weekly", label: "Newsletter cadence" },
];

export default function CommunityPage() {
  const [hoveredChapter, setHoveredChapter] = useState<number | null>(null);
  return (
    <div style={{ background: BG, minHeight: "100vh", color: "#fff", fontFamily: "'Inter', system-ui, sans-serif" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');`}</style>
      <Navbar />
      <div style={{ paddingTop: 96 }}>

        {/* Hero */}
        <section style={{ position: "relative", borderBottom: "1px solid rgba(139,92,246,0.12)", overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 80% 70% at 50% 0%, rgba(139,92,246,0.12) 0%, transparent 60%)", pointerEvents: "none" }} />
          <div style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 32px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
              <div>
                <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(139,92,246,0.12)", border: "1px solid rgba(139,92,246,0.3)", borderRadius: 999, padding: "6px 16px", marginBottom: 28 }}>
                  <span style={{ fontSize: 11, fontWeight: 700, color: VIOLET, letterSpacing: "0.1em", textTransform: "uppercase" }}>Community</span>
                </div>
                <h1 style={{ fontSize: "clamp(40px,6vw,68px)", fontWeight: 900, lineHeight: 1.05, letterSpacing: "-0.045em", margin: "0 0 20px" }}>
                  Build together.<br /><span style={{ color: VIOLET }}>Grow together.</span>
                </h1>
                <p style={{ fontSize: 16, color: "rgba(255,255,255,0.5)", lineHeight: 1.75, margin: "0 0 36px" }}>
                  8,000+ product engineers, behavioral researchers, and growth professionals. Ask questions, share builds, and learn from the community that's defining privacy-first analytics.
                </p>
                <div style={{ display: "flex", gap: 16 }}>
                  <Link href="/company/contact" style={{ padding: "13px 28px", background: VIOLET, color: "#fff", borderRadius: 12, fontWeight: 700, fontSize: 14, textDecoration: "none" }}>Join on Slack</Link>
                  <a href="https://github.com/cognera" target="_blank" rel="noopener noreferrer" style={{ padding: "13px 28px", background: "rgba(139,92,246,0.1)", color: VIOLET, border: "1px solid rgba(139,92,246,0.25)", borderRadius: 12, fontWeight: 600, fontSize: 14, textDecoration: "none" }}>View GitHub</a>
                </div>
              </div>
              {/* Stats */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                {STATS.map((s, i) => (
                  <div key={i} style={{ background: "rgba(139,92,246,0.06)", border: "1px solid rgba(139,92,246,0.15)", borderRadius: 18, padding: "28px 24px", textAlign: "center" }}>
                    <div style={{ fontSize: 32, fontWeight: 900, color: VIOLET, letterSpacing: "-0.04em" }}>{s.val}</div>
                    <div style={{ fontSize: 12, color: "rgba(255,255,255,0.45)", marginTop: 6 }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* City chapters */}
        <section style={{ maxWidth: 1200, margin: "0 auto", padding: "64px 32px" }}>
          <div style={{ marginBottom: 36 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: VIOLET, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>Local Chapters</div>
            <h2 style={{ fontSize: 32, fontWeight: 800, letterSpacing: "-0.03em", margin: 0 }}>Meet your city's community</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
            {CHAPTERS.map((c, i) => (
              <div key={i}
                onMouseEnter={() => setHoveredChapter(i)}
                onMouseLeave={() => setHoveredChapter(null)}
                style={{
                  background: c.status === "coming" ? "rgba(255,255,255,0.02)" : "rgba(139,92,246,0.05)",
                  border: `1px solid ${hoveredChapter === i && c.status === "active" ? "rgba(139,92,246,0.4)" : c.status === "coming" ? "rgba(255,255,255,0.05)" : "rgba(139,92,246,0.12)"}`,
                  borderRadius: 18, padding: "24px 22px", cursor: "pointer", transition: "all 0.2s",
                  transform: hoveredChapter === i ? "translateY(-3px)" : "",
                  opacity: c.status === "coming" ? 0.6 : 1,
                }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                  <div style={{ fontSize: 18, fontWeight: 700 }}>{c.city}</div>
                  <span style={{ fontSize: 10, fontWeight: 700, color: c.status === "active" ? VIOLET : "rgba(255,255,255,0.3)", background: c.status === "active" ? "rgba(139,92,246,0.15)" : "rgba(255,255,255,0.05)", padding: "3px 10px", borderRadius: 6 }}>
                    {c.status === "active" ? "ACTIVE" : "COMING SOON"}
                  </span>
                </div>
                <div style={{ fontSize: 24, fontWeight: 800, color: VIOLET, marginBottom: 4 }}>{c.members.toLocaleString()}</div>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", marginBottom: 12 }}>members</div>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.55)", borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 12 }}>📅 {c.nextEvent}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Forum discussions */}
        <section style={{ background: "rgba(139,92,246,0.03)", borderTop: "1px solid rgba(139,92,246,0.08)" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto", padding: "64px 32px" }}>
            <div style={{ marginBottom: 36 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: VIOLET, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>Forum Highlights</div>
              <h2 style={{ fontSize: 32, fontWeight: 800, letterSpacing: "-0.03em", margin: 0 }}>What the community is talking about</h2>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {DISCUSSIONS.map((d, i) => (
                <div key={i} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: "20px 24px", display: "grid", gridTemplateColumns: "1fr auto auto 80px", gap: 16, alignItems: "center", cursor: "pointer", transition: "all 0.2s" }}
                  onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "rgba(139,92,246,0.3)"; el.style.background = "rgba(139,92,246,0.06)"; }}
                  onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "rgba(255,255,255,0.07)"; el.style.background = "rgba(255,255,255,0.03)"; }}>
                  <div>
                    <span style={{ fontSize: 9, fontWeight: 700, color: VIOLET, background: "rgba(139,92,246,0.15)", padding: "2px 8px", borderRadius: 6, marginRight: 10 }}>{d.tag}</span>
                    <span style={{ fontSize: 14, fontWeight: 500 }}>{d.title}</span>
                  </div>
                  <span style={{ fontSize: 12, color: "rgba(255,255,255,0.4)" }}>by @{d.user}</span>
                  <span style={{ fontSize: 12, color: "rgba(255,255,255,0.4)" }}>💬 {d.replies}</span>
                  <span style={{ fontSize: 12, color: VIOLET, fontWeight: 600 }}>♥ {d.likes}</span>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 24, textAlign: "center" }}>
              <Link href="/company/contact" style={{ padding: "12px 28px", background: "rgba(139,92,246,0.1)", color: VIOLET, border: "1px solid rgba(139,92,246,0.25)", borderRadius: 12, fontWeight: 600, fontSize: 14, textDecoration: "none" }}>View All Discussions</Link>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section style={{ maxWidth: 700, margin: "0 auto", padding: "80px 32px", textAlign: "center" }}>
          <h2 style={{ fontSize: 38, fontWeight: 900, letterSpacing: "-0.04em", margin: "0 0 14px" }}>The community is already building.</h2>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.5)", margin: "0 0 32px" }}>Join 8,000+ builders who chose behavioral truth over vanity metrics.</p>
          <Link href="/company/contact" style={{ display: "inline-flex", padding: "15px 36px", background: VIOLET, color: "#fff", borderRadius: 12, fontWeight: 700, fontSize: 14, textDecoration: "none" }}>
            Join the Community &rarr;
          </Link>
        </section>
      </div>
      <Footer />
    </div>
  );
}
