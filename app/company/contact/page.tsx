'use client';

import React, { useState, useEffect, useRef } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const INQUIRY_TYPES = ["General", "Enterprise", "Partnership", "Demo", "Other"];

const STATS = [
  { value: "500M+", label: "Sessions Tracked" },
  { value: "15",    label: "Signal Categories" },
  { value: "Zero",  label: "PII Stored" },
  { value: "<2ms",  label: "Latency" },
];

const EmailIcon = () => (
  <svg width="14" height="14" viewBox="0 0 20 20" fill="none">
    <path d="M2.5 6.5l7 4.5 7-4.5M3 5h14a1 1 0 011 1v8a1 1 0 01-1 1H3a1 1 0 01-1-1V6a1 1 0 011-1z"
      stroke="#34d399" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const InstagramIcon = () => (
  <svg width="14" height="14" viewBox="0 0 20 20" fill="none">
    <rect x="2" y="2" width="16" height="16" rx="4" stroke="#818cf8" strokeWidth="1.4"/>
    <circle cx="10" cy="10" r="3" stroke="#818cf8" strokeWidth="1.4"/>
    <circle cx="14.5" cy="5.5" r="0.75" fill="#818cf8"/>
  </svg>
);
const LinkedInIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
    <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"
      stroke="#60a5fa" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="4" cy="4" r="2" stroke="#60a5fa" strokeWidth="1.5"/>
  </svg>
);
const TwitterIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
    <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"
      stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const SOCIALS = [
  { label: "sales@cognera.in", href: "mailto:sales@cognera.in", Icon: EmailIcon },
  { label: "Instagram",        href: "#",                        Icon: InstagramIcon },
  { label: "LinkedIn",         href: "#",                        Icon: LinkedInIcon },
  { label: "Twitter / X",      href: "#",                        Icon: TwitterIcon },
];

const PaperPlane = () => (
  <svg width="72" height="48" viewBox="0 0 180 120" fill="none">
    <path d="M0 60 L174 4 L140 60 Z"      fill="white"                   stroke="rgba(180,195,230,0.5)"  strokeWidth="0.8"/>
    <path d="M0 60 L174 4 L140 78 Z"      fill="rgba(210,220,250,0.85)"  stroke="rgba(160,175,220,0.4)"  strokeWidth="0.8"/>
    <line x1="0" y1="60" x2="140" y2="60" stroke="rgba(130,150,210,0.4)" strokeWidth="1.2" strokeLinecap="round"/>
    <path d="M30 52 L140 60 L90 34 Z"     fill="rgba(235,240,255,0.55)"  stroke="rgba(170,185,225,0.3)"  strokeWidth="0.5"/>
    <path d="M12 54 L52 42 L50 60 Z"      fill="rgba(200,212,255,0.5)"   stroke="rgba(155,170,220,0.4)"  strokeWidth="0.7"/>
    <path d="M12 66 L52 78 L50 60 Z"      fill="rgba(185,198,248,0.45)"  stroke="rgba(145,162,215,0.35)" strokeWidth="0.7"/>
    <line x1="0" y1="60" x2="174" y2="4"  stroke="rgba(255,255,255,0.9)" strokeWidth="1.8" strokeLinecap="round"/>
    <circle cx="174" cy="4" r="2.5"        fill="rgba(200,215,255,0.95)"/>
  </svg>
);

