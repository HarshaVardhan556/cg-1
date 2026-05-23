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
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Lora:ital,wght@0,300;0,400;0,600;0,700;1,300;1,400;1,600&display=swap"
        rel="stylesheet"
      />

      <style>{`
        /*
          .article-serif — Lora with charter/Georgia fallbacks.
          Weight hierarchy:
            Heading   (h1)      → 700  Bold
            Subheading (h2, h3) → 600  SemiBold
            Body text           → 300  Light
        */
        .article-serif {
          font-family: 'Lora', charter, Georgia, 'Times New Roman', serif;
        }

        .article-serif h1,
        .blog-title {
          font-weight: 700;
          letter-spacing: -0.02em;
          line-height: 1.12;
          /* Evenly distributes words — prevents single orphaned words on a line */
          text-wrap: balance;
          /* Pulls opening quote outside text box so first word aligns with lines below */
          hanging-punctuation: first allow-end;
        }

        /* Force numbered list rendering */
        .blog-article ol {
          list-style-type: decimal !important;
          list-style-position: outside !important;
          padding-left: 28px !important;
        }
        .blog-article ol li {
          display: list-item !important;
          list-style-type: decimal !important;
        }
        .blog-article ul {
          list-style-type: disc !important;
          list-style-position: outside !important;
          padding-left: 28px !important;
        }
        .blog-article ul li {
          display: list-item !important;
          list-style-type: disc !important;
        }

        /* ─── Mobile responsiveness ──────────────────────────────────── */
        @media (max-width: 768px) {
          .blog-main        { padding: 90px 20px 60px !important; }
          .blog-title       { font-size: clamp(28px, 8vw, 46px) !important; }
          .blog-meta        { font-size: 13px !important; gap: 8px !important; }
          .blog-article     { font-size: 17px !important; line-height: 1.8 !important; }
          .author-card      { flex-direction: column !important; padding: 24px 20px !important; gap: 18px !important; }
          .author-avatar    { width: 56px !important; height: 56px !important; font-size: 18px !important; }
        }

        @media (max-width: 480px) {
          .blog-main        { padding: 80px 16px 48px !important; }
          .blog-title       { font-size: clamp(24px, 9vw, 34px) !important; }
          .blog-article     { font-size: 16px !important; }
          .blog-meta        { flex-direction: column !important; align-items: flex-start !important; gap: 4px !important; }
          .blog-meta .dot   { display: none; }
          .table-wrap       { overflow-x: auto; }
        }
      `}</style>

      <Navbar />

      <main
        className="blog-main"
        style={{ maxWidth: 920, margin: "0 auto", padding: "120px 24px 80px" }}
      >
        {/* Tag pill */}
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

        {/* ── Title: Lora Bold (700) + text-wrap balance + hanging-punctuation ── */}
        <h1
          className="blog-title article-serif"
          style={{
            fontSize: "clamp(32px, 4.5vw, 58px)",
            lineHeight: 1.12,
            letterSpacing: "-0.02em",
            margin: "0 0 18px",
            fontWeight: 700,
            textWrap: "balance" as any,
            hangingPunctuation: "first allow-end" as any,
          }}
        >
          {post.title}
        </h1>

        {/* Meta row */}
        <div
          className="blog-meta"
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
          <span className="dot">•</span>
          <span>{post.role}</span>
          <span className="dot">•</span>
          <span>{post.readTime}</span>
        </div>

        {/* ── Article body: Lora Light (300) ── */}
        <article
          className="blog-article article-serif"
          style={{
            fontSize: 20,
            lineHeight: 1.88,
            fontWeight: 300,
            color: "rgba(255,255,255,0.84)",
            letterSpacing: "0.003em",
          }}
        >
          {post.content ? (
            <ReactMarkdown
              components={{
                h1: ({ children }) => (
                  <h1
                    className="article-serif"
                    style={{
                      fontSize: "clamp(24px, 4vw, 34px)",
                      fontWeight: 700,
                      letterSpacing: "-0.02em",
                      margin: "48px 0 16px",
                      color: "#fff",
                      textWrap: "balance" as any,
                    }}
                  >
                    {children}
                  </h1>
                ),
                h2: ({ children }) => (
                  <h2
                    className="article-serif"
                    style={{
                      fontSize: "clamp(20px, 3.5vw, 26px)",
                      fontWeight: 600,
                      letterSpacing: "-0.015em",
                      margin: "40px 0 14px",
                      color: "#fff",
                      textWrap: "balance" as any,
                    }}
                  >
                    {children}
                  </h2>
                ),
                h3: ({ children }) => (
                  <h3
                    className="article-serif"
                    style={{
                      fontSize: "clamp(17px, 3vw, 21px)",
                      fontWeight: 600,
                      margin: "32px 0 12px",
                      color: "#fff",
                      textWrap: "balance" as any,
                    }}
                  >
                    {children}
                  </h3>
                ),
                p: ({ children }) => (
                  <p
                    className="article-serif"
                    style={{
                      marginBottom: 24,
                      fontWeight: 300,
                      color: "rgba(255,255,255,0.84)",
                    }}
                  >
                    {children}
                  </p>
                ),
                ul: ({ children }) => (
                  <ul className="article-serif" style={{ paddingLeft: 28, marginBottom: 24 }}>
                    {children}
                  </ul>
                ),
                ol: ({ children }) => (
                  <ol
                    className="article-serif"
                    style={{
                      paddingLeft: 28,
                      marginBottom: 24,
                      listStyleType: "decimal",
                      listStylePosition: "outside",
                    }}
                  >
                    {children}
                  </ol>
                ),
                li: ({ children }) => (
                  <li
                    className="article-serif"
                    style={{
                      marginBottom: 10,
                      fontWeight: 300,
                      color: "rgba(255,255,255,0.84)",
                      lineHeight: 1.8,
                      display: "list-item",
                    }}
                  >
                    {children}
                  </li>
                ),
                strong: ({ children }) => (
                  <strong className="article-serif" style={{ color: "#fff", fontWeight: 700 }}>
                    {children}
                  </strong>
                ),
                em: ({ children }) => (
                  <em className="article-serif" style={{ fontStyle: "italic", fontWeight: 300 }}>
                    {children}
                  </em>
                ),
                blockquote: ({ children }) => (
                  <blockquote
                    className="article-serif"
                    style={{
                      borderLeft: "3px solid #AAFF00",
                      paddingLeft: 20,
                      margin: "28px 0",
                      color: "rgba(255,255,255,0.6)",
                      fontStyle: "italic",
                      fontWeight: 300,
                    }}
                  >
                    {children}
                  </blockquote>
                ),
                code: ({ children }) => (
                  <code
                    style={{
                      background: "rgba(170,255,0,0.08)",
                      border: "1px solid rgba(170,255,0,0.15)",
                      borderRadius: 6,
                      padding: "2px 8px",
                      fontSize: 15,
                      color: "#AAFF00",
                      fontFamily: "ui-monospace, 'Cascadia Code', monospace",
                    }}
                  >
                    {children}
                  </code>
                ),
                table: ({ children }) => (
                  <div className="table-wrap" style={{ marginBottom: 28 }}>
                    <table
                      className="article-serif"
                      style={{
                        width: "100%",
                        borderCollapse: "collapse",
                        fontSize: 16,
                        minWidth: 320,
                        fontWeight: 300,
                      }}
                    >
                      {children}
                    </table>
                  </div>
                ),
                th: ({ children }) => (
                  <th
                    className="article-serif"
                    style={{
                      textAlign: "left",
                      padding: "10px 14px",
                      borderBottom: "1px solid rgba(170,255,0,0.3)",
                      color: "#AAFF00",
                      fontWeight: 600,
                      fontSize: 13,
                      letterSpacing: "0.05em",
                    }}
                  >
                    {children}
                  </th>
                ),
                td: ({ children }) => (
                  <td
                    className="article-serif"
                    style={{
                      padding: "12px 14px",
                      borderBottom: "1px solid rgba(255,255,255,0.06)",
                      color: "rgba(255,255,255,0.75)",
                      lineHeight: 1.6,
                      fontWeight: 300,
                    }}
                  >
                    {children}
                  </td>
                ),
                tr: ({ children }) => (
                  <tr style={{ transition: "background 0.15s" }}>{children}</tr>
                ),
              }}
            >
              {post.content}
            </ReactMarkdown>
          ) : (
            <p
              className="article-serif"
              style={{ color: "rgba(255,255,255,0.3)", fontStyle: "italic", fontWeight: 300 }}
            >
              Content coming soon.
            </p>
          )}
        </article>

        {/* Author card */}
        <div
          className="author-card"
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
          <div
            className="author-avatar"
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
              fontWeight: 700,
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

          <div style={{ flex: 1, minWidth: 0 }}>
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
            <div
              style={{
                fontSize: 18,
                fontWeight: 700,
                letterSpacing: "-0.02em",
                marginBottom: 4,
              }}
            >
              {post.author}
            </div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", marginBottom: 12 }}>
              {post.role}
            </div>
            <p
              style={{
                fontSize: 14,
                fontWeight: 300,
                color: "rgba(255,255,255,0.6)",
                lineHeight: 1.7,
                margin: "0 0 20px",
              }}
            >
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