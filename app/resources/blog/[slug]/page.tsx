import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { POSTS } from "@/data/blogPosts";
import ReactMarkdown from "react-markdown";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function BlogArticlePage({ params }: Props) {
  const { slug } = await params;
  const post = POSTS.find((item) => item.slug === slug);

  if (!post) notFound();

  const paragraphs = post.content.split("\n\n").filter(Boolean);
  const authorSlug = encodeURIComponent(post.author);

  return (
    <div
      style={{
        background: "#030A14",
        minHeight: "100vh",
        color: "#fff",
        fontFamily: "'Inter', system-ui, sans-serif",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
      `}</style>

      <Navbar />

      <main style={{ maxWidth: 920, margin: "0 auto", padding: "120px 24px 80px" }}>

        {/* Tag */}
        <div
          style={{
            display: "inline-block",
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#AAFF00",
            background: "rgba(170,255,0,0.1)",
            padding: "6px 10px",
            borderRadius: 999,
            marginBottom: 20,
          }}
        >
          {post.tag}
        </div>

        {/* Title */}
        <h1
          style={{
            fontSize: "clamp(40px, 5vw, 68px)",
            lineHeight: 1.05,
            letterSpacing: "-0.05em",
            margin: "0 0 18px",
            fontWeight: 900,
          }}
        >
          {post.title}
        </h1>

        {/* Meta */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 14,
            alignItems: "center",
            color: "rgba(255,255,255,0.5)",
            fontSize: 14,
            marginBottom: 42,
          }}
        >
          <span>{post.author}</span>
          <span>•</span>
          <span>{post.role}</span>
          <span>•</span>
          <span>{post.readTime}</span>
        </div>

       {/* Article body */}
<article style={{ fontSize: 18, lineHeight: 1.9, color: "rgba(255,255,255,0.82)" }}>
  {post.content ? (
    <ReactMarkdown
      components={{
        h1: ({ children }) => (
          <h1 style={{ fontSize: 36, fontWeight: 900, letterSpacing: "-0.03em", margin: "48px 0 16px", color: "#fff" }}>{children}</h1>
        ),
        h2: ({ children }) => (
          <h2 style={{ fontSize: 28, fontWeight: 800, letterSpacing: "-0.02em", margin: "40px 0 14px", color: "#fff" }}>{children}</h2>
        ),
        h3: ({ children }) => (
          <h3 style={{ fontSize: 22, fontWeight: 700, margin: "32px 0 12px", color: "#fff" }}>{children}</h3>
        ),
        p: ({ children }) => (
          <p style={{ marginBottom: 22, color: "rgba(255,255,255,0.82)" }}>{children}</p>
        ),
        ul: ({ children }) => (
          <ul style={{ paddingLeft: 24, marginBottom: 22 }}>{children}</ul>
        ),
        ol: ({ children }) => (
          <ol style={{ paddingLeft: 24, marginBottom: 22 }}>{children}</ol>
        ),
        li: ({ children }) => (
          <li style={{ marginBottom: 10, color: "rgba(255,255,255,0.82)", lineHeight: 1.8 }}>{children}</li>
        ),
        strong: ({ children }) => (
          <strong style={{ color: "#fff", fontWeight: 700 }}>{children}</strong>
        ),
        blockquote: ({ children }) => (
          <blockquote style={{ borderLeft: "3px solid #AAFF00", paddingLeft: 20, margin: "28px 0", color: "rgba(255,255,255,0.6)", fontStyle: "italic" }}>{children}</blockquote>
        ),
        code: ({ children }) => (
          <code style={{ background: "rgba(170,255,0,0.08)", border: "1px solid rgba(170,255,0,0.15)", borderRadius: 6, padding: "2px 8px", fontSize: 15, color: "#AAFF00" }}>{children}</code>
        ),
        table: ({ children }) => (
  <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 28, fontSize: 15 }}>{children}</table>
),
th: ({ children }) => (
  <th style={{ textAlign: "left", padding: "10px 14px", borderBottom: "1px solid rgba(170,255,0,0.3)", color: "#AAFF00", fontWeight: 700, fontSize: 13, letterSpacing: "0.05em" }}>{children}</th>
),
td: ({ children }) => (
  <td style={{ padding: "12px 14px", borderBottom: "1px solid rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.75)", lineHeight: 1.6 }}>{children}</td>
),
tr: ({ children }) => (
  <tr style={{ transition: "background 0.15s" }}>{children}</tr>
),
      }}
    >
      {post.content}
    </ReactMarkdown>
  ) : (
    <p style={{ color: "rgba(255,255,255,0.3)", fontStyle: "italic" }}>Content coming soon.</p>
  )}
</article>

        {/* ── Author Card ── */}
        <div
          style={{
            marginTop: 72,
            padding: "36px 40px",
            background: "rgba(170,255,0,0.04)",
            border: "1px solid rgba(170,255,0,0.15)",
            borderRadius: 20,
            display: "flex",
            gap: 28,
            alignItems: "flex-start",
          }}
        >
          {/* Avatar */}
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: "50%",
              background: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(170,255,0,0.2)",
              overflow: "hidden",
              flexShrink: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 22,
              fontWeight: 800,
              color: "#AAFF00",
            }}
          >
            {post.authorImage ? (
              <img
                src={post.authorImage}
                alt={post.author}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            ) : (
              post.author.charAt(0)
            )}
          </div>

          {/* Info */}
          <div style={{ flex: 1 }}>
            <div
              style={{
                fontSize: 10,
                fontWeight: 700,
                color: "#AAFF00",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                marginBottom: 6,
              }}
            >
              About the Author
            </div>
            <div style={{ fontSize: 18, fontWeight: 800, letterSpacing: "-0.02em", marginBottom: 4 }}>
              {post.author}
            </div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", marginBottom: 12 }}>
              {post.role}
            </div>
            <p style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", lineHeight: 1.7, margin: "0 0 20px" }}>
              {post.authorBio}
            </p>

            <Link
              href={`/resources/blog/author/${authorSlug}`}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                fontSize: 13,
                fontWeight: 700,
                color: "#030B07",
                background: "#AAFF00",
                padding: "9px 18px",
                borderRadius: 999,
                textDecoration: "none",
              }}
            >
              Read more from {post.author} →
            </Link>
          </div>
        </div>

      </main>

      <Footer />
    </div>
  );
}