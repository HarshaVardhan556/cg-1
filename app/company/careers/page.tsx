"use client";

import { useRef, useState, ReactNode } from "react";
import { motion, useInView, AnimatePresence, type Variants } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

/* ─── PAGE TRANSITION WRAPPER ──────────────────────────────────────────── */
const pageVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const, staggerChildren: 0.12 },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" as const } },
};

/* ─── TYPES ───────────────────────────────────────────────────────────── */
interface Director {
  initials: string;
  name: string;
  role: string;
  company: string;
  accentColor: string;
  accentRgb: string;
  bgFrom: string;
  bgTo: string;
  preview: string;
  full: string;
  delay: number;
}

interface SdkTrack {
  label: string;
  tag: string;
  color: string;
  colorRgb: string;
  desc: string;
  icon: ReactNode;
}

/* ─── DATA ────────────────────────────────────────────────────────────── */
const DIRECTORS: Director[] = [
  {
    initials: "SR",
    name: "Dr. S. Ravi Kumar",
    role: "Founder & Managing Director",
    company: "Cognera Data Labs Pvt Ltd",
    accentColor: "#34d399",
    accentRgb: "52,211,153",
    bgFrom: "#1a2e22",
    bgTo: "#111d16",
    preview:
      "Dr. S. Ravi Kumar is the Founder and Managing Director of Cognera Data Labs Pvt Ltd, a DeepTech company building privacy-first behavioral analytics infrastructure for regulated digital environments.",
    full: "With a Ph.D. in Finance and over 15 years of academic and applied research experience, Dr. Ravi Kumar specializes in quantitative modeling, time series analysis, and uncertainty measurement. His work in dynamic systems and behavioral modeling forms the analytical backbone of Cognera's core architecture.\n\nHe founded Cognera to solve a structural gap in modern analytics: enabling organizations to understand user engagement and behavioral flow without relying on invasive tracking or personally identifiable data. Under his leadership, the company is developing SDK-based behavioral intelligence systems that measure attention patterns, usage transitions, and engagement dynamics in a compliance-aligned framework.\n\nDr. Ravi Kumar leads product strategy, modeling architecture, and long-term infrastructure design.",
    delay: 0,
  },
  {
    initials: "RB",
    name: "Dr. Radhakrishna Bhimavarapu",
    role: "Executive Director",
    company: "Cognera Data Labs Private Limited",
    accentColor: "#818cf8",
    accentRgb: "129,140,248",
    bgFrom: "#1a1535",
    bgTo: "#100c28",
    preview:
      "Dr. Radhakrishna Bhimavarapu is a research-driven professional with a strong orientation toward analytics, data governance, and strategic decision-making. With a background that blends academic rigor and applied business insight, he brings a structured, evidence-based approach to problem solving.",
    full: "As Executive Director of Cognera Data Labs Private Limited, he focuses on building scalable analytical frameworks that translate raw data into actionable intelligence. His vision for the company is the design of robust dashboards that not only support real-time performance monitoring but also align with evolving regulatory expectations and ethical standards in data management.\n\nRadhakrishna's strengths lie in analytical modeling, research synthesis, and strategic oversight, enabling him to bridge the gap between technical teams and leadership stakeholders.",
    delay: 0.12,
  },
];

const SDK_TRACKS: SdkTrack[] = [
  {
    label: "iOS SDK",
    tag: "Swift",
    color: "#34d399",
    colorRgb: "52,211,153",
    desc: "Instrument behavioural signals natively on Apple platforms — attention tracking, foreground lifecycle hooks, and privacy-preserving pipelines.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
        <rect x="5" y="2" width="14" height="20" rx="3" stroke="#34d399" strokeWidth="1.5" />
        <circle cx="12" cy="18" r="1" fill="#34d399" />
        <rect x="9" y="5" width="6" height="1.5" rx="0.75" fill="#34d399" opacity="0.5" />
      </svg>
    ),
  },
  {
    label: "Android SDK",
    tag: "Kotlin",
    color: "#818cf8",
    colorRgb: "129,140,248",
    desc: "Own the Android instrumentation layer end-to-end — Jetpack integration, Gradle plugin tooling, zero PII off-device guarantee.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
        <path d="M 12 2L4 6v6c0 5.25 3.5 10.15 8 11.35C16.5 22.15 20 17.25 20 12V6L12 2z" stroke="#818cf8" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M9 12l2 2 4-4" stroke="#818cf8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: "Web SDK",
    tag: "TypeScript",
    color: "#22d3ee",
    colorRgb: "34,211,238",
    desc: "Build the browser-side intelligence layer: edge-safe event batching, SPA routing hooks, tree-shakeable npm package for compliance platforms.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
        <circle cx="12" cy="12" r="9" stroke="#22d3ee" strokeWidth="1.5" />
        <ellipse cx="12" cy="12" rx="4" ry="9" stroke="#22d3ee" strokeWidth="1.5" />
        <line x1="3" y1="12" x2="21" y2="12" stroke="#22d3ee" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    label: "Privacy & Compliance",
    tag: "Architecture",
    color: "#f59e0b",
    colorRgb: "245,158,11",
    desc: "Design the anonymisation pipeline — differential privacy, on-device aggregation, and audit tooling for GDPR / DPDP alignment.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
        <rect x="3" y="11" width="18" height="11" rx="2" stroke="#f59e0b" strokeWidth="1.5" />
        <path d="M7 11V7a5 5 0 0110 0v4" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="12" cy="16" r="1.5" fill="#f59e0b" />
      </svg>
    ),
  },
];


