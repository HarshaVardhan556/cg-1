"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const TECH_PARTNERS = [
  { name: "Stripe",       slug: "stripe",      color: "#635BFF", desc: "Payments platform" },
  { name: "Google Cloud", slug: "googlecloud", color: "#4285F4", desc: "Data & AI platform" },
  { name: "MongoDB",      slug: "mongodb",     color: "#47A248", desc: "Document database" },
  { name: "Supabase",     slug: "supabase",    color: "#3ECF8E", desc: "Open-source backend" },
  { name: "Cloudflare",   slug: "cloudflare",  color: "#F48120", desc: "Edge & security" },
  { name: "Auth0",        slug: "auth0",       color: "#EB5424", desc: "Identity platform" },
  { name: "Vercel",       slug: "vercel",      color: "#A8B3CF", desc: "Frontend deployment" },
];

const SDK_PARTNERS = [
  { name: "GitHub",  slug: "github",   color: "#A8B3CF", desc: "Version control" },
  { name: "Flutter", slug: "flutter",  color: "#54C5F8", desc: "Cross-platform UI" },
  { name: "React",   slug: "react",    color: "#61DAFB", desc: "UI framework" },
  { name: "Swift",   slug: "swift",    color: "#F05138", desc: "iOS & macOS SDK" },
  { name: "Kotlin",  slug: "kotlin",   color: "#7F52FF", desc: "Android SDK" },
  { name: "Android", slug: "android",  color: "#3DDC84", desc: "Mobile platform" },
  { name: "Apple",   slug: "apple",    color: "#A8B3CF", desc: "Apple ecosystem" },
];

const BUBBLES = [
  { gender: "m", skin: "#F0C8A0", hair: "#2C1810", jacket: "#1a1a2e", tie: "#c0392b",  ring: "#6366f1" },
  { gender: "f", skin: "#FDBCB4", hair: "#1a0a00", jacket: "#2d1b69", tie: null,        ring: "#10b981" },
  { gender: "m", skin: "#C68642", hair: "#000000", jacket: "#0f2027", tie: "#2980b9",  ring: "#10b981" },
  { gender: "f", skin: "#F0C8A0", hair: "#4a2c00", jacket: "#1e3a5f", tie: null,        ring: "#8b5cf6" },
  { gender: "m", skin: "#FDBCB4", hair: "#3d2b1f", jacket: "#1a2540", tie: "#27ae60",  ring: "#34d399" },
  { gender: "f", skin: "#C68642", hair: "#1c0a00", jacket: "#4a1942", tie: null,        ring: "#a78bfa" },
  { gender: "m", skin: "#8D5524", hair: "#1a0a00", jacket: "#0d1628", tie: "#8e44ad",  ring: "#f97316" },
  { gender: "f", skin: "#F0C8A0", hair: "#2c1810", jacket: "#1e3a5f", tie: null,        ring: "#38bdf8" },
  { gender: "m", skin: "#FDBCB4", hair: "#000000", jacket: "#1a1a2e", tie: "#e74c3c",  ring: "#a855f7" },
  { gender: "f", skin: "#C68642", hair: "#0d0500", jacket: "#2d1b69", tie: null,        ring: "#22c55e" },
  { gender: "m", skin: "#F0C8A0", hair: "#1c0a00", jacket: "#0f2027", tie: "#16a085",  ring: "#ef4444" },
  { gender: "f", skin: "#8D5524", hair: "#000000", jacket: "#1a2540", tie: null,        ring: "#3b82f6" },
];

const POSITIONS = [
  { x: 20, y: 18 }, { x: 38, y: 10 }, { x: 58, y: 10 }, { x: 76, y: 18 },
  { x: 84, y: 40 }, { x: 78, y: 64 }, { x: 60, y: 76 }, { x: 40, y: 76 },
  { x: 22, y: 64 }, { x: 14, y: 40 }, { x: 30, y: 34 }, { x: 68, y: 34 },
];

