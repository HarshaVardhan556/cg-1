'use client'

import { motion } from 'framer-motion'
import { ShieldAlert, Fingerprint, LockKeyhole, Cpu, ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react'

export default function TrustSecuritySection() {
  return (
    <section className="py-24 px-6 relative bg-[#010309] border-y border-white/5 overflow-hidden font-sans">
      {/* Subtle Engineering Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          backgroundPosition: 'center center'
        }} />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#10B981]/10 blur-[120px] rounded-[100%] opacity-40 mix-blend-screen" />
      </div>

      <div className="max-w-[1248px] mx-auto relative z-10">
        
        {/* Section Typography - Perfectly Scaled & Sharp */}
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-2 mb-6">
              <ShieldAlert size={14} className="text-[#10B981]" />
              <span className="text-[11px] font-mono font-medium text-[#10B981] tracking-[0.2em] uppercase">Trust & Systems</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-semibold text-white tracking-tight leading-[1.1] mb-5">
              Zero-PII Architecture.<br />
              <span className="text-white/40">Mathematical Privacy.</span>
            </h2>
            <p className="text-base text-white/50 leading-relaxed max-w-lg">
              Engineered exclusively for DPDP Act 2023 & GDPR compliance. Cognera guarantees deepest behavioral telemetry without caching a single identity marker.
            </p>
          </motion.div>

          {/* Compliance Status Tags */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex flex-col gap-3 pb-2"
          >
            {[
              { label: 'India DPDP Act', val: 'Verified 2024' },
              { label: 'Data Processing', val: 'Stateless Edge' },
              { label: 'Encryption', val: 'AES-256 GCM' }
            ].map((stat, i) => (
              <div key={i} className="flex items-center gap-6 justify-between border-b border-white/5 pb-2">
                <span className="text-xs text-white/40 font-medium">{stat.label}</span>
                <span className="text-xs text-white/80 font-mono tracking-tight">{stat.val}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* BENTO GRID LAYOUT */}
        <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-4 auto-rows-[280px]">
          
          {/* Bento Card 1: Edge Computing (Spans 2 columns) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="md:col-span-2 rounded-3xl bg-white/[0.02] border border-white/10 p-8 md:p-10 relative overflow-hidden group hover:border-white/20 transition-colors"
          >
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Cpu size={120} className="text-white" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-br from-[#10B981]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center mb-6 text-white/80">
                  <Fingerprint size={20} />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">On-Device Anonymization</h3>
                <p className="text-sm text-white/50 leading-relaxed max-w-sm">
                  Raw behavioral patterns never map to user identities. The SDK strips personal IDs in-memory explicitly before the telemetry packet hits the network layer.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Bento Card 2: DPDP Compliance */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-3xl bg-white/[0.02] border border-white/10 p-8 relative overflow-hidden group hover:border-[#10B981]/30 transition-colors"
          >
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#10B981]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div>
                <ShieldCheck size={24} className="text-[#10B981] mb-5" />
                <h3 className="text-lg font-semibold text-white mb-2">DPDP Ready</h3>
                <p className="text-sm text-white/50 leading-relaxed">
                  Fully architected for India's 2023 Digital Personal Data Protection Act.
                </p>
              </div>
              <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                <div className="w-full h-full bg-[#10B981]" />
              </div>
            </div>
          </motion.div>

          {/* Bento Card 3: Traffic Encryption */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="rounded-3xl bg-white/[0.02] border border-white/10 p-8 relative overflow-hidden group hover:border-[#06B6D4]/30 transition-colors"
          >
             <div className="relative z-10 h-full flex flex-col justify-between">
               <div>
                  <LockKeyhole size={24} className="text-[#06B6D4] mb-5" />
                  <h3 className="text-lg font-semibold text-white mb-2">TLS 1.3 & AES-256</h3>
                  <p className="text-sm text-white/50 leading-relaxed">
                    End-to-end encryption. Data is locked at rest and in transit across all global nodes.
                  </p>
               </div>
               
               <div className="font-mono text-[10px] text-[#06B6D4]/60 bg-[#06B6D4]/10 p-2 rounded-md break-all">
                  E5A4B2C1D9F...
               </div>
             </div>
          </motion.div>

          {/* Bento Card 4: Action/Verification Card (Spans 2 columns) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="md:col-span-2 rounded-3xl bg-white/[0.04] border border-white/10 p-8 md:p-10 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 group"
          >
            <div className="relative z-10">
              <h3 className="text-xl font-semibold text-white mb-3">Auditable Security Framework</h3>
              <p className="text-sm text-white/50 leading-relaxed max-w-md">
                We provide our enterprise partners with transparent DPA contracts, architecture diagrams, and direct access to our compliance officers.
              </p>
            </div>
            
            <div className="relative z-10 flex shrink-0">
               <button className="flex items-center gap-3 px-6 py-3 bg-[#10B981] text-[#010614] font-semibold text-sm rounded-xl hover:bg-[#AAFF00] transition-colors tracking-tight">
                 Download Whitepaper
                 <ArrowRight size={16} />
               </button>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  )
}