/* ─── COGNERA LOGO SHADOW SVG ─────────────────────────────────────────── */
function CogneraLogoShadow() {
  const hex = (r: number) =>
    [0, 60, 120, 180, 240, 300]
      .map((a) => {
        const rad = ((a - 30) * Math.PI) / 180;
        return `${260 + r * Math.cos(rad)},${260 + r * Math.sin(rad)}`;
      })
      .join(" ");

  const hexEdgeDots = () => {
    const pts: { x: number; y: number }[] = [];
    const r = 224;
    const angles = [0, 60, 120, 180, 240, 300].map((a) => ((a - 30) * Math.PI) / 180);
    for (let e = 0; e < 6; e++) {
      const a0 = angles[e];
      const a1 = angles[(e + 1) % 6];
      const x0 = 260 + r * Math.cos(a0);
      const y0 = 260 + r * Math.sin(a0);
      const x1 = 260 + r * Math.cos(a1);
      const y1 = 260 + r * Math.sin(a1);
      for (let t = 0; t <= 4; t++) {
        const f = t / 4;
        pts.push({ x: x0 + (x1 - x0) * f, y: y0 + (y1 - y0) * f });
      }
    }
    return pts;
  };

  return (
    <svg
      viewBox="0 0 520 520"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute inset-0 w-full h-full"
      aria-hidden
    >
      <defs>
        <radialGradient id="cglow2" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(129,140,248,0.13)" />
          <stop offset="55%" stopColor="rgba(52,211,153,0.06)" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
      </defs>

      <ellipse cx="260" cy="260" rx="195" ry="195" fill="url(#cglow2)" />

      <polygon points={hex(228)} stroke="rgba(129,140,248,0.12)" strokeWidth="2" fill="rgba(129,140,248,0.018)" />
      <polygon points={hex(215)} stroke="rgba(52,211,153,0.07)" strokeWidth="1" fill="none" strokeDasharray="4 5" />

      {hexEdgeDots().map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="3.5" fill="rgba(129,140,248,0.22)" />
      ))}
      {[0, 60, 120, 180, 240, 300].map((a, i) => {
        const rad = ((a - 30) * Math.PI) / 180;
        return <circle key={i} cx={260 + 224 * Math.cos(rad)} cy={260 + 224 * Math.sin(rad)} r="5.5" fill="rgba(52,211,153,0.28)" />;
      })}

      {[170, 148, 126, 106, 88, 72].map((r, i) => (
        <circle
          key={i}
          cx="260" cy="260" r={r}
          stroke={i % 2 === 0 ? "rgba(129,140,248,0.11)" : "rgba(52,211,153,0.09)"}
          strokeWidth={i < 2 ? 1.5 : 1}
          fill="none"
          strokeDasharray={i % 2 === 0 ? "none" : "3 6"}
        />
      ))}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((spoke) =>
        [170, 148, 126, 106, 88, 72].map((r, ri) => {
          const rad = (spoke * Math.PI) / 180;
          return (
            <circle
              key={`${spoke}-${ri}`}
              cx={260 + r * Math.cos(rad)}
              cy={260 + r * Math.sin(rad)}
              r="2"
              fill={ri % 2 === 0 ? "rgba(129,140,248,0.28)" : "rgba(52,211,153,0.22)"}
            />
          );
        })
      )}

      <path
        d="M 390 175
           A 148 148 0 1 1 145 340
           A 100 100 0 0 0 260 355
           A 95 95 0 0 1 165 260"
        stroke="rgba(129,140,248,0.18)"
        strokeWidth="16"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M 390 175
           A 148 148 0 1 1 145 340
           A 100 100 0 0 0 260 355
           A 95 95 0 0 1 165 260"
        stroke="rgba(129,140,248,0.08)"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
      />

      <path
        d="M 130 345
           A 148 148 0 1 1 375 175
           A 100 100 0 0 0 260 165
           A 95 95 0 0 1 355 260"
        stroke="rgba(52,211,153,0.14)"
        strokeWidth="14"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M 130 345
           A 148 148 0 1 1 375 175
           A 100 100 0 0 0 260 165
           A 95 95 0 0 1 355 260"
        stroke="rgba(52,211,153,0.06)"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      />

      <circle cx="260" cy="260" r="55" stroke="rgba(255,255,255,0.06)" strokeWidth="1" strokeDasharray="4 5" />

      <circle cx="260" cy="252" r="30" stroke="rgba(129,140,248,0.35)" strokeWidth="2.5" fill="rgba(15,23,42,0.55)" />
      <circle cx="260" cy="252" r="18" stroke="rgba(52,211,153,0.25)" strokeWidth="1.5" fill="none" />
      <circle cx="255" cy="247" r="6" stroke="rgba(52,211,153,0.18)" strokeWidth="1" fill="none" />
      <line x1="282" y1="274" x2="296" y2="290" stroke="rgba(129,140,248,0.45)" strokeWidth="5" strokeLinecap="round" />
      <circle cx="297" cy="291" r="3" fill="rgba(129,140,248,0.35)" />
    </svg>
  );
}