function AvatarSVG({ gender, skin, hair, jacket, tie, size = 60 }: {
  gender: string; skin: string; hair: string; jacket: string; tie: string | null; size?: number;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="30" cy="30" r="30" fill={jacket} />
      <path d="M2 60 Q2 42 13 37 Q19 34 30 34 Q41 34 47 37 Q58 42 58 60Z" fill={jacket} />
      <path d="M24 36 L30 46 L36 36 L33 34 L30 38 L27 34Z" fill="#f8f8f8" />
      {gender === "m" && tie && (
        <>
          <path d="M28 36 L30 46 L32 36 L30.5 35Z" fill={tie} />
          <path d="M28.5 35 L29 33 L31 33 L31.5 35 L30 36Z" fill={tie} />
        </>
      )}
      <rect x="26" y="28" width="8" height="9" rx="2" fill={skin} />
      <ellipse cx="30" cy="20" rx="11" ry="12" fill={skin} />
      <ellipse cx="19.2" cy="21" rx="2" ry="3" fill={skin} />
      <ellipse cx="40.8" cy="21" rx="2" ry="3" fill={skin} />
      {gender === "m" ? (
        <>
          <ellipse cx="30" cy="10" rx="11" ry="5.5" fill={hair} />
          <rect x="19" y="10" width="22" height="7" fill={hair} />
          <ellipse cx="20" cy="18" rx="2" ry="6" fill={hair} />
          <ellipse cx="40" cy="18" rx="2" ry="6" fill={hair} />
        </>
      ) : (
        <>
          <ellipse cx="30" cy="10" rx="11.5" ry="6" fill={hair} />
          <rect x="18.5" y="10" width="23" height="8" fill={hair} />
          <path d="M18.5 15 Q15 22 15.5 32 Q16 35 18 34 Q16.5 26 19.5 17Z" fill={hair} />
          <path d="M41.5 15 Q45 22 44.5 32 Q44 35 42 34 Q43.5 26 40.5 17Z" fill={hair} />
        </>
      )}
    </svg>
  );
}

function FloatingBubble({ bubble, pos, phase, delay }: {
  bubble: typeof BUBBLES[0]; pos: { x: number; y: number }; phase: string; delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0, y: -20 }}
      animate={
        phase === "floating"
          ? { opacity: 1, scale: 1, y: [0, -6, 0, 5, 0], transition: { opacity: { duration: 0.35, delay }, scale: { duration: 0.4, delay, ease: "backOut" }, y: { duration: 3 + delay * 0.5, repeat: Infinity, ease: "easeInOut", delay } } }
          : phase === "dropping"
          ? { opacity: 0, y: 200, scale: 0.6, transition: { duration: 0.55, ease: [0.4, 0, 1, 1], delay: delay * 0.15 } }
          : { opacity: 0 }
      }
      style={{ position: "absolute", left: `${pos.x}%`, top: `${pos.y}%`, transform: "translate(-50%, -50%)", zIndex: 6 }}
    >
      <div style={{ borderRadius: "50%", border: `2.5px solid ${bubble.ring}`, boxShadow: `0 4px 24px ${bubble.ring}70, 0 0 0 1px ${bubble.ring}30`, overflow: "hidden", width: "60px", height: "60px" }}>
        <AvatarSVG gender={bubble.gender} skin={bubble.skin} hair={bubble.hair} jacket={bubble.jacket} tie={bubble.tie} size={60} />
      </div>
    </motion.div>
  );
}

function HandshakeCircle({ phase }: { phase: string }) {
  const isVisible = phase !== "dropping" && phase !== "done";
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={isVisible ? { opacity: 1, scale: 1, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } } : { opacity: 0, scale: 0.85, transition: { duration: 0.45 } }}
      style={{ position: "absolute", inset: 0, zIndex: 7, display: "flex", alignItems: "center", justifyContent: "center" }}
    >
      <div style={{ position: "absolute", width: "360px", height: "360px", borderRadius: "50%", border: "2px dashed rgba(16,185,129,0.75)", boxShadow: "0 0 50px rgba(16,185,129,0.35)", animation: "spinRing 18s linear infinite" }} />
      <div style={{ position: "absolute", width: "320px", height: "320px", borderRadius: "50%", border: "1.5px solid rgba(99,102,241,0.65)", boxShadow: "inset 0 0 40px rgba(99,102,241,0.25), 0 0 30px rgba(99,102,241,0.25)" }} />
      <div style={{ width: "280px", height: "280px", borderRadius: "50%", overflow: "hidden", opacity: 0.45, position: "relative", flexShrink: 0 }}>
        <img src="/pat1.png" alt="Cognera Global Partner Network" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{
          position: "absolute", inset: 0, borderRadius: "50%",
          background: "linear-gradient(135deg, rgba(16,185,129,0.35) 0%, rgba(99,102,241,0.3) 100%)",
          mixBlendMode: "screen",
        }} />
      </div>
      <div style={{ position: "absolute", display: "flex", flexDirection: "column", alignItems: "center", gap: "2px", zIndex: 9, pointerEvents: "none" }}>
        <span style={{ fontFamily: "'Georgia', 'Times New Roman', serif", fontSize: "clamp(44px, 7vw, 76px)", fontWeight: 900, color: "#e2e8f0", letterSpacing: "-0.03em", lineHeight: 1.0, whiteSpace: "nowrap" }}>Meet our</span>
        <span style={{ fontFamily: "'Georgia', 'Times New Roman', serif", fontSize: "clamp(44px, 7vw, 76px)", fontWeight: 900, letterSpacing: "-0.03em", lineHeight: 1.0, background: "linear-gradient(135deg, #10b981 0%, #34d399 50%, #6366f1 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>partners</span>
      </div>
    </motion.div>
  );
}
type Phase = "still" | "bubbles" | "dropping" | "done";

