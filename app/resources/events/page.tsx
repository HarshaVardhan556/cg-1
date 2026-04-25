"use client";
import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const AMBER = "#F59E0B";
const BG = "#0C0600";

const UPCOMING_EVENTS = [
  { type: "WEBINAR", date: "May 8, 2026", time: "11:00 AM IST", title: "Behavioral Analytics in the DPDP Era", desc: "Navigate India's DPDP Act without killing your product intelligence. Live Q&A.", seats: 340, registered: 218, color: "#F59E0B" },
  { type: "WORKSHOP", date: "May 22, 2026", time: "10:00 AM IST", title: "SDK Integration Masterclass", desc: "3-hour live workshop. Walk away with a fully integrated SDK and working behavioral dashboard.", seats: 80, registered: 72, color: "#EF4444" },
  { type: "MEETUP", date: "June 5, 2026", time: "06:30 PM IST", title: "BLR Product Analytics Meetup", desc: "In-person gathering for product and data teams. Talks, demos, networking at Indiranagar.", seats: 120, registered: 89, color: "#10B981" },
  { type: "CONFERENCE", date: "July 12–13, 2026", time: "All Day", title: "Behavioral Intelligence Summit 2026", desc: "Our annual conference. 500+ attendees, speakers from top Indian and global tech companies.", seats: 500, registered: 387, color: "#6366F1" },
];

const PAST_EVENTS = [
  { title: "Privacy-First Analytics: Building for GDPR + DPDP", date: "March 2026", views: "2,400" },
  { title: "Focus Score Deep Dive — API & Integration", date: "February 2026", views: "1,800" },
  { title: "Warehouse Native: Moving Behavioral Data to Snowflake", date: "January 2026", views: "1,200" },
  { title: "Session Replay Ethics — What You Should & Shouldn't Capture", date: "December 2025", views: "3,100" },
];