/* ─── SDK ILLUSTRATION ────────────────────────────────────────────────── */
function SdkIllustration() {
  return (
    <svg viewBox="0 0 340 320" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full relative z-10">
      <ellipse cx="170" cy="160" rx="140" ry="118" fill="rgba(52,211,153,0.03)" />
      <ellipse cx="200" cy="115" rx="85" ry="65" fill="rgba(129,140,248,0.04)" />
      <circle cx="170" cy="160" r="108" stroke="rgba(255,255,255,0.04)" strokeWidth="1" strokeDasharray="5 4" />
      <circle cx="170" cy="160" r="42" stroke="rgba(52,211,153,0.2)" strokeWidth="1.5" strokeDasharray="4 3" />
      <circle cx="170" cy="160" r="28" fill="rgba(15,23,42,0.97)" stroke="rgba(52,211,153,0.5)" strokeWidth="1.5" />
      <text x="170" y="165" textAnchor="middle" fill="#34d399" fontSize="11" fontFamily="monospace" fontWeight="bold">SDK</text>
      <line x1="170" y1="132" x2="170" y2="72" stroke="rgba(52,211,153,0.2)" strokeWidth="1" strokeDasharray="3 3" />
      <line x1="196" y1="178" x2="248" y2="210" stroke="rgba(129,140,248,0.2)" strokeWidth="1" strokeDasharray="3 3" />
      <line x1="144" y1="178" x2="92" y2="210" stroke="rgba(34,211,238,0.2)" strokeWidth="1" strokeDasharray="3 3" />
      <line x1="170" y1="188" x2="170" y2="248" stroke="rgba(245,158,11,0.2)" strokeWidth="1" strokeDasharray="3 3" />
      <rect x="146" y="46" width="48" height="38" rx="9" fill="rgba(15,23,42,0.97)" stroke="rgba(52,211,153,0.45)" strokeWidth="1.5" />
      <rect x="157" y="54" width="26" height="22" rx="4" stroke="rgba(52,211,153,0.6)" strokeWidth="1" fill="none" />
      <circle cx="170" cy="70" r="2.5" fill="rgba(52,211,153,0.75)" />
      <text x="170" y="98" textAnchor="middle" fill="rgba(52,211,153,0.75)" fontSize="8" fontFamily="monospace">iOS</text>
      <rect x="256" y="192" width="48" height="38" rx="9" fill="rgba(15,23,42,0.97)" stroke="rgba(129,140,248,0.45)" strokeWidth="1.5" />
      <path d="M267 205 L280 213 L267 221" stroke="rgba(129,140,248,0.65)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M293 205 L280 213 L293 221" stroke="rgba(129,140,248,0.65)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <text x="280" y="244" textAnchor="middle" fill="rgba(129,140,248,0.75)" fontSize="8" fontFamily="monospace">Android</text>
      <rect x="36" y="192" width="48" height="38" rx="9" fill="rgba(15,23,42,0.97)" stroke="rgba(34,211,238,0.45)" strokeWidth="1.5" />
      <circle cx="60" cy="211" r="11" stroke="rgba(34,211,238,0.6)" strokeWidth="1" fill="none" />
      <line x1="49" y1="211" x2="71" y2="211" stroke="rgba(34,211,238,0.4)" strokeWidth="1" />
      <ellipse cx="60" cy="211" rx="5.5" ry="11" stroke="rgba(34,211,238,0.4)" strokeWidth="1" fill="none" />
      <text x="60" y="244" textAnchor="middle" fill="rgba(34,211,238,0.75)" fontSize="8" fontFamily="monospace">Web</text>
      <rect x="146" y="250" width="48" height="38" rx="9" fill="rgba(15,23,42,0.97)" stroke="rgba(245,158,11,0.45)" strokeWidth="1.5" />
      <rect x="157" y="260" width="26" height="20" rx="2" stroke="rgba(245,158,11,0.5)" strokeWidth="1" fill="none" />
      <path d="M163 260v-5a7 7 0 0114 0v5" stroke="rgba(245,158,11,0.65)" strokeWidth="1" strokeLinecap="round" fill="none" />
      <text x="170" y="300" textAnchor="middle" fill="rgba(245,158,11,0.75)" fontSize="8" fontFamily="monospace">Privacy</text>
      <circle cx="170" cy="107" r="3" fill="#34d399" opacity="0.9">
        <animate attributeName="cy" values="107;72;107" dur="2.4s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.9;0.15;0.9" dur="2.4s" repeatCount="indefinite" />
      </circle>
      <circle cx="222" cy="194" r="3" fill="#818cf8" opacity="0.9">
        <animate attributeName="cx" values="222;248;222" dur="2.8s" repeatCount="indefinite" />
        <animate attributeName="cy" values="194;210;194" dur="2.8s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.9;0.15;0.9" dur="2.8s" repeatCount="indefinite" />
      </circle>
      <circle cx="118" cy="194" r="3" fill="#22d3ee" opacity="0.9">
        <animate attributeName="cx" values="118;92;118" dur="3s" repeatCount="indefinite" />
        <animate attributeName="cy" values="194;210;194" dur="3s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.9;0.15;0.9" dur="3s" repeatCount="indefinite" />
      </circle>
      <circle cx="170" cy="218" r="3" fill="#f59e0b" opacity="0.9">
        <animate attributeName="cy" values="218;248;218" dur="2.6s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.9;0.15;0.9" dur="2.6s" repeatCount="indefinite" />
      </circle>
      <rect x="88" y="130" width="58" height="20" rx="10" fill="rgba(15,23,42,0.92)" stroke="rgba(52,211,153,0.28)" strokeWidth="1" />
      <circle cx="100" cy="140" r="3" fill="rgba(52,211,153,0.6)" />
      <text x="117" y="144" textAnchor="middle" fill="rgba(52,211,153,0.65)" fontSize="7.5" fontFamily="monospace">Zero PII</text>
      <rect x="196" y="130" width="60" height="20" rx="10" fill="rgba(15,23,42,0.92)" stroke="rgba(129,140,248,0.28)" strokeWidth="1" />
      <text x="226" y="144" textAnchor="middle" fill="rgba(129,140,248,0.65)" fontSize="7.5" fontFamily="monospace">Edge-first</text>
    </svg>
  );
}