function HeroIntro({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState<Phase>("still");
  useEffect(() => {
    const t0 = setTimeout(() => setPhase("bubbles"), 400);
    const t1 = setTimeout(() => setPhase("dropping"), 2800);
    const t2 = setTimeout(() => setPhase("done"), 3600);
    const t3 = setTimeout(() => onDone(), 4400);
    return () => { clearTimeout(t0); clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [onDone]);

  return (
    <motion.div exit={{ opacity: 0, transition: { duration: 0.5 } }} style={{ position: "fixed", inset: 0, zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", background: "linear-gradient(175deg, #060d1f 0%, #0a1220 35%, #080e1c 65%, #0b0d22 100%)" }}>
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", backgroundImage: "radial-gradient(circle, rgba(16,185,129,0.12) 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "260px", background: "linear-gradient(to bottom, rgba(16,185,129,0.14) 0%, transparent 100%)", pointerEvents: "none" }} />
      {BUBBLES.map((b, i) => (
        <FloatingBubble key={i} bubble={b} pos={POSITIONS[i]} phase={phase === "bubbles" ? "floating" : phase === "dropping" || phase === "done" ? "dropping" : "gone"} delay={i * 0.07} />
      ))}
      <HandshakeCircle phase={phase} />
      <motion.div style={{ position: "absolute", zIndex: 10, top: "calc(50% - 220px)", left: 0, right: 0, display: "flex", justifyContent: "center" }}
        initial={{ opacity: 0, y: -6 }}
        animate={phase === "done" ? { opacity: 0, y: -8, transition: { duration: 0.3 } } : { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.3 } }}
      >
        <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "7px 18px", borderRadius: "999px", border: "1px solid rgba(16,185,129,0.35)", background: "rgba(16,185,129,0.10)", backdropFilter: "blur(8px)" }}>
          <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#10b981", animation: "pulse 2s infinite" }} />
          <span style={{ fontFamily: "monospace", fontSize: "10px", color: "#34d399", textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 700 }}>Trusted Ecosystem</span>
        </div>
      </motion.div>
      <style>{`@keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}} @keyframes spinRing{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}`}</style>
    </motion.div>
  );
}

const CARD_PALETTES = [
  { bg: "rgba(240,253,244,0.95)", bgHover: "rgba(220,252,231,0.98)", radial: "rgba(16,185,129,0.07)",  line: "#10b981", name: "#064e3b", desc: "#059669", border: "#10b981" },   // emerald whisper
  { bg: "rgba(240,249,255,0.95)", bgHover: "rgba(224,242,254,0.98)", radial: "rgba(56,189,248,0.07)",  line: "#0ea5e9", name: "#0c4a6e", desc: "#0284c7", border: "#0ea5e9" },   // sky whisper
  { bg: "rgba(245,243,255,0.95)", bgHover: "rgba(237,233,254,0.98)", radial: "rgba(99,102,241,0.07)",  line: "#6366f1", name: "#2e1065", desc: "#7c3aed", border: "#6366f1" },   // violet whisper
  { bg: "rgba(240,253,250,0.95)", bgHover: "rgba(204,251,241,0.98)", radial: "rgba(20,184,166,0.07)",  line: "#14b8a6", name: "#134e4a", desc: "#0d9488", border: "#14b8a6" },   // teal whisper
  { bg: "rgba(255,241,242,0.95)", bgHover: "rgba(254,226,226,0.98)", radial: "rgba(239,68,68,0.06)",   line: "#ef4444", name: "#7f1d1d", desc: "#dc2626", border: "#ef4444" },   // rose whisper
  { bg: "rgba(255,251,235,0.95)", bgHover: "rgba(254,243,199,0.98)", radial: "rgba(245,158,11,0.07)",  line: "#f59e0b", name: "#78350f", desc: "#d97706", border: "#f59e0b" },   // amber whisper
  { bg: "rgba(240,253,244,0.92)", bgHover: "rgba(220,252,231,0.98)", radial: "rgba(34,197,94,0.07)",   line: "#22c55e", name: "#14532d", desc: "#16a34a", border: "#22c55e" },   // green whisper
];

function SmallPartnerCard({ name, slug, color, desc, index, slideFrom, theme }: {
  name: string; slug: string; color: string; desc: string; index: number;
  slideFrom?: "left" | "right";
  theme: "green" | "purple";
}) {
  const [hovered, setHovered] = useState(false);
  const isXDir = slideFrom ?? "right";
  const p = CARD_PALETTES[index % CARD_PALETTES.length];

  return (
    <motion.div
      initial={{ opacity: 0, x: isXDir === "right" ? 60 : -60, y: 10 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      animate={hovered ? { y: -5 } : { y: 0 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        borderRadius: "18px",
        padding: "20px 16px 16px",
        cursor: "default",
        overflow: "hidden",
        background: hovered ? p.bgHover : p.bg,
        border: hovered ? `1.5px solid ${p.border}60` : `1.5px solid ${p.border}25`,
        boxShadow: hovered
          ? `0 16px 40px -8px ${p.border}30, 0 4px 16px rgba(0,0,0,0.06), 0 0 0 1px ${p.border}15`
          : "0 2px 12px rgba(0,0,0,0.04), 0 1px 4px rgba(0,0,0,0.03)",
        transition: "all 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
      }}
    >
      <div style={{
        position: "absolute", inset: 0, borderRadius: "18px",
        background: `radial-gradient(ellipse at top left, ${p.radial} 0%, transparent 70%)`,
        pointerEvents: "none",
        opacity: hovered ? 1 : 0.6,
        transition: "opacity 0.35s ease",
      }} />
      <div style={{
        position: "absolute", top: 0, left: "15%", right: "15%", height: "2px",
        background: `linear-gradient(to right, transparent, ${p.line}cc, transparent)`,
        opacity: hovered ? 1 : 0,
        transition: "opacity 0.3s ease",
        borderRadius: "0 0 2px 2px",
      }} />
      <div style={{ position: "relative", zIndex: 1 }}>
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "center",
          width: "44px", height: "44px", margin: "0 auto 12px", borderRadius: "12px",
          background: hovered ? `${color}20` : `${color}12`,
          border: hovered ? `1px solid ${color}50` : `1px solid ${color}28`,
          transition: "all 0.3s ease",
        }}>
          <img
            src={`https://cdn.simpleicons.org/${slug}/${color.replace("#", "")}`}
            alt={name} width={24} height={24}
            style={{ objectFit: "contain", filter: hovered ? "brightness(0.75) saturate(1.3)" : "brightness(0.65) saturate(1.0)", transition: "filter 0.3s ease" }}
            onError={(e) => { (e.currentTarget as HTMLImageElement).src = `https://cdn.simpleicons.org/${slug}/666`; }}
          />
        </div>
        <p style={{ fontFamily: "'DM Mono', monospace", fontSize: "10px", fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase", color: p.name, textAlign: "center", margin: "0 0 3px", transition: "color 0.3s ease" }}>{name}</p>
        <p style={{ fontFamily: "Georgia, serif", fontSize: "9.5px", fontStyle: "italic", color: p.desc, textAlign: "center", margin: 0, transition: "color 0.3s ease" }}>{desc}</p>
      </div>
    </motion.div>
  );
}

function FeatureCard({
  label, labelColor, labelBg, labelDot,
  title, subtitle, count, stats, slideFrom,
  theme,
}: {
  label: string; labelColor: string; labelBg: string; labelDot: string;
  title: string; subtitle: string; count: string;
  stats: { icon: string; text: string }[];
  slideFrom?: "left" | "right";
  theme: "green" | "purple";
}) {
  const bgFrom = theme === "green" ? "rgba(209,250,229,0.92)" : "rgba(237,233,254,0.92)";
  const bgTo   = theme === "green" ? "rgba(220,252,231,0.96)" : "rgba(221,214,254,0.96)";
  const titleColor  = theme === "green" ? "#064e3b" : "#1e1b4b";
  const bodyColor   = theme === "green" ? "#065f46" : "#312e81";
  const statBg      = theme === "green" ? "rgba(16,185,129,0.12)" : "rgba(99,102,241,0.12)";
  const statBorder  = theme === "green" ? "rgba(16,185,129,0.28)" : "rgba(99,102,241,0.28)";

  return (
    <motion.div
      initial={{ opacity: 0, x: slideFrom === "right" ? 60 : -60, y: 0 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: "relative",
        borderRadius: "24px",
        padding: "36px 32px",
        overflow: "hidden",
        background: `linear-gradient(145deg, ${bgFrom} 0%, ${bgTo} 100%)`,
        border: `1.5px solid ${labelDot}35`,
        boxShadow: `0 20px 60px -10px ${labelDot}18, 0 4px 24px rgba(0,0,0,0.05)`,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        minHeight: "300px",
      }}
    >
      <div style={{
        position: "absolute", inset: 0, borderRadius: "24px",
        background: `radial-gradient(ellipse at top left, ${labelDot}16 0%, transparent 65%)`,
        pointerEvents: "none",
      }} />
      <div style={{ position: "absolute", top: 0, left: "12%", right: "12%", height: "2px", background: `linear-gradient(to right, transparent, ${labelDot}bb, transparent)`, borderRadius: "0 0 2px 2px" }} />

      <div style={{ position: "relative", zIndex: 1 }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: "7px", padding: "5px 13px", borderRadius: "999px", background: labelBg, border: `1px solid ${labelDot}45`, marginBottom: "20px" }}>
          <div style={{ width: "5px", height: "5px", borderRadius: "50%", background: labelDot, animation: "pulse 2s infinite" }} />
          <span style={{ fontFamily: "monospace", fontSize: "9px", color: labelColor, textTransform: "uppercase", letterSpacing: "0.14em", fontWeight: 700 }}>{label}</span>
        </div>
        <h2 style={{ fontFamily: "Georgia, serif", fontSize: "26px", fontWeight: 900, color: titleColor, letterSpacing: "-0.02em", margin: "0 0 10px", lineHeight: 1.15 }}>{title}</h2>
        <p style={{ color: bodyColor, fontSize: "13px", fontWeight: 500, lineHeight: 1.7, margin: "0 0 24px", maxWidth: "320px" }}>{subtitle}</p>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {stats.map((s, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div style={{ width: "32px", height: "32px", borderRadius: "9px", flexShrink: 0, background: statBg, border: `1px solid ${statBorder}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px" }}>{s.icon}</div>
              <span style={{ color: bodyColor, fontSize: "12px", fontWeight: 600 }}>{s.text}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ position: "relative", zIndex: 1, marginTop: "24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ padding: "8px 16px", borderRadius: "10px", background: `${labelDot}12`, border: `1px solid ${labelDot}28` }}>
          <span style={{ fontFamily: "monospace", fontSize: "11px", color: labelColor, fontWeight: 700 }}>{count}</span>
        </div>
        <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: `linear-gradient(135deg, ${labelDot} 0%, ${labelDot}aa 100%)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ color: "#fff", fontSize: "14px" }}>&rarr;</span>
        </div>
      </div>
    </motion.div>
  );
}

function PartnerSection({
  label, labelColor, labelBg, labelDot,
  title, subtitle, partners, stats,
  direction, theme,
}: {
  label: string; labelColor: string; labelBg: string; labelDot: string;
  title: string; subtitle: string; partners: typeof TECH_PARTNERS; stats: { icon: string; text: string }[];
  direction: "normal" | "reverse";
  theme: "green" | "purple";
}) {
  const grid4 = partners.slice(0, 4);
  const extra = partners.slice(4);
  const isReverse = direction === "reverse";

  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: isReverse ? "1fr 2fr" : "2fr 1fr", gap: "20px", alignItems: "stretch", marginBottom: "20px" }}>
        {isReverse ? (
          <>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "14px" }}>
              {grid4.map((p, i) => <SmallPartnerCard key={p.slug} {...p} index={i} slideFrom="left" theme={theme} />)}
            </div>
            <FeatureCard label={label} labelColor={labelColor} labelBg={labelBg} labelDot={labelDot} title={title} subtitle={subtitle} count={`${partners.length} partners`} stats={stats} slideFrom="right" theme={theme} />
          </>
        ) : (
          <>
            <FeatureCard label={label} labelColor={labelColor} labelBg={labelBg} labelDot={labelDot} title={title} subtitle={subtitle} count={`${partners.length} partners`} stats={stats} slideFrom="left" theme={theme} />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "14px" }}>
              {grid4.map((p, i) => <SmallPartnerCard key={p.slug} {...p} index={i} slideFrom="right" theme={theme} />)}
            </div>
          </>
        )}
      </div>

      {extra.length > 0 && (
        <div style={{ display: "grid", gridTemplateColumns: `repeat(${extra.length}, 1fr)`, gap: "14px" }}>
          {extra.map((p, i) => <SmallPartnerCard key={p.slug} {...p} index={i + 4} slideFrom={isReverse ? "left" : "right"} theme={theme} />)}
        </div>
      )}
    </div>
  );
}

