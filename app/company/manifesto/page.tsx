"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView, type Variants } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Settings, Building2, Sprout } from "lucide-react";

/* ─── VARIANTS ───────────────────────────────────────────────────────── */
const lineVariants: Variants = {
  hidden: { scaleX: 0, originX: "0%" },
  visible: { scaleX: 1, transition: { duration: 0.9, delay: 0.7, ease: "easeOut" } },
};

const ease = [0.22, 1, 0.36, 1] as const;

const fromLeft: Variants = {
  hidden: { opacity: 0, x: -36 },
  visible: (delay = 0) => ({
    opacity: 1, x: 0,
    transition: { duration: 0.65, ease, delay },
  }),
};

const fromRight: Variants = {
  hidden: { opacity: 0, x: 36 },
  visible: (delay = 0) => ({
    opacity: 1, x: 0,
    transition: { duration: 0.65, ease, delay },
  }),
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.6, ease, delay },
  }),
};

/* ─── PILLAR DATA ────────────────────────────────────────────────────── */
const PILLARS = [
  {
    index: "01",
    title: "Privacy-at-the-Edge",
    tag: "Architecture",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" strokeWidth="1.5">
        <path d="M12 3L4 7v5c0 5.25 3.5 10.15 8 11.35C16.5 22.15 20 17.25 20 12V7L12 3z" stroke="currentColor" strokeLinejoin="round" />
        <path d="M9 12l2 2 4-4" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    body: "SDK instrumentation captures behavioural signals — attention spans, engagement rhythms, transition patterns — entirely at the device boundary. No PII ever traverses the wire.",
  },
  {
    index: "02",
    title: "Technological Honesty",
    tag: "Ethics",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" strokeWidth="1.5">
        <path d="M3 12s3.6-7 9-7 9 7 9 7-3.6 7-9 7-9-7-9-7z" stroke="currentColor" strokeLinecap="round" />
        <line x1="3" y1="3" x2="21" y2="21" stroke="currentColor" strokeLinecap="round" />
      </svg>
    ),
    body: "Zero hidden trackers. Zero silent data sharing. Every data flow is auditable, every pipeline is documented, and every boundary is enforced by design — not by policy.",
  },
  {
    index: "03",
    title: "Data Sovereignty",
    tag: "Principle",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" strokeWidth="1.5">
        <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" />
        <path d="M3 9h18M9 21V9" stroke="currentColor" strokeLinecap="round" />
      </svg>
    ),
    body: "Digital interactions belong to the people who make them. Aggregate intelligence flows upward; identity stays at the source — permanently, irreversibly, by architecture.",
  },
] as const;

/* ─── WORLD STATS ────────────────────────────────────────────────────── */
const WORLD_STATS = [
  { value: "Sovereign", label: "User Data Ownership", sub: "identity stays at source" },
  { value: "Transparent", label: "Auditable Workflows", sub: "zero hidden trackers" },
  { value: "Secure", label: "Zero-PII Architecture", sub: "pure behavioral signals" },
  { value: "Ethical", label: "Responsible Measurement", sub: "compliance as a standard" },
];

/* ─── BELIEFS ────────────────────────────────────────────────────────── */
const BELIEFS = [
  { n: "I",   text: "Attention is not a commodity to be harvested. It is a trust to be honoured.", color: "#AAFF00", rgb: "170,255,0" },
  { n: "II",  text: "Understanding users and surveilling users are not the same thing. We choose the former.", color: "#AAFF00", rgb: "170,255,0" },
  { n: "III", text: "Privacy-first is not a feature. It is the only acceptable default architecture.", color: "#AAFF00", rgb: "170,255,0" },
  { n: "IV",  text: "The internet should work for people — not extract value from them without their knowledge.", color: "#AAFF00", rgb: "170,255,0" },
  { n: "V",   text: "Compliance is a floor, not a ceiling. We build far above what the law requires.", color: "#AAFF00", rgb: "170,255,0" },
];

const TOTAL = PILLARS.length;
const INTERVAL_MS = 2400;