/* ─── DIRECTOR CARD ───────────────────────────────────────────────────── */
function DirectorCard({
  initials,
  name,
  role,
  company,
  preview,
  full,
  delay,
  accentColor,
  accentRgb,
  bgFrom,
  bgTo,
}: Director) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [expanded, setExpanded] = useState(false);
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
      transition={{ duration: 0.6, delay }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative rounded-2xl overflow-hidden cursor-default"
      style={{
        background: `linear-gradient(145deg, ${bgFrom} 0%, ${bgTo} 100%)`,
        border: `1px solid rgba(${accentRgb},${hovered ? 0.4 : 0.2})`,
        boxShadow: hovered
          ? `0 0 0 1px rgba(${accentRgb},0.14), 0 20px 48px -12px rgba(${accentRgb},0.22), 0 8px 24px -8px rgba(0,0,0,0.5)`
          : "0 4px 24px -8px rgba(0,0,0,0.4)",
        transition: "border-color 0.3s, box-shadow 0.3s",
      }}
    >
      <div
        className="absolute inset-0 pointer-events-none rounded-2xl overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(${accentRgb},0.22) 1px, transparent 1px), linear-gradient(90deg, rgba(${accentRgb},0.18) 1px, transparent 1px)`,
          backgroundSize: "28px 28px",
          maskImage: `linear-gradient(to bottom, black 0%, black 30%, transparent 72%)`,
          WebkitMaskImage: `linear-gradient(to bottom, black 0%, black 30%, transparent 72%)`,
          opacity: hovered ? 1 : 0.8,
          transition: "opacity 0.4s",
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none rounded-2xl overflow-hidden"
        style={{
          backgroundImage: `radial-gradient(circle, rgba(${accentRgb},0.45) 1px, transparent 1px)`,
          backgroundSize: "28px 28px",
          maskImage: `linear-gradient(to bottom, black 0%, transparent 45%)`,
          WebkitMaskImage: `linear-gradient(to bottom, black 0%, transparent 45%)`,
          opacity: hovered ? 1 : 0.7,
          transition: "opacity 0.35s",
        }}
      />
      <div
        className="absolute top-0 left-0 right-0 h-[2px]"
        style={{
          background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)`,
          opacity: hovered ? 1 : 0.5,
          transition: "opacity 0.3s",
        }}
      />
      <div
        className="absolute top-0 right-0 w-48 h-48 rounded-full pointer-events-none"
        style={{
          background: `radial-gradient(circle at 100% 0%, rgba(${accentRgb},0.14) 0%, transparent 65%)`,
          opacity: hovered ? 1 : 0.6,
          transition: "opacity 0.35s",
        }}
      />

      <div className="relative z-10 p-8">
        <div className="flex items-start gap-5 mb-6">
          <motion.div
            animate={{ scale: hovered ? 1.05 : 1 }}
            transition={{ duration: 0.25 }}
            className="w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 font-bold text-xl text-white"
            style={{
              background: `linear-gradient(135deg, rgba(${accentRgb},0.35) 0%, rgba(${accentRgb},0.1) 100%)`,
              border: `1px solid rgba(${accentRgb},0.45)`,
              boxShadow: `0 0 24px -4px rgba(${accentRgb},0.35)`,
            }}
          >
            {initials}
          </motion.div>
          <div className="flex-1 min-w-0">
            <h3 className="text-white font-bold text-xl tracking-tight leading-snug">{name}</h3>
            <span
              className="inline-block mt-2 px-3 py-1 rounded-lg text-[11px] font-mono uppercase tracking-widest border"
              style={{ color: accentColor, borderColor: `rgba(${accentRgb},0.35)`, background: `rgba(${accentRgb},0.1)` }}
            >
              {role}
            </span>
            <p className="text-slate-400 text-xs mt-1.5 font-mono">{company}</p>
          </div>
        </div>

        <div className="h-px mb-5" style={{ background: `linear-gradient(90deg, rgba(${accentRgb},0.35), transparent)` }} />

        <p className="text-slate-200 text-sm leading-relaxed">{preview}</p>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              key="exp"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.38, ease: "easeInOut" as const }}
              className="overflow-hidden"
            >
              <div className="pt-4 space-y-3">
                {full.split("\n\n").map((para, i) => (
                  <p key={i} className="text-slate-200 text-sm leading-relaxed">{para}</p>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          onClick={() => setExpanded(!expanded)}
          className="mt-5 inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider transition-colors"
          style={{ color: `rgba(${accentRgb},0.8)` }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = accentColor; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = `rgba(${accentRgb},0.8)`; }}
        >
          {expanded ? "Show less" : "Read more"}
          <motion.span animate={{ rotate: expanded ? 180 : 0 }} transition={{ duration: 0.3 }} className="inline-block">↓</motion.span>
        </button>
      </div>
    </motion.div>
  );
}

/* ─── PAGE ────────────────────────────────────────────────────────────── */
export default function Careers() {
  return (
    <div className="flex flex-col min-h-screen bg-[#0f172a]">
      <Navbar />
      <motion.main
        className="flex-grow pt-24 text-slate-100"
        variants={pageVariants}
        initial="hidden"
        animate="visible"
      >
        {/* ══ HERO ══ */}
        <section className="relative min-h-[88vh] flex items-center px-6 overflow-hidden border-b border-white/[0.08]">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 60% 55% at 70% 50%, rgba(16,185,129,0.1) 0%, transparent 65%), radial-gradient(ellipse 50% 40% at 20% 30%, rgba(123,108,217,0.1) 0%, transparent 60%)",
            }}
          />
          <div
            className="absolute inset-0 pointer-events-none opacity-[0.04]"
            style={{
              backgroundImage: "linear-gradient(0deg, rgba(255,255,255,0.09) 1px, transparent 1px)",
              backgroundSize: "100% 40px",
            }}
          />

          <div className="max-w-6xl mx-auto w-full grid lg:grid-cols-2 gap-16 lg:gap-24 items-center py-12">
            {/* LEFT */}
            <motion.div variants={fadeUp}>
              <motion.div
                variants={fadeUp}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 mb-8"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-mono text-emerald-300 text-xs uppercase tracking-widest">Careers at Cognera</span>
              </motion.div>

              <motion.h1
                variants={fadeUp}
                className="text-5xl md:text-6xl font-bold text-white leading-[1.08] tracking-tight mb-6"
              >
                Build careers
                <br />
                that{" "}
                <span
                  className="text-transparent bg-clip-text"
                  style={{ backgroundImage: "linear-gradient(100deg, #34d399 20%, #818cf8 80%)" }}
                >
                  actually matter.
                </span>
              </motion.h1>

              <motion.p variants={fadeUp} className="text-slate-300 text-lg leading-relaxed max-w-lg mb-8">
                We're a small, focused team building the privacy-first behavioral analytics layer for the modern internet. If you want ownership, depth, and work that shapes industry standards — you're in the right place.
              </motion.p>

              <motion.div variants={fadeUp} className="flex flex-wrap gap-6 mb-10">
                {[
                  { val: "Zero", sub: "PII collected" },
                  { val: "3", sub: "SDK platforms" },
                  { val: "Remote", sub: "async-first" },
                ].map((s) => (
                  <div key={s.val}>
                    <p className="text-emerald-400 font-bold text-2xl tracking-tight">{s.val}</p>
                    <p className="text-slate-400 text-xs font-mono uppercase tracking-wider mt-0.5">{s.sub}</p>
                  </div>
                ))}
              </motion.div>

              <motion.div variants={fadeUp} className="flex flex-wrap gap-3">
                <button
                  className="px-8 py-3.5 rounded-xl font-semibold text-sm text-white transition-all hover:scale-[1.03] hover:brightness-110 active:scale-[0.97]"
                  style={{ background: "linear-gradient(135deg, #059669, #6d28d9)", boxShadow: "0 6px 28px -6px rgba(16,185,129,0.35)" }}
                >
                  View open roles &rarr;
                </button>
                <button className="px-8 py-3.5 rounded-xl font-semibold text-sm text-slate-200 border border-white/20 bg-white/[0.06] hover:bg-white/[0.1] hover:text-white transition-all">
                  Meet the team
                </button>
              </motion.div>
            </motion.div>

            {/* RIGHT — terminal with floating left tabs */}
            <motion.div variants={fadeUp} className="relative">
              <div className="absolute -inset-6 rounded-3xl bg-gradient-to-br from-emerald-500/10 via-violet-500/10 to-transparent blur-3xl pointer-events-none" />

              <style>{`
                @keyframes floatCard {
                  0%,100% { transform: translateY(0px) rotate(0deg); }
                  33% { transform: translateY(-7px) rotate(0.3deg); }
                  66% { transform: translateY(-3px) rotate(-0.2deg); }
                }
                @keyframes floatApplyCard {
                  0%,100% { transform: translateY(0px) rotate(0deg); }
                  40% { transform: translateY(-6px) rotate(-0.3deg); }
                  70% { transform: translateY(-2px) rotate(0.2deg); }
                }
              `}</style>
              <div
                className="relative rounded-2xl overflow-hidden border border-white/[0.13]"
                style={{
                  background: "linear-gradient(145deg, rgba(30,41,59,0.75) 0%, rgba(15,23,42,0.97) 100%)",
                  boxShadow: "0 0 0 1px rgba(16,185,129,0.12), 0 32px 64px -16px rgba(0,0,0,0.7)",
                  animation: "floatCard 5s ease-in-out infinite",
                }}
              >
                <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.1] bg-[#172033]">
                  <div className="w-3 h-3 rounded-full bg-red-500/70" />
                  <div className="w-3 h-3 rounded-full bg-amber-400/70" />
                  <div className="w-3 h-3 rounded-full bg-emerald-400/70" />
                  <span className="ml-3 font-mono text-[11px] text-slate-400">careers.cognera.dev</span>
                </div>
                <div className="p-7">
                  <p className="font-mono text-xs text-slate-400 mb-3">// open positions</p>
                  {[
                    { title: "iOS SDK Engineer", tag: "Swift", color: "#34d399" },
                    { title: "Android SDK Engineer", tag: "Kotlin", color: "#818cf8" },
                    { title: "Web SDK Engineer", tag: "TypeScript", color: "#22d3ee" },
                    { title: "Privacy Architect", tag: "Architecture", color: "#f59e0b" },
                  ].map((role, i) => (
                    <motion.div
                      key={role.title}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + i * 0.1 }}
                      className="flex items-center justify-between py-3 border-b border-white/[0.08] last:border-0 group/row cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: role.color, boxShadow: `0 0 6px ${role.color}` }} />
                        <span className="text-slate-200 text-sm group-hover/row:text-white transition-colors">{role.title}</span>
                      </div>
                      <span
                        className="font-mono text-[10px] px-2 py-0.5 rounded border"
                        style={{ color: role.color, borderColor: `${role.color}40`, background: `${role.color}15` }}
                      >
                        {role.tag}
                      </span>
                    </motion.div>
                  ))}
                  <div className="mt-5 flex items-center gap-2">
                    <div className="flex-1 h-px bg-gradient-to-r from-emerald-500/30 to-transparent" />
                    <span className="font-mono text-[10px] text-slate-400 uppercase tracking-widest">Remote · Async-first</span>
                    <div className="flex-1 h-px bg-gradient-to-l from-violet-500/30 to-transparent" />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ══ MEET THE DIRECTORS ══ */}
        <section
          className="py-24 px-6 relative overflow-hidden"
          style={{ background: "linear-gradient(180deg, #0f172a 0%, #111d35 50%, #0f172a 100%)" }}
        >
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-500/25 to-transparent" />

          <div className="max-w-6xl mx-auto relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="mb-12"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-violet-500/30 bg-violet-500/10 mb-4">
                <span className="font-mono text-violet-300 text-xs uppercase tracking-widest">Leadership</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">Meet the Directors</h2>
              <p className="text-slate-300 mt-2 max-w-md text-sm leading-relaxed">
                The founders steering Cognera's privacy-first vision from the ground up.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
              {DIRECTORS.map((d) => (
                <DirectorCard key={d.initials} {...d} />
              ))}
            </div>
          </div>
        </section>

        {/* ══ BUILD THE SDK LAYER ══ */}
        <section className="py-24 px-6 relative overflow-hidden border-t border-white/[0.07] bg-[#0f172a]">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(rgba(52,211,153,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(129,140,248,0.065) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
              maskImage: "linear-gradient(to bottom, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.5) 30%, transparent 68%)",
              WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.5) 30%, transparent 68%)",
            }}
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(52,211,153,0.07) 0%, transparent 65%)" }}
          />

          <div className="max-w-6xl mx-auto relative z-10">
            <div className="grid lg:grid-cols-2 gap-14 lg:gap-16 items-center">

              {/* LEFT */}
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.65 }}
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-teal-500/30 bg-teal-500/10 mb-6">
                  <span className="font-mono text-teal-300 text-xs uppercase tracking-widest">Engineering tracks</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight tracking-tight mb-4">
                  Build the SDK layer.<br />
                  <span className="text-slate-400 font-normal text-2xl">Own it end-to-end.</span>
                </h2>
                <p className="text-slate-300 leading-relaxed mb-8 text-sm max-w-md">
                  Our SDK teams instrument behavioural signals across iOS, Android, and Web without ever touching personally identifiable data. Privacy isn't a constraint here — it's the architecture.
                </p>

                <div className="flex flex-col gap-3">
                  {SDK_TRACKS.map((track, i) => (
                    <motion.div
                      key={track.label}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.45, delay: i * 0.07 }}
                      whileHover={{ y: -3 }}
                      className="relative flex items-center gap-4 px-5 py-4 rounded-xl border border-white/[0.1] bg-[#131f35] overflow-hidden cursor-default group/sdk"
                      style={{ transition: "box-shadow 0.25s, border-color 0.25s" }}
                      onMouseEnter={(e) => {
                        const el = e.currentTarget as HTMLElement;
                        el.style.boxShadow = `0 10px 30px -8px rgba(${track.colorRgb},0.25)`;
                        el.style.borderColor = `rgba(${track.colorRgb},0.3)`;
                      }}
                      onMouseLeave={(e) => {
                        const el = e.currentTarget as HTMLElement;
                        el.style.boxShadow = "none";
                        el.style.borderColor = "rgba(255,255,255,0.10)";
                      }}
                    >
                      <div
                        className="absolute inset-0 pointer-events-none rounded-xl overflow-hidden opacity-0 group-hover/sdk:opacity-100 transition-opacity duration-300"
                        style={{
                          backgroundImage: `linear-gradient(rgba(${track.colorRgb},0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(${track.colorRgb},0.06) 1px, transparent 1px)`,
                          backgroundSize: "18px 18px",
                          maskImage: "linear-gradient(to right, rgba(0,0,0,0.7) 0%, transparent 55%)",
                          WebkitMaskImage: "linear-gradient(to right, rgba(0,0,0,0.7) 0%, transparent 55%)",
                        }}
                      />
                      <div
                        className="relative z-10 w-10 h-10 rounded-lg flex items-center justify-center shrink-0 border"
                        style={{ background: `rgba(${track.colorRgb},0.09)`, borderColor: `rgba(${track.colorRgb},0.25)` }}
                      >
                        {track.icon}
                      </div>
                      <div className="relative z-10 flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className="text-white font-semibold text-sm">{track.label}</span>
                          <span
                            className="font-mono text-[10px] px-1.5 py-0.5 rounded border"
                            style={{ color: track.color, borderColor: `${track.color}35`, background: `${track.color}12` }}
                          >
                            {track.tag}
                          </span>
                        </div>
                        <p className="text-slate-300 text-xs leading-relaxed">{track.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* RIGHT — illustration with Cognera logo shadow */}
              <motion.div
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.65, delay: 0.1 }}
                className="flex items-center justify-center"
              >
                <div className="relative w-full max-w-md lg:max-w-[420px]" style={{ aspectRatio: "1 / 1" }}>
                  <div className="absolute inset-0 pointer-events-none" style={{ transform: "scale(1.15)", opacity: 0.9 }}>
                    <CogneraLogoShadow />
                  </div>
                  <div
                    className="absolute inset-0 pointer-events-none rounded-full blur-2xl"
                    style={{ background: "radial-gradient(ellipse at center, rgba(129,140,248,0.09) 0%, rgba(52,211,153,0.05) 40%, transparent 70%)" }}
                  />
                  <div className="relative z-10 w-full h-full">
                    <SdkIllustration />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ══ WHY COGNERA ══ */}
        <section className="py-24 px-6 relative overflow-hidden border-t border-white/[0.07] bg-[#0f172a]">
          <div
            className="absolute top-0 right-0 w-[480px] h-[480px] pointer-events-none"
            style={{ background: "radial-gradient(ellipse at 100% 0%, rgba(245,158,11,0.07) 0%, transparent 60%)" }}
          />
          <div
            className="absolute bottom-0 left-0 w-[400px] h-[300px] pointer-events-none"
            style={{ background: "radial-gradient(ellipse at 0% 100%, rgba(52,211,153,0.06) 0%, transparent 65%)" }}
          />

          <div className="max-w-6xl mx-auto relative z-10">
            <div className="grid lg:grid-cols-[1fr_400px] gap-16 lg:gap-20 items-start">

              {/* LEFT — timeline */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-500/30 bg-amber-500/10 mb-6">
                  <span className="font-mono text-amber-300 text-xs uppercase tracking-widest">Why Cognera</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-3 leading-tight">
                  Four reasons to<br />
                  <span className="text-slate-400 font-normal">join us early.</span>
                </h2>
                <p className="text-slate-300 text-sm leading-relaxed mb-12 max-w-sm">
                  We're at the stage where the decisions you make matter — not just for the product, but for the industry.
                </p>

                <div className="relative">
                  <div className="absolute left-[19px] top-2 bottom-2 w-px bg-gradient-to-b from-emerald-500/40 via-violet-500/30 to-amber-500/20" />
                  {[
                    { n: "01", title: "Founding-team equity", body: "Early hires receive meaningful ownership. You're not a contractor — you're a co-builder with a real stake.", color: "#34d399", rgb: "52,211,153" },
                    { n: "02", title: "Deep-work culture", body: "Minimal meetings, async-first comms, long uninterrupted focus blocks. We measure output, not attendance.", color: "#818cf8", rgb: "129,140,248" },
                    { n: "03", title: "Ethical engineering", body: "Every feature you ship respects user privacy by design. Compliance is a quality bar, not an afterthought.", color: "#22d3ee", rgb: "34,211,238" },
                    { n: "04", title: "Research-grade problems", body: "Behavioural intelligence at the intersection of ML, stats, and systems design. Problems without Stack Overflow answers.", color: "#f59e0b", rgb: "245,158,11" },
                  ].map((item, i) => (
                    <motion.div
                      key={item.n}
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.45, delay: i * 0.09 }}
                      className="relative flex gap-6 pb-10 last:pb-0"
                    >
                      <div
                        className="relative z-10 w-10 h-10 rounded-full shrink-0 flex items-center justify-center border"
                        style={{ background: `rgba(${item.rgb},0.1)`, borderColor: `${item.color}40` }}
                      >
                        <span className="font-mono text-[10px] font-bold" style={{ color: item.color }}>{item.n}</span>
                      </div>
                      <div className="pt-1.5">
                        <h3 className="text-white font-semibold text-base mb-1">{item.title}</h3>
                        <p className="text-slate-300 text-sm leading-relaxed">{item.body}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* RIGHT — apply panel */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="lg:sticky lg:top-28"
              >
                <div
                  className="relative rounded-2xl overflow-hidden border border-white/[0.12]"
                  style={{
                    background: "linear-gradient(145deg, #172540 0%, #131f35 100%)",
                    boxShadow: "0 0 0 1px rgba(52,211,153,0.1), 0 24px 48px -12px rgba(0,0,0,0.6)",
                    animation: "floatApplyCard 6s ease-in-out infinite",
                  }}
                >
                  <div className="h-1 w-full bg-gradient-to-r from-emerald-500 via-violet-500 to-amber-500 opacity-80" />
                  <div className="p-8">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-emerald-500/20 to-violet-500/20 border border-white/[0.15] flex items-center justify-center">
                        <div className="w-4 h-4 rounded-full bg-gradient-to-br from-emerald-400 to-violet-500" />
                      </div>
                      <div>
                        <p className="text-white font-semibold text-sm">Cognera Data Labs</p>
                        <p className="text-slate-400 text-xs font-mono">DeepTech · Privacy-first</p>
                      </div>
                    </div>
                    <div className="h-px bg-white/[0.08] mb-6" />
                    <div className="relative pl-4 mb-7">
                      <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-emerald-400 to-violet-500 rounded-full" />
                      <p className="text-slate-200 text-sm leading-relaxed italic">
                        "You're not filling a role — you're helping define what responsible behavioural intelligence looks like."
                      </p>
                      <p className="text-emerald-400/80 text-[10px] font-mono uppercase tracking-widest mt-2">
                        — Dr. S. Ravi Kumar, Founder & MD
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-7">
                      {["🌏 Remote", "⚡ Async", "📐 Equity", "🔒 Privacy-first"].map((p) => (
                        <span key={p} className="text-[11px] font-mono px-2.5 py-1 rounded-lg border border-white/[0.12] bg-white/[0.06] text-slate-200">
                          {p}
                        </span>
                      ))}
                    </div>
                    <button
                      className="w-full py-3.5 rounded-xl font-semibold text-sm text-white transition-all hover:scale-[1.02] hover:brightness-110 active:scale-[0.98]"
                      style={{ background: "linear-gradient(135deg, #059669, #6d28d9)", boxShadow: "0 6px 24px -6px rgba(16,185,129,0.3)" }}
                    >
                      View open roles &rarr;
                    </button>
                    <p className="text-center text-slate-400 text-[11px] font-mono mt-3 uppercase tracking-wider">
                      No active openings? Send a note anyway.
                    </p>
                  </div>
                </div>
              </motion.div>

            </div>
          </div>
        </section>
      </motion.main>
      <Footer />
    </div>
  );
}