function ContactModal({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      style={{ position: "fixed", inset: 0, zIndex: 50, display: "flex", alignItems: "center", justifyContent: "center", padding: "16px", background: "rgba(2,6,18,0.85)", backdropFilter: "blur(14px)" }}
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 24 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.94, y: 24 }}
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        style={{ position: "relative", width: "100%", maxWidth: "460px", borderRadius: "24px", overflow: "hidden", background: "linear-gradient(155deg, #0a1628 0%, #060d1a 100%)", border: "1px solid rgba(16,185,129,0.15)", boxShadow: "0 40px 80px -20px rgba(0,0,0,0.9), 0 0 0 1px rgba(16,185,129,0.08)" }}
        onClick={e => e.stopPropagation()}
      >
        <div style={{ padding: "36px", position: "relative", zIndex: 10 }}>
          <button onClick={onClose} style={{ position: "absolute", top: "16px", right: "16px", width: "32px", height: "32px", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "50%", border: "1px solid rgba(255,255,255,0.08)", background: "transparent", color: "#475569", cursor: "pointer", fontSize: "13px" }}>✕</button>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "5px 14px", borderRadius: "999px", border: "1px solid rgba(16,185,129,0.3)", background: "rgba(16,185,129,0.08)", marginBottom: "20px" }}>
            <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#34d399" }} />
            <span style={{ fontFamily: "monospace", fontSize: "10px", color: "rgba(52,211,153,0.9)", textTransform: "uppercase", letterSpacing: "0.15em" }}>Partnership Programme</span>
          </div>
          <h3 style={{ color: "#f1f5f9", fontSize: "22px", fontWeight: 800, letterSpacing: "-0.02em", margin: "0 0 8px" }}>Become a Partner</h3>
          <p style={{ color: "#94a3b8", fontSize: "13px", fontWeight: 500, lineHeight: 1.7, margin: "0 0 28px" }}>Join a network of industry-leading innovators building on Cognera's privacy-first behavioural intelligence platform. We review requests within 48 hours.</p>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "28px" }}>
            {[{ icon: "🔒", text: "Privacy-first integration standards" }, { icon: "⚡", text: "Dedicated partner engineering support" }, { icon: "📡", text: "Co-marketing & ecosystem visibility" }].map((item, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div style={{ width: "34px", height: "34px", borderRadius: "10px", flexShrink: 0, background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px" }}>{item.icon}</div>
                <span style={{ color: "#cbd5e1", fontSize: "13px", fontWeight: 500 }}>{item.text}</span>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: "10px" }}>
            <Link href="/company/contact" style={{ flex: 1, textAlign: "center", padding: "12px", borderRadius: "12px", fontWeight: 700, fontSize: "13px", color: "#022c22", textDecoration: "none", background: "linear-gradient(135deg, #10b981 0%, #059669 100%)" }}>Contact Sales &rarr;</Link>
            <button onClick={onClose} style={{ padding: "12px 18px", borderRadius: "12px", fontSize: "13px", color: "#475569", border: "1px solid rgba(255,255,255,0.07)", background: "rgba(255,255,255,0.03)", cursor: "pointer" }}>Maybe later</button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function PartnersPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [introComplete, setIntroComplete] = useState(false);

  return (
    <div className="flex flex-col min-h-screen bg-[#060d1f]">
      <Navbar />
      <main className="flex-grow">
        <AnimatePresence>
          {!introComplete && <HeroIntro onDone={() => setIntroComplete(true)} />}
        </AnimatePresence>

        <section style={{
          minHeight: introComplete ? "auto" : "100vh",
          background: "linear-gradient(175deg, #060d1f 0%, #080e1c 30%, #070b18 60%, #060a1a 100%)",
          position: "relative", overflow: "hidden",
          fontFamily: "'Segoe UI', system-ui, sans-serif",
          opacity: introComplete ? 1 : 0,
          transition: "opacity 0.45s ease 0.1s",
          paddingTop: "100px"
        }}>
          <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 1, backgroundImage: "radial-gradient(circle, rgba(16,185,129,0.10) 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "320px", pointerEvents: "none", zIndex: 2, background: "linear-gradient(to bottom, rgba(16,185,129,0.14) 0%, rgba(16,185,129,0.05) 30%, transparent 100%)" }} />
          <div style={{ position: "absolute", top: "-100px", left: "50%", transform: "translateX(-50%)", width: "900px", height: "500px", borderRadius: "50%", zIndex: 1, background: "radial-gradient(ellipse, rgba(16,185,129,0.09) 0%, rgba(99,102,241,0.06) 40%, transparent 70%)", pointerEvents: "none" }} />

          <div style={{ position: "relative", zIndex: 10, maxWidth: "1100px", margin: "0 auto", padding: "0 48px 80px" }}>

            {/* Section 1: Technology Partners */}
            <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} style={{ marginBottom: "80px" }}>
              <div style={{ marginBottom: "32px" }}>
                <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "5px 14px", borderRadius: "999px", border: "1px solid rgba(16,185,129,0.35)", background: "rgba(16,185,129,0.08)", marginBottom: "14px" }}>
                  <div style={{ width: "5px", height: "5px", borderRadius: "50%", background: "#10b981" }} />
                  <span style={{ fontFamily: "monospace", fontSize: "9px", color: "#34d399", textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 700 }}>Infrastructure & Cloud</span>
                </div>
                <h2 style={{ fontFamily: "Georgia, serif", fontSize: "32px", fontWeight: 900, color: "#f1f5f9", letterSpacing: "-0.02em", margin: 0 }}>Technology Partners</h2>
              </div>

              <PartnerSection
                label="Infrastructure & Cloud"
                labelColor="#059669"
                labelBg="rgba(16,185,129,0.12)"
                labelDot="#10b981"
                title="Enterprise-grade cloud infrastructure"
                subtitle="Powering Cognera's privacy-first architecture with best-in-class cloud, data, and security providers trusted by millions globally."
                partners={TECH_PARTNERS}
                stats={[
                  { icon: "🔒", text: "SOC 2 Type II certified integrations" },
                  { icon: "⚡", text: "Sub-50ms latency across 40+ regions" },
                  { icon: "📊", text: "99.99% SLA guaranteed uptime" },
                ]}
                direction="normal"
                theme="green"
              />
            </motion.div>

            {/* Divider */}
            <div style={{ height: "1px", background: "linear-gradient(to right, transparent, rgba(16,185,129,0.25), rgba(99,102,241,0.2), transparent)", marginBottom: "80px" }} />

            {/* Section 2: Platform & SDKs */}
            <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} style={{ marginBottom: "80px" }}>
              <div style={{ marginBottom: "32px" }}>
                <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "5px 14px", borderRadius: "999px", border: "1px solid rgba(99,102,241,0.35)", background: "rgba(99,102,241,0.08)", marginBottom: "14px" }}>
                  <div style={{ width: "5px", height: "5px", borderRadius: "50%", background: "#6366f1" }} />
                  <span style={{ fontFamily: "monospace", fontSize: "9px", color: "#a78bfa", textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 700 }}>Developer Frameworks</span>
                </div>
                <h2 style={{ fontFamily: "Georgia, serif", fontSize: "32px", fontWeight: 900, color: "#f1f5f9", letterSpacing: "-0.02em", margin: 0 }}>Platform & SDKs</h2>
              </div>

              <PartnerSection
                label="Developer Frameworks"
                labelColor="#7c3aed"
                labelBg="rgba(99,102,241,0.12)"
                labelDot="#6366f1"
                title="Every developer ecosystem, covered"
                subtitle="Native and cross-platform SDK integrations so your teams can build on Cognera's intelligence layer regardless of stack or platform."
                partners={SDK_PARTNERS}
                stats={[
                  { icon: "📱", text: "iOS, Android & cross-platform support" },
                  { icon: "🔧", text: "Type-safe SDKs with full IntelliSense" },
                  { icon: "🚀", text: "Integrate in under 15 minutes" },
                ]}
                direction="reverse"
                theme="purple"
              />
            </motion.div>

            {/* Divider */}
            <div style={{ height: "1px", background: "linear-gradient(to right, transparent, rgba(99,102,241,0.2), transparent)", marginBottom: "80px" }} />

            {/* CTA Section — whitish, matching partner card aesthetic */}
            <motion.div
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.65 }}
              style={{
                position: "relative",
                borderRadius: "28px",
                overflow: "hidden",
                padding: "72px 48px",
                textAlign: "center",
                background: "linear-gradient(145deg, rgba(240,253,244,0.97) 0%, rgba(237,233,254,0.92) 50%, rgba(240,253,250,0.97) 100%)",
                border: "1.5px solid rgba(99,102,241,0.2)",
                boxShadow: "0 20px 60px -10px rgba(16,185,129,0.12), 0 4px 24px rgba(0,0,0,0.04)",
              }}
            >
              {/* Subtle grid overlay */}
              <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(16,185,129,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.05) 1px, transparent 1px)", backgroundSize: "28px 28px", maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 20%, transparent 75%)", pointerEvents: "none" }} />
              {/* Top accent line */}
              <div style={{ position: "absolute", top: 0, left: "20%", right: "20%", height: "2px", background: "linear-gradient(to right, transparent, rgba(16,185,129,0.5), rgba(99,102,241,0.4), transparent)" }} />
              {/* Bottom accent line */}
              <div style={{ position: "absolute", bottom: 0, left: "20%", right: "20%", height: "1px", background: "linear-gradient(to right, transparent, rgba(99,102,241,0.25), transparent)" }} />
              {/* Radial glow wash */}
              <div style={{ position: "absolute", top: "-60px", left: "50%", transform: "translateX(-50%)", width: "600px", height: "320px", borderRadius: "50%", background: "radial-gradient(ellipse, rgba(16,185,129,0.10) 0%, rgba(99,102,241,0.07) 40%, transparent 70%)", pointerEvents: "none" }} />

              <div style={{ position: "relative", zIndex: 10 }}>
                <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "6px 16px", borderRadius: "999px", border: "1px solid rgba(99,102,241,0.35)", background: "rgba(99,102,241,0.10)", marginBottom: "24px" }}>
                  <div style={{ width: "5px", height: "5px", borderRadius: "50%", background: "#6366f1", animation: "pulse 2s infinite" }} />
                  <span style={{ fontFamily: "monospace", fontSize: "10px", color: "#4338ca", textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 700 }}>Partnership Programme</span>
                </div>

                <h3 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 900, color: "#0f172a", letterSpacing: "-0.02em", margin: "0 0 16px" }}>Want to become a partner?</h3>
                <p style={{ color: "#334155", fontWeight: 600, maxWidth: "520px", margin: "0 auto 32px", lineHeight: 1.75, fontSize: "15px" }}>Join a network of industry-leading innovators building on Cognera's privacy-first behavioural intelligence platform. Partnership requests are reviewed within 48 hours.</p>

                {/* Feature bullets */}
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "12px", marginBottom: "40px" }}>
                  {[
                    { icon: "🔒", text: "Privacy-first integration standards", theme: "green" },
                    { icon: "⚡", text: "Dedicated partner engineering support", theme: "purple" },
                    { icon: "📡", text: "Co-marketing & ecosystem visibility", theme: "green" },
                  ].map((item, i) => (
                    <div key={i} style={{
                      display: "inline-flex", alignItems: "center", gap: "8px", padding: "9px 18px", borderRadius: "12px",
                      background: item.theme === "green" ? "rgba(16,185,129,0.10)" : "rgba(99,102,241,0.10)",
                      border: item.theme === "green" ? "1px solid rgba(16,185,129,0.28)" : "1px solid rgba(99,102,241,0.28)",
                    }}>
                      <span style={{ fontSize: "14px" }}>{item.icon}</span>
                      <span style={{ color: item.theme === "green" ? "#064e3b" : "#1e1b4b", fontSize: "13px", fontWeight: 600 }}>{item.text}</span>
                    </div>
                  ))}
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "14px" }}>
                  <button
                    onClick={() => setModalOpen(true)}
                    style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "14px 32px", borderRadius: "999px", fontWeight: 700, fontSize: "14px", color: "#022c22", border: "none", cursor: "pointer", background: "linear-gradient(135deg, #10b981 0%, #059669 100%)", boxShadow: "0 4px 20px rgba(16,185,129,0.30)", transition: "transform 0.2s" }}
                    onMouseOver={e => { (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.04)"; }}
                    onMouseOut={e => { (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)"; }}
                  >
                    Become a Partner &rarr;
                  </button>
                  <Link href="/resources/docs" style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "14px 32px", borderRadius: "999px", fontWeight: 700, fontSize: "14px", color: "#334155", border: "1.5px solid rgba(99,102,241,0.35)", background: "rgba(99,102,241,0.08)", textDecoration: "none" }}>
                    View Docs
                  </Link>
                </div>
              </div>
            </motion.div>

          </div>
          <style>{`@keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}`}</style>
        </section>
      </main>
      <Footer />
      <AnimatePresence>
        {modalOpen && <ContactModal onClose={() => setModalOpen(false)} />}
      </AnimatePresence>
    </div>
  );
}
