"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BlogPost } from "@/data/blogPosts";

const LIME = "#AAFF00";

type Props = {
  authorPosts: BlogPost[];
  decodedAuthor: string;
};

export default function AuthorPageClient({ authorPosts, decodedAuthor }: Props) {
  const { role, authorBio, authorImage } = authorPosts[0];

  return (
    <div style={{ background: "#030A14", minHeight: "100vh", color: "#fff", fontFamily: "'Inter', system-ui, sans-serif" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');`}</style>
      <Navbar />
      <main style={{ maxWidth: 920, margin: "0 auto", padding: "120px 24px 80px" }}>

        {/* Author Header */}
        <div style={{ display: "flex", gap: 28, alignItems: "center", marginBottom: 60 }}>
          <div style={{ width: 80, height: 80, borderRadius: "50%", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(170,255,0,0.2)", overflow: "hidden", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, fontWeight: 800, color: LIME }}>
            {authorImage
              ? <img src={authorImage} alt={decodedAuthor} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              : decodedAuthor.charAt(0)}
          </div>
          <div>
            <div style={{ fontSize: 10, fontWeight: 700, color: LIME, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 6 }}>Author</div>
            <h1 style={{ fontSize: 32, fontWeight: 900, letterSpacing: "-0.03em", margin: "0 0 4px" }}>{decodedAuthor}</h1>
            <div style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", marginBottom: 10 }}>{role}</div>
            <p style={{ fontSize: 14, color: "rgba(255,255,255,0.55)", lineHeight: 1.7, margin: 0, maxWidth: 560 }}>{authorBio}</p>
          </div>
        </div>

        {/* Posts count */}
        <div style={{ fontSize: 10, fontWeight: 700, color: LIME, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 24 }}>
          {authorPosts.length} Article{authorPosts.length !== 1 ? "s" : ""}
        </div>

        {/* Post cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {authorPosts.map((post) => (
            <Link key={post.slug} href={`/resources/blog/${post.slug}`} style={{ textDecoration: "none" }}>
              <div
                style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 16, padding: "24px 28px", transition: "all 0.2s", cursor: "pointer" }}
                onMouseEnter={(e) => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "rgba(170,255,0,0.35)"; el.style.transform = "translateY(-2px)"; }}
                onMouseLeave={(e) => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "rgba(255,255,255,0.07)"; el.style.transform = ""; }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16 }}>
                  <div style={{ flex: 1 }}>
                    <span style={{ fontSize: 9, fontWeight: 700, color: LIME, background: "rgba(170,255,0,0.1)", padding: "3px 10px", borderRadius: 6, letterSpacing: "0.08em", marginBottom: 10, display: "inline-block" }}>
                      {post.tag}
                    </span>
                    <h3 style={{ fontSize: 17, fontWeight: 700, color: "#fff", margin: "0 0 8px", letterSpacing: "-0.02em" }}>{post.title}</h3>
                    <p style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", lineHeight: 1.65, margin: 0 }}>{post.excerpt}</p>
                  </div>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", whiteSpace: "nowrap", paddingTop: 2 }}>{post.readTime}</div>
                </div>
              </div>
            </Link>
          ))}
        </div>

      </main>
      <Footer />
    </div>
  );
}