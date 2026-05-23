"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { POSTS, BlogPost } from "@/data/blogPosts";

const LIME = "#AAFF00";
const BG = "#030A14";

const TOPICS = ["All", "Deep Dive", "Technical", "Product", "Case Studies", "Guides"];

export default function BlogPage() {
  const [activeTopic, setActiveTopic] = useState("All");

  const filtered =
    activeTopic === "All" ? POSTS : POSTS.filter((p) => p.tag === activeTopic);

  return (
    <div
      style={{
        background: BG,
        minHeight: "100vh",
        color: "#fff",
        fontFamily: "'Inter', system-ui, sans-serif",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .post-card { animation: fadeUp 0.4s ease both; position: relative; overflow: hidden; }

        /* ── Responsive overrides ── */
        @media (max-width: 900px) {
          .hero-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          .posts-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }

        @media (max-width: 600px) {
          .hero-section { padding: 48px 20px !important; }
          .topics-section { padding: 28px 20px 0 !important; }
          .posts-section { padding: 28px 20px 60px !important; }
          .posts-grid { grid-template-columns: 1fr !important; }
          .subscribe-card { padding: 20px !important; }
          .subscribe-row { flex-direction: column !important; }
          .subscribe-row input { width: 100% !important; }
          .subscribe-row button { width: 100% !important; }
        }
      `}</style>

      <Navbar />

      <div style={{ paddingTop: 96 }}>
        <section style={{ position: "relative", borderBottom: "1px solid rgba(170,255,0,0.1)" }}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "radial-gradient(ellipse 50% 60% at 0% 50%, rgba(170,255,0,0.08) 0%, transparent 60%)",
              pointerEvents: "none",
            }}
          />
          <div style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 32px" }} className="hero-section">
            <div
              className="hero-grid"
              style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}
            >
              <div>
                <div
                  style={{
                    fontSize: 10,
                    fontWeight: 700,
                    color: LIME,
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    marginBottom: 20,
                  }}
                >
                  Cognera Intelligence Blog
                </div>
                <h1
                  style={{
                    fontSize: "clamp(44px,6.5vw,80px)",
                    fontWeight: 900,
                    lineHeight: 0.95,
                    letterSpacing: "-0.055em",
                    margin: "0 0 24px",
                  }}
                >
                  Intelligence
                  <br />
                  <span style={{ color: LIME }}>in Writing.</span>
                </h1>
                <p style={{ fontSize: 17, color: "rgba(255,255,255,0.5)", lineHeight: 1.75 }}>
                  Deep dives on behavioral analytics, privacy-first product design, and what real engagement data reveals about how modern users think.
                </p>
              </div>

              <div
                className="subscribe-card"
                style={{
                  background: "rgba(170,255,0,0.05)",
                  border: "1px solid rgba(170,255,0,0.15)",
                  borderRadius: 20,
                  padding: "28px 28px",
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = "rgba(170,255,0,0.4)";
                  el.style.transform = "translateY(-3px)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = "rgba(170,255,0,0.15)";
                  el.style.transform = "";
                }}
              >
                <span
                  style={{
                    fontSize: 9,
                    fontWeight: 700,
                    color: LIME,
                    background: "rgba(170,255,0,0.15)",
                    padding: "3px 10px",
                    borderRadius: 6,
                    letterSpacing: "0.1em",
                  }}
                >
                  FEATURED
                </span>
                <h2 style={{ fontSize: 22, fontWeight: 800, letterSpacing: "-0.03em", margin: "14px 0 10px" }}>
                  Subscribe to Behavioral Intelligence Weekly
                </h2>
                <p style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", lineHeight: 1.65, margin: "0 0 20px" }}>
                  One email a week. The most important stories in privacy-first analytics, behavioral design, and product intelligence. No fluff.
                </p>
                <div className="subscribe-row" style={{ display: "flex", gap: 10 }}>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    style={{
                      flex: 1,
                      padding: "10px 14px",
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: 10,
                      color: "#fff",
                      fontSize: 14,
                      outline: "none",
                    }}
                  />
                  <button
                    style={{
                      padding: "10px 20px",
                      background: LIME,
                      color: "#030B07",
                      borderRadius: 10,
                      fontWeight: 700,
                      fontSize: 13,
                      border: "none",
                      cursor: "pointer",
                    }}
                  >
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          className="topics-section"
          style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 32px 0" }}
        >
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {TOPICS.map((topic) => (
              <button
                key={topic}
                onClick={() => setActiveTopic(topic)}
                style={{
                  padding: "8px 18px",
                  background: activeTopic === topic ? LIME : "rgba(255,255,255,0.05)",
                  border: `1px solid ${activeTopic === topic ? LIME : "rgba(255,255,255,0.1)"}`,
                  borderRadius: 999,
                  fontSize: 12,
                  fontWeight: 600,
                  color: activeTopic === topic ? "#030B07" : "rgba(255,255,255,0.6)",
                  cursor: "pointer",
                  transition: "all 0.15s",
                }}
              >
                {topic}
              </button>
            ))}
          </div>
        </section>

        <section
          className="posts-section"
          style={{ maxWidth: 1200, margin: "0 auto", padding: "36px 32px 80px" }}
        >
          <div
            className="posts-grid"
            style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24 }}
          >
            {filtered.map((post) => (
              <div
                key={post.slug}
                className="post-card"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  borderRadius: 18,
                  padding: "28px 24px",
                  cursor: "pointer",
                  transition: "all 0.2s",
                  display: "flex",
                  flexDirection: "column",
                  minHeight: 360,
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = `${post.tagColor}50`;
                  el.style.transform = "translateY(-4px)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = "rgba(255,255,255,0.07)";
                  el.style.transform = "";
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                  <span
                    style={{
                      fontSize: 9,
                      fontWeight: 700,
                      color: post.tagColor,
                      background: `${post.tagColor}20`,
                      padding: "3px 10px",
                      borderRadius: 6,
                      letterSpacing: "0.08em",
                    }}
                  >
                    {post.tag}
                  </span>
                  <span style={{ fontSize: 11, color: "rgba(255,255,255,0.3)" }}>{post.readTime}</span>
                </div>

                <h3 style={{ fontSize: 16, fontWeight: 700, lineHeight: 1.3, margin: "0 0 10px" }}>
                  {post.title}
                </h3>

                <p style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", lineHeight: 1.65, margin: "0 0 20px" }}>
                  {post.excerpt}
                </p>

                <div style={{ marginBottom: 18 }}>
                  <Link
                    href={`/resources/blog/${post.slug}`}
                    style={{ color: LIME, fontSize: 13, fontWeight: 700, textDecoration: "none" }}
                  >
                    READ →
                  </Link>
                </div>

                <div style={{ marginTop: "auto", borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 16 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: "50%",
                        background: "rgba(255,255,255,0.08)",
                        border: "1px solid rgba(255,255,255,0.08)",
                        overflow: "hidden",
                        flexShrink: 0,
                      }}
                    >
                      {post.authorImage ? (
                        <img src={post.authorImage} alt={post.author} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                      ) : null}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 12, fontWeight: 600, color: "rgba(255,255,255,0.85)" }}>{post.author}</div>
                      <div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)" }}>{post.role}</div>
                    </div>
                    <span style={{ fontSize: 11, color: "rgba(255,255,255,0.3)" }}>{post.date}</span>
                  </div>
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
