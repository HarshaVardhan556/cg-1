'use client'

import { motion } from 'framer-motion'
import { Shield, Lock, FileCheck, CheckCircle2, Globe, Zap } from 'lucide-react'

const securityFeatures = [
  {
    title: "DPDP Act 2023 Ready",
    description: "Fully aligned with India's Digital Personal Data Protection Act. We ensure your behavioral data stays compliant locally and globally.",
    icon: FileCheck,
    color: "text-emerald-500",
    bg: "bg-emerald-50"
  },
  {
    title: "Zero-PII Architecture",
    description: "Identity is never captured. Our edge-SDK strips all personal identifiers directly in the browser before data transmission.",
    icon: Shield,
    color: "text-[#4F6EF7]",
    bg: "bg-[#EEF2FF]"
  },
  {
    title: "AES-256 Encryption",
    description: "Bank-grade encryption for all data at rest and in transit. Your behavioral insights are protected by the highest industry standards.",
    icon: Lock,
    color: "text-indigo-600",
    bg: "bg-indigo-50"
  },
  {
    title: "Stateless Processing",
    description: "We don't use long-term identity markers. Session stitching is behavioral-only, ensuring user privacy is never compromised.",
    icon: Zap,
    color: "text-orange-400",
    bg: "bg-orange-50"
  }
]

const complianceBadges = [
  { name: "SOC2 Type II", status: "Placeholder for Enterprise Readiness" },
  { name: "ISO 27001", status: "Placeholder for Enterprise Readiness" },
  { name: "HIPAA Cloud", status: "Placeholder for Enterprise Readiness" }
]

export default function TrustSecuritySection() {
  return (
    <section className="py-10 md:py-16 px-6 bg-white border-y border-[#E2E8F0]">
      <div className="max-w-[1248px] mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
             <span className="inline-flex items-center gap-1.5 bg-[#EEF2FF] text-[#4F6EF7] text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-full border border-[#4F6EF720] mb-6">
                Security & Compliance
             </span>
             <h2 className="text-3xl md:text-4xl font-display font-bold text-[#0F172A] tracking-tight mb-5 leading-tight">
                Enterprise-Grade Privacy. <br />
                <span style={{
                  background: 'linear-gradient(135deg, #4F6EF7, #06B6D4)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  display: 'inline'
                }}>
                  No Compromises.
                </span>
             </h2>
             <p className="text-[#475569] font-body text-sm opacity-80 leading-relaxed">
                Cognera is built from the ground up to respect user identity while providing the deep behavioral clarity modern product teams need.
             </p>
          </div>
          
          <div className="flex flex-wrap gap-3">
             {complianceBadges.map((badge, idx) => (
                <div key={idx} className="flex items-center gap-2 px-4 py-2 bg-slate-50 border border-[#E2E8F0] rounded-xl">
                   <div className="w-2 h-2 rounded-full bg-emerald-500" />
                   <span className="text-[11px] font-display font-black text-[#0F172A] uppercase tracking-widest leading-none">{badge.name}</span>
                </div>
             ))}
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {securityFeatures.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-6 md:p-8 rounded-xl border border-[#E2E8F0] bg-white hover:border-[#4F6EF720] transition-colors group cursor-default"
            >
              <div className={`w-10 h-10 rounded-lg ${feature.bg} flex items-center justify-center ${feature.color} mb-5 group-hover:scale-110 transition-transform duration-500`}>
                 <feature.icon size={20} />
              </div>
              <h3 className="text-base font-display font-semibold text-[#0F172A] mb-3 tracking-tight">
                {feature.title}
              </h3>
              <p className="text-[#475569] font-body text-[14px] leading-relaxed opacity-70">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom Trust bar */}
        <div className="mt-16 p-8 bg-[#0F172A] rounded-[2.5rem] relative overflow-hidden group">
           <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#4F6EF7]/10 blur-[100px] rounded-full -z-0" />
           
           <div className="flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
              <div className="flex items-center gap-6">
                 <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center text-emerald-400 border border-white/10">
                    <CheckCircle2 size={28} />
                 </div>
                 <div>
                    <h4 className="text-white font-display font-semibold text-base mb-1 tracking-tight">DPDP Act 2023 Compliant</h4>
                    <p className="text-[#94A3B8] text-sm font-medium">Your behavioral intelligence stack is ready for India's new data laws.</p>
                 </div>
              </div>
              <div className="flex items-center gap-4">
                 <div className="h-px w-12 bg-white/10 hidden md:block" />
                 <span className="text-white/40 font-display font-bold text-xs uppercase tracking-[0.3em]">Built for Trust</span>
              </div>
           </div>
        </div>
      </div>
    </section>
  )
}
