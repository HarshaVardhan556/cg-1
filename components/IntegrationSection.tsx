'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, ChevronRight, ShieldCheck } from 'lucide-react'

const steps = [
  {
    id: '01',
    title: 'Initialize SDK',
    description: 'Lightweight Android-first SDK payload. Zero impact on app performance or startup time.'
  },
  {
    id: '02',
    title: 'Map Interactions',
    description: 'Auto-track 15 app categories including FinTech, Gaming, and Social out of the box.'
  },
  {
    id: '03',
    title: 'Anonymize Flows',
    description: 'Edge-layer PII stripping ensures data arrives 100% anonymized and DPDP ready.'
  },
  {
    id: '04',
    title: 'Unlock Clarity',
    description: 'Transform raw signals into high-intent segments synced directly to your CDP.'
  }
]

export default function IntegrationSection({ className = "" }: { className?: string }) {
  return (
    <section 
      className={`py-32 md:py-48 px-6 bg-iridescent-pearl relative overflow-hidden ${className}`}
    >
      {/* Decorative Elite Accents */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-luminous-emerald/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-[1320px] mx-auto relative z-10">
        
        <div className="text-center mb-24 lg:mb-32">
          <span className="inline-flex items-center gap-2 text-[11px] font-mono font-black uppercase tracking-[0.3em] px-5 py-2.5 rounded-full border mb-8 bg-luminous-emerald/10 border-luminous-emerald/20 text-luminous-emerald shadow-2xl">
            Pipeline Architecture
          </span>
          <h2 className="text-4xl md:text-7xl font-display font-black text-midnight-navy tracking-tighter mb-8 leading-[1]">
            From Raw Signals to <br />
            <span className="text-gradient-brand">Enterprise Clarity</span>
          </h2>
          <p className="text-soft-slate font-body text-xl max-w-2xl mx-auto leading-relaxed opacity-80">
            A secure, high-velocity infrastructure that turns mobile behavior into your most valuable competitive asset.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, idx) => (
            <IntegrationStep key={step.id} step={step} index={idx} />
          ))}
        </div>

        {/* Integration CTA */}
        <motion.div 
           initial={{ opacity: 0, scale: 0.98 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           className="mt-32 p-10 md:p-16 rounded-[3rem] bg-midnight-navy border border-white/5 shadow-2xl flex flex-col lg:grid lg:grid-cols-[1fr_auto] items-center justify-between gap-12 relative overflow-hidden group"
        >
           <div className="absolute inset-0 dark-grid opacity-10 pointer-events-none" />
           
           <div className="flex items-center gap-10 relative z-10">
              <div className="w-20 h-20 rounded-[2rem] bg-luminous-emerald/10 border border-luminous-emerald/20 flex items-center justify-center text-luminous-emerald shadow-2xl group-hover:scale-110 transition-transform duration-500">
                 <ShieldCheck size={36} strokeWidth={2.5} />
              </div>
              <div className="text-center lg:text-left">
                 <h3 className="text-2xl md:text-3xl font-display font-black text-white mb-3 tracking-tight">Scale with Confidence</h3>
                 <p className="text-white/40 text-xs font-mono font-black uppercase tracking-[0.3em]">DPDP Validated • ISO 27001 • SOC2 Type II</p>
              </div>
           </div>
           
           <button className="relative z-10 px-12 py-5 bg-luminous-emerald text-midnight-navy rounded-2xl font-display font-black text-[12px] uppercase tracking-widest transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-luminous-emerald/20">
              Technical Documentation <ArrowRight className="inline-block ml-2 w-4 h-4" />
           </button>
        </motion.div>

      </div>
    </section>
  )
}

function IntegrationStep({ step, index }: { step: typeof steps[0], index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      className="group relative bg-white border border-midnight-navy/5 rounded-[2.5rem] p-10 transition-all duration-500 hover:border-luminous-emerald/30 hover:shadow-2xl cursor-default flex flex-col h-full"
    >
      {/* Index Badge */}
      <div className="flex justify-between items-start mb-12">
        <div className="w-12 h-12 rounded-2xl bg-midnight-navy/5 border border-midnight-navy/5 flex items-center justify-center text-midnight-navy/30 transition-all duration-500 group-hover:bg-midnight-navy group-hover:text-white group-hover:shadow-2xl">
           <span className="text-[14px] font-mono font-black">{step.id}</span>
        </div>
        <ChevronRight size={18} className="text-midnight-navy/10 group-hover:text-luminous-emerald group-hover:translate-x-1 transition-all" strokeWidth={3} />
      </div>

      {/* Content */}
      <h3 className="text-[20px] font-display font-black text-midnight-navy tracking-tight mb-4 leading-tight">
        {step.title}
      </h3>
      <p className="text-soft-slate text-base leading-relaxed font-body opacity-80 group-hover:opacity-100 transition-opacity">
        {step.description}
      </p>

      {/* Decorative Line (Hidden on mobile) */}
      <div className="hidden lg:block absolute left-full top-1/2 w-8 h-px bg-gradient-to-r from-midnight-navy/5 to-transparent -translate-y-1/2 z-[-1] ml-[-1px] group-last:hidden" />
    </motion.div>
  )
}

