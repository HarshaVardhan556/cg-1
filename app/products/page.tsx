"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// ─── Data ────────────────────────────────────────────────────────────────────
const HEADER = {
  eyebrow: "What we offer",
  heading: "Tools built for\nmodern product teams",
  subheading:
    "Everything you need to understand your users, ship smarter features, and grow — without compromising on privacy.",
  stats: [
    { value: "12,000+", label: "Teams worldwide" },
    { value: "4.9★", label: "Average rating" },
    { value: "99.9%", label: "Uptime SLA" },
  ],
};

const PRODUCTS_DATA = [
  {
    id: 1,
    tag: "Analytics",
    title: "Understand user behaviour across every app",
    description:
      "Track every click, scroll, and interaction across your product. Turn raw data into clear insights that drive decisions — without ever compromising user privacy.",
    bullets: [
      "Total screentime per category over any date range",
      "Session frequency and time-of-day patterns built-in",
      "Cross-category comparison across all 15 categories",
    ],
    href: "/products/analytics",
    accent: "#F0FDF8",
    accentStrong: "#0D9488",
    accentLight: "#99F6E4",
    tagColor: "#0F766E",
    tagBg: "#CCFBF1",
    stat: { value: "3.2x", label: "faster insights" },
  },
  {
    id: 2,
    tag: "Session Replay",
    title: "Every session, captured automatically",
    description:
      "Every period of active app engagement is recorded as a session — with category, duration, start time, and device identifier. No manual instrumentation needed from your team.",
    bullets: [
      "Session duration captured in milliseconds",
      "UTC session start time for time-of-day analysis",
      "Fully anonymised device and app identifiers",
    ],
    href: "/products/session-replay",
    accent: "#F5F3FF",
    accentStrong: "#6D28D9",
    accentLight: "#C4B5FD",
    tagColor: "#5B21B6",
    tagBg: "#EDE9FE",
    stat: { value: "60%", label: "less debugging time" },
  },
  {
    id: 3,
    tag: "Feature Flags",
    title: "Control feature rollouts",
    description:
      "Ship confidently with gradual rollouts, A/B tests, and instant kill-switches. Separate deployment from release and give your team the power to move fast safely.",
    bullets: [
      "Target by user, cohort, or percentage",
      "Multi-variate experiments with statistics",
      "SDK for web, mobile, and server-side",
    ],
    href: "/products/features",
    accent: "#FFF7ED",
    accentStrong: "#C2410C",
    accentLight: "#FED7AA",
    tagColor: "#9A3412",
    tagBg: "#FFEDD5",
    stat: { value: "5min", label: "avg rollout time" },
  },
  {
    id: 4,
    tag: "Customer Data Platform",
    title: "Unify behaviour data across all your apps",
    description:
      "Break down app silos and build a single behavioural view. Sync session data from multiple integrated applications into one place under a single API key.",
    bullets: [
      "Single API key works across multiple integrated applications",
      "Real-time session data synced to your dashboard automatically",
      "Audience behaviour unified by anonymised device identifier",
    ],
    href: "/products/cdp",
    accent: "#EFF6FF",
    accentStrong: "#1D4ED8",
    accentLight: "#BFDBFE",
    tagColor: "#1E40AF",
    tagBg: "#DBEAFE",
    stat: { value: "200+", label: "native integrations" },
  },
  {
    id: 5,
    tag: "Warehouse Native",
    title: "Query your data your way",
    description:
      "Access all session data programmatically through the Cognera REST API. Filter by category, date range, and device. No extra pipelines.",
    bullets: [
      "Standard JSON responses with pagination for large datasets",
      "Filter by category, date range, or device identifier",
      "Webhook support for real-time delivery to your own systems",
    ],
    href: "/products/warehouse",
    accent: "#F0FDF4",
    accentStrong: "#15803D",
    accentLight: "#86EFAC",
    tagColor: "#166534",
    tagBg: "#DCFCE7",
    stat: { value: "<10ms", label: "query latency" },
  },
];

const GLOBAL_STYLES = `
  @keyframes barGrow { from{transform:scaleY(0);opacity:0} to{transform:scaleY(1);opacity:1} }
  @keyframes fadeInUp { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)} }
  @keyframes fadeInDown { from{opacity:0;transform:translateY(-10px)} to{opacity:1;transform:translateY(0)} }
  @keyframes countUp { from{opacity:0;transform:translateY(5px)} to{opacity:1;transform:translateY(0)} }
  @keyframes pulseRing { 0%{transform:scale(0.9);opacity:0.5} 50%{transform:scale(1.08);opacity:1} 100%{transform:scale(0.9);opacity:0.5} }
  @keyframes dotBounce { 0%,100%{opacity:0.3} 50%{opacity:1} }
  @keyframes cardFadeOut { 0%{opacity:1;transform:translateY(0) scale(1)} 100%{opacity:0;transform:translateY(-12px) scale(0.98)} }
  @keyframes overlayExpand { 0%{opacity:0} 100%{opacity:1} }
  @keyframes overlayFadeOut { 0%{opacity:1} 100%{opacity:0} }
  @keyframes iconBoxIn { 0%{transform:scale(0.6) rotate(-8deg);opacity:0} 60%{transform:scale(1.06) rotate(2deg);opacity:1} 100%{transform:scale(1) rotate(0deg);opacity:1} }
  @keyframes orbitExpand { 0%{transform:scale(0);opacity:0} 50%{opacity:0.7} 100%{transform:scale(1);opacity:0.35} }
  @keyframes labelRiseIn { 0%{transform:translateY(14px);opacity:0} 100%{transform:translateY(0);opacity:1} }
  @keyframes ringRotate { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
  @keyframes ringRotateRev { from{transform:rotate(0deg)} to{transform:rotate(-360deg)} }
  @keyframes blobDrift { 0%{transform:translate(0,0) scale(1)} 33%{transform:translate(10px,-8px) scale(1.04)} 66%{transform:translate(-6px,6px) scale(0.97)} 100%{transform:translate(0,0) scale(1)} }
  @keyframes stRowFlash { 0%{background:rgba(20,184,166,0.1)} 100%{background:transparent} }
  @keyframes sendPulse { 0%{transform:scale(1);opacity:0.8} 100%{transform:scale(2.8);opacity:0} }
  @keyframes typeIn { from{opacity:0;transform:translateY(4px)} to{opacity:1;transform:translateY(0)} }
  @keyframes headingReveal { from{opacity:0;transform:translateY(24px) skewY(1deg)} to{opacity:1;transform:translateY(0) skewY(0deg)} }
  @keyframes eyebrowSlide { from{opacity:0;transform:translateX(-16px)} to{opacity:1;transform:translateX(0)} }
  @keyframes statCountIn { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }
  @keyframes shimmer { 0%{background-position:200% center} 100%{background-position:-200% center} }
  @keyframes glassShimmer { 0%{transform:translateX(-100%) skewX(-12deg)} 100%{transform:translateX(220%) skewX(-12deg)} }
  .visual-panel { transition: box-shadow 0.28s cubic-bezier(0.25,0.46,0.45,0.94), transform 0.28s cubic-bezier(0.25,0.46,0.45,0.94); }
  .visual-panel:hover { box-shadow:0 28px 64px rgba(0,0,0,0.13),0 6px 20px rgba(0,0,0,0.07)!important; transform:translateY(-5px) scale(1.012)!important; }
  .text-panel { transition: box-shadow 0.28s cubic-bezier(0.25,0.46,0.45,0.94), transform 0.28s cubic-bezier(0.25,0.46,0.45,0.94), border-color 0.22s ease; }
  .text-panel:hover { transform:translateY(-5px) scale(1.008)!important; }
  .cta-btn { transition: all 0.18s cubic-bezier(0.25,0.46,0.45,0.94); }
  .cta-btn:hover { transform:translateY(-2px); box-shadow:0 6px 20px rgba(0,0,0,0.13); }
  .cta-btn:active { transform:translateY(0) scale(0.97); transition-duration:0.08s; }
  .hub-transitioning .visual-panel, .hub-transitioning .text-panel { pointer-events:none!important; }
  .hub-transitioning .visual-panel:hover, .hub-transitioning .text-panel:hover { transform:none!important; box-shadow:none!important; }
  .hub-transitioning a, .hub-transitioning button { pointer-events:none!important; }
  .reveal-left { opacity:0; transform:translateX(-36px) rotateY(4deg); transition:opacity 0.5s cubic-bezier(0.25,0.46,0.45,0.94),transform 0.5s cubic-bezier(0.25,0.46,0.45,0.94); transform-style:preserve-3d; }
  .reveal-left.visible { opacity:1; transform:translateX(0) rotateY(0deg); }
  .reveal-right { opacity:0; transform:translateX(36px) rotateY(-4deg); transition:opacity 0.5s cubic-bezier(0.25,0.46,0.45,0.94),transform 0.5s cubic-bezier(0.25,0.46,0.45,0.94); transform-style:preserve-3d; }
  .reveal-right.visible { opacity:1; transform:translateX(0) rotateY(0deg); }
  .reveal-up { opacity:0; transform:translateY(28px); transition:opacity 0.45s cubic-bezier(0.25,0.46,0.45,0.94),transform 0.45s cubic-bezier(0.25,0.46,0.45,0.94); }
  .reveal-up.visible { opacity:1; transform:translateY(0); }
  .bar-item { transform-origin:bottom; animation:barGrow 0.38s cubic-bezier(0.25,0.46,0.45,0.94) both; }
  .stat-value { animation:countUp 0.3s ease both; }
  .st-row-flash { animation:stRowFlash 0.7s ease forwards; }
  .st-bar-glow { animation:stGlow 2s ease-in-out infinite; }
  .heading-line-1 { animation: headingReveal 0.7s cubic-bezier(0.16,1,0.3,1) 0.1s both; }
  .heading-line-2 { animation: headingReveal 0.7s cubic-bezier(0.16,1,0.3,1) 0.22s both; }
  .eyebrow-anim { animation: eyebrowSlide 0.55s cubic-bezier(0.16,1,0.3,1) 0s both; }
  .subheading-anim { animation: headingReveal 0.6s cubic-bezier(0.16,1,0.3,1) 0.38s both; }
  .stat-anim-0 { animation: statCountIn 0.5s cubic-bezier(0.16,1,0.3,1) 0.45s both; }
  .stat-anim-1 { animation: statCountIn 0.5s cubic-bezier(0.16,1,0.3,1) 0.55s both; }
  .stat-anim-2 { animation: statCountIn 0.5s cubic-bezier(0.16,1,0.3,1) 0.65s both; }
  .gradient-text {
    background: linear-gradient(135deg, #0D9488 0%, #0ea5e9 40%, #6366f1 80%, #0D9488 100%);
    background-size: 200% auto;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    animation: shimmer 4s linear infinite;
  }
  .glass-shimmer-line {
    position: absolute;
    inset: 0;
    overflow: hidden;
    border-radius: inherit;
    pointer-events: none;
    z-index: 0;
  }
  .glass-shimmer-line::after {
    content: '';
    position: absolute;
    top: -60%;
    left: 0;
    width: 40%;
    height: 220%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent);
    animation: glassShimmer 4s ease-in-out infinite;
  }
`;

