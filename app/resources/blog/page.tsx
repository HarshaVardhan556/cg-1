"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const EMERALD = "#10B981";
const BG = "#030B07";

const POSTS = [
  { tag: "Deep Dive", tagColor: "#10B981", date: "Apr 18, 2026", readTime: "9 min read", title: "Why Click-Through Rates Are Lying to You", excerpt: "CTR measures who clicked, not who cared. Here's what behavioral signals reveal about attention that clicks will never tell you.", author: "Priya Mehta", role: "Head of Product" },
  { tag: "Technical", tagColor: "#6366F1", date: "Apr 12, 2026", readTime: "14 min read", title: "How Cognera Achieves Zero-PII Signal Capture", excerpt: "A deep technical walkthrough of our edge-layer identity stripping protocol and the cryptographic techniques making k-anonymity practical.", author: "Dev Team", role: "Engineering" },
  { tag: "Product", tagColor: "#F59E0B", date: "Apr 5, 2026", readTime: "6 min read", title: "Introducing Focus Score: The New KPI for Engagement", excerpt: "We built Focus Score because every existing engagement metric was telling half-truths. Here is how it works and why it predicts retention better than DAU.", author: "Arjun Sharma", role: "CPO" },
  { tag: "Compliance", tagColor: "#EF4444", date: "Mar 28, 2026", readTime: "11 min read", title: "What India's DPDP Act Means for Your Analytics Stack", excerpt: "India's Digital Personal Data Protection Act changes what you can collect and how. We break down the implications and what a compliant stack looks like.", author: "Legal Team", role: "Compliance" },
  { tag: "Case Study", tagColor: "#06B6D4", date: "Mar 20, 2026", readTime: "8 min read", title: "How an EdTech Platform Reduced 40% Churn with Behavioral Cohorts", excerpt: "A leading Indian EdTech shifted from 'who left' to 'why they left'. Their journey from vanity metrics to behavioral truth.", author: "Ananya Kumar", role: "Solutions Engineer" },
  { tag: "Architecture", tagColor: "#8B5CF6", date: "Mar 14, 2026", readTime: "18 min read", title: "Session Stitching Without Cookies: The Technical Architecture", excerpt: "Linking behavioral sessions across time without device IDs, cookies, or fingerprinting. Our approach to cross-session identity resolution.", author: "Dev Team", role: "Engineering" },
];

const TOPICS = ["All", "Deep Dive", "Technical", "Product", "Case Study", "Compliance", "Architecture"];

export default function BlogPage() {
  const [activeTopic, setActiveTopic] = useState("All");

  const filtered = activeTopic === "All" ? POSTS : POSTS.filter(p => p.tag === activeTopic);

  return (
    <div style={{ background: BG, minHeight: "100vh", color: "#fff", fontFamily: "'Inter', system-ui, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
        @keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
        .post-card{animation:fadeUp 0.4s ease both}
      `}</style>
      <Navbar />
      <div style={{ paddingTop: 96 }}>

        {/* Hero — editorial magazine style */}
        <section style={{ position: "relative", borderBottom: "1px solid rgba(16,185,129,0.1)" }}>
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 50% 60% at 0% 50%, rgba(16,185,129,0.08) 0%, transparent 60%)", pointerEvents: "none" }} />
          <div style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 32px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
              <div>
                <div style={{ fontSize: 10, fontWeight: 700, color: EMERALD, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 20 }}>Cognera Intelligence Blog</div>
                <h1 style={{ fontSize: "clamp(44px,6.5vw,80px)", fontWeight: 900, lineHeight: 0.95, letterSpacing: "-0.055em", margin: "0 0 24px" }}>
                  Intelligence<br /><span style={{ color: EMERALD }}>in Writing.</span>
                </h1>
                <p style={{ fontSize: 17, color: "rgba(255,255,255,0.5)", lineHeight: 1.75 }}>
                  Deep dives on behavioral analytics, privacy-first product design, and what real engagement data reveals about how modern users think.
                </p>
              </div>
              {/* Featured post */}
              <div style={{ background: "rgba(16,185,129,0.05)", border: "1px solid rgba(16,185,129,0.15)", borderRadius: 20, padding: "28px 28px", cursor: "pointer", transition: "all 0.2s" }}
                onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "rgba(16,185,129,0.4)"; el.style.transform = "translateY(-3px)"; }}
                onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "rgba(16,185,129,0.15)"; el.style.transform = ""; }}>
                <span style={{ fontSize: 9, fontWeight: 700, color: EMERALD, background: "rgba(16,185,129,0.15)", padding: "3px 10px", borderRadius: 6, letterSpacing: "0.1em" }}>FEATURED</span>
                <h2 style={{ fontSize: 22, fontWeight: 800, letterSpacing: "-0.03em", margin: "14px 0 10px" }}>Subscribe to Behavioral Intelligence Weekly</h2>
                <p style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", lineHeight: 1.65, margin: "0 0 20px" }}>
                  One email a week. The most important stories in privacy-first analytics, behavioral design, and product intelligence. No fluff.
                </p>
                <div style={{ display: "flex", gap: 10 }}>
                  <input type="email" placeholder="your@email.com" style={{ flex: 1, padding: "10px 14px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, color: "#fff", fontSize: 14, outline: "none" }} />
                  <button style={{ padding: "10px 20px", background: EMERALD, color: "#030B07", borderRadius: 10, fontWeight: 700, fontSize: 13, border: "none", cursor: "pointer" }}>Subscribe</button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Topic filter */}
        <section style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 32px 0" }}>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {TOPICS.map((topic, i) => (
              <button key={i} onClick={() => setActiveTopic(topic)}
                style={{ padding: "8px 18px", background: activeTopic === topic ? EMERALD : "rgba(255,255,255,0.05)", border: `1px solid ${activeTopic === topic ? EMERALD : "rgba(255,255,255,0.1)"}`, borderRadius: 999, fontSize: 12, fontWeight: 600, color: activeTopic === topic ? "#030B07" : "rgba(255,255,255,0.6)", cursor: "pointer", transition: "all 0.15s" }}>
                {topic}
              </button>
            ))}
          </div>
        </section>

        {/* Posts grid */}
        <section style={{ maxWidth: 1200, margin: "0 auto", padding: "36px 32px 80px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24 }}>
            {filtered.map((post, i) => (
              <div key={i} className="post-card" style={{ animationDelay: `${i * 0.05}s`, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 18, padding: "28px 24px", cursor: "pointer", transition: "all 0.2s", display: "flex", flexDirection: "column" }}
                onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = `${post.tagColor}50`; el.style.transform = "translateY(-4px)"; }}
                onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "rgba(255,255,255,0.07)"; el.style.transform = ""; }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                  <span style={{ fontSize: 9, fontWeight: 700, color: post.tagColor, background: `${post.tagColor}20`, padding: "3px 10px", borderRadius: 6, letterSpacing: "0.08em" }}>{post.tag}</span>
                  <span style={{ fontSize: 11, color: "rgba(255,255,255,0.3)" }}>{post.readTime}</span>
                </div>
                <h3 style={{ fontSize: 16, fontWeight: 700, lineHeight: 1.3, margin: "0 0 10px", flex: 1 }}>{post.title}</h3>
                <p style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", lineHeight: 1.65, margin: "0 0 20px" }}>{post.excerpt}</p>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 16 }}>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 600, color: "rgba(255,255,255,0.7)" }}>{post.author}</div>
                    <div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)" }}>{post.role}</div>
                  </div>
                  <span style={{ fontSize: 11, color: "rgba(255,255,255,0.3)" }}>{post.date}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
}
