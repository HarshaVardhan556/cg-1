"use client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Sparkles, History, Zap } from "lucide-react";
import { motion } from "framer-motion";

const LIME = "#AAFF00";
const BG = "#030A14";

export default function WhatsNewPage() {
  return (
    <div style={{ background: BG, minHeight: "100vh", color: "#fff", fontFamily: "'Inter', system-ui, sans-serif" }}>
      <Navbar />
      <main style={{ paddingTop: 140, paddingBottom: 100, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", paddingInline: 24 }}>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ maxWidth: 900 }}
        >
          <div style={{ display: "inline-flex", alignItems: "center", gap: 10, background: "rgba(170,255,0,0.1)", border: "1px solid rgba(170,255,0,0.2)", borderRadius: 99, padding: "8px 20px", marginBottom: 32 }}>
            <Sparkles size={16} color={LIME} />
            <span style={{ fontSize: 12, fontWeight: 800, color: LIME, letterSpacing: "0.1em", textTransform: "uppercase" }}>Changelog</span>
          </div>
          
          <h1 style={{ fontSize: "clamp(48px, 8vw, 84px)", fontWeight: 900, lineHeight: 0.95, letterSpacing: "-0.05em", marginBottom: 24 }}>
            Continuous platform<br />
            <span style={{ color: LIME }}>evolution.</span>
          </h1>
          
          <p style={{ fontSize: 20, color: "rgba(255,255,255,0.5)", lineHeight: 1.6, maxWidth: 650, margin: "0 auto 64px" }}>
            We're preparing a detailed log of every architectural improvement, SDK update, and behavioral insight tool we ship. Stay tuned for the complete history of Cognera.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20, width: "100%" }}>
            <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 24, padding: "40px", textAlign: "left" }}>
              <div style={{ width: 44, height: 44, background: "rgba(170,255,0,0.1)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 24 }}>
                <Zap size={22} color={LIME} />
              </div>
              <h3 style={{ fontSize: 20, fontWeight: 800, marginBottom: 12 }}>Rapid Iteration</h3>
              <p style={{ fontSize: 15, color: "rgba(255,255,255,0.4)", lineHeight: 1.6 }}>We ship updates weekly to ensure our zero-PII engine stays ahead of global compliance standards.</p>
            </div>

            <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 24, padding: "40px", textAlign: "left" }}>
              <div style={{ width: 44, height: 44, background: "rgba(170,255,0,0.1)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 24 }}>
                <History size={22} color={LIME} />
              </div>
              <h3 style={{ fontSize: 20, fontWeight: 800, marginBottom: 12 }}>Version History</h3>
              <p style={{ fontSize: 15, color: "rgba(255,255,255,0.4)", lineHeight: 1.6 }}>Our public changelog will soon provide deep dives into every SDK version and platform enhancement.</p>
            </div>
          </div>

          <div style={{ marginTop: 80 }}>
             <a href="/company/contact" style={{ display: "inline-flex", alignItems: "center", gap: 12, background: "rgba(170,255,0,0.08)", color: LIME, border: "1px solid rgba(170,255,0,0.25)", padding: "16px 40px", borderRadius: 14, fontWeight: 700, fontSize: 15, textDecoration: "none" }}>
                Get Notified of Updates
             </a>
          </div>
        </motion.div>
      </main>
      <Footer />
    </div>
  );
}