/* ─── POSITION CONFIG ────────────────────────────────────────────────── */
function getCardStyle(pos: number) {
  if (pos === 0) return { x: 0, z: 0, rotateY: 0, rotateZ: 0, scale: 1, opacity: 1, zIndex: 30, translateY: -20 };
  if (pos === 1) return { x: "clamp(160px, 40vw, 320px)", z: -120, rotateY: -28, rotateZ: 2, scale: 0.88, opacity: 0.72, zIndex: 20, translateY: 0 };
  return { x: "clamp(-320px, -40vw, -160px)", z: -120, rotateY: 28, rotateZ: -2, scale: 0.88, opacity: 0.72, zIndex: 20, translateY: 0 };
}

/* ─── CAROUSEL ───────────────────────────────────────────────────────── */
function PillarCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setActive((p) => (p + 1) % TOTAL), INTERVAL_MS);
    return () => clearInterval(id);
  }, [paused]);

  const pillar = PILLARS[active];

  /* ── Mobile: single card swipeable stack ── */
  if (isMobile) {
    return (
      <div className="mt-12 flex flex-col items-center px-4" onTouchStart={() => setPaused(true)} onTouchEnd={() => setPaused(false)}>
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -18 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="w-full max-w-sm rounded-2xl overflow-hidden relative"
          style={{
            background: "rgba(170,255,0,0.10)",
            border: "1px solid rgba(170,255,0,0.38)",
            boxShadow: "0 24px 64px -16px rgba(170,255,0,0.18), 0 4px 20px -4px rgba(170,255,0,0.08)",
          }}
        >
          <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: "linear-gradient(90deg, transparent, rgba(170,255,0,0.75), transparent)" }} />
          <div className="absolute inset-0 pointer-events-none rounded-2xl" style={{ backgroundImage: "linear-gradient(rgba(170,255,0,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(170,255,0,0.06) 1px, transparent 1px)", backgroundSize: "26px 26px", maskImage: "linear-gradient(to bottom, black 0%, transparent 55%)", WebkitMaskImage: "linear-gradient(to bottom, black 0%, transparent 55%)" }} />
          <div className="relative z-10 p-7 flex flex-col">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ background: "rgba(170,255,0,0.18)", border: "1px solid rgba(170,255,0,0.3)", color: "#AAFF00" }}>
              {pillar.icon}
            </div>
            <span className="font-mono text-[11px] tracking-widest mb-1.5 font-semibold" style={{ color: "rgba(170,255,0,0.8)" }}>{pillar.index}</span>
            <h3 className="font-bold text-xl leading-snug tracking-tight mb-3" style={{ fontFamily: "var(--font-jakarta)", color: "#ffffff" }}>{pillar.title}</h3>
            <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.85)" }}>{pillar.body}</p>
            <span className="mt-5 self-start font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full" style={{ background: "rgba(170,255,0,0.15)", border: "1px solid rgba(170,255,0,0.28)", color: "#AAFF00" }}>{pillar.tag}</span>
          </div>
        </motion.div>

        {/* Dots + prev/next */}
        <div className="flex items-center gap-4 mt-6">
          <button
            onClick={() => setActive((p) => (p - 1 + TOTAL) % TOTAL)}
            className="w-8 h-8 rounded-full flex items-center justify-center transition-colors"
            style={{ background: "rgba(170,255,0,0.08)", border: "1px solid rgba(170,255,0,0.2)", color: "#AAFF00" }}
          >
            ‹
          </button>
          <div className="flex items-center gap-2">
            {PILLARS.map((_, i) => (
              <button key={i} onClick={() => setActive(i)} className="rounded-full transition-all duration-300" style={{ width: active === i ? 28 : 7, height: 7, background: active === i ? "#AAFF00" : "rgba(170,255,0,0.22)" }} />
            ))}
          </div>
          <button
            onClick={() => setActive((p) => (p + 1) % TOTAL)}
            className="w-8 h-8 rounded-full flex items-center justify-center transition-colors"
            style={{ background: "rgba(170,255,0,0.08)", border: "1px solid rgba(170,255,0,0.2)", color: "#AAFF00" }}
          >
            ›
          </button>
        </div>
      </div>
    );
  }

  /* ── Desktop: 3D fan carousel ── */
  return (
    <div className="mt-16 flex flex-col items-center" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="relative w-full" style={{ height: 360, perspective: "1100px", perspectiveOrigin: "50% 60%" }}>
        {PILLARS.map((pillar, i) => {
          const pos = (i - active + TOTAL) % TOTAL;
          const s = getCardStyle(pos);
          const isActive = pos === 0;
          return (
            <motion.div
              key={pillar.index}
              animate={{ x: s.x, y: s.translateY, rotateY: s.rotateY, rotateZ: s.rotateZ, scale: s.scale, opacity: s.opacity, zIndex: s.zIndex }}
              transition={{ duration: 0.32, ease: "easeInOut", zIndex: { duration: 0 } }}
              onClick={() => setActive(i)}
              className="absolute cursor-pointer rounded-2xl overflow-hidden"
              style={{
                width: "min(280px, 85vw)", left: "50%", marginLeft: "max(-140px, -42.5vw)", top: 0, bottom: 0,
                transformStyle: "preserve-3d",
                background: isActive ? "rgba(170,255,0,0.12)" : "rgba(3,10,20,0.4)",
                border: isActive ? "1px solid rgba(170,255,0,0.4)" : "1px solid rgba(255,255,255,0.08)",
                boxShadow: isActive ? "0 24px 64px -16px rgba(170,255,0,0.2), 0 4px 20px -4px rgba(170,255,0,0.1)" : "0 4px 16px -6px rgba(0,0,0,0.5)",
              }}
            >
              <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: isActive ? "linear-gradient(90deg, transparent, rgba(170,255,0,0.75), transparent)" : "linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)" }} />
              {isActive && (
                <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "linear-gradient(rgba(170,255,0,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(170,255,0,0.08) 1px, transparent 1px)", backgroundSize: "26px 26px", maskImage: "linear-gradient(to bottom, black 0%, transparent 55%)", WebkitMaskImage: "linear-gradient(to bottom, black 0%, transparent 55%)" }} />
              )}
              <div className="relative z-10 p-7 flex flex-col h-full">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ background: isActive ? "rgba(170,255,0,0.18)" : "rgba(255,255,255,0.05)", border: isActive ? "1px solid rgba(170,255,0,0.3)" : "1px solid rgba(255,255,255,0.1)", color: isActive ? "#AAFF00" : "rgba(255,255,255,0.4)" }}>
                  {pillar.icon}
                </div>
                <span className="font-mono text-[11px] tracking-widest mb-1.5 font-semibold" style={{ color: isActive ? "rgba(170,255,0,0.8)" : "rgba(255,255,255,0.4)" }}>{pillar.index}</span>
                <h3 className="font-bold text-lg leading-snug tracking-tight mb-3" style={{ fontFamily: "var(--font-jakarta)", color: isActive ? "#ffffff" : "rgba(255,255,255,0.6)" }}>{pillar.title}</h3>
                <p className="text-sm leading-relaxed flex-1" style={{ color: isActive ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.5)" }}>{pillar.body}</p>
                <span className="mt-5 self-start font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full" style={{ background: isActive ? "rgba(170,255,0,0.15)" : "rgba(255,255,255,0.05)", border: isActive ? "1px solid rgba(170,255,0,0.28)" : "1px solid rgba(255,255,255,0.1)", color: isActive ? "#AAFF00" : "rgba(255,255,255,0.4)" }}>{pillar.tag}</span>
              </div>
            </motion.div>
          );
        })}
      </div>
      <div className="flex items-center gap-2 mt-6">
        {PILLARS.map((_, i) => (
          <button key={i} onClick={() => setActive(i)} className="rounded-full transition-all duration-300" style={{ width: active === i ? 28 : 7, height: 7, background: active === i ? "#AAFF00" : "rgba(170,255,0,0.22)" }} />
        ))}
      </div>
    </div>
  );
}

