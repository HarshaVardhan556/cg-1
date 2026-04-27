"use client";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Database, ArrowRightLeft, Lock, Gauge } from "lucide-react";

export default function WarehousePage() {
  return (
    <div className="bg-[#030A14] min-h-screen text-slate-100 font-body overflow-x-hidden selection:bg-[#AAFF00]/30">
      <Navbar />
      
      <section className="relative pt-40 pb-24 px-6">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(170,255,0,0.06)_0%,transparent_70%)] pointer-events-none" />
        
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#AAFF00]/20 bg-[#AAFF00]/5 mb-8">
            <Database className="w-3.5 h-3.5 text-[#AAFF00]" />
            <span className="text-[11px] font-mono font-bold text-[#AAFF00] tracking-[0.15em] uppercase">Data Stack Integration</span>
          </motion.div>
          
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="text-5xl md:text-7xl font-display font-black tracking-tight mb-8 leading-[1.05]">
            Sync directly to your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#AAFF00] to-[#65A30D]">modern data warehouse.</span>
          </motion.h1>
          
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="text-lg text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed">
            Export raw, un-aggregated behavioral events straight to Snowflake, BigQuery, or Redshift. Maintain complete ownership of your data architecture.
          </motion.p>
        </div>
      </section>

      <section className="py-24 px-6 bg-[#050B14] border-t border-white/5 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: ArrowRightLeft, title: "Zero-ETL Pipelines", desc: "Automated schema management and direct streaming. No dbt models required to start." },
              { icon: Database, title: "Your Storage", desc: "We don't hold your data hostage. Everything syncs to your infrastructure hourly or in real-time." },
              { icon: Lock, title: "Encrypted Transit", desc: "End-to-end encryption with VPC peering support for enterprise-grade security." },
              { icon: Gauge, title: "High-Volume Ready", desc: "Built to handle billions of events per day without dropping a single packet." }
            ].map((feature, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: i * 0.1 }} viewport={{ once: true }} className="p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-colors">
                <div className="w-12 h-12 rounded-xl bg-[#AAFF00]/10 flex items-center justify-center mb-6">
                  <feature.icon className="w-6 h-6 text-[#AAFF00]" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