export default function EventsPage() {
  const [activeEvent, setActiveEvent] = useState(0);
  return (
    <div style={{ background: BG, minHeight: "100vh", color: "#fff", fontFamily: "'Inter', system-ui, sans-serif" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');`}</style>
      <Navbar />
      <div style={{ paddingTop: 96 }}>

        {/* Hero with next event spotlight */}
        <section style={{ position: "relative", borderBottom: "1px solid rgba(245,158,11,0.1)" }}>
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 70% 60% at 100% 50%, rgba(245,158,11,0.07) 0%, transparent 60%)", pointerEvents: "none" }} />
          <div style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 32px", display: "grid", gridTemplateColumns: "1fr 1.1fr", gap: 80, alignItems: "center" }}>
            <div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.3)", borderRadius: 999, padding: "6px 16px", marginBottom: 28 }}>
                <span style={{ width: 7, height: 7, borderRadius: "50%", background: AMBER, display: "inline-block", animation: "glow 2s ease infinite" }} />
                <span style={{ fontSize: 11, fontWeight: 700, color: AMBER, letterSpacing: "0.1em", textTransform: "uppercase" }}>Events &amp; Webinars</span>
              </div>
              <h1 style={{ fontSize: "clamp(40px,6vw,70px)", fontWeight: 900, lineHeight: 1.04, letterSpacing: "-0.045em", margin: "0 0 20px" }}>
                Learn live.<br /><span style={{ color: AMBER }}>Build better.</span>
              </h1>
              <p style={{ fontSize: 16, color: "rgba(255,255,255,0.5)", lineHeight: 1.75 }}>
                Monthly webinars with product leaders, technical workshops with Cognera engineers, and in-person meetups across India's top tech hubs.
              </p>
            </div>
            {/* Next event spotlight */}
            <div style={{ background: "rgba(245,158,11,0.06)", border: "1px solid rgba(245,158,11,0.2)", borderRadius: 22, padding: "32px 28px" }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: AMBER, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 16 }}>⬆ Next Up</div>
              <div style={{ fontSize: 11, fontWeight: 700, color: "rgba(255,255,255,0.4)", marginBottom: 8 }}>{UPCOMING_EVENTS[0].date} · {UPCOMING_EVENTS[0].time}</div>
              <h2 style={{ fontSize: 22, fontWeight: 800, letterSpacing: "-0.03em", margin: "0 0 12px" }}>{UPCOMING_EVENTS[0].title}</h2>
              <p style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", lineHeight: 1.65, margin: "0 0 24px" }}>{UPCOMING_EVENTS[0].desc}</p>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
                <div>
                  <div style={{ fontSize: 24, fontWeight: 800, color: AMBER }}>{UPCOMING_EVENTS[0].registered}</div>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)" }}>of {UPCOMING_EVENTS[0].seats} seats filled</div>
                </div>
                <div style={{ width: 100, height: 6, background: "rgba(255,255,255,0.08)", borderRadius: 3 }}>
                  <div style={{ height: "100%", background: AMBER, borderRadius: 3, width: `${(UPCOMING_EVENTS[0].registered / UPCOMING_EVENTS[0].seats) * 100}%` }} />
                </div>
              </div>
              <Link href="/company/contact" style={{ display: "block", textAlign: "center", padding: "13px", background: AMBER, color: "#0C0600", borderRadius: 12, fontWeight: 700, fontSize: 14, textDecoration: "none" }}>Register Free</Link>
            </div>
          </div>
        </section>

        {/* All upcoming events */}
        <section style={{ maxWidth: 1200, margin: "0 auto", padding: "64px 32px" }}>
          <div style={{ marginBottom: 36 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: AMBER, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>Upcoming</div>
            <h2 style={{ fontSize: 30, fontWeight: 800, letterSpacing: "-0.03em", margin: 0 }}>Events on the horizon</h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {UPCOMING_EVENTS.map((ev, i) => (
              <div key={i} style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${activeEvent === i ? `${ev.color}40` : "rgba(255,255,255,0.07)"}`, borderRadius: 18, padding: "24px 28px", display: "grid", gridTemplateColumns: "auto 1fr auto auto", gap: 24, alignItems: "center", cursor: "pointer", transition: "all 0.2s" }}
                onClick={() => setActiveEvent(i)}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = `${ev.color}40`; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = activeEvent === i ? `${ev.color}40` : "rgba(255,255,255,0.07)"; }}>
                <div style={{ textAlign: "center", minWidth: 80 }}>
                  <div style={{ fontSize: 9, fontWeight: 800, color: ev.color, background: `${ev.color}20`, padding: "3px 10px", borderRadius: 6, marginBottom: 6 }}>{ev.type}</div>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)" }}>{ev.date}</div>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)" }}>{ev.time}</div>
                </div>
                <div>
                  <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>{ev.title}</div>
                  <div style={{ fontSize: 13, color: "rgba(255,255,255,0.45)" }}>{ev.desc}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 16, fontWeight: 700, color: ev.color }}>{ev.registered}</div>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)" }}>registered</div>
                </div>
                <Link href="/company/contact" style={{ padding: "10px 20px", background: `${ev.color}15`, color: ev.color, border: `1px solid ${ev.color}40`, borderRadius: 10, fontWeight: 700, fontSize: 13, textDecoration: "none", whiteSpace: "nowrap" }}>
                  Register
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* Past events */}
        <section style={{ background: "rgba(245,158,11,0.03)", borderTop: "1px solid rgba(245,158,11,0.08)" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto", padding: "56px 32px" }}>
            <div style={{ marginBottom: 28 }}>
              <h2 style={{ fontSize: 28, fontWeight: 800, letterSpacing: "-0.03em", margin: 0 }}>Watch past sessions on demand</h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16 }}>
              {PAST_EVENTS.map((ev, i) => (
                <div key={i} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 16, padding: "22px 18px", cursor: "pointer", transition: "all 0.2s" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(245,158,11,0.3)"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.07)"; }}>
                  <div style={{ fontSize: 22, marginBottom: 12 }}>▶️</div>
                  <div style={{ fontSize: 13, fontWeight: 600, lineHeight: 1.4, marginBottom: 12 }}>{ev.title}</div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "rgba(255,255,255,0.4)" }}>
                    <span>{ev.date}</span>
                    <span>👁 {ev.views}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
}
