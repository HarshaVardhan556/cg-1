"use client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Users, Rocket, Bell } from "lucide-react";
import { motion } from "framer-motion";

const LIME = "#AAFF00";
const BG = "#030A14";

export default function CommunityPage() {
  return (
    <div style={{ background: BG, minHeight: "100vh", color: "#fff", fontFamily: "'Inter', system-ui, sans-serif" }}>
      <Navbar />
      <main style={{ paddingTop: 140, paddingBottom: 100, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", paddingInline: 24 }}>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ maxWidth: 800 }}
        >
          <div style={{ display: "inline-flex", alignItems: "center", gap: 10, background: "rgba(170,255,0,0.1)", border: "1px solid rgba(170,255,0,0.2)", borderRadius: 99, padding: "8px 20px", marginBottom: 32 }}>
            <Users size={16} color={LIME} />
            <span style={{ fontSize: 12, fontWeight: 800, color: LIME, letterSpacing: "0.1em", textTransform: "uppercase" }}>Coming Soon</span>
          </div>
          
          <h1 style={{ fontSize: "clamp(48px, 8vw, 84px)", fontWeight: 900, lineHeight: 0.95, letterSpacing: "-0.05em", marginBottom: 24 }}>
            The hub for<br />
            <span style={{ color: LIME }}>behavioral pioneers.</span>
          </h1>
          
          <p style={{ fontSize: 20, color: "rgba(255,255,255,0.5)", lineHeight: 1.6, maxWidth: 600, margin: "0 auto 48px" }}>
            We're building a dedicated space for engineers and product leads to share frameworks, discuss edge cases, and define the future of privacy-first analytics.
          </p>

          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 20, padding: "32px", width: "100%", maxWidth: 340, textAlign: "left" }}>
              <div style={{ width: 48, height: 48, background: "rgba(170,255,0,0.1)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20, padding: 12 }}>
                <Rocket size={24} color={LIME} />
              </div>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>Founding Members</h3>
              <p style={{ fontSize: 14, color: "rgba(255,255,255,0.4)", lineHeight: 1.5 }}>Early access will be granted to our active SDK contributors and enterprise partners.</p>
            </div>

            <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 20, padding: "32px", width: "100%", maxWidth: 340, textAlign: "left" }}>
              <div style={{ width: 48, height: 48, background: "rgba(170,255,0,0.1)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20, padding: 12 }}>
                <Bell size={24} color={LIME} />
              </div>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>Stay Informed</h3>
              <p style={{ fontSize: 14, color: "rgba(255,255,255,0.4)", lineHeight: 1.5 }}>Join our waitlist to get notified the second we open the community doors.</p>
            </div>
          </div>

          <div style={{ marginTop: 64 }}>
             <a href="/company/contact" style={{ display: "inline-flex", alignItems: "center", gap: 12, background: LIME, color: "#030A14", padding: "16px 36px", borderRadius: 14, fontWeight: 800, fontSize: 15, textDecoration: "none", transition: "transform 0.2s" }}
                onMouseEnter={e => e.currentTarget.style.transform = "scale(1.02)"}
                onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
             >
                Request Early Access
             </a>
          </div>
        </motion.div>
      </main>
      <Footer />
    </div>
  );
}