interface Product {
  id: number; tag: string; title: string; description: string; bullets: string[];
  href: string; accent: string; accentStrong: string; accentLight: string;
  tagColor: string; tagBg: string; stat: { value: string; label: string };
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
function useFonts() {
  useEffect(() => {
    if (document.getElementById("ph-fonts")) return;
    const link = document.createElement("link");
    link.id = "ph-fonts"; link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Fraunces:opsz,wght@9..144,600;9..144,700;9..144,800&display=swap";
    document.head.appendChild(link);
  }, []);
}

function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal-left, .reveal-right, .reveal-up");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target as HTMLElement;
          setTimeout(() => el.classList.add("visible"), parseInt(el.dataset.delay || "0"));
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

// ─── Icons ────────────────────────────────────────────────────────────────────
const AnalyticsIcon = ({ color, size = 32 }: { color: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
    <rect x="10" y="46" width="10" height="20" rx="1.5" stroke={color} strokeWidth="2.2" fill="none"/>
    <rect x="24" y="36" width="10" height="30" rx="1.5" stroke={color} strokeWidth="2.2" fill="none"/>
    <rect x="38" y="26" width="10" height="40" rx="1.5" stroke={color} strokeWidth="2.2" fill="none"/>
    <path d="M12 44 L28 32 L42 22 L56 12" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    <path d="M50 10 L56 12 L54 18" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    <circle cx="58" cy="60" r="10" stroke={color} strokeWidth="2.2" fill="none"/>
    <line x1="65" y1="67" x2="72" y2="74" stroke={color} strokeWidth="2.8" strokeLinecap="round"/>
  </svg>
);
const SessionReplayIcon = ({ color, size = 32 }: { color: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
    <circle cx="40" cy="22" r="14" stroke={color} strokeWidth="2.2" fill="none"/>
    <path d="M36 17 L47 22 L36 27 Z" fill={color}/>
    <line x1="10" y1="44" x2="70" y2="44" stroke={color} strokeWidth="2.2" strokeLinecap="round"/>
    <circle cx="28" cy="44" r="4.5" fill="white" stroke={color} strokeWidth="2.2"/>
    <line x1="10" y1="56" x2="70" y2="56" stroke={color} strokeWidth="2.2" strokeLinecap="round"/>
    <circle cx="50" cy="56" r="4.5" fill="white" stroke={color} strokeWidth="2.2"/>
    <line x1="10" y1="68" x2="70" y2="68" stroke={color} strokeWidth="2.2" strokeLinecap="round"/>
    <circle cx="36" cy="68" r="4.5" fill="white" stroke={color} strokeWidth="2.2"/>
  </svg>
);
const FeatureFlagsIcon = ({ color, size = 32 }: { color: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
    <rect x="8" y="30" width="30" height="16" rx="8" stroke={color} strokeWidth="2.2" fill="none"/>
    <circle cx="20" cy="38" r="5.5" fill={color}/>
    <path d="M54 10 C46 10 42 16 42 21 C42 26 46 29 48 31 L48 35 L60 35 L60 31 C62 29 66 26 66 21 C66 16 62 10 54 10 Z" stroke={color} strokeWidth="2.2" fill="none"/>
    <line x1="49" y1="38" x2="59" y2="38" stroke={color} strokeWidth="2.2" strokeLinecap="round"/>
    <path d="M18 50 L18 72 L27 66 L36 72 L36 50 Z" stroke={color} strokeWidth="2.2" strokeLinejoin="round" fill="none"/>
  </svg>
);
const CDPIcon = ({ color, size = 32 }: { color: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
    <circle cx="40" cy="8" r="4" stroke={color} strokeWidth="2" fill="none"/>
    <circle cx="62" cy="16" r="4" stroke={color} strokeWidth="2" fill="none"/>
    <circle cx="72" cy="38" r="4" stroke={color} strokeWidth="2" fill="none"/>
    <circle cx="62" cy="60" r="4" stroke={color} strokeWidth="2" fill="none"/>
    <circle cx="40" cy="68" r="4" stroke={color} strokeWidth="2" fill="none"/>
    <circle cx="18" cy="60" r="4" stroke={color} strokeWidth="2" fill="none"/>
    <circle cx="8" cy="38" r="4" stroke={color} strokeWidth="2" fill="none"/>
    <circle cx="18" cy="16" r="4" stroke={color} strokeWidth="2" fill="none"/>
    <circle cx="40" cy="32" r="6" stroke={color} strokeWidth="2.2" fill="none"/>
    <path d="M28 54 C28 46 34 42 40 42 C46 42 52 46 52 54" stroke={color} strokeWidth="2.2" strokeLinecap="round" fill="none"/>
  </svg>
);
const WarehouseIcon = ({ color, size = 32 }: { color: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
    <path d="M8 34 L40 10 L72 34 L72 72 L8 72 Z" stroke={color} strokeWidth="2.2" strokeLinejoin="round" fill="none"/>
    <path d="M26 72 L26 52 Q26 44 34 44 L46 44 Q54 44 54 52 L54 72" stroke={color} strokeWidth="2.2" strokeLinejoin="round" fill="none"/>
    <ellipse cx="40" cy="50" rx="8" ry="3" stroke={color} strokeWidth="2" fill="none"/>
    <ellipse cx="40" cy="58" rx="8" ry="3" stroke={color} strokeWidth="2" fill="none"/>
    <line x1="32" y1="50" x2="32" y2="58" stroke={color} strokeWidth="2"/>
    <line x1="48" y1="50" x2="48" y2="58" stroke={color} strokeWidth="2"/>
  </svg>
);

type IconFn = (color: string, size?: number) => React.ReactElement;
const PRODUCT_ICONS: Record<string, IconFn> = {
  Analytics: (c, s) => <AnalyticsIcon color={c} size={s} />,
  "Session Replay": (c, s) => <SessionReplayIcon color={c} size={s} />,
  "Feature Flags": (c, s) => <FeatureFlagsIcon color={c} size={s} />,
  "Customer Data Platform": (c, s) => <CDPIcon color={c} size={s} />,
  "Warehouse Native": (c, s) => <WarehouseIcon color={c} size={s} />,
};

// ─── Visual Components ────────────────────────────────────────────────────────
const ST_CATS = [
  { code: "ENT", base: 134, v: 18 },
  { code: "COM", base: 63,  v: 12 },
  { code: "SOC", base: 47,  v: 10 },
  { code: "PRD", base: 91,  v: 15 },
  { code: "GAM", base: 28,  v: 8  },
];
function fmtMin(m: number) { return `${Math.floor(m/60)}h ${String(m%60).padStart(2,"0")}m`; }

const AnalyticsVisual: React.FC<{ color: string; accent: string; accentLight: string }> = () => {
  const TEAL = "#14B8A6";
  const [mins, setMins] = useState(() => ST_CATS.map(c => c.base));
  const [flash, setFlash] = useState<number|null>(null);
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => {
      const i = Math.floor(Math.random() * ST_CATS.length);
      setMins(p => { const n=[...p]; n[i]=Math.max(5,Math.round(ST_CATS[i].base+(Math.random()-0.5)*2*ST_CATS[i].v)); return n; });
      setFlash(i); setTick(t=>t+1);
      setTimeout(()=>setFlash(null),700);
    }, 2000);
    return () => clearInterval(id);
  }, []);
  const mx = Math.max(...mins);
  return (
    <div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",gap:"8px",background:"#080E0D",borderRadius:"14px",padding:"14px 12px",position:"relative",overflow:"hidden"}}>
      <div style={{position:"absolute",inset:0,borderRadius:"14px",backgroundImage:"linear-gradient(rgba(20,184,166,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(20,184,166,0.04) 1px,transparent 1px)",backgroundSize:"24px 24px",pointerEvents:"none"}}/>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",position:"relative",zIndex:1}}>
        <div style={{display:"flex",alignItems:"center",gap:"6px"}}>
          <div style={{width:"6px",height:"6px",borderRadius:"1px",background:TEAL}}/>
          <span style={{fontSize:"9px",fontWeight:700,color:TEAL,letterSpacing:"0.1em",textTransform:"uppercase"}}>15 categories tracked</span>
        </div>
        <span style={{fontSize:"8px",color:"#374151",fontWeight:600,letterSpacing:"0.06em",fontFamily:"monospace"}}>LIVE</span>
      </div>
      <div style={{height:"1px",background:`linear-gradient(90deg,${TEAL}44,transparent)`,flexShrink:0,position:"relative",zIndex:1}}/>
      <div style={{display:"flex",flexDirection:"column",gap:"6px",flex:1,position:"relative",zIndex:1}}>
        {ST_CATS.map((cat,i) => {
          const pct=(mins[i]/mx)*100, isTop=mins[i]===mx, dur=fmtMin(mins[i]);
          return (
            <div key={cat.code} className={flash===i?"st-row-flash":""} style={{display:"flex",alignItems:"center",gap:"8px",padding:"4px 6px",borderRadius:"6px"}}>
              <span style={{width:"30px",fontSize:"10px",fontWeight:800,color:isTop?TEAL:"#4B5563",letterSpacing:"0.06em",fontFamily:"monospace",flexShrink:0,transition:"color 0.4s"}}>{cat.code}</span>
              <div style={{flex:1,height:"18px",background:"#0F1A18",borderRadius:"5px",overflow:"hidden",border:`1px solid ${isTop?TEAL+"50":"#1F2937"}`,position:"relative",transition:"border-color 0.4s"}}>
                <div className={isTop?"st-bar-glow":""} style={{position:"absolute",left:0,top:0,bottom:0,width:`${pct}%`,background:isTop?`linear-gradient(90deg,#134E4A,${TEAL}CC)`:"linear-gradient(90deg,#1F2937,#374151)",borderRadius:"5px",transition:"width 0.9s cubic-bezier(0.25,0.46,0.45,0.94)",display:"flex",alignItems:"center",justifyContent:"flex-end",paddingRight:"6px"}}>
                  {pct>28&&<span style={{fontSize:"8px",fontWeight:700,color:isTop?"#fff":"#9CA3AF",fontFamily:"monospace",whiteSpace:"nowrap"}}>{dur}</span>}
                </div>
                {pct<=28&&<span style={{position:"absolute",left:`${pct}%`,top:"50%",transform:"translateY(-50%)",marginLeft:"5px",fontSize:"8px",fontWeight:700,color:"#4B5563",fontFamily:"monospace",whiteSpace:"nowrap"}}>{dur}</span>}
              </div>
            </div>
          );
        })}
      </div>
      <div style={{display:"flex",alignItems:"center",gap:"6px",position:"relative",zIndex:1,paddingTop:"4px",borderTop:"1px solid #111918"}}>
        <div style={{width:"4px",height:"4px",borderRadius:"1px",background:TEAL,opacity:0.5}}/>
        <span style={{fontSize:"8px",color:"#374151",fontWeight:600,letterSpacing:"0.06em",fontFamily:"monospace"}}>SESSION DATA STREAMING</span>
        <div style={{flex:1,height:"1px",background:"linear-gradient(90deg,#1F2937,transparent)"}}/>
        <span style={{fontSize:"8px",color:"#374151",fontFamily:"monospace"}}>&#8635; {tick}</span>
      </div>
    </div>
  );
};

const SR_PREFIXES = ["ENT","COM","SOC","PRD","GAM"];
const SR_CODES = ["a3kx","b7mz","c1qr","d9vn","e4pt","f2yw","g6ls","h8dk","j5rw","k0ft"];
const SR_COLORS: Record<string,string> = {ENT:"#14B8A6",COM:"#8B5CF6",SOC:"#3B82F6",PRD:"#F59E0B",GAM:"#EC4899"};

function makeEntry(key: number) {
  const prefix = SR_PREFIXES[Math.floor(Math.random()*SR_PREFIXES.length)];
  const code = SR_CODES[Math.floor(Math.random()*SR_CODES.length)];
  const dm = Math.floor(Math.random()*45)+1, ds = Math.floor(Math.random()*60);
  const h = Math.floor(Math.random()*24), m = Math.floor(Math.random()*60);
  return { key, appCode:`${prefix}-${code}`, prefix, duration:`${String(dm).padStart(2,"0")}m ${String(ds).padStart(2,"0")}s`, utc:`${String(h).padStart(2,"0")}:${String(m).padStart(2,"0")} UTC` };
}

const SessionReplayVisual: React.FC<{ color: string; accentLight: string }> = () => {
  const MAX = 6;
  const kRef = useRef(100);
  const [entries, setEntries] = useState(() => Array.from({length:MAX},(_,i)=>makeEntry(i)));
  useEffect(() => {
    const id = setInterval(() => { kRef.current+=1; setEntries(p=>[makeEntry(kRef.current),...p.slice(0,MAX-1)]); }, 1800);
    return () => clearInterval(id);
  }, []);
  return (
    <div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",background:"rgba(248,250,252,0.95)",backdropFilter:"blur(12px)",borderRadius:"14px",border:"1px solid rgba(203,213,225,0.6)",overflow:"hidden"}}>
      <div style={{padding:"10px 14px",borderBottom:"1px solid rgba(203,213,225,0.5)",display:"flex",alignItems:"center",justifyContent:"space-between",flexShrink:0}}>
        <div style={{display:"flex",alignItems:"center",gap:"7px"}}>
          <div style={{width:"7px",height:"7px",borderRadius:"2px",background:"#14B8A6"}}/>
          <span style={{fontSize:"9px",fontWeight:700,color:"#64748B",letterSpacing:"0.12em",textTransform:"uppercase",fontFamily:"monospace"}}>Live Session Feed</span>
        </div>
        <div style={{display:"flex",gap:"6px"}}>
          {["ENT","COM","SOC"].map(k=><span key={k} style={{fontSize:"8px",fontWeight:700,color:SR_COLORS[k],fontFamily:"monospace"}}>{k}</span>)}
        </div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 80px 80px",padding:"5px 14px",borderBottom:"1px solid rgba(203,213,225,0.4)",flexShrink:0}}>
        {["APP CODE","DURATION","UTC"].map(h=><span key={h} style={{fontSize:"7.5px",fontWeight:700,color:"#94A3B8",letterSpacing:"0.1em",textTransform:"uppercase",fontFamily:"monospace"}}>{h}</span>)}
      </div>
      <div style={{flex:1,overflow:"hidden",display:"flex",flexDirection:"column",padding:"4px 0"}}>
        {entries.map((e,idx)=>(
          <div key={e.key} style={{display:"grid",gridTemplateColumns:"1fr 80px 80px",padding:"5px 14px",borderBottom:"1px solid rgba(203,213,225,0.2)",animation:idx===0?"fadeInDown 0.35s ease both":"none",opacity:Math.max(0.15,1-idx*0.15),transition:"opacity 0.4s"}}>
            <span style={{fontSize:"10.5px",fontWeight:700,color:SR_COLORS[e.prefix]||"#64748B",fontFamily:"monospace",letterSpacing:"0.04em"}}>{e.appCode}</span>
            <span style={{fontSize:"10px",color:"#475569",fontFamily:"monospace"}}>{e.duration}</span>
            <span style={{fontSize:"9.5px",color:"#94A3B8",fontFamily:"monospace"}}>{e.utc}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const PIPELINE_STAGES = ["Build","Test","Canary","Rollout","Live"];
const FeatureFlagsVisual: React.FC<{ color: string; accentLight: string }> = ({ color, accentLight }) => {
  const [activeStage, setActiveStage] = useState(0);
  const [stageStatus, setStageStatus] = useState<("done"|"active"|"idle")[]>(["active","idle","idle","idle","idle"]);
  const [pct, setPct] = useState(0);
  const [flags, setFlags] = useState([
    { label:"dark-mode-v2", pct:100, fc:"#10b981" },
    { label:"new-checkout",  pct:25,  fc:color },
    { label:"ai-search",     pct:5,   fc:"#f59e0b" },
  ]);
  useEffect(() => {
    const t = setInterval(() => {
      setPct(p => {
        if (p>=100) {
          setActiveStage(s=>{ const n=(s+1)%PIPELINE_STAGES.length; setStageStatus(prev=>prev.map((_,i)=>i<n?"done":i===n?"active":"idle")); return n; });
          return 0;
        }
        return p+2.5;
      });
    },60);
    const ft = setInterval(()=>setFlags(prev=>prev.map(f=>({...f,pct:f.pct>=100?f.pct:Math.min(100,f.pct+(Math.random()>0.6?1:0))}))),800);
    return ()=>{ clearInterval(t); clearInterval(ft); };
  },[]);
  return (
    <div style={{display:"flex",flexDirection:"column",gap:"10px",height:"100%"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <span style={{fontSize:"9px",fontWeight:700,color,letterSpacing:"0.08em",textTransform:"uppercase"}}>Deployment pipeline</span>
        <span style={{fontSize:"8px",background:"#10b98118",color:"#059669",borderRadius:"6px",padding:"2px 8px",fontWeight:700}}>Deploying</span>
      </div>
      <div style={{background:"#ffffff",borderRadius:"10px",border:`1px solid ${accentLight}99`,padding:"12px 14px"}}>
        <div style={{display:"flex",alignItems:"center"}}>
          {PIPELINE_STAGES.map((stage,i)=>{
            const status=stageStatus[i];
            return (
              <React.Fragment key={stage}>
                <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:"4px",flex:"0 0 auto"}}>
                  <div style={{width:"26px",height:"26px",borderRadius:"50%",background:status==="done"?color:status==="active"?`${color}22`:"#f3f4f6",border:`2px solid ${status==="idle"?"#e5e7eb":color}`,display:"flex",alignItems:"center",justifyContent:"center",transition:"all 0.35s ease"}}>
                    {status==="done"?<svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6L4.5 8.5L10 3" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    :status==="active"?<div style={{width:"6px",height:"6px",borderRadius:"50%",background:color,animation:"pulseRing 1s ease-in-out infinite"}}/>
                    :<div style={{width:"6px",height:"6px",borderRadius:"50%",background:"#d1d5db"}}/>}
                  </div>
                  <span style={{fontSize:"8px",fontWeight:600,color:status==="idle"?"#9ca3af":color,whiteSpace:"nowrap"}}>{stage}</span>
                </div>
                {i<PIPELINE_STAGES.length-1&&<div style={{flex:1,height:"2px",background:stageStatus[i]==="done"?color:"#e5e7eb",transition:"background 0.4s ease",margin:"0 2px 12px"}}/>}
              </React.Fragment>
            );
          })}
        </div>
        <div style={{marginTop:"8px"}}>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:"3px"}}>
            <span style={{fontSize:"8px",color:"#9ca3af",fontWeight:600}}>{PIPELINE_STAGES[activeStage]}</span>
            <span style={{fontSize:"8px",color,fontWeight:700}}>{Math.round(pct)}%</span>
          </div>
          <div style={{height:"3px",background:`${color}18`,borderRadius:"2px",overflow:"hidden"}}>
            <div style={{height:"100%",background:color,borderRadius:"2px",width:`${pct}%`,transition:"width 0.06s linear"}}/>
          </div>
        </div>
      </div>
      <div style={{background:"#ffffff",borderRadius:"10px",border:`1px solid ${accentLight}99`,padding:"10px 12px",flex:1}}>
        <div style={{fontSize:"8px",color:"#9ca3af",fontWeight:700,textTransform:"uppercase",marginBottom:"8px"}}>Active flags</div>
        <div style={{display:"flex",flexDirection:"column",gap:"8px"}}>
          {flags.map((f,i)=>(
            <div key={i}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:"3px"}}>
                <span style={{fontSize:"10px",fontWeight:600,color:"#374151",fontFamily:"monospace"}}>{f.label}</span>
                <span style={{fontSize:"10px",fontWeight:700,color:f.fc}}>{Math.round(f.pct)}%</span>
              </div>
              <div style={{height:"4px",background:"#f3f4f6",borderRadius:"2px",overflow:"hidden"}}>
                <div style={{height:"100%",background:f.fc,borderRadius:"2px",width:`${f.pct}%`,transition:"width 0.6s ease"}}/>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

interface FlowDot { id: number; srcIdx: number; progress: number; }
const CDPVisual: React.FC<{ color: string; accentLight: string }> = () => {
  const TEAL="#14B8A6", PURPLE="#7C3AED";
  const dotKey = useRef(0);
  const [dots, setDots] = useState<FlowDot[]>([]);
  const [count, setCount] = useState(1247);
  const [catDurs, setCatDurs] = useState(["4h 12m","2h 38m","1h 54m"]);
  const W=340, H=200;
  const sources=[{x:28,y:55},{x:28,y:100},{x:28,y:145}];
  const hub={x:168,y:100};
  const dashX=250;

  useEffect(()=>{
    const spawn=setInterval(()=>{ dotKey.current+=1; setDots(p=>[...p.filter(d=>d.progress<1.05),{id:dotKey.current,srcIdx:Math.floor(Math.random()*3),progress:0}]); },500);
    const move=setInterval(()=>setDots(p=>p.map(d=>({...d,progress:d.progress+0.04})).filter(d=>d.progress<=1.1)),30);
    const update=setInterval(()=>{
      setCount(c=>c+Math.floor(Math.random()*3));
      setCatDurs(p=>{ const n=[...p],i=Math.floor(Math.random()*3),hr=[4,2,1][i],mn=Math.floor(Math.random()*59); n[i]=`${hr}h ${String(mn).padStart(2,"0")}m`; return n; });
    },2000);
    return ()=>{ clearInterval(spawn); clearInterval(move); clearInterval(update); };
  },[]);

  const CAT_C=[TEAL,PURPLE,"#3B82F6"];
  const CAT_L=["ENT","COM","SOC"];

  return (
    <div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",background:"#FAFFFE",borderRadius:"14px",padding:"12px"}}>
      <div style={{fontSize:"9px",fontWeight:700,color:PURPLE,letterSpacing:"0.08em",textTransform:"uppercase",marginBottom:"6px"}}>Data flow live</div>
      <div style={{flex:1,position:"relative"}}>
        <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`} style={{display:"block",overflow:"visible"}}>
          <defs>
            <radialGradient id="hubGradCDP2" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={PURPLE} stopOpacity="0.9"/>
              <stop offset="100%" stopColor={TEAL} stopOpacity="0.7"/>
            </radialGradient>
          </defs>
          {sources.map((s,i)=>(
            <line key={i} x1={s.x+20} y1={s.y} x2={hub.x-22} y2={hub.y} stroke={`${PURPLE}25`} strokeWidth="1.5" strokeDasharray="4 4"/>
          ))}
          <line x1={hub.x+22} y1={hub.y} x2={dashX} y2={hub.y} stroke={`${TEAL}40`} strokeWidth="1.5" strokeDasharray="4 4"/>
          {dots.map(dot=>{
            const s=sources[dot.srcIdx], p=Math.min(dot.progress,1);
            const px=s.x+20+(hub.x-22-(s.x+20))*p, py=s.y+(hub.y-s.y)*p;
            const alpha=Math.min(1,Math.min(p,(1-p+0.05)*5));
            if(dot.progress>1) return null;
            return <circle key={dot.id} cx={px} cy={py} r="3" fill={dot.srcIdx===0?TEAL:dot.srcIdx===1?PURPLE:"#3B82F6"} opacity={alpha}/>;
          })}
          {dots.filter(d=>d.progress>0.5&&d.progress<1.5).map(dot=>{
            const p2=Math.min((dot.progress-0.5)*2,1);
            const px=(hub.x+22)+(dashX-(hub.x+22))*p2;
            if(p2>=1) return null;
            return <circle key={`o${dot.id}`} cx={px} cy={hub.y} r="3" fill={TEAL} opacity={Math.max(0,1-p2)}/>;
          })}
          {sources.map((s,i)=>(
            <g key={i}>
              <rect x={s.x-20} y={s.y-13} width="40" height="26" rx="7" fill={`${PURPLE}10`} stroke={`${PURPLE}40`} strokeWidth="1.2"/>
              <text x={s.x} y={s.y+4} textAnchor="middle" fill={PURPLE} fontSize="9" fontWeight="700" fontFamily="Plus Jakarta Sans,sans-serif">App {i+1}</text>
            </g>
          ))}
          <circle cx={hub.x} cy={hub.y} r="22" fill="url(#hubGradCDP2)"/>
          <circle cx={hub.x} cy={hub.y} r="26" fill="none" stroke={`${PURPLE}30`} strokeWidth="1.5"/>
          <text x={hub.x} y={hub.y-4} textAnchor="middle" fill="white" fontSize="7.5" fontWeight="700" fontFamily="Plus Jakarta Sans,sans-serif">Cognera</text>
          <text x={hub.x} y={hub.y+7} textAnchor="middle" fill="white" fontSize="7" fontWeight="600" fontFamily="Plus Jakarta Sans,sans-serif">SDK</text>
          <rect x={dashX} y={hub.y-50} width="84" height="100" rx="10" fill="white" stroke={`${TEAL}50`} strokeWidth="1.2"/>
          <text x={dashX+42} y={hub.y-32} textAnchor="middle" fill="#374151" fontSize="7" fontWeight="700" fontFamily="Plus Jakarta Sans,sans-serif" letterSpacing="0.05em">SESSIONS</text>
          <text x={dashX+42} y={hub.y-16} textAnchor="middle" fill={TEAL} fontSize="13" fontWeight="800" fontFamily="Plus Jakarta Sans,sans-serif">{count.toLocaleString()}</text>
          <text x={dashX+42} y={hub.y-4} textAnchor="middle" fill="#9CA3AF" fontSize="6.5" fontFamily="Plus Jakarta Sans,sans-serif">unified</text>
          {CAT_L.map((cat,i)=>(
            <g key={cat}>
              <text x={dashX+8} y={hub.y+18+i*16} fill={CAT_C[i]} fontSize="8" fontWeight="700" fontFamily="monospace">{cat}</text>
              <text x={dashX+76} y={hub.y+18+i*16} textAnchor="end" fill="#6B7280" fontSize="8" fontFamily="monospace">{catDurs[i]}</text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
};

const WH_LINES = [
  { k:"category",         v:'"ENT"' },
  { k:"total_screentime", v:'"4h 32m"' },
  { k:"session_count",    v:"143" },
  { k:"peak_hour",        v:'"21:00 UTC"' },
];
const WarehouseVisual: React.FC<{ color: string; accentLight: string }> = () => {
  const TEAL="#14B8A6";
  const [vis, setVis] = useState(0);
  const [pulsing, setPulsing] = useState(false);
  const [pk, setPk] = useState(0);
  useEffect(()=>{
    const cycle=()=>{
      setVis(0); setPulsing(true); setPk(k=>k+1);
      setTimeout(()=>setPulsing(false),600);
      let i=0;
      const t=setInterval(()=>{ i+=1; setVis(i); if(i>=WH_LINES.length){ clearInterval(t); setTimeout(cycle,2800); } },420);
    };
    const first=setTimeout(cycle,400);
    return ()=>clearTimeout(first);
  },[]);
  return (
    <div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",gap:"8px",background:"#0D1117",borderRadius:"14px",padding:"12px",overflow:"hidden"}}>
      <div style={{fontSize:"9px",fontWeight:700,color:TEAL,letterSpacing:"0.1em",textTransform:"uppercase",marginBottom:"2px"}}>API Console</div>
      <div style={{display:"flex",gap:"8px",flex:1}}>
        <div style={{flex:1,background:"#161B22",borderRadius:"10px",border:"1px solid #21262D",padding:"10px",display:"flex",flexDirection:"column",gap:"6px",position:"relative"}}>
          <div style={{fontSize:"8px",color:"#58A6FF",fontWeight:700,letterSpacing:"0.08em",textTransform:"uppercase",marginBottom:"4px",fontFamily:"monospace"}}>Request</div>
          <div style={{display:"flex",alignItems:"center",gap:"6px"}}>
            <span style={{fontSize:"9px",fontWeight:800,color:"#3FB950",fontFamily:"monospace"}}>GET</span>
            <span style={{fontSize:"9px",color:"#C9D1D9",fontFamily:"monospace"}}>/sessions</span>
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:"3px",paddingLeft:"4px",borderLeft:`2px solid ${TEAL}40`}}>
            <div style={{display:"flex",gap:"4px"}}>
              <span style={{fontSize:"9px",color:"#79C0FF",fontFamily:"monospace"}}>category</span>
              <span style={{fontSize:"9px",color:"#A5D6FF",fontFamily:"monospace"}}>ENT</span>
            </div>
            <div style={{display:"flex",gap:"4px"}}>
              <span style={{fontSize:"9px",color:"#79C0FF",fontFamily:"monospace"}}>date</span>
              <span style={{fontSize:"9px",color:"#A5D6FF",fontFamily:"monospace"}}>2026-04-19</span>
            </div>
          </div>
          <div style={{marginTop:"auto",display:"flex",alignItems:"center",gap:"6px"}}>
            <div style={{width:"8px",height:"8px",borderRadius:"50%",background:TEAL,position:"relative",flexShrink:0}}>
              {pulsing&&<div key={pk} style={{position:"absolute",inset:"-4px",borderRadius:"50%",border:`2px solid ${TEAL}`,animation:"sendPulse 0.6s ease forwards"}}/>}
            </div>
            <span style={{fontSize:"8px",color:TEAL,fontWeight:700,fontFamily:"monospace",letterSpacing:"0.06em"}}>SEND</span>
          </div>
        </div>
        <div style={{flex:1,background:"#161B22",borderRadius:"10px",border:"1px solid #21262D",padding:"10px",display:"flex",flexDirection:"column",overflow:"hidden"}}>
          <div style={{fontSize:"8px",color:"#3FB950",fontWeight:700,letterSpacing:"0.08em",textTransform:"uppercase",marginBottom:"6px",fontFamily:"monospace"}}>Response</div>
          <div style={{fontSize:"9px",color:"#C9D1D9",fontFamily:"monospace",marginBottom:"4px"}}>{`{`}</div>
          <div style={{display:"flex",flexDirection:"column",gap:"3px",paddingLeft:"8px",flex:1}}>
            {WH_LINES.map((line,i)=>(
              <div key={i} style={{display:vis>i?"flex":"none",gap:"4px",animation:vis===i+1?"typeIn 0.25s ease both":"none"}}>
                <span style={{color:"#79C0FF",fontFamily:"monospace",fontSize:"9px"}}>"{line.k}":</span>
                <span style={{color:"#A5D6FF",fontFamily:"monospace",fontSize:"9px"}}>{line.v}</span>
                {i<WH_LINES.length-1&&<span style={{color:"#8B949E",fontFamily:"monospace",fontSize:"9px"}}>,</span>}
              </div>
            ))}
            {vis<WH_LINES.length&&<span style={{color:TEAL,fontFamily:"monospace",fontSize:"9px",animation:"dotBounce 0.8s infinite"}}>|</span>}
          </div>
          <div style={{fontSize:"9px",color:"#C9D1D9",fontFamily:"monospace",marginTop:"4px"}}>{`}`}</div>
        </div>
      </div>
      <div style={{display:"flex",gap:"6px",flexShrink:0}}>
        {["JSON","Paginated","Webhook ready"].map(l=>(
          <div key={l} style={{fontSize:"8px",fontWeight:700,color:TEAL,background:`${TEAL}18`,border:`1px solid ${TEAL}40`,borderRadius:"100px",padding:"3px 8px",letterSpacing:"0.04em"}}>{l}</div>
        ))}
      </div>
    </div>
  );
};

const VisualPanel: React.FC<{ product: Product }> = ({ product }) => (
  <div className="visual-panel" style={{width:"100%",height:"100%",background:product.accent,borderRadius:"24px",display:"flex",flexDirection:"column",alignItems:"stretch",padding:"16px",position:"relative",overflow:"hidden",border:`1px solid ${product.accentLight}AA`,boxShadow:`0 8px 32px ${product.accentStrong}16,0 2px 8px rgba(0,0,0,0.04)`,willChange:"transform"}}>
    {product.tag==="Analytics"              && <AnalyticsVisual      color={product.accentStrong} accent={product.accent} accentLight={product.accentLight}/>}
    {product.tag==="Session Replay"         && <SessionReplayVisual  color={product.accentStrong} accentLight={product.accentLight}/>}
    {product.tag==="Feature Flags"          && <FeatureFlagsVisual   color={product.accentStrong} accentLight={product.accentLight}/>}
    {product.tag==="Customer Data Platform" && <CDPVisual            color={product.accentStrong} accentLight={product.accentLight}/>}
    {product.tag==="Warehouse Native"       && <WarehouseVisual      color={product.accentStrong} accentLight={product.accentLight}/>}
  </div>
);

const ArrowIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const CheckIcon = ({ color }: { color: string }) => (
  <svg width="17" height="17" viewBox="0 0 17 17" fill="none" style={{flexShrink:0,marginTop:"1px"}}>
    <rect x="0.5" y="0.5" width="16" height="16" rx="4.5" fill={color} fillOpacity="0.15" stroke={color} strokeOpacity="0.4"/>
    <path d="M4.5 8.8l2.8 2.4L12 5.5" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const TextPanel: React.FC<{ product: Product; onLearnMore: (e: React.MouseEvent<HTMLAnchorElement>) => void }> = ({ product, onLearnMore }) => {
  const [hovered, setHovered] = useState(false);
  const IconFn = PRODUCT_ICONS[product.tag];

  const glassBg         = `${product.accentStrong}12`;
  const glassBorder     = hovered ? `${product.accentStrong}50` : `${product.accentStrong}28`;
  const glassHighlight  = `${product.accentStrong}08`;
  const titleColor       = "#F0F4FF";
  const descColor        = `${product.accentLight}CC`;
  const bulletColor      = "#C8D6E8";

  return (
    <div
      className="text-panel"
      style={{
        width:"100%",height:"100%",
        background:`linear-gradient(135deg, ${glassBg} 0%, ${glassHighlight} 100%)`,
        backdropFilter:"blur(20px)",
        WebkitBackdropFilter:"blur(20px)",
        borderRadius:"24px",
        border:`1.5px solid ${glassBorder}`,
        padding:"28px 36px",
        display:"flex",flexDirection:"column",justifyContent:"space-between",
        boxShadow: hovered
          ? `0 20px 56px ${product.accentStrong}22, 0 4px 16px rgba(0,0,0,0.28), inset 0 1px 0 ${product.accentStrong}30`
          : `0 8px 32px rgba(0,0,0,0.22), 0 1px 4px rgba(0,0,0,0.16), inset 0 1px 0 ${product.accentStrong}18`,
        overflow:"hidden",
        position:"relative",
        transition:"box-shadow 0.28s cubic-bezier(0.25,0.46,0.45,0.94), border-color 0.22s ease",
      }}
      onMouseEnter={()=>setHovered(true)}
      onMouseLeave={()=>setHovered(false)}
    >
      <div className="glass-shimmer-line" style={{opacity: hovered ? 1 : 0, transition:"opacity 0.4s ease"}}/>
      <div style={{
        position:"absolute",width:"280px",height:"280px",borderRadius:"50%",
        background:`radial-gradient(circle,${product.accentStrong}18 0%,transparent 70%)`,
        bottom:"-90px",right:"-90px",
        pointerEvents:"none",
        transition:"opacity 0.3s",
        opacity: hovered ? 1 : 0.5,
      }}/>
      <div style={{
        position:"absolute",width:"160px",height:"160px",borderRadius:"50%",
        background:`radial-gradient(circle,${product.accentStrong}0C 0%,transparent 70%)`,
        top:"-40px",left:"-40px",
        pointerEvents:"none",
      }}/>
      <div style={{display:"flex",alignItems:"center",gap:"12px",position:"relative",zIndex:1}}>
        <div style={{
          width:"48px",height:"48px",borderRadius:"13px",flexShrink:0,
          background:`${product.accentStrong}18`,
          border:`1.5px solid ${product.accentStrong}35`,
          display:"flex",alignItems:"center",justifyContent:"center",
          boxShadow:`0 4px 14px ${product.accentStrong}25`,
          transition:"transform 0.25s cubic-bezier(0.25,0.46,0.45,0.94)",
          transform:hovered?"scale(1.08) rotate(-3deg)":"scale(1) rotate(0deg)",
        }}>
          {IconFn?IconFn(product.accentStrong,24):null}
        </div>
        <span style={{
          display:"inline-flex",alignItems:"center",gap:"6px",
          fontSize:"10px",fontWeight:700,color:product.accentLight,
          background:`${product.accentStrong}20`,
          padding:"4px 12px",borderRadius:"999px",
          letterSpacing:"0.07em",textTransform:"uppercase",
          border:`1px solid ${product.accentStrong}35`,
        }}>
          <span style={{width:"5px",height:"5px",borderRadius:"50%",background:product.accentStrong}}/>{product.tag}
        </span>
      </div>
      <div style={{position:"relative",zIndex:1}}>
        <h3 style={{
          fontSize:"22px",fontWeight:800,
          color: titleColor,
          margin:"0 0 8px",lineHeight:1.15,letterSpacing:"-0.03em",
          fontFamily:"'Fraunces',serif",
        }}>{product.title}</h3>
        <p style={{
          fontSize:"13px",
          color: descColor,
          lineHeight:1.75,margin:0,
          fontFamily:"'Plus Jakarta Sans',sans-serif",
          display:"-webkit-box",WebkitLineClamp:3,WebkitBoxOrient:"vertical",overflow:"hidden",
        }}>{product.description}</p>
      </div>
      <div style={{display:"flex",alignItems:"center",gap:"12px",position:"relative",zIndex:1}}>
        <div style={{flex:1,height:"1.5px",background:`linear-gradient(90deg,${product.accentStrong}50,transparent)`,borderRadius:"2px"}}/>
        <div style={{
          background:`${product.accentStrong}20`,
          border:`1px solid ${product.accentStrong}35`,
          borderRadius:"10px",padding:"4px 12px",
          display:"flex",alignItems:"center",gap:"6px",flexShrink:0,
          backdropFilter:"blur(8px)",
        }}>
          <span style={{fontSize:"14px",fontWeight:800,color:product.accentStrong,fontFamily:"'Plus Jakarta Sans',sans-serif"}}>{product.stat.value}</span>
          <span style={{fontSize:"10px",color:product.accentLight,fontWeight:600,opacity:0.85}}>{product.stat.label}</span>
        </div>
      </div>
      <ul style={{listStyle:"none",padding:0,margin:0,display:"flex",flexDirection:"column",gap:"8px",position:"relative",zIndex:1}}>
        {product.bullets.slice(0,3).map((b,i)=>(
          <li key={i} style={{
            display:"flex",alignItems:"flex-start",gap:"10px",
            fontSize:"13px",color:bulletColor,lineHeight:1.55,
            fontFamily:"'Plus Jakarta Sans',sans-serif",
          }}>
            <CheckIcon color={product.accentStrong}/>{b}
          </li>
        ))}
      </ul>
      <a
        href={product.href}
        onClick={onLearnMore}
        className="cta-btn"
        style={{
          display:"inline-flex",alignItems:"center",gap:"8px",
          fontSize:"13px",fontWeight:700,
          color: product.accentLight,
          textDecoration:"none",
          padding:"10px 20px",borderRadius:"12px",
          border:`1.5px solid ${product.accentStrong}40`,
          background: hovered ? `${product.accentStrong}25` : `${product.accentStrong}15`,
          backdropFilter:"blur(8px)",
          width:"fit-content",
          letterSpacing:"0.01em",
          fontFamily:"'Plus Jakarta Sans',sans-serif",
          position:"relative",zIndex:1,
        }}
      >
        Learn more <ArrowIcon/>
      </a>
    </div>
  );
};

const FullPageOverlay: React.FC<{product:Product;active:boolean;phase:"idle"|"covering"|"logo"|"fadeout"}> = ({product,active,phase}) => {
  const IconFn=PRODUCT_ICONS[product.tag];
  const [progress,setProgress]=useState(0);
  const [showDone,setShowDone]=useState(false);
  useEffect(()=>{
    if(phase!=="logo"){setProgress(0);setShowDone(false);return;}
    const t=setTimeout(()=>{
      const start=performance.now(),dur=1100;
      const tick=()=>{const p=Math.min(100,((performance.now()-start)/dur)*100);setProgress(p);if(p<100)requestAnimationFrame(tick);else setTimeout(()=>setShowDone(true),80);};
      requestAnimationFrame(tick);
    },420);
    return ()=>clearTimeout(t);
  },[phase]);
  if(!active) return null;
  return (
    <div style={{position:"fixed",inset:0,zIndex:9999,display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"column",
      background:`rgba(8,12,24,0.97)`,
      backdropFilter:"blur(24px)",WebkitBackdropFilter:"blur(24px)",
      animation:phase==="covering"?"overlayExpand 0.25s ease forwards":phase==="fadeout"?"overlayFadeOut 0.35s ease forwards":"none",pointerEvents:"all"}}>
      <div style={{position:"absolute",width:"700px",height:"700px",borderRadius:"50%",background:`radial-gradient(circle,${product.accentStrong}14 0%,transparent 65%)`,top:"-200px",left:"-200px",animation:"blobDrift 7s ease-in-out infinite",pointerEvents:"none"}}/>
      <div style={{position:"absolute",width:"500px",height:"500px",borderRadius:"50%",background:`radial-gradient(circle,${product.accentStrong}10 0%,transparent 65%)`,bottom:"-150px",right:"-150px",animation:"blobDrift 9s ease-in-out infinite reverse",pointerEvents:"none"}}/>
      {phase==="logo"&&<>
        <div style={{position:"absolute",width:"240px",height:"240px",borderRadius:"50%",border:`1.5px solid ${product.accentStrong}40`,animation:"orbitExpand 0.5s ease 0.18s both,ringRotate 8s linear infinite",transformOrigin:"center"}}/>
        <div style={{position:"absolute",width:"340px",height:"340px",borderRadius:"50%",border:`1px solid ${product.accentStrong}20`,animation:"orbitExpand 0.55s ease 0.28s both,ringRotateRev 12s linear infinite",transformOrigin:"center"}}/>
        <div style={{width:"108px",height:"108px",borderRadius:"28px",
          background:"rgba(15,20,35,0.95)",
          border:`1.5px solid ${product.accentLight}44`,
          boxShadow:`0 16px 48px ${product.accentStrong}30,0 4px 16px rgba(0,0,0,0.4)`,display:"flex",alignItems:"center",justifyContent:"center",animation:"iconBoxIn 0.55s cubic-bezier(0.16,1,0.3,1) 0.22s both",position:"relative",zIndex:2}}>
          {IconFn?IconFn(product.accentStrong,58):null}
        </div>
        <div style={{marginTop:"22px",display:"flex",flexDirection:"column",alignItems:"center",gap:"8px",animation:"labelRiseIn 0.4s ease 0.5s both",position:"relative",zIndex:2}}>
          <span style={{fontSize:"28px",fontWeight:800,color:product.accentStrong,fontFamily:"'Fraunces',serif",letterSpacing:"-0.03em"}}>{product.tag}</span>
          <span style={{fontSize:"10.5px",fontWeight:700,
            color:product.accentLight,
            background:`${product.accentStrong}20`,
            padding:"5px 18px",borderRadius:"999px",letterSpacing:"0.07em",textTransform:"uppercase",border:`1px solid ${product.accentStrong}40`}}>{showDone?"Ready":"Loading"}</span>
        </div>
        <div style={{marginTop:"28px",width:"180px",animation:"labelRiseIn 0.35s ease 0.6s both",position:"relative",zIndex:2}}>
          <div style={{height:"3px",background:`${product.accentStrong}18`,borderRadius:"2px",overflow:"hidden"}}>
            <div style={{height:"100%",borderRadius:"2px",background:`linear-gradient(90deg,${product.accentStrong}88,${product.accentStrong})`,width:`${progress}%`,transition:"width 0.06s linear"}}/>
          </div>
          <div style={{display:"flex",justifyContent:"space-between",marginTop:"6px",fontSize:"10px",color:product.accentStrong,fontWeight:600,opacity:0.7}}>
            <span>{showDone?"Complete":"Preparing page"}</span>
            <span>{Math.round(progress)}%</span>
          </div>
        </div>
      </>}
    </div>
  );
};

const CONTINENTS: [number,number][][] = [
  [[-140,60],[-125,72],[-85,75],[-65,68],[-55,48],[-52,46],[-65,44],[-80,42],[-82,30],[-90,28],[-97,20],[-87,15],[-77,8],[-80,9],[-76,10],[-75,12],[-72,11],[-68,12],[-65,17],[-62,18],[-60,15],[-62,10],[-70,12],[-75,18],[-83,10],[-85,11],[-90,16],[-92,20],[-97,22],[-105,20],[-110,24],[-117,32],[-120,34],[-122,38],[-124,40],[-124,48],[-130,54],[-140,60]],
  [[-80,12],[-75,10],[-62,10],[-60,5],[-50,4],[-50,2],[-52,-4],[-48,-5],[-44,-3],[-38,-8],[-35,-12],[-38,-18],[-40,-22],[-43,-23],[-44,-28],[-48,-28],[-50,-30],[-52,-32],[-56,-35],[-62,-38],[-65,-42],[-66,-46],[-65,-52],[-68,-55],[-70,-54],[-72,-50],[-74,-46],[-72,-42],[-74,-38],[-72,-30],[-70,-18],[-75,-14],[-78,-8],[-80,-2],[-78,2],[-78,8],[-80,12]],
  [[28,70],[25,72],[18,70],[15,68],[12,66],[8,58],[5,52],[2,50],[0,46],[4,44],[8,44],[12,44],[16,46],[18,50],[22,54],[26,58],[28,62],[30,65],[28,70]],
  [[-18,14],[-16,18],[-14,22],[-12,24],[-5,24],[0,22],[8,22],[12,22],[18,20],[22,18],[28,16],[34,14],[38,12],[42,12],[44,10],[42,6],[40,2],[38,-4],[36,-8],[35,-18],[32,-24],[28,-30],[26,-34],[20,-36],[18,-34],[16,-30],[14,-22],[12,-4],[10,0],[8,4],[4,8],[0,8],[-4,6],[-8,4],[-12,8],[-16,12],[-18,14]],
  [[26,70],[30,72],[40,73],[55,72],[70,70],[80,72],[100,72],[120,70],[130,68],[140,72],[150,60],[145,45],[140,36],[136,35],[130,34],[122,32],[120,24],[110,20],[108,12],[104,2],[100,4],[96,8],[92,22],[88,26],[80,28],[72,22],[62,22],[58,22],[55,24],[50,28],[44,36],[38,36],[32,36],[28,40],[26,44],[28,50],[30,60],[26,70]],
  [[114,-22],[116,-20],[122,-18],[128,-16],[132,-12],[136,-12],[140,-18],[144,-18],[148,-22],[152,-26],[154,-28],[150,-36],[146,-38],[142,-38],[138,-36],[134,-32],[130,-32],[126,-34],[122,-34],[116,-30],[114,-26],[114,-22]],
];
function projectPoint(lng:number,lat:number,rotY:number,cx:number,cy:number,r:number){
  const phi=(lat*Math.PI)/180,lam=(lng*Math.PI)/180+rotY;
  const x3=Math.cos(phi)*Math.cos(lam),y3=Math.sin(phi),z3=Math.cos(phi)*Math.sin(lam);
  return {x:cx+r*x3,y:cy-r*y3,visible:z3>0};
}
const GlobeCanvas: React.FC = () => {
  const canvasRef=useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    const canvas=canvasRef.current; if(!canvas) return;
    const ctx=canvas.getContext("2d"); if(!ctx) return;
    let animId:number,rotY=0;
    const SIZE=340; canvas.width=SIZE; canvas.height=SIZE;
    const draw=()=>{
      ctx.clearRect(0,0,SIZE,SIZE);
      const cx=SIZE/2,cy=SIZE/2,r=SIZE/2-4;
      ctx.save(); ctx.beginPath(); ctx.arc(cx,cy,r,0,Math.PI*2); ctx.clip();
      ctx.beginPath(); ctx.arc(cx,cy,r,0,Math.PI*2); ctx.fillStyle="rgba(99,102,241,0.10)"; ctx.fill();
      for(let lat=-60;lat<=60;lat+=30){ctx.beginPath();let f=true;for(let lng=-180;lng<=180;lng+=3){const p=projectPoint(lng,lat,rotY,cx,cy,r);if(!p.visible){f=true;continue;}if(f){ctx.moveTo(p.x,p.y);f=false;}else ctx.lineTo(p.x,p.y);}ctx.strokeStyle="rgba(255,255,255,0.08)";ctx.lineWidth=0.8;ctx.stroke();}
      for(let lng=0;lng<360;lng+=30){ctx.beginPath();let f=true;for(let lat=-90;lat<=90;lat+=3){const p=projectPoint(lng,lat,rotY,cx,cy,r);if(!p.visible){f=true;continue;}if(f){ctx.moveTo(p.x,p.y);f=false;}else ctx.lineTo(p.x,p.y);}ctx.strokeStyle="rgba(255,255,255,0.08)";ctx.lineWidth=0.8;ctx.stroke();}
      for(const cont of CONTINENTS){ctx.beginPath();let st=false;for(const [lng,lat] of cont){const p=projectPoint(lng,lat,rotY,cx,cy,r);if(!st){ctx.moveTo(p.x,p.y);st=true;}else ctx.lineTo(p.x,p.y);}ctx.closePath();ctx.fillStyle="rgba(255,255,255,0.18)";ctx.fill();ctx.strokeStyle="rgba(255,255,255,0.55)";ctx.lineWidth=1.2;ctx.stroke();}
      ctx.restore();
      ctx.beginPath();ctx.arc(cx,cy,r,0,Math.PI*2);ctx.strokeStyle="rgba(255,255,255,0.2)";ctx.lineWidth=1.5;ctx.stroke();
      const dots:[number,number][]=[[30,45],[60,-10],[90,30],[120,20],[150,-30],[180,50],[-30,20],[-60,-20],[-90,40],[-120,10],[-150,-40]];
      for(const [lng,lat] of dots){const p=projectPoint(lng,lat,rotY,cx,cy,r);if(p.visible){ctx.beginPath();ctx.arc(p.x,p.y,2.5,0,Math.PI*2);ctx.fillStyle="rgba(255,255,255,0.7)";ctx.fill();}}
      rotY+=0.004;animId=requestAnimationFrame(draw);
    };
    draw();return ()=>cancelAnimationFrame(animId);
  },[]);
  return <canvas ref={canvasRef} style={{position:"absolute",right:"-85px",top:"50%",transform:"translateY(-50%)",opacity:0.9,pointerEvents:"none",width:"340px",height:"340px"}}/>;
};

const HeroHeader: React.FC = () => {
  const headingParts = HEADER.heading.split("\n");
  return (
    <div style={{marginBottom:"2.5rem",position:"relative"}}>
      <div style={{
        position:"absolute",
        top:"-20px",left:"-40px",
        width:"420px",height:"180px",
        background:"radial-gradient(ellipse at 30% 50%, rgba(13,148,136,0.10) 0%, transparent 70%)",
        pointerEvents:"none",
        zIndex:0,
      }}/>
      <div className="eyebrow-anim" style={{marginBottom:"20px",position:"relative",zIndex:1}}>
        <span style={{
          display:"inline-flex",alignItems:"center",gap:"8px",
          fontSize:"10.5px",fontWeight:700,letterSpacing:"0.16em",textTransform:"uppercase",
          color:"#2DD4BF",
          background:"rgba(13,148,136,0.15)",
          padding:"6px 16px",borderRadius:"999px",
          border:"1px solid rgba(13,148,136,0.35)",
          fontFamily:"'Plus Jakarta Sans',sans-serif",
        }}>
          <span style={{width:"5px",height:"5px",borderRadius:"50%",background:"#0D9488",flexShrink:0}}/>
          {HEADER.eyebrow}
        </span>
      </div>
      <div style={{position:"relative",zIndex:1,marginBottom:"20px"}}>
        <div className="heading-line-1" style={{overflow:"hidden"}}>
          <h2 style={{
            fontSize:"clamp(40px,5.5vw,72px)",
            fontWeight:800,
            color:"#F0F4FF",
            margin:"0",
            lineHeight:1.0,
            letterSpacing:"-0.045em",
            fontFamily:"'Fraunces',serif",
            display:"block",
          }}>
            {headingParts[0]}
          </h2>
        </div>
        <div className="heading-line-2" style={{overflow:"hidden",marginTop:"4px"}}>
          <h2 style={{
            fontSize:"clamp(40px,5.5vw,72px)",
            fontWeight:800,
            margin:"0",
            lineHeight:1.0,
            letterSpacing:"-0.045em",
            fontFamily:"'Fraunces',serif",
            display:"block",
            color:"#F0F4FF",
          }}>
            <span style={{color:"#F0F4FF"}}>modern </span>
            <span className="gradient-text">product teams</span>
          </h2>
        </div>
        <div style={{
          marginTop:"12px",
          width:"120px",height:"3px",
          borderRadius:"2px",
          background:"linear-gradient(90deg,#0D9488,#6366f1 60%,transparent)",
        }}/>
      </div>
      <div style={{display:"flex",alignItems:"flex-end",justifyContent:"space-between",gap:"48px",flexWrap:"wrap",position:"relative",zIndex:1}}>
        <p className="subheading-anim" style={{
          fontSize:"16px",
          color:"#94A3B8",
          lineHeight:1.8,margin:0,
          maxWidth:"460px",fontFamily:"'Plus Jakarta Sans',sans-serif",
        }}>
          {HEADER.subheading}
        </p>
        <div style={{display:"flex",gap:"0",flexShrink:0,alignItems:"stretch"}}>
          {HEADER.stats.map((s,i)=>(
            <div key={i} className={`stat-anim-${i}`} style={{
              textAlign:"center",
              padding:"0 28px",
              borderLeft: i===0 ? "none" : "1px solid rgba(255,255,255,0.08)",
            }}>
              <div style={{
                fontSize:"30px",fontWeight:800,
                color:"#F0F4FF",
                fontFamily:"'Fraunces',serif",
                letterSpacing:"-0.04em",
                lineHeight:1,
              }}>{s.value}</div>
              <div style={{
                fontSize:"11px",
                color:"#64748B",
                fontWeight:600,
                marginTop:"5px",letterSpacing:"0.04em",
                fontFamily:"'Plus Jakarta Sans',sans-serif",
              }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const LOGO_PHASE_START=280,FADEOUT_START=1750,NAV_DELAY=2100,CARD_ROW_HEIGHT=420;

// ─── Main Hub Page ────────────────────────────────────────────────────────────
export default function ProductsPage() {
  const router=useRouter();
  const [transitioning,setTransitioning]=useState(false);
  const [phase,setPhase]=useState<"idle"|"covering"|"logo"|"fadeout">("idle");
  const [targetProduct,setTargetProduct]=useState<Product>(PRODUCTS_DATA[0]);
  useFonts(); useScrollReveal();

  const handleLearnMore = useCallback((product: Product) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (transitioning) return;
    setTargetProduct(product);
    setTransitioning(true);
    setPhase("covering");
    setTimeout(() => setPhase("logo"), LOGO_PHASE_START);
    setTimeout(() => setPhase("fadeout"), FADEOUT_START);
    setTimeout(() => router.push(product.href), NAV_DELAY);
  }, [transitioning, router]);

  return (
    <div className="flex flex-col min-h-screen bg-[#080C18]">
      <style>{GLOBAL_STYLES}</style>
      <Navbar />
      
      <FullPageOverlay product={targetProduct} active={transitioning} phase={phase}/>
      
      <div className={`flex-grow pt-24 ${transitioning ? "hub-transitioning" : ""}`} style={{
        position:"relative",overflow:"hidden"
      }}>
        {/* Background blobs */}
        <div style={{position:"absolute",width:"800px",height:"800px",borderRadius:"50%",background:"radial-gradient(circle,rgba(13,148,136,0.10) 0%,transparent 65%)",top:"-300px",left:"-300px",pointerEvents:"none"}}/>
        <div style={{position:"absolute",width:"600px",height:"600px",borderRadius:"50%",background:"radial-gradient(circle,rgba(99,102,241,0.08) 0%,transparent 65%)",bottom:"-200px",right:"-200px",pointerEvents:"none"}}/>

        <section style={{maxWidth:"1380px",margin:"0 auto",padding:"2rem 2rem 8rem",fontFamily:"'Plus Jakarta Sans',ui-sans-serif,sans-serif",position:"relative",zIndex:1}}>

          <HeroHeader />

          <div style={{display:"flex",gap:"24px",position:"relative"}}>
            <div style={{flex:1,display:"flex",flexDirection:"column",gap:"64px"}}>
              {PRODUCTS_DATA.map((product,i)=>{
                const reverse=i%2!==0, stagger=i*40;
                const ve: React.CSSProperties=transitioning?{animation:`cardFadeOut 380ms cubic-bezier(0.4,0,1,1) ${stagger}ms both`}:{};
                const te: React.CSSProperties=transitioning?{animation:`cardFadeOut 380ms cubic-bezier(0.4,0,1,1) ${stagger+50}ms both`}:{};
                return (
                  <div key={product.id}
                    className={reverse?"reveal-right":"reveal-left"} data-delay={String(i*90)}
                    style={{display:"flex",flexDirection:reverse?"row-reverse":"row",gap:"32px",height:`${CARD_ROW_HEIGHT}px`,alignItems:"stretch",borderRadius:"24px",overflow:"visible",minWidth:0}}>
                    <div style={{flex:"0 0 420px",width:"420px",minWidth:0,...ve}}><VisualPanel product={product}/></div>
                    <div style={{flex:"1 1 0",minWidth:0,...te}}><TextPanel product={product} onLearnMore={handleLearnMore(product)}/></div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* CTA banner */}
          <div className="reveal-left" data-delay="100" style={{marginTop:"80px",borderRadius:"24px",background:"linear-gradient(135deg,#312e81 0%,#4f46e5 50%,#6366f1 100%)",padding:"52px 60px",display:"flex",alignItems:"center",justifyContent:"space-between",gap:"32px",flexWrap:"wrap",position:"relative",overflow:"hidden"}}>
            <div style={{position:"absolute",width:"400px",height:"400px",borderRadius:"50%",background:"radial-gradient(circle,#818cf820 0%,transparent 70%)",top:"-150px",right:"-100px",pointerEvents:"none"}}/>
            <GlobeCanvas/>
            <div style={{position:"relative",zIndex:1,display:"flex",flexDirection:"column",gap:"28px",maxWidth:"560px"}}>
              <div>
                <div style={{fontSize:"10px",fontWeight:700,color:"#a5b4fc",letterSpacing:"0.12em",textTransform:"uppercase",marginBottom:"10px"}}>Start today - free trial</div>
                <h3 style={{fontSize:"28px",fontWeight:800,color:"#fff",margin:"0 0 8px",letterSpacing:"-0.025em",fontFamily:"'Fraunces',serif"}}>Your users are everywhere. Are you?</h3>
                <p style={{fontSize:"15px",color:"#c7d2fe",margin:0,lineHeight:1.6}}>Set up in minutes. Start seeing insights instantly.</p>
              </div>
              <div style={{display:"flex",gap:"12px",flexWrap:"wrap"}}>
                <a href="/signup" className="cta-btn" style={{display:"inline-flex",alignItems:"center",gap:"8px",fontSize:"14px",fontWeight:700,color:"#4338CA",background:"#fff",textDecoration:"none",padding:"14px 28px",borderRadius:"14px",letterSpacing:"0.01em",fontFamily:"'Plus Jakarta Sans',sans-serif",boxShadow:"0 4px 20px rgba(0,0,0,0.2)"}}>
                  Get started free &rarr;
                </a>
                <a href="/demo" className="cta-btn" style={{display:"inline-flex",alignItems:"center",gap:"8px",fontSize:"14px",fontWeight:600,color:"#e0e7ff",background:"rgba(255,255,255,0.1)",textDecoration:"none",padding:"14px 28px",borderRadius:"14px",border:"1.5px solid rgba(255,255,255,0.2)",letterSpacing:"0.01em",fontFamily:"'Plus Jakarta Sans',sans-serif"}}>
                  contact sales
                </a>
              </div>
            </div>
          </div>

        </section>
      </div>
      
      <Footer />
    </div>
  );
}