export default function ContactSalesPage() {
  const [selectedType, setSelectedType] = useState("General");
  const [submitted,    setSubmitted]    = useState(false);
  const [focused,      setFocused]      = useState<string | null>(null);
  const [planeDone,    setPlaneDone]    = useState(false);
  const [planeKey,     setPlaneKey]     = useState(0);
  const [formData, setFormData] = useState({
    first:"", last:"", email:"", company:"", phone:"", message:"", agreed:false,
  });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setVisible(true), 80);
    const t = setTimeout(() => setPlaneDone(true), 8000);
    return () => clearTimeout(t);
  }, [planeKey]);

  const inputStyle = (name: string): React.CSSProperties => ({
    background:   focused === name ? "#f0fdf8" : "#f8fafc",
    border:       `1.5px solid ${focused === name ? "#10b981" : "#e2e8f0"}`,
    outline:      "none", color: "#0f172a", transition: "all .2s",
    borderRadius: "10px", width: "100%", padding: "10px 14px",
    fontSize: "14px", fontFamily: "inherit", boxSizing: "border-box",
  });

  const relaunch = () => {
    setPlaneDone(false);
    setPlaneKey((k) => k + 1);
  };

  return (
    <div style={{ fontFamily: "'Segoe UI', sans-serif" }}>
      <style>{`
        * { box-sizing: border-box; }

        @keyframes pulse {
          0%,100%{ opacity:1 } 50%{ opacity:.4 }
        }
        @keyframes fadeInUp {
          from{ opacity:0; transform:translateY(20px) }
          to  { opacity:1; transform:translateY(0) }
        }
        @keyframes fadeInCard {
          from{ opacity:0; transform:translateY(32px) }
          to  { opacity:1; transform:translateY(0) }
        }

        @keyframes fly {
          0%   { offset-distance:0%;   opacity:0; }
          5%   { opacity:1; }
          100% { offset-distance:100%; opacity:1; }
        }

        @keyframes float {
          0%,100% { transform:translateY(0px) rotate(-6deg); }
          50%     { transform:translateY(-14px) rotate(-2deg); }
        }

        @keyframes trailDraw {
          0%   { stroke-dashoffset:2800; opacity:0; }
          5%   { opacity:0.6; }
          80%  { stroke-dashoffset:0; opacity:0.45; }
          100% { stroke-dashoffset:0; opacity:0; }
        }

        .plane-flying {
          position: absolute;
          top: 0; left: 0;
          width: 72px; height: 48px;
          offset-path: path('M 1300,30 C 1200,10 1050,20 980,70 C 890,130 905,230 985,262 C 1055,290 1145,262 1155,200 C 1166,140 1105,95 1038,112 C 968,130 940,198 962,252 C 982,298 1048,320 1100,312 C 1158,302 1185,264 1158,218 C 1130,172 1068,166 1018,186 C 970,206 950,260 1060,520');
          offset-rotate: auto;
          animation: fly 7.5s cubic-bezier(0.25,0.1,0.4,1) 0.4s forwards;
          will-change: offset-distance;
          pointer-events: none;
        }

        .plane-floating {
          position: absolute;
          top: 540px;
          right: 12%;
          width: 72px; height: 48px;
          pointer-events: none;
          animation: float 3.4s ease-in-out infinite;
          opacity: 1;
        }

        .trail {
          stroke-dasharray: 8 14;
          stroke-dashoffset: 2600;
          animation: trailDraw 7.5s ease 0.4s both;
        }

        .social-link:hover{
          background:rgba(255,255,255,0.1)!important;
          border-color:rgba(255,255,255,0.22)!important;
        }
        .type-btn:hover{ opacity:.82; }
        .submit-btn:hover{
          transform:scale(1.015);
          box-shadow:0 8px 32px -6px rgba(99,102,241,0.7)!important;
        }
        .submit-btn:active{ transform:scale(0.985); }

        ::-webkit-scrollbar{ width:5px; }
        ::-webkit-scrollbar-track{ background:transparent; }
        ::-webkit-scrollbar-thumb{ background:rgba(255,255,255,0.14); border-radius:3px; }
      `}</style>

    <div className="flex flex-col min-h-screen bg-[#070c1b]">
      <Navbar />
      <div className="flex-grow" style={{
        background: "linear-gradient(145deg,#070c1b 0%,#090e1d 55%,#050f18 100%)",
        position: "relative",
        overflow: "hidden",
      }}>

        <div style={{
          position:"absolute", inset:0, pointerEvents:"none",
          backgroundImage:"linear-gradient(rgba(16,185,129,0.035) 1px,transparent 1px),linear-gradient(90deg,rgba(79,70,229,0.02) 1px,transparent 1px)",
          backgroundSize:"40px 40px",
        }}/>

        <div style={{ position:"absolute", top:"-12%", left:"-6%", width:"48%", height:"70%", background:"radial-gradient(ellipse,rgba(79,70,229,0.13) 0%,transparent 65%)", pointerEvents:"none" }}/>
        <div style={{ position:"absolute", bottom:"-8%", left:"10%", width:"55%", height:"50%", background:"radial-gradient(ellipse,rgba(16,185,129,0.07) 0%,transparent 60%)", pointerEvents:"none" }}/>
        <div style={{ position:"absolute", top:"5%", right:"0%", width:"35%", height:"60%", background:"radial-gradient(ellipse,rgba(99,102,241,0.07) 0%,transparent 65%)", pointerEvents:"none" }}/>

        {/* PLANE + TRAIL — re-mounts on replay */}
        <div key={planeKey} style={{ position:"absolute", inset:0, zIndex:20, pointerEvents:"none" }}>
          {!planeDone && (
            <svg
              style={{ position:"absolute", top:0, left:0, width:"100%", height:"100%", overflow:"visible" }}
              viewBox="0 0 1280 900"
              preserveAspectRatio="xMidYMid meet"
            >
              <defs>
                <linearGradient id="tg" x1="100%" y1="0%" x2="30%" y2="80%">
                  <stop offset="0%"   stopColor="#34d399" stopOpacity="0"/>
                  <stop offset="15%"  stopColor="#34d399" stopOpacity="0.8"/>
                  <stop offset="60%"  stopColor="#818cf8" stopOpacity="0.55"/>
                  <stop offset="100%" stopColor="#6366f1" stopOpacity="0"/>
                </linearGradient>
              </defs>
              <path
                className="trail"
                d="M 1300,30 C 1200,10 1050,20 980,70 C 890,130 905,230 985,262 C 1055,290 1145,262 1155,200 C 1166,140 1105,95 1038,112 C 968,130 940,198 962,252 C 982,298 1048,320 1100,312 C 1158,302 1185,264 1158,218 C 1130,172 1068,166 1018,186 C 970,206 950,260 1060,520"
                fill="none" stroke="url(#tg)" strokeWidth="2" strokeLinecap="round"
              />
            </svg>
          )}

          <div className={planeDone ? "plane-floating" : "plane-flying"}>
            <PaperPlane/>
          </div>
        </div>

        {/* CONTENT */}
        <div style={{
          position:"relative", zIndex:10,
          maxWidth:"1280px", margin:"0 auto",
          padding:"0 32px",
        }}>

          <div style={{
            paddingTop: "100px",
            paddingBottom: "56px",
            animation: visible ? "fadeInUp .65s ease both" : "none",
            opacity: visible ? 1 : 0,
          }}>
            <div style={{
              display:"inline-flex", alignItems:"center", gap:"8px",
              padding:"7px 16px", borderRadius:"999px", marginBottom:"32px",
              background:"rgba(16,185,129,0.1)", border:"1px solid rgba(52,211,153,0.3)",
            }}>
              <span style={{ width:7, height:7, borderRadius:"50%", background:"#34d399", animation:"pulse 2s infinite" }}/>
              <span style={{ color:"#34d399", fontFamily:"monospace", fontSize:"10px", fontWeight:700, letterSpacing:"0.15em", textTransform:"uppercase" }}>
                The Gold Standard in Privacy
              </span>
            </div>

            <div style={{ maxWidth:"540px" }}>
              <h1 style={{ margin:"0 0 4px", lineHeight:1.05, fontWeight:800, letterSpacing:"-0.03em" }}>
                <span style={{ display:"block", color:"#ffffff", fontSize:"clamp(44px,5vw,76px)" }}>Reach out to</span>
                <span style={{ display:"block", color:"#34d399", fontSize:"clamp(44px,5vw,76px)" }}>Cognera.</span>
              </h1>
              <p style={{ color:"#94a3b8", fontSize:"16px", lineHeight:1.75, fontWeight:300, margin:"20px 0 0" }}>
                We refuse a trade-off where convenience demands surveillance.{" "}
                <strong style={{ color:"#e2e8f0", fontWeight:600 }}>We are architecting the era of technological honesty.</strong>
              </p>
            </div>

            <div style={{
              display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:"0",
              marginTop:"48px", paddingTop:"28px",
              borderTop:"1px solid rgba(255,255,255,0.07)",
              maxWidth:"680px",
            }}>
              {STATS.map((s,i) => (
                <div key={i} style={{ paddingRight:"24px" }}>
                  <div style={{ fontSize:"clamp(22px,2.5vw,32px)", fontWeight:800, color:"#ffffff", letterSpacing:"-0.02em" }}>{s.value}</div>
                  <div style={{ fontSize:"9px", fontFamily:"monospace", textTransform:"uppercase", letterSpacing:"0.12em", color:"#64748b", marginTop:"5px" }}>{s.label}</div>
                </div>
              ))}
            </div>

            <div style={{ marginTop:"36px" }}>
              <p style={{ color:"#475569", fontFamily:"monospace", fontSize:"9px", textTransform:"uppercase", letterSpacing:"0.15em", marginBottom:"12px" }}>
                Reach us directly
              </p>
              <div style={{ display:"flex", flexWrap:"wrap", gap:"8px" }}>
                {SOCIALS.map(s => (
                  <a key={s.label} href={s.href} className="social-link" style={{
                    display:"inline-flex", alignItems:"center", gap:"7px",
                    padding:"7px 14px", borderRadius:"10px",
                    background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.09)",
                    color:"#94a3b8", textDecoration:"none", fontSize:"12px", transition:"all .2s",
                  }}>
                    <s.Icon/>{s.label}
                  </a>
                ))}
              </div>
            </div>

            {planeDone && (
              <button onClick={relaunch} style={{
                marginTop:"16px", background:"none", border:"none", cursor:"pointer",
                color:"#334155", fontFamily:"monospace", fontSize:"9px",
                textTransform:"uppercase", letterSpacing:"0.1em",
              }}>
                ↺ Replay animation
              </button>
            )}
          </div>

          {/* FORM CARD */}
          <div style={{
            marginBottom:"80px",
            animation: visible ? "fadeInCard .8s ease 0.25s both" : "none",
          }}>
            <div style={{
              background:"linear-gradient(170deg,#ffffff 0%,#f8faff 100%)",
              borderRadius:"32px",
              boxShadow:"0 40px 120px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.05)",
              overflow:"hidden",
            }}>
              <div style={{ height:"4px", background:"linear-gradient(to right,#4f46e5,#7c3aed 40%,#10b981 100%)" }}/>
              <div style={{ padding:"48px" }}>
                <div style={{ marginBottom:"36px" }}>
                  <div style={{
                    display:"inline-flex", alignItems:"center", gap:"8px",
                    padding:"6px 14px", borderRadius:"999px", marginBottom:"18px",
                    background:"rgba(99,102,241,0.08)", border:"1px solid rgba(99,102,241,0.2)",
                  }}>
                    <span style={{ width:6, height:6, borderRadius:"50%", background:"#6366f1", animation:"pulse 2s infinite" }}/>
                    <span style={{ color:"#6366f1", fontFamily:"monospace", fontSize:"10px", fontWeight:700, textTransform:"uppercase", letterSpacing:"0.15em" }}>
                      Contact Sales
                    </span>
                  </div>
                  <h2 style={{ color:"#0f172a", fontSize:"28px", fontWeight:800, margin:"0 0 8px", letterSpacing:"-0.02em" }}>
                    Tell us what you need
                  </h2>
                  <p style={{ color:"#64748b", fontSize:"14px", lineHeight:1.6, margin:0 }}>
                    Sophisticated, privacy-first intelligence for the modern enterprise.
                  </p>
                </div>

                {submitted ? (
                  <div style={{ display:"flex", flexDirection:"column", alignItems:"center", padding:"60px 0", textAlign:"center" }}>
                    <div style={{
                      width:64, height:64, borderRadius:"16px",
                      display:"flex", alignItems:"center", justifyContent:"center",
                      background:"rgba(16,185,129,0.1)", border:"1.5px solid rgba(16,185,129,0.3)",
                      marginBottom:"20px",
                    }}>
                      <svg viewBox="0 0 24 24" fill="none" style={{ width:28, height:28 }}>
                        <path d="M5 13l4 4L19 7" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <h3 style={{ color:"#0f172a", fontSize:"22px", fontWeight:800, margin:"0 0 8px" }}>Message sent!</h3>
                    <p style={{ color:"#64748b", fontSize:"14px", margin:"0 0 24px" }}>We will be in touch within 24 hours.</p>
                    <button onClick={() => setSubmitted(false)} style={{
                      background:"none", border:"none", cursor:"pointer",
                      color:"#6366f1", fontFamily:"monospace", fontSize:"11px",
                      textTransform:"uppercase", letterSpacing:"0.1em", fontWeight:700,
                    }}>Send another &rarr;</button>
                  </div>
                ) : (
                  <div style={{ display:"flex", flexDirection:"column", gap:"20px" }}>
                    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"16px" }}>
                      {[["first","First Name","Jane"],["last","Last Name","Smith"]].map(([id,label,ph]) => (
                        <div key={id} style={{ display:"flex", flexDirection:"column", gap:"6px" }}>
                          <label style={{ color:"#94a3b8", fontFamily:"monospace", fontSize:"10px", fontWeight:700, textTransform:"uppercase", letterSpacing:"0.12em" }}>{label}</label>
                          <input placeholder={ph} style={inputStyle(id!)} value={formData[id as keyof typeof formData] as string}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({...formData,[id!]:e.target.value})}
                            onFocus={()=>setFocused(id!)} onBlur={()=>setFocused(null)}/>
                        </div>
                      ))}
                    </div>

                    <div style={{ display:"flex", flexDirection:"column", gap:"6px" }}>
                      <label style={{ color:"#94a3b8", fontFamily:"monospace", fontSize:"10px", fontWeight:700, textTransform:"uppercase", letterSpacing:"0.12em" }}>Email Address</label>
                      <input type="email" placeholder="jane@company.com" style={inputStyle("email")} value={formData.email}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({...formData,email:e.target.value})}
                        onFocus={()=>setFocused("email")} onBlur={()=>setFocused(null)}/>
                    </div>

                    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"16px" }}>
                      {[["company","Company","Acme Corp"],["phone","Phone","+91 00000 00000"]].map(([id,label,ph]) => (
                        <div key={id} style={{ display:"flex", flexDirection:"column", gap:"6px" }}>
                          <label style={{ color:"#94a3b8", fontFamily:"monospace", fontSize:"10px", fontWeight:700, textTransform:"uppercase", letterSpacing:"0.12em" }}>{label}</label>
                          <input placeholder={ph} style={inputStyle(id!)} value={formData[id as keyof typeof formData] as string}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({...formData,[id!]:e.target.value})}
                            onFocus={()=>setFocused(id!)} onBlur={()=>setFocused(null)}/>
                        </div>
                      ))}
                    </div>

                    <div style={{ display:"flex", flexDirection:"column", gap:"10px" }}>
                      <label style={{ color:"#94a3b8", fontFamily:"monospace", fontSize:"10px", fontWeight:700, textTransform:"uppercase", letterSpacing:"0.12em" }}>Type of Inquiry</label>
                      <div style={{ display:"flex", flexWrap:"wrap", gap:"8px" }}>
                        {INQUIRY_TYPES.map(t => (
                          <button key={t} className="type-btn" onClick={()=>setSelectedType(t)}
                            style={selectedType===t ? {
                              padding:"6px 14px", borderRadius:"8px", border:"1.5px solid #6366f1",
                              background:"rgba(99,102,241,0.1)", color:"#4f46e5",
                              fontFamily:"monospace", fontSize:"12px", fontWeight:600, cursor:"pointer",
                            } : {
                              padding:"6px 14px", borderRadius:"8px", border:"1.5px solid #e2e8f0",
                              background:"#f1f5f9", color:"#94a3b8",
                              fontFamily:"monospace", fontSize:"12px", fontWeight:600, cursor:"pointer",
                            }}>{t}</button>
                        ))}
                      </div>
                    </div>

                    <div style={{ display:"flex", flexDirection:"column", gap:"6px" }}>
                      <label style={{ color:"#94a3b8", fontFamily:"monospace", fontSize:"10px", fontWeight:700, textTransform:"uppercase", letterSpacing:"0.12em" }}>Message</label>
                      <textarea placeholder="Leave us a message…" rows={4}
                        style={{...inputStyle("msg"), resize:"none"}} value={formData.message}
                        onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setFormData({...formData,message:e.target.value})}
                        onFocus={()=>setFocused("msg")} onBlur={()=>setFocused(null)}/>
                    </div>

                    <label style={{ display:"flex", alignItems:"flex-start", gap:"12px", cursor:"pointer" }}>
                      <input type="checkbox" checked={formData.agreed}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({...formData,agreed:e.target.checked})}
                        style={{ marginTop:2, width:16, height:16, accentColor:"#6366f1", cursor:"pointer" }}/>
                      <span style={{ color:"#94a3b8", fontSize:"13px", lineHeight:1.5 }}>
                        I agree to our friendly{" "}
                        <span style={{ color:"#6366f1", textDecoration:"underline", fontWeight:600 }}>Privacy Policy</span>.
                      </span>
                    </label>

                    <button className="submit-btn" onClick={()=>setSubmitted(true)} style={{
                      width:"100%", padding:"14px", borderRadius:"12px",
                      fontWeight:800, fontSize:"14px", color:"#fff", border:"none",
                      background:"linear-gradient(135deg,#4338ca 0%,#6d28d9 50%,#7c3aed 100%)",
                      boxShadow:"0 6px 24px -6px rgba(99,102,241,0.6)",
                      cursor:"pointer", transition:"all .2s", letterSpacing:"0.01em",
                    }}>
                      Send Message &rarr;
                    </button>

                    <div style={{ display:"flex", alignItems:"center", gap:"12px" }}>
                      <div style={{ flex:1, height:1, background:"#e2e8f0" }}/>
                      <span style={{ color:"#cbd5e1", fontFamily:"monospace", fontSize:"10px", textTransform:"uppercase", letterSpacing:"0.12em" }}>or reach us directly</span>
                      <div style={{ flex:1, height:1, background:"#e2e8f0" }}/>
                    </div>

                    <div style={{ display:"flex", gap:"12px" }}>
                      {[
                        { icon:<svg viewBox="0 0 20 20" fill="none" style={{width:16,height:16}}><path d="M2.5 6.5l7 4.5 7-4.5M3 5h14a1 1 0 011 1v8a1 1 0 01-1 1H3a1 1 0 01-1-1V6a1 1 0 011-1z" stroke="#10b981" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>, label:"sales@cognera.in" },
                        { icon:<svg viewBox="0 0 24 24" fill="none" style={{width:16,height:16}}><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" stroke="#6366f1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><circle cx="4" cy="4" r="2" stroke="#6366f1" strokeWidth="1.5"/></svg>, label:"LinkedIn" },
                      ].map((chip,i) => (
                        <div key={i} style={{
                          flex:1, display:"flex", alignItems:"center", gap:"10px",
                          padding:"10px 14px", borderRadius:"12px",
                          background:"#f8fafc", border:"1.5px solid #e2e8f0",
                        }}>
                          {chip.icon}
                          <span style={{ color:"#64748b", fontSize:"13px", fontWeight:500 }}>{chip.label}</span>
                        </div>
                      ))}
                    </div>

                    <p style={{ textAlign:"center", color:"#cbd5e1", fontFamily:"monospace", fontSize:"10px", textTransform:"uppercase", letterSpacing:"0.12em", margin:"4px 0 8px" }}>
                      No spam · Zero PII stored · We respect your privacy
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
    </div>
  );
}