/* ─── STAT CARD ──────────────────────────────────────────────────────── */
function StatCard({ value, label, sub, index }: { value: string; label: string; sub: string; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      custom={index * 0.15}
      variants={fadeUp}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className="relative rounded-2xl overflow-hidden"
      style={{
        padding: "clamp(14px, 3vw, 24px)",
        background: "linear-gradient(145deg, rgba(3,10,20,0.92) 0%, rgba(3,10,20,0.85) 100%)",
        border: "1px solid rgba(170,255,0,0.2)",
        boxShadow: "0 8px 32px -8px rgba(170,255,0,0.3)",
      }}
    >
      <div className="absolute top-0 right-0 w-20 h-20 pointer-events-none" style={{ background: "radial-gradient(circle at 100% 0%, rgba(170,255,0,0.18) 0%, transparent 65%)" }} />
      <div className="absolute bottom-0 left-0 w-full h-[1px]" style={{ background: "linear-gradient(90deg, rgba(170,255,0,0.4), transparent)" }} />
      <p
        className="font-black tracking-tight mb-1 leading-none"
        style={{
          fontFamily: "var(--font-jakarta)",
          color: "#AAFF00",
          fontSize: "clamp(16px, 4.5vw, 36px)",
          wordBreak: "break-word",
          hyphens: "auto",
        }}
      >
        {value}
      </p>
      <p className="font-semibold mb-0.5" style={{ fontFamily: "var(--font-jakarta)", color: "#ffffff", fontSize: "clamp(10px, 2.5vw, 14px)", lineHeight: 1.3 }}>{label}</p>
      <p className="font-mono uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.5)", fontSize: "clamp(8px, 1.8vw, 10px)" }}>{sub}</p>
    </motion.div>
  );
}

