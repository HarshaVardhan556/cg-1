'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, ChevronRight, Check } from 'lucide-react'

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
      className={`py-14 md:py-20 px-6 bg-brand-creme relative overflow-hidden ${className}`}
    >
      {/* Decorative Brand Accents */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-brand-violet/50 to-transparent" />
      
      <div className="max-w-[1248px] mx-auto">
        
        <div className="text-center mb-16 md:mb-20">
          <span className="inline-flex items-center gap-1.5 bg-brand-violet/5 text-brand-violet text-[10px] font-mono font-black uppercase tracking-widest px-4 py-2 rounded-full border border-brand-violet/10 mb-6">
            Pipeline Architecture
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-brand-slate tracking-tighter mb-6 leading-tight">
            From Raw Signals to <br />
            <span className="text-gradient-brand">Enterprise Intelligence</span>
          </h2>
          <p className="text-brand-slate/60 font-body text-lg max-w-2xl mx-auto leading-relaxed">
            A secure, high-velocity infrastructure that turns mobile behavior into your competitive advantage.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {steps.map((step, idx) => (
            <IntegrationStep key={step.id} step={step} index={idx} />
          ))}
        </div>

        {/* Integration CTA */}
        <motion.div 
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="mt-20 p-8 rounded-3xl bg-brand-navy border border-brand-violet/20 shadow-brand-glow2 flex flex-col md:flex-row items-center justify-between gap-8"
        >
           <div className="flex items-center gap-6">
              <div className="w-14 h-14 rounded-2xl bg-brand-violet flex items-center justify-center text-white shadow-brand-glow">
                 <Check size={28} strokeWidth={3} />
              </div>
              <div>
                 <h3 className="text-xl font-display font-bold text-white mb-1">Scale with Confidence</h3>
                 <p className="text-white/40 text-sm font-mono uppercase tracking-widest">DPDP Validated • ISO 27001 • SOC2</p>
              </div>
           </div>
           <button className="px-8 py-4 bg-gradient-to-r from-brand-violet to-brand-electric hover:shadow-brand-glow text-white rounded-xl font-mono font-black text-xs uppercase tracking-widest transition-all hover:-translate-y-1">
              Start Integration Docs
           </button>
        </motion.div>

      </div>
    </section>
  )
}

function IntegrationStep({ step, index }: { step: typeof steps[0], index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="group relative bg-white border border-brand-slate/10 rounded-[2rem] p-8 transition-all duration-300 hover:bg-brand-slate/[0.02] hover:border-brand-violet/30 hover:shadow-premium cursor-default flex flex-col"
    >
      {/* Index Badge */}
      <div className="flex justify-between items-start mb-8">
        <div className="w-10 h-10 rounded-xl bg-brand-slate/5 border border-brand-violet/10 flex items-center justify-center text-brand-slate shadow-sm group-hover:bg-brand-slate group-hover:text-white transition-colors duration-500">
           <span className="text-[13px] font-mono font-black">{step.id}</span>
        </div>
        <ChevronRight size={14} className="text-brand-slate/20 group-hover:text-brand-violet group-hover:translate-x-1 transition-all" />
      </div>

      {/* Content */}
      <h3 className="text-[18px] font-display font-bold text-brand-slate tracking-tight mb-4 leading-tight">
        {step.title}
      </h3>
      <p className="text-brand-slate/60 text-sm leading-relaxed font-body group-hover:text-brand-slate transition-colors">
        {step.description}
      </p>

      {/* Decorative Line (Hidden on mobile) */}
      <div className="hidden lg:block absolute left-full top-1/2 w-6 h-px bg-brand-violet/10 -translate-y-1/2 z-[-1] ml-[-1px] group-last:hidden" />
    </motion.div>
  )
}
