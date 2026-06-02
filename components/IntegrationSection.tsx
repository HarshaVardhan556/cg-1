'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Package, Code2, BarChart3, LayoutDashboard, ShieldCheck, ArrowRight } from 'lucide-react'

const steps = [
  {
    id: '01',
    icon: Package,
    title: 'Initialize SDK',
    description: 'Lightweight Android-first SDK payload. Zero impact on app performance or startup time.',
    badge: 'Edge-Native'
  },
  {
    id: '02',
    icon: Code2,
    title: 'Map Interactions',
    description: 'Auto-classify 15 app categories including FinTech, Gaming, and Social out of the box.',
    badge: '15 Verticals'
  },
  {
    id: '03',
    icon: BarChart3,
    title: 'Anonymize Flows',
    description: 'Edge-layer PII stripping ensures data arrives 100% anonymized and DPDP ready.',
    badge: 'Zero-PII'
  },
  {
    id: '04',
    icon: LayoutDashboard,
    title: 'Unlock Clarity',
    description: 'Transform raw signals into high-intent segments synced directly to your CDP.',
    badge: 'CDP Sync'
  }
]

export default function IntegrationSection({ className = "" }: { className?: string }) {
  return (
    <section
      className={`py-24 md:py-32 px-6 relative overflow-hidden ${className}`}
      style={{
        background: '#08090C',
        borderBottom: '1px solid rgba(255,255,255,0.04)',
      }}
    >
      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Section Heading */}
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-[0.15em] px-4 py-2 rounded-full border mb-6 bg-[#0B4FFF]/10 border-[#0B4FFF]/25 text-[#0B4FFF]">
            Pipeline Architecture
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold tracking-tight mb-4 leading-tight">
            <span className="text-[#F0F2FF]">From Raw Signals to </span>
            <span className="bg-gradient-to-r from-[#0B4FFF] to-[#60A5FA] bg-clip-text text-transparent inline-block">
              Enterprise Clarity
            </span>
          </h2>
          <p className="text-slate-400 text-sm font-body max-w-xl mx-auto leading-relaxed">
            A secure, high-velocity infrastructure that turns mobile behavior into your most valuable competitive asset.
          </p>
        </div>

        {/* Pipeline Visual */}
        <div className="max-w-5xl mx-auto relative">

          {/* Connecting line */}
          <div className="hidden md:block absolute top-[28px] left-[10%] right-[10%] h-[2px] z-0"
            style={{
              background: 'linear-gradient(90deg, rgba(11,79,255,0.6) 0%, rgba(96,165,250,0.5) 100%)',
            }}
          >
            {/* Animated traveling dot */}
            <motion.div
              className="absolute top-0 w-3 h-3 rounded-full -translate-y-[5px]"
              style={{
                background: '#0B4FFF',
                boxShadow: '0 0 12px rgba(11,79,255,0.8)',
              }}
              animate={{ left: ['0%', '100%'] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
            />
          </div>

          {/* Steps */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4 relative z-10">
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15, duration: 0.6 }}
                  className="flex flex-col items-center text-center group"
                >
                  {/* Step circle */}
                  <motion.div
                    className="w-14 h-14 rounded-full flex items-center justify-center mb-4 cursor-default transition-all duration-300 group-hover:scale-110"
                    style={{
                      background: 'linear-gradient(135deg, #0B4FFF, #3B82F6)',
                      border: '2px solid rgba(11,79,255,0.2)',
                      boxShadow: '0 0 24px rgba(11,79,255,0.15), 0 0 48px rgba(11,79,255,0.05)',
                    }}
                    whileHover={{
                      boxShadow: '0 0 32px rgba(11,79,255,0.35), 0 0 64px rgba(11,79,255,0.2)',
                    }}
                  >
                    <Icon className="w-6 h-6 text-white" strokeWidth={1.5} />
                  </motion.div>

                  {/* Step number */}
                  <p className="font-mono text-xs text-[#0B4FFF] uppercase tracking-widest mb-2">
                    STEP {step.id}
                  </p>

                  {/* Step title */}
                  <h3 className="font-display font-semibold text-base text-[#F0F2FF] mb-2 leading-tight">
                    {step.title}
                  </h3>

                  {/* Step description */}
                  <p className="text-xs text-slate-400 leading-relaxed max-w-[160px]">
                    {step.description}
                  </p>

                  {/* Feature badge */}
                  <div
                    className="mt-3 px-3 py-1 text-xs font-mono rounded-full"
                    style={{
                      border: '1px solid rgba(11,79,255,0.2)',
                      color: '#0B4FFF',
                      background: 'rgba(11,79,255,0.08)',
                    }}
                  >
                    {step.badge}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-16 p-8 md:p-10 rounded-2xl bg-white/2 border border-white/5 shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col lg:grid lg:grid-cols-[1fr_auto] items-center justify-between gap-8 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse,rgba(11,79,255,0.04)_0%,transparent_70%)] pointer-events-none" />

          <div className="flex items-center gap-8 relative z-10">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
              style={{ background: 'rgba(11,79,255,0.08)', border: '1px solid rgba(11,79,255,0.2)' }}
            >
              <ShieldCheck size={26} className="text-[#0B4FFF]" strokeWidth={2} />
            </div>
            <div>
              <h3 className="text-xl font-display font-semibold text-[#F0F2FF] mb-1 tracking-tight">Scale with Confidence</h3>
              <p className="text-slate-400 text-xs font-mono uppercase tracking-widest">DPDP Validated • ISO 27001 • SOC2 Type II</p>
            </div>
          </div>

          <Link
            href="/get-started"
            className="w-full sm:w-auto relative z-10 flex items-center justify-center gap-2 px-8 py-3 rounded-lg font-display font-semibold text-sm text-white bg-[#0B4FFF] hover:bg-[#0040D4] transition-all hover:scale-105 active:scale-95 shadow-lg text-center"
          >
            Watch Demo <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

      </div>
    </section>
  )
}
