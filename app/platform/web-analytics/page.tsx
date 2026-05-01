"use client";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CheckCircle, Clock, FlaskConical, ArrowRight } from "lucide-react";
import Link from "next/link";

const roadmap = [
  {
    label: "Mobile analytics",
    detail: "Generally available",
    status: "shipped",
  },
  {
    label: "Web analytics",
    detail: "Private alpha · Enrolling now",
    status: "alpha",
  },
  {
    label: "Warehouse sync",
    detail: "Internal testing",
    status: "dev",
  },
];

const statusConfig: Record<string, { color: string; icon: typeof CheckCircle; badge: string }> = {
  shipped: { color: "#AAFF00", icon: CheckCircle, badge: "SHIPPED" },
  alpha: { color: "#F59E0B", icon: FlaskConical, badge: "ALPHA" },
  dev: { color: "rgba(255,255,255,0.3)", icon: Clock, badge: "DEV" },
};

const features = [
  {
    num: "01",
    title: "Behavior understanding",
    desc: "Stay / Switch / Return signals. Understand which users are deepening their relationship with your product and which are drifting—on the open web.",
  },
  {
    num: "02",
    title: "Drop-off identification",
    desc: "Funnel rhythm and intent detection. Surface exactly where users abandon and what behavioral pattern precedes every exit.",
  },
  {
    num: "03",
    title: "Engagement optimization",
    desc: "Cohort-based layout and prompt testing. Understand which content configurations drive deeper sessions and higher conversion.",
  },
];

export default function WebAnalyticsPage() {
  return (
    <div
      className="bg-[#030A14] min-h-screen text-slate-100 overflow-x-hidden selection:bg-[#AAFF00]/30"
      style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
    >
      <Navbar />

      {/* ── HERO ── */}
      <section className="relative pt-36 pb-16 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(170,255,0,0.06)_0%,transparent_70%)] pointer-events-none" />
        <div
          className="absolute inset-0 opacity-[0.08] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />

        <div className="max-w-6xl mx-auto relative z-10">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-white/10 bg-white/[0.04] mb-10"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] animate-pulse" />
            <span className="text-[11px] font-mono font-bold text-slate-400 tracking-[0.2em] uppercase">
              // Currently in Development
            </span>
          </motion.div>

          {/* Two-column layout: headline left, roadmap right */}
          <div className="grid lg:grid-cols-[1fr_360px] gap-12 items-start">
            {/* Left: Headline + description */}
            <div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.1 }}
                className="font-bold tracking-tight mb-6 leading-[1.08] text-white"
                style={{ fontSize: "clamp(36px, 5vw, 60px)", letterSpacing: "-0.03em" }}
              >
                Web Analytics —{" "}
                <span
                  style={{
                    background: "linear-gradient(135deg, #AAFF00 0%, #10B981 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  Coming soon.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.25 }}
                className="text-[16px] text-slate-400 max-w-xl mb-10 leading-relaxed"
              >
                Powerful insights for web experiences are on the way. The same quiet precision behind Cognera Mobile — adapted to the open landscape of the web.
              </motion.p>

              {/* Feature previews */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.35 }}
                className="space-y-5"
              >
                {features.map((f, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.45, delay: 0.4 + i * 0.1 }}
                    className="flex gap-5 p-5 rounded-2xl border border-white/[0.06] bg-white/[0.025] hover:bg-white/[0.04] transition-colors"
                  >
                    <span className="text-[13px] font-mono font-bold text-[#AAFF00]/50 shrink-0 mt-0.5">
                      {f.num}
                    </span>
                    <div>
                      <h3 className="text-[15px] font-bold text-white mb-1.5">{f.title}</h3>
                      <p className="text-[13px] text-slate-400 leading-relaxed">{f.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Right: Roadmap card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="lg:sticky lg:top-28"
            >
              <div
                className="rounded-2xl border border-white/[0.08] bg-[#080F1A] p-6"
                style={{
                  boxShadow:
                    "0 20px 40px -10px rgba(0,0,0,0.5), 0 0 0 1px rgba(170,255,0,0.06)",
                }}
              >
                <div className="flex items-center gap-2 mb-6">
                  <span className="text-[11px] font-mono font-bold text-slate-500 uppercase tracking-[0.2em]">
                    Roadmap Snapshot
                  </span>
                </div>

                <div className="space-y-3">
                  {roadmap.map((item, i) => {
                    const cfg = statusConfig[item.status];
                    const Icon = cfg.icon;
                    return (
                      <div
                        key={i}
                        className="flex items-center justify-between p-4 rounded-xl border border-white/[0.05] bg-white/[0.02]"
                      >
                        <div className="flex items-center gap-3">
                          <Icon size={15} style={{ color: cfg.color }} />
                          <div>
                            <p className="text-[13px] font-semibold text-white">{item.label}</p>
                            <p className="text-[11px] text-slate-500">{item.detail}</p>
                          </div>
                        </div>
                        <span
                          className="text-[9px] font-mono font-bold uppercase tracking-widest px-2.5 py-1 rounded-full border shrink-0"
                          style={{
                            color: cfg.color,
                            borderColor: `${cfg.color}30`,
                            background: `${cfg.color}10`,
                          }}
                        >
                          {cfg.badge}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── CTA: EARLY ACCESS ── */}
      <section className="py-20 px-6 border-t border-white/[0.05] bg-[#050B14]">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2
              className="font-bold text-white mb-4 leading-tight"
              style={{ fontSize: "clamp(24px, 3.5vw, 38px)", letterSpacing: "-0.025em" }}
            >
              Get early access. Help shape what ships.
            </h2>
            <p className="text-slate-400 text-[15px] mb-8 leading-relaxed">
              A small group of teams will go live this quarter. Drop your email — we'll write back personally.
            </p>

            {/* Email form */}
            <form
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="you@company.com"
                className="flex-1 px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white text-[14px] placeholder-slate-600 focus:outline-none focus:border-[#AAFF00]/30 transition-colors"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-[13px] uppercase tracking-wider transition-all hover:opacity-90 active:scale-95 shrink-0"
                style={{ background: "#AAFF00", color: "#030A14" }}
              >
                Request access <ArrowRight size={14} />
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