/* ─── BELIEF ROW ─────────────────────────────────────────────────────── */
function BeliefRow({ n, text, color, rgb, index }: { n: string; text: string; color: string; rgb: string; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [hovered, setHovered] = useState(false);

  const side = index % 2 === 0 ? fromLeft : fromRight;

  return (
    <motion.div
      ref={ref}
      custom={index * 0.12}
      variants={side}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative flex items-start gap-5 py-5 px-6 rounded-xl cursor-default"
      style={{
        background: hovered ? `rgba(${rgb},0.06)` : "transparent",
        border: `1px solid ${hovered ? `rgba(${rgb},0.2)` : "rgba(170,255,0,0.1)"}`,
        transition: "background 0.25s, border-color 0.25s",
      }}
    >
      <div className="shrink-0 w-10 h-10 rounded-full flex items-center justify-center border font-mono text-[11px] font-bold" style={{ background: `rgba(${rgb},0.1)`, borderColor: `rgba(${rgb},0.3)`, color }}>
        {n}
      </div>
      <div className="flex-1 pt-1.5">
        <p className="text-base md:text-lg font-medium leading-snug" style={{ fontFamily: "var(--font-jakarta)", color: "#ffffff" }}>
          <span className="font-bold" style={{ color }}>"</span>
          {text}
          <span className="font-bold" style={{ color }}>"</span>
        </p>
      </div>
      <div className="absolute left-0 top-3 bottom-3 w-[3px] rounded-full" style={{ background: `linear-gradient(to bottom, ${color}, transparent)`, opacity: hovered ? 1 : 0, transition: "opacity 0.25s" }} />
    </motion.div>
  );
}

/* ─── SECTION LABEL ──────────────────────────────────────────────────── */
function SectionLabel({ label }: { label: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      custom={0}
      variants={fadeUp}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className="flex items-center gap-4 mb-10"
    >
      <div className="h-px flex-1" style={{ background: "linear-gradient(to right, transparent, rgba(170,255,0,0.3))" }} />
      <span className="font-mono text-[11px] uppercase tracking-[0.2em] font-bold px-4 py-1.5 rounded-full whitespace-nowrap" style={{ background: "rgba(170,255,0,0.08)", border: "1px solid rgba(170,255,0,0.18)", color: "#AAFF00" }}>{label}</span>
      <div className="h-px flex-1" style={{ background: "linear-gradient(to left, transparent, rgba(170,255,0,0.3))" }} />
    </motion.div>
  );
}

/* ─── PAGE ───────────────────────────────────────────────────────────── */
export default function Manifesto() {
  const commitRef = useRef(null);
  const commitInView = useInView(commitRef, { once: true, margin: "-80px" });

  return (
    <div className="flex flex-col min-h-screen bg-[#030A14]">
      <Navbar />
      <main className="flex-grow pt-24 overflow-x-hidden">
        <div className="absolute top-0 left-0 right-0 h-28 pointer-events-none z-0" style={{ background: "linear-gradient(to bottom, rgba(3,10,20,0.52) 0%, transparent 100%)" }} />

        <div className="absolute top-0 left-0 right-0 h-[600px] pointer-events-none overflow-hidden">
          <div style={{ background: "radial-gradient(ellipse 70% 55% at 50% -10%, rgba(170,255,0,0.12) 0%, transparent 70%)", position: "absolute", inset: 0 }} />
          <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(170,255,0,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(170,255,0,0.05) 1px, transparent 1px)", backgroundSize: "40px 40px", maskImage: "linear-gradient(to bottom, black 0%, transparent 60%)", WebkitMaskImage: "linear-gradient(to bottom, black 0%, transparent 60%)" }} />
        </div>

        <div className="relative z-10 mx-auto max-w-5xl px-6 pb-36 pt-12">

          {/* ══ HERO ══ */}
          <motion.p
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-center font-mono text-xs uppercase tracking-[0.22em] font-bold mb-4"
            style={{ color: "#AAFF00" }}
          >
            Cognera Data Labs
          </motion.p>

          <motion.h1
            custom={0.1}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-center font-bold leading-[1.08] tracking-tight mb-5"
            style={{
              fontFamily: "var(--font-jakarta)",
              fontSize: "clamp(32px, 5.5vw, 64px)",
              letterSpacing: "-0.03em",
              color: "#ffffff",
            }}
          >
            The Privacy Manifesto.
          </motion.h1>

          <div className="flex justify-center mb-8">
            <motion.div variants={lineVariants} initial="hidden" animate="visible" className="h-[3px] w-44 rounded-full" style={{ background: "linear-gradient(90deg, #AAFF00, #AAFF00, #AAFF00)" }} />
          </div>

          <motion.p
            custom={0.22}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mx-auto max-w-2xl text-center text-lg md:text-xl leading-relaxed"
            style={{ color: "rgba(255,255,255,0.7)" }}
          >
            We refuse a trade-off where convenience demands surveillance.{" "}
            <span className="font-semibold" style={{ color: "#ffffff" }}>We are architecting the era of technological honesty.</span>
          </motion.p>

          <motion.div custom={0.35} variants={fadeUp} initial="hidden" animate="visible">
            <PillarCarousel />
          </motion.div>


          {/* ══ STATE OF THE WORLD ══ */}
          <div className="mt-32">
            <SectionLabel label="State of the World" />

            <motion.div
              custom={0}
              variants={fromLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="relative rounded-2xl overflow-hidden mb-10 p-8 md:p-12"
              style={{ background: "linear-gradient(135deg, rgba(3,10,20,0.8) 0%, rgba(3,10,20,0.95) 50%, rgba(3,10,20,0.8) 100%)", border: "1px solid rgba(170,255,0,0.18)" }}
            >
              <div className="absolute top-0 right-0 w-72 h-72 pointer-events-none" style={{ background: "radial-gradient(circle at 100% 0%, rgba(170,255,0,0.18) 0%, transparent 60%)" }} />
              <div className="absolute bottom-0 left-0 w-48 h-48 pointer-events-none" style={{ background: "radial-gradient(circle at 0% 100%, rgba(170,255,0,0.1) 0%, transparent 60%)" }} />
              <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "linear-gradient(rgba(170,255,0,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(170,255,0,0.04) 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
              <div className="relative z-10 max-w-2xl mx-auto text-center">
                <p className="text-2xl md:text-3xl font-bold leading-snug mb-5" style={{ fontFamily: "var(--font-jakarta)", color: "#ffffff" }}>
                  The internet became the largest surveillance apparatus in human history —
                  <span style={{ color: "#AAFF00" }}> and we called it personalisation.</span>
                </p>
                <p className="text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.7)" }}>
                  Every click, scroll, pause, and hover is bought and sold thousands of times per second. The business model of the modern web is built on the systematic extraction of human attention and identity — with no meaningful consent and no architectural accountability.
                </p>
              </div>
            </motion.div>

            {/* ── FIXED STAT GRID ── */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                gap: "12px",
              }}
              className="md:grid-cols-4"
            >
              {WORLD_STATS.map((s, i) => (
                <StatCard key={s.value} {...s} index={i} />
              ))}
            </div>

            <motion.p
              custom={0}
              variants={fromRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              className="mt-8 text-center text-sm font-mono uppercase tracking-widest"
              style={{ color: "rgba(170,255,0,0.5)" }}
            >
              This is the world we are building against.
            </motion.p>
          </div>


          {/* ══ WHAT WE BELIEVE ══ */}
          <div className="mt-32">
            <SectionLabel label="What We Believe" />

            <motion.p
              custom={0}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-center text-sm mb-10"
              style={{ color: "rgba(170,255,0,0.65)" }}
            >
              Five positions we hold without compromise.
            </motion.p>

            <div className="flex flex-col gap-3">
              {BELIEFS.map((b, i) => (
                <BeliefRow key={b.n} {...b} index={i} />
              ))}
            </div>
          </div>


          {/* ══ WHO THIS IS FOR ══ */}
          <div className="mt-32">
            <SectionLabel label="Who This Is For" />

            <div className="grid md:grid-cols-3 gap-5">
              {[
                {
                  title: "Builders who are tired of compromising.",
                  body: "Engineers and product teams who know that 'good enough compliance' isn't good enough. You've been looking for a stack that takes privacy as seriously as you do.",
                  icon: <Settings className="text-[#AAFF00]" />,
                  color: "#AAFF00",
                  rgb: "170,255,0",
                  variant: fromLeft,
                  delay: 0,
                },
                {
                  title: "Companies with something to protect.",
                  body: "Regulated industries, healthcare platforms, fintech products — organisations where a data breach isn't just a PR problem, it's a liability. We built for you.",
                  icon: <Building2 className="text-[#AAFF00]" />,
                  color: "#AAFF00",
                  rgb: "170,255,0",
                  variant: fadeUp,
                  delay: 0.12,
                },
                {
                  title: "People who believe the web can be better.",
                  body: "Founders, researchers, and advocates who think surveillance capitalism was a design choice — and that another design is possible. So do we.",
                  icon: <Sprout className="text-[#AAFF00]" />,
                  color: "#AAFF00",
                  rgb: "170,255,0",
                  variant: fromRight,
                  delay: 0,
                },
              ].map((card) => (
                <motion.div
                  key={card.title}
                  custom={card.delay}
                  variants={card.variant}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-60px" }}
                  className="relative rounded-2xl p-6 overflow-hidden"
                  style={{
                    background: "linear-gradient(145deg, rgba(3,10,20,0.8) 0%, rgba(3,10,20,0.95) 100%)",
                    border: `1px solid rgba(${card.rgb},0.18)`,
                    boxShadow: "0 4px 24px -8px rgba(170,255,0,0.1)",
                  }}
                >
                  <div className="absolute top-0 right-0 w-20 h-20" style={{ background: `radial-gradient(circle at 100% 0%, rgba(${card.rgb},0.1) 0%, transparent 65%)` }} />
                  <div className="mb-4">{card.icon}</div>
                  <h3 className="font-bold text-base mb-2 leading-snug" style={{ fontFamily: "var(--font-jakarta)", color: "#ffffff" }}>{card.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.7)", opacity: 0.8 }}>{card.body}</p>
                  <div className="mt-4 h-[2px] w-12 rounded-full" style={{ background: `linear-gradient(90deg, ${card.color}, transparent)` }} />
                </motion.div>
              ))}
            </div>
          </div>


          {/* ══ COMMITMENT BLOCK ══ */}
          <motion.div
            ref={commitRef}
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate={commitInView ? "visible" : "hidden"}
            className="mt-28 relative rounded-2xl overflow-hidden"
            style={{
              background: "linear-gradient(150deg, rgba(3,10,20,0.95) 0%, rgba(3,10,20,0.8) 60%, rgba(170,255,0,0.05) 100%)",
              border: "1px solid rgba(170,255,0,0.3)",
              boxShadow: "0 8px 40px -12px rgba(170,255,0,0.15), inset 0 1px 0 rgba(170,255,0,0.1)",
            }}
          >
            <div className="h-[3px] w-full" style={{ background: "linear-gradient(90deg, #AAFF00, #AAFF00, #AAFF00)" }} />
            <div className="relative z-10 p-10 md:p-14">
              <motion.div
                custom={0.15}
                variants={fadeUp}
                initial="hidden"
                animate={commitInView ? "visible" : "hidden"}
                className="flex justify-center mb-5"
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] px-3.5 py-1.5 rounded-full font-semibold" style={{ background: "rgba(170,255,0,0.06)", border: "1px solid rgba(170,255,0,0.18)", color: "#AAFF00" }}>
                  The Cognera Commitment
                </span>
              </motion.div>

              <motion.h2
                custom={0.25}
                variants={fadeUp}
                initial="hidden"
                animate={commitInView ? "visible" : "hidden"}
                className="text-center font-bold tracking-tight mb-7 leading-snug"
                style={{
                  fontFamily: "var(--font-jakarta)",
                  fontSize: "clamp(20px, 3vw, 32px)",
                  letterSpacing: "-0.025em",
                  color: "#ffffff",
                }}
              >
                A promise to the next generation<br className="hidden md:block" /> of digital builders.
              </motion.h2>

              <motion.p
                custom={0.35}
                variants={fadeUp}
                initial="hidden"
                animate={commitInView ? "visible" : "hidden"}
                className="mx-auto max-w-2xl text-center text-base md:text-lg leading-relaxed"
                style={{ color: "rgba(255,255,255,0.7)" }}
              >
                Cognera Data Labs will never collect, store, or transmit personally identifiable information. This is not a policy subject to revision — it is a structural constraint baked into every SDK, every pipeline, and every architecture decision we make.
              </motion.p>

              <motion.div
                custom={0}
                variants={fromLeft}
                initial="hidden"
                animate={commitInView ? "visible" : "hidden"}
                className="mt-12 flex flex-col items-center gap-1.5"
              >
                <div className="h-px w-14 mb-3 rounded-full" style={{ background: "linear-gradient(90deg, transparent, rgba(170,255,0,0.35), transparent)" }} />
                <p className="text-xl font-bold italic tracking-wide" style={{ fontFamily: "var(--font-jakarta)", color: "#ffffff" }}>Cognera Data Labs</p>
                <p className="font-mono text-xs uppercase tracking-[0.18em] font-semibold" style={{ color: "#AAFF00" }}>Founding Team · Privacy-First, Always</p>
              </motion.div>
            </div>
          </motion.div>


          {/* ══ CLOSING ══ */}
          <div className="mt-24 text-center">
            <motion.p
              custom={0}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mx-auto max-w-xl font-medium leading-snug"
              style={{
                fontFamily: "var(--font-jakarta)",
                fontSize: "clamp(18px, 2.5vw, 26px)",
                color: "rgba(255,255,255,0.7)",
              }}
            >
              DeepTech is responsible only when privacy is{" "}
              <span className="font-bold text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(100deg, #AAFF00, #AAFF00)" }}>
                non-negotiable.
              </span>
              <br />
              <span className="text-base font-normal" style={{ color: "#AAFF00", opacity: 0.65 }}>This is our line in the sand.</span>
            </motion.p>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                visible: { transition: { staggerChildren: 0.14, delayChildren: 0.1 } },
              }}
              className="mt-10 flex flex-wrap justify-center gap-3"
            >
              <motion.button
                variants={{
                  hidden: { opacity: 0, x: -20 },
                  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease } },
                }}
                className="px-7 py-3 rounded-xl font-semibold text-sm text-[#030A14] transition-all hover:scale-[1.03] hover:brightness-110"
                style={{ background: "#AAFF00", boxShadow: "0 6px 24px -6px rgba(170,255,0,0.4)" }}
              >
                Read our architecture &rarr;
              </motion.button>
              <motion.button
                variants={{
                  hidden: { opacity: 0, x: 20 },
                  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease } },
                }}
                className="px-7 py-3 rounded-xl font-semibold text-sm transition-all hover:bg-white/10"
                style={{ background: "rgba(170,255,0,0.05)", border: "1px solid rgba(170,255,0,0.3)", color: "#AAFF00" }}
              >
                Join the mission
              </motion.button>
            </motion.div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}